'use strict';
// Steam "Rozetler" sayfasını okur: hangi oyunda kaç kart hakkı kaldı, kaç saat oynandı.

const { parseDocument } = require('htmlparser2');
const http = require('./http');

const clean = (s) => String(s || '').replace(/[\u00a0\s]+/g, ' ').trim();

const hasClass = (el, cls) => {
  const attr = el && el.attribs && el.attribs.class;
  if (!attr) return false;
  return attr.split(/\s+/).includes(cls);
};

// Iterative pre-order traversal of descendant elements to avoid recursion-depth issues.
function findAll(root, pred) {
  const out = [];
  const stack = root && root.children ? [...root.children].reverse() : [];
  while (stack.length > 0) {
    const node = stack.pop();
    if (!node) continue;
    if (node.attribs) {
      if (pred(node)) out.push(node);
    }
    if (node.children && node.children.length > 0) {
      for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i]);
    }
  }
  return out;
}

function findOne(root, pred) {
  const stack = root && root.children ? [...root.children].reverse() : [];
  while (stack.length > 0) {
    const node = stack.pop();
    if (!node) continue;
    if (node.attribs && pred(node)) return node;
    if (node.children && node.children.length > 0) {
      for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i]);
    }
  }
  return null;
}

function getText(root, skipPred) {
  if (!root) return '';
  let out = '';
  const stack = root.children ? [...root.children].reverse() : [];
  while (stack.length > 0) {
    const node = stack.pop();
    if (!node) continue;
    if (node.type === 'text') {
      out += node.data || '';
      continue;
    }
    if (node.attribs && skipPred && skipPred(node)) continue;
    if (node.children && node.children.length > 0) {
      for (let i = node.children.length - 1; i >= 0; i--) stack.push(node.children[i]);
    }
  }
  return out;
}

/**
 * @param {string} html
 * @returns {{games: Array<{appid:number,name:string,drops:number,hours:number,collected:number|null,total:number|null}>, pages:number}}
 */
function parseBadgesPage(html) {
  const doc = parseDocument(String(html || ''));
  const games = [];
  for (const row of findAll(doc, (el) => hasClass(el, 'badge_row'))) {
    const link = findOne(row, (el) => el.name === 'a' && hasClass(el, 'badge_row_overlay'));
    const href = (link && link.attribs && link.attribs.href) || '';
    const m = /\/gamecards\/(\d+)/.exec(href);
    if (!m) continue; // oyun dışı rozet (topluluk, etkinlik vb.)
    const appid = Number(m[1]);
    if (!Number.isInteger(appid) || appid <= 0) continue;

    const titleEl = findOne(row, (el) => hasClass(el, 'badge_title'));
    const name = clean(getText(titleEl, (el) => hasClass(el, 'badge_view_details'))) || `Uygulama ${appid}`;

    const statsEl = findOne(row, (el) => hasClass(el, 'badge_title_stats_content') || hasClass(el, 'badge_title_stats'));
    const text = clean(getText(statsEl) || getText(row));
    const dm = /(\d+)\s+card\s+drops?\s+remaining/i.exec(text);
    const drops = dm ? Number(dm[1]) : 0;

    const playtimeEl = findOne(row, (el) => hasClass(el, 'badge_title_stats_playtime'));
    const hm = /([\d.,]+)\s*hrs?\s+on\s+record/i.exec(clean(getText(playtimeEl)) || text);
    const hours = hm ? Number(hm[1].replace(/,/g, '')) || 0 : 0;

    const cm = /(\d+)\s+of\s+(\d+)\s+cards?\s+collected/i.exec(text);
    games.push({
      appid,
      name,
      drops,
      hours,
      collected: cm ? Number(cm[1]) : null,
      total: cm ? Number(cm[2]) : null,
    });
  }

  let pages = 1;
  for (const el of findAll(doc, (el) => hasClass(el, 'pagelink') || hasClass(el, 'pagebtn'))) {
    const n = Number(clean(getText(el)));
    if (Number.isInteger(n) && n > pages) pages = n;
  }
  return { games, pages: Math.min(pages, 40) };
}

async function fetchAllBadges({ steamid, cookies, onPage }) {
  const base = `https://steamcommunity.com/profiles/${encodeURIComponent(steamid)}/badges/?l=english`;
  const first = parseBadgesPage(await http.get(`${base}&p=1`, { cookies }));
  const byId = new Map(first.games.map((g) => [g.appid, g]));
  if (onPage) onPage(1, first.pages);
  for (let p = 2; p <= first.pages; p++) {
    await new Promise((r) => setTimeout(r, 900));
    const page = parseBadgesPage(await http.get(`${base}&p=${p}`, { cookies }));
    for (const g of page.games) byId.set(g.appid, g);
    if (onPage) onPage(p, first.pages);
  }
  if (byId.size === 0) throw new http.HttpError('EMPTY', 'Could not read the badges page (session may be invalid)');
  return [...byId.values()];
}

module.exports = { parseBadgesPage, fetchAllBadges };
