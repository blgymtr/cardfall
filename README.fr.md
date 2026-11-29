<p align="center"><img src="build/icon.png" width="96" height="96" alt="Cardfall"></p>

[English](README.md) · **Français** · [Español](README.es.md) · [Deutsch](README.de.md) · [Türkçe](README.tr.md) · [Italiano](README.it.md)

<div align="center">

# Cardfall

**Un idler de cartes à collectionner Steam, calme et sûr, pour Windows.**
Connectez-vous avec un code QR, laissez vos jeux « tourner » et regardez les cartes tomber.

[![CI](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml/badge.svg)](https://github.com/blgymtr/cardfall/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/blgymtr/cardfall)](https://github.com/blgymtr/cardfall/releases/latest)
[![Licence : MIT](https://img.shields.io/badge/licence-MIT-green.svg)](LICENSE)

<img src="docs/screenshots/app-dark.png" alt="Fenêtre principale de Cardfall (données de démonstration)" width="860">

<sub>Les captures d'écran utilisent des données de démonstration intégrées.</sub>

</div>

## Pourquoi ce projet

Les cartes à échanger Steam ne tombent que pendant qu'un jeu est lancé, et un jeu demande en général quelques heures de jeu avant la première carte. Pour collecter les cartes d'une grande bibliothèque, il faut donc garder de nombreux jeux « en cours » pendant longtemps. Un outil qui fait cela a besoin d'une session Steam ; la vraie question est donc comment cette session est ouverte et stockée. Cardfall en propose une version simple et calme : connexion par QR code au lieu d'un mot de passe, clé de session dans un coffre chiffré, et un affichage clair de ce qui tourne et de ce qui est tombé.

## À quoi ça sert

- **Les joueurs à grande bibliothèque** qui veulent leurs cartes sans lancer chaque jeu à la main.
- **Ceux qui tiennent à la sécurité du compte :** connexion par QR code, coffre chiffré, verrouillage automatique et aucune télémétrie.
- **Ceux qui aiment les chiffres :** historique des cartes, graphique sur 14 jours, meilleurs jeux et valeur estimée sur le marché.
- **Les machines toujours allumées :** démarrage avec Windows, mode zone de notification et actualisation automatique des badges.
- **Les non-anglophones :** l'interface existe en six langues.
- **Les développeurs** curieux de voir comment est construite une application Electron durcie (interface isolée, CSP stricte, réseau en liste blanche).

## Captures d'écran

![Écran de connexion par QR code](docs/screenshots/login.png)

*Connexion par QR code : scannez le code avec l'application Steam du téléphone et validez ; le mot de passe n'est jamais saisi dans Cardfall.*

![Fenêtre de statistiques avec un graphique sur 14 jours](docs/screenshots/stats.png)

*La fenêtre de statistiques : cartes tombées, temps d'exécution, graphique sur 14 jours et jeux ayant donné le plus de cartes.*

![Fenêtre d'infos sur un jeu](docs/screenshots/gameinfo.png)

*Un clic sur un jeu affiche ses détails et permet de le lancer tout de suite ou de le masquer de la file.*

<sub>Toutes les captures utilisent les données de démonstration intégrées et des jeux fictifs.</sub>

## Comment l'améliorer

Pistes pour la suite, sans promesse ni calendrier :

- **Autres plateformes :** le coffre s'appuie sur Windows DPAPI et seul un installeur Windows est produit ; utiliser le trousseau du système sous macOS et Linux ouvrirait la voie à d'autres versions.
- **Versions signées :** signer l'installeur supprimerait l'avertissement SmartScreen au premier lancement.
- **Tests d'interface et de bout en bout :** les tests unitaires couvrent le coffre, le stockage, le moteur, les badges, les prix et les traductions ; l'interface et la connexion Steam sont surtout vérifiées à la main via le mode démo.
- **Export des statistiques :** enregistrer l'historique des cartes et les statistiques en CSV ou JSON pour vos propres analyses.
- **Notifications :** une notification de bureau facultative, purement locale, quand une carte tombe.
- **Accessibilité :** un passage en revue de la navigation au clavier, des étiquettes pour lecteurs d'écran et des contrastes, car l'interface n'a aujourd'hui que quelques attributs ARIA.
- **Plus de langues :** les traductions tiennent dans deux fichiers ; ajouter une langue revient surtout à fournir une colonne de texte de plus.

## Téléchargement

Téléchargez l'installateur depuis la [dernière version](https://github.com/blgymtr/cardfall/releases/latest)
(`Cardfall-Setup-<version>.exe`, Windows 10/11, 64 bits). L'installateur **n'est pas signé numériquement**, donc Windows SmartScreen
peut vous avertir au premier lancement (Informations complémentaires → Exécuter quand même). Si vous le souhaitez, comparez la somme SHA-256 indiquée dans la release.

## Fonctions

- **Connexion par QR.** Votre mot de passe Steam n'est jamais saisi ni enregistré par Cardfall.
- **Idling intelligent.** Les jeux de moins de 2 heures tournent ensemble (jusqu'à 32), puis un par un. Un nombre fixe de 1 à 32 jeux est aussi possible.
- **Les jeux bloqués sont rétrogradés.** Un jeu de plus de 2 heures qui ne fait plus tomber de cartes passe en fin de file après un délai de votre choix.
- **Contrôle total.** Pause et reprise, passage au jeu suivant, lancement immédiat d'un jeu précis, masquage de jeux de la file.
- **Infos de jeu toujours à jour.** Chaque jeu affiche son illustration, avec un repli sur l'image actuelle de la boutique quand l'URL classique manque. Cliquez sur un jeu pour sa description, ses genres, son développeur et sa date de sortie. Images et infos sont mises en cache et actualisées en arrière-plan tous les 7 jours.
- **Chiffres et statistiques en direct.** Temps de fonctionnement (session et total), cartes restantes, taille de la file, cartes tombées, jeux lancés, jeux avec et sans cartes, un graphique sur 14 jours, les meilleurs jeux, les dernières cartes et une valeur estimée d'après le Marché Steam (nette de la commission de Steam).
- **Bouton d'actualisation** et actualisation automatique qui relit vos badges et compte les nouvelles cartes.
- **Bon voisin de Steam.** Si vous lancez un jeu ailleurs sur votre compte, Cardfall attend et reprend quand il est libre.
- **Démarrage avec Windows** (masqué, attend votre phrase secrète) et **mode zone de notification** : fermer la fenêtre pendant l'idling le laisse tourner et verrouille l'interface.
- **Six langues** : English, Deutsch, Türkçe, Italiano, Français, Español. Thème clair et sombre.
- **Outils de données et de confidentialité.** Voir la session en cours, effacer le journal d'activité, supprimer l'historique des cartes, vider le cache, réinitialiser les statistiques, se déconnecter, se déconnecter complètement (supprime toutes les données du compte) ou tout supprimer. Les suppressions écrasent d'abord les fichiers avec des données aléatoires.

## Sécurité

| Mesure | Détails |
|---|---|
| Pas de mot de passe, un QR à la place | Votre mot de passe Steam n'entre jamais dans l'application |
| Coffre chiffré | La clé de renouvellement Steam est chiffrée en AES-256-GCM avec une clé dérivée de votre phrase secrète (scrypt, N=2^17) et enveloppée avec Windows DPAPI. Les anciens coffres sont mis à niveau automatiquement |
| Politique de phrase secrète | Au moins 10 caractères ; les phrases courantes et triviales sont refusées |
| Limite d'essais | Délai croissant dès le 2e essai raté, le coffre est supprimé après 10. Le compteur vit dans le fichier du coffre |
| Verrouillage automatique | À l'inactivité, au verrouillage de Windows, à la mise en veille, en option à la réduction et au masquage dans la zone de notification. L'idling continue pendant le verrouillage |
| Les clés quittent la mémoire au verrouillage | La clé de chiffrement est effacée au verrouillage et dérivée à nouveau au déverrouillage |
| Rien ne fuit pendant le verrouillage | L'interface verrouillée ne reçoit ni liste de jeux ni données de compte |
| Données locales scellées | Les réglages, statistiques et historique sont chiffrés avec Windows DPAPI |
| Interface isolée | `contextIsolation`, bac à sable, pas de Node, CSP stricte avec `connect-src 'none'` et Trusted Types, l'interface ne peut pas atteindre Internet |
| IPC étroite et limitée en débit | Seuls les appels validés venant de la propre page de l'application sont acceptés, 50 par seconde au maximum |
| Liste d'autorisation réseau | Uniquement `steamcommunity.com`, `store.steampowered.com`, `api.steampowered.com` et le CDN d'images de Steam en HTTPS, avec vérification TLS forcée |
| Electron durci | `RunAsNode` et `--inspect` désactivés, chargement depuis asar uniquement, contrôle d'intégrité d'asar, aucune permission, aucune webview |
| Blocage optionnel de la capture d'écran | La fenêtre peut être masquée des captures d'écran et du partage d'écran |
| Suppression définitive | Les fichiers sont écrasés avec des données aléatoires avant d'être supprimés |
| Chaîne d'approvisionnement | Dépendances auditées (0 vulnérabilité connue en production), Dependabot, builds de release avec attestation de provenance |
| Privé | Pas de télémétrie, pas de publicité, pas de vérification de mise à jour, aucun port ouvert |

Lisez la [politique de sécurité](SECURITY.md) pour le modèle de menaces et la façon de signaler un problème.

## Pour commencer

1. Installez et lancez Cardfall.
2. Choisissez une phrase secrète. Elle protège votre session Steam enregistrée sur cet ordinateur.
3. Dans l'application Steam de votre téléphone, ouvrez **Steam Guard**, scannez le code QR affiché par Cardfall, puis validez.
4. Cardfall lit vos badges et démarre l'idling. C'est tout.

<details>
<summary>Plus de captures d'écran</summary>

<img src="docs/screenshots/app-light.png" alt="Thème clair" width="720">
<img src="docs/screenshots/stats.png" alt="Statistiques" width="720">
<img src="docs/screenshots/gameinfo.png" alt="Infos du jeu" width="720">
<img src="docs/screenshots/login.png" alt="Connexion par QR" width="720">
<img src="docs/screenshots/settings.png" alt="Réglages" width="720">

</details>

## À savoir

- Steam ne donne pas de cartes pour un jeu avant environ **2 heures** de temps de jeu. Les nouveaux jeux commencent donc à en donner plus tard.
- Les cartes tombent au hasard et c'est Steam qui décide. Cardfall maintient vos jeux « en cours », il ne contrôle pas le moment où une carte apparaît.
- Si vous lancez un jeu sur le même PC, Steam demande d'arrêter l'autre session. Cardfall le détecte et attend.
- Les valeurs estimées proviennent des annonces actuelles du Marché Steam et ne sont qu'un ordre de grandeur. Les prix sont récupérés lentement car le Marché limite le débit des requêtes.
- Vos données se trouvent dans `%APPDATA%\Cardfall`. **Réglages → Données et confidentialité** permet de les gérer et de les supprimer.
- Écraser avant de supprimer est un effort au mieux : sur les SSD, le nivellement d'usure peut conserver d'anciens blocs. La clé Steam est de toute façon toujours stockée chiffrée.

## Avertissement

Cardfall est un projet amateur indépendant. Il n'est ni affilié à Valve Corporation, ni approuvé ou parrainé par elle.
Steam et le logo Steam sont des marques de Valve Corporation. Faire tourner des jeux pour collecter des cartes à collectionner est une pratique courante,
mais vous utilisez ce logiciel à vos propres risques et vous êtes responsable du respect de l'Accord de souscription Steam.

## Développement

```bash
npm install        # electron's postinstall may need: node node_modules/electron/install.js
npm run demo       # open the UI with fake data, no Steam connection
npm test           # unit tests
npm run dist       # build release/Cardfall-Setup-<version>.exe
```

Organisation du code : `src/main` (coffre, session Steam, moteur d'idling, sécurité), `src/preload` (pont IPC),
`src/renderer` (interface ; les traductions sont dans `i18n.js` et `i18n-more.js`). Ajouter une langue revient à y ajouter une colonne ;
un test vérifie que chaque clé existe dans toutes les langues avec les mêmes paramètres substituables.
Les issues et pull requests sont les bienvenues.

## Licence

[MIT](LICENSE) © 2026 blgymtr
