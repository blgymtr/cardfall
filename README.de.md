<p align="center"><img src="build/icon.png" width="96" height="96" alt="Cardfall"></p>

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · **Deutsch** · [Türkçe](README.tr.md) · [Italiano](README.it.md)

<div align="center">

# Cardfall

**Ein ruhiger, sicherer Steam-Sammelkarten-Idler für Windows.**
Mit QR-Code anmelden, Spiele „laufen“ lassen, Karten fallen sehen.

[![CI](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml/badge.svg)](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/blgymtr/cardfall)](https://github.com/blgymtr/cardfall/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-green.svg)](LICENSE)

<img src="docs/screenshots/app-dark.png" alt="Cardfall-Hauptfenster (Demodaten)" width="860">

<sub>Die Screenshots zeigen eingebaute Demodaten (englische Oberfläche).</sub>

</div>

## Warum es das gibt

Steam-Sammelkarten fallen nur, solange ein Spiel läuft, und ein Spiel braucht meist ein paar Stunden Spielzeit bis zur ersten Karte. Wer Karten aus einer großen Bibliothek sammeln will, muss daher viele Spiele lange „im Spiel“ halten. Ein Werkzeug dafür braucht Zugriff auf eine Steam-Sitzung, deshalb ist die wichtigste Frage, wie diese Sitzung angemeldet und gespeichert wird. Cardfall ist eine kleine, ruhige Umsetzung der Idee: Anmeldung per QR-Code statt Passwort, der Sitzungsschlüssel liegt in einem verschlüsselten Tresor, und es zeigt klar, was läuft und was gefallen ist.

## Wofür es gut ist

- **Spieler mit großen Bibliotheken**, die Sammelkarten wollen, ohne jedes Spiel von Hand zu starten.
- **Alle, denen Kontosicherheit wichtig ist:** QR-Anmeldung, verschlüsselter Tresor, Auto-Sperre und keine Telemetrie.
- **Alle, die Zahlen mögen:** Kartenverlauf, 14-Tage-Diagramm, Top-Spiele und geschätzter Marktwert.
- **Rechner, die an bleiben:** Start mit Windows, Tray-Modus und automatische Aktualisierung der Abzeichen.
- **Nicht-Englischsprachige:** die Oberfläche gibt es in sechs Sprachen.
- **Entwickler**, die sehen wollen, wie eine gehärtete Electron-App aufgebaut ist (isolierte Oberfläche, strenge CSP, Netzwerk-Allowlist).

## Screenshots

![Anmeldebildschirm mit QR-Code](docs/screenshots/login.png)

*QR-Anmeldung: den Code mit der Steam-App auf dem Handy scannen und bestätigen; das Passwort wird nie in Cardfall eingegeben.*

![Statistikfenster mit 14-Tage-Diagramm](docs/screenshots/stats.png)

*Das Statistikfenster: gefallene Karten, Laufzeit, ein 14-Tage-Diagramm und die Spiele mit den meisten Karten.*

![Dialog mit Spielinfos](docs/screenshots/gameinfo.png)

*Ein Klick auf ein Spiel zeigt seine Details und erlaubt, es sofort zu starten oder aus der Warteschlange auszublenden.*

<sub>Alle Screenshots verwenden die eingebauten Demodaten und erfundene Spiele.</sub>

## Wie es sich verbessern ließe

Ideen für die Zukunft, keine Versprechen und kein Zeitplan:

- **Weitere Plattformen:** der Tresor nutzt Windows DPAPI und es wird nur ein Windows-Installer gebaut; der Systemschlüsselbund unter macOS und Linux würde weitere Builds ermöglichen.
- **Signierte Releases:** ein signierter Installer würde die SmartScreen-Warnung beim ersten Start vermeiden.
- **UI- und End-to-End-Tests:** die Unit-Tests decken Tresor, Speicher, Engine, Abzeichen, Preise und Übersetzungen ab; Oberfläche und Steam-Anmeldung werden überwiegend von Hand im Demomodus geprüft.
- **Statistik-Export:** Kartenverlauf und Statistiken als CSV oder JSON für eigene Auswertungen speichern.
- **Benachrichtigungen:** eine optionale, rein lokale Desktop-Benachrichtigung, wenn eine Karte fällt.
- **Barrierefreiheit:** eine Durchsicht von Tastaturbedienung, Screenreader-Beschriftungen und Kontrast, da die Oberfläche heute nur wenige ARIA-Attribute hat.
- **Mehr Sprachen:** die Übersetzungen liegen in zwei Dateien, eine weitere Sprache bedeutet vor allem eine zusätzliche Textspalte.

## Download

Lade den Installer aus dem [neuesten Release](https://github.com/blgymtr/cardfall/releases/latest) herunter
(`Cardfall-Setup-<Version>.exe`, Windows 10/11, 64 Bit). Der Installer ist **nicht code-signiert**, deshalb kann
Windows SmartScreen beim ersten Start warnen („Weitere Informationen“ → „Trotzdem ausführen“). Die SHA-256-Prüfsumme steht im Release.

## Funktionen

- **Anmeldung per QR-Code.** Dein Steam-Passwort wird in Cardfall nie eingegeben oder gespeichert.
- **Smarter Betrieb.** Spiele unter 2 Stunden laufen gemeinsam (bis zu 32), danach nacheinander. Alternativ feste 1 bis 32 Spiele.
- **Hängende Spiele werden zurückgestuft.** Ein Spiel über 2 Stunden, das keine Karten mehr liefert, rutscht nach einer wählbaren Zeit ans Ende der Warteschlange.
- **Volle Kontrolle.** Pausieren, nächstes Spiel wählen, ein bestimmtes Spiel sofort starten, Spiele ausblenden.
- **Spielinfos, die aktuell bleiben.** Jedes Spiel zeigt sein Bild, mit Ersatz über das aktuelle Store-Bild, wenn die klassische Adresse fehlt. Ein Klick zeigt Beschreibung, Genres, Entwickler und Erscheinungsdatum. Bilder und Infos werden zwischengespeichert und alle 7 Tage im Hintergrund aktualisiert.
- **Live-Zahlen und Statistiken.** Laufzeit (Sitzung und gesamt), verbleibende Karten, Warteschlange, gefallene Karten, gestartete Spiele, Spiele mit und ohne Drops, 14-Tage-Diagramm, Top-Spiele, letzte Drops und ein geschätzter Wert vom Steam-Marktplatz (netto nach Steam-Gebühr).
- **Aktualisieren-Knopf** und automatische Aktualisierung, die Abzeichen neu liest und neue Drops zählt.
- **Verträgt sich mit Steam.** Startest du anderswo ein Spiel auf deinem Konto, wartet Cardfall und macht danach weiter.
- **Mit Windows starten** (versteckt, wartet auf deine Passphrase) und **Infobereich-Modus**: Schließt du das Fenster im Betrieb, läuft Cardfall weiter und sperrt die Oberfläche.
- **Sechs Sprachen**: English, Deutsch, Türkçe, Italiano, Français, Español. Helles und dunkles Design.
- **Daten- & Datenschutz-Werkzeuge.** Aktuelle Sitzung ansehen, Aktivitätsprotokoll leeren, Drop-Verlauf löschen, Cache leeren, Statistiken zurücksetzen, abmelden, vollständig abmelden (löscht alle Kontodaten) oder alles löschen. Beim Löschen werden die Dateien zuerst mit Zufallsdaten überschrieben.

## Sicherheit

| Maßnahme | Details |
|---|---|
| Kein Passwort, QR statt Eingabe | Dein Steam-Passwort gelangt nie in die App |
| Verschlüsselter Tresor | Der Steam-Erneuerungsschlüssel wird mit AES-256-GCM verschlüsselt (Schlüssel aus deiner Passphrase per scrypt, N=2^17) und zusätzlich mit Windows DPAPI geschützt. Ältere Tresore werden automatisch aufgewertet |
| Passphrase-Regeln | Mindestens 10 Zeichen, gebräuchliche und triviale Passphrasen werden abgelehnt |
| Versuchslimit | Wartezeit ab dem 2. Fehlversuch, nach 10 wird der Tresor gelöscht. Der Zähler liegt in der Tresordatei |
| Automatische Sperre | Bei Inaktivität, Windows-Sperre, Ruhezustand, optional beim Minimieren und beim Ausblenden in den Infobereich. Der Betrieb läuft gesperrt weiter |
| Schlüssel verlassen den Speicher | Beim Sperren wird der Schlüssel gelöscht und beim Entsperren neu abgeleitet |
| Nichts sichtbar im gesperrten Zustand | Die gesperrte Oberfläche bekommt weder Spielliste noch Kontodaten |
| Versiegelte lokale Daten | Einstellungen, Statistiken und Verlauf sind mit Windows DPAPI verschlüsselt |
| Isolierte Oberfläche | `contextIsolation`, Sandbox, kein Node, strenge CSP mit `connect-src 'none'` und Trusted Types, die Oberfläche hat keinen Internetzugriff |
| Schmale, begrenzte IPC | Nur validierte Aufrufe von der eigenen Seite der App, höchstens 50 pro Sekunde |
| Netzwerk-Allowlist | Nur `steamcommunity.com`, `store.steampowered.com`, `api.steampowered.com` und das Steam-Bild-CDN über HTTPS, TLS-Prüfung erzwungen |
| Gehärtetes Electron | `RunAsNode` und `--inspect` aus, nur Laden aus asar, asar-Integritätsprüfung, keine Berechtigungen, keine Webviews |
| Optionale Aufnahmesperre | Das Fenster kann vor Screenshots und Bildschirmfreigabe verborgen werden |
| Endgültiges Löschen | Dateien werden vor dem Entfernen mit Zufallsdaten überschrieben |
| Lieferkette | Abhängigkeiten geprüft (0 bekannte Schwachstellen in Produktion), Dependabot, Release-Builds mit Herkunftsnachweis |
| Privat | Keine Telemetrie, keine Werbung, keine Update-Pings, keine offenen Ports |

Bedrohungsmodell und Meldeweg stehen in der [Sicherheitsrichtlinie](SECURITY.md) (englisch).

## Erste Schritte

1. Cardfall installieren und starten.
2. Eine Passphrase wählen. Sie schützt deine gespeicherte Steam-Sitzung auf diesem Computer.
3. In der Steam-App auf dem Handy **Steam Guard** öffnen, den von Cardfall angezeigten QR-Code scannen und bestätigen.
4. Cardfall liest deine Abzeichen und beginnt. Fertig.

<details>
<summary>Weitere Screenshots</summary>

<img src="docs/screenshots/app-light.png" alt="Helles Design" width="720">
<img src="docs/screenshots/stats.png" alt="Statistiken" width="720">
<img src="docs/screenshots/gameinfo.png" alt="Spielinfo" width="720">
<img src="docs/screenshots/login.png" alt="QR-Anmeldung" width="720">
<img src="docs/screenshots/settings.png" alt="Einstellungen" width="720">

</details>

## Gut zu wissen

- Steam vergibt erst nach etwa **2 Stunden** Spielzeit Karten für ein Spiel. Neue Spiele fangen daher später an zu droppen.
- Drops sind zufällig und werden von Steam bestimmt. Cardfall hält deine Spiele „im Spiel“, es steuert nicht, wann eine Karte erscheint.
- Startest du ein Spiel am selben PC, fragt Steam, ob die andere Sitzung beendet werden soll. Cardfall erkennt das und wartet.
- Geschätzte Werte stammen aus aktuellen Angeboten des Steam-Marktplatzes und sind nur ein grober Anhalt. Preise werden langsam geladen, weil der Marktplatz Anfragen begrenzt.
- Deine Daten liegen in `%APPDATA%\Cardfall`. **Einstellungen → Daten & Datenschutz** verwaltet und löscht sie.
- Das Überschreiben vor dem Löschen ist ein Best-Effort: Auf SSDs kann der Verschleißausgleich alte Blöcke behalten. Der Steam-Schlüssel liegt ohnehin immer verschlüsselt vor.

## Haftungsausschluss

Cardfall ist ein unabhängiges Hobbyprojekt. Es steht in keiner Verbindung zu Valve Corporation und wird von Valve weder unterstützt noch gesponsert.
Steam und das Steam-Logo sind Marken der Valve Corporation. Das „Idlen“ von Spielen zum Sammeln von Sammelkarten ist weit verbreitet,
du nutzt die Software aber auf eigenes Risiko und bist selbst für die Einhaltung des Steam-Abonnentenvertrags verantwortlich.

## Entwicklung

```bash
npm install        # ggf. zusätzlich: node node_modules/electron/install.js
npm run demo       # Oberfläche mit Fake-Daten öffnen, ohne Steam-Verbindung
npm test           # Unit-Tests
npm run dist       # release/Cardfall-Setup-<Version>.exe bauen
```

Aufbau: `src/main` (Tresor, Steam-Sitzung, Engine, Sicherheit), `src/preload` (IPC-Brücke),
`src/renderer` (Oberfläche; Übersetzungen in `i18n.js` und `i18n-more.js`). Eine neue Sprache entsteht durch eine weitere Spalte dort;
ein Test prüft, dass jeder Schlüssel in jeder Sprache mit denselben Platzhaltern existiert.
Issues und Pull Requests sind willkommen.

## Lizenz

[MIT](LICENSE) © 2026 blgymtr
