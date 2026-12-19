# Notes de production — nomadshott

Skill : `3d-premium-website-next` (fork 2.0-next), parcours Portfolio.

## Décisions
- 2026-12-17 : parcours produit adapté en portfolio, tout le kit filmé ensemble dans un studio noir.
- 4 appareils : GH6 + Leica 12-60 (Vidéo), D7100 + 50 mm (Photo), iPhone 17 Pro Max sur Osmo Mobile 3 (Mobile),
  MacBook Pro 14" (Montage & graphisme). Écrans éteints, aucun logo ni texte dans les images.
- Noir et blanc sans accent, thème sombre, sans inspiration.
- 2026-12-17, direction retenue : composition B « Monumental » (nom entier NOMADSHOTT en mot géant derrière le kit
  vu du dessus, menu vertical à droite, légende centrée, projets N&B au repos) avec la typographie de A (Schibsted
  Grotesk) et rayon 0 partout. Retour client : « la typo du A fait plus pro », « trop de border radius sur la B ».
- Médias de la page : originaux HD du client, aucune photo générée.
- Maquette de volumes : `work/previz/maquette3d.html` ; l'Osmo déplacé en (330, −330) et tourné à 25° pour ne pas
  masquer le MacBook au plan 5.

## Validation 1 — acceptée le 2026-12-17
Planches : `rendu/validation-1/01-design.png` à `06-devis.png`.
Devis (`plan-devis.json`) : images 30, film 225, total 255 crédits (formule essentielle 142,50) ; marge annoncée de
10 crédits pour refaire une image dont la mesure échoue.

## Journal des crédits
| Job | Quoi | Modèle | Crédits |
|---|---|---|---:|
| b00df511 | K1 maîtresse, essai a (recherche d'images activée) | nano_banana_3 4k | 2 |
| 6fd38abf | K1 maîtresse, essai b | nano_banana_3 4k | 2 |

| 5d4f117e | K1 retouche de b : iPhone orange (demande client) + faux marquages retirés | nano_banana_3 4k | 2 |

| 7171177f | K2 essai a (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 4f29feb6 | K2 essai b (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 2a561a1b | K3 essai a (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 7a885d4f | K3 essai b (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 315dc5d1 | K4 essai a (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 7f715880 | K4 essai b (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 5b27474a | K5 essai a (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 386a930e | K5 essai b (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| 286a1a8a | K6 essai a (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |
| a2672aad | K6 essai b (réf. guide maquette + maîtresse K1) | nano_banana_3 4k | 2 |

Solde Higgsfield : 1 210 → 1 184. Dépensé : 26 / 30 (+ 10 de marge). Les 3 agrandissements prévus sont inutiles : K2 à K4 sont générées en 4k (5440 px), pas recadrées.

## K1 — contrôle à 200 %
- Les deux essais respectent la composition du guide ; 4 appareils, aucun logo ni nom de marque lisible.
- Le téléphone est en portrait dans l'Osmo (guide : paysage) : accepté, c'est l'usage réel pour les formats réseaux.
- Micro-marquages illisibles sur les bagues d'objectifs et les molettes (faux texte), visibles en gros plan ×2,4.
- Accents rouges réels des boîtiers (bande du grip Nikon, repère GH6).
- iPhone 17 Pro Max : orange (demande du client, 2026-12-17).
- K1-c (retouche de b) : décalage 0 px, écart moyen 0,58 niveau hors iPhone ; marquages presque tous retirés, quelques traces illisibles sur la bague du 12-60 et la griffe flash du Nikon.
- Choix proposé : essai b (MacBook plus fidèle avec encoche, 50 mm f/1.8D avec bague de diaphragme, moins de rouge).

## Images clés K0 à K6 — retenues le 2026-12-17
Fidélité du contour à ≤ 2 px (rapport au plafond mesuré sur le guide lui-même ; seuil 0,84) ; échelle optimale.

| Vue | Retenue | ≤ 2 px | Plafond | Rapport | Échelle | Note |
|---|---|---|---|---|---|---|
| K0 | locale (studio éteint depuis K1) | — | — | — | 1,000 | 0 crédit, 1,06 % de l'image allumée |
| K1 | K1-c | — | — | — | décalage 0 px | maîtresse |
| K2 GH6 | a | 88 % | 89 % | 0,99 | 1,004 | b écartée : « 12-60 » et repère rouge sur l'objectif |
| K3 D7100 | a | 83 % | 87 % | 0,95 | 0,996 | b écartée : la GH6 de gauche est restée un bloc lisse de maquette |
| K4 Mobile | a | 91 % | 93 % | 0,98 | 1,000 | |
| K5 MacBook | b | 87 % | 93 % | 0,94 | 1,000 | a écartée : légendes de touches |
| K6 dessus | a | 86 % | 96 % | 0,90 | 1,000 | a et b quasi identiques |

Fichiers : `sources/final/K0.png` à `K6.png` ; planches de contrôle `rendu/keyframes/planche-K2.jpg` à `K6.jpg`.

## Film — validation 2 acceptée le 2026-12-17 (formule complète)
Journal des crédits (vidéo) :

| Job | Plan | Modèle | Crédits |
|---|---|---|---|
| c5451a03 | P1 prise a | kling4_0 1080p 5 s | 18,75 |
| d1dd889d | P1 prise b | kling4_0 1080p 5 s | 18,75 |
| d8714fda | P2 prise a | kling4_0 1080p 5 s | 18,75 |
| 9b269a67 | P2 prise b | kling4_0 1080p 5 s | 18,75 |
| 968b7250 | P3 prise a | kling4_0 1080p 5 s | 18,75 |
| 1323da46 | P3 prise b | kling4_0 1080p 5 s | 18,75 |
| b7d11408 | P4 prise a | kling4_0 1080p 5 s | 18,75 |
| 8a755c64 | P4 prise b | kling4_0 1080p 5 s | 18,75 |
| 602ca711 | P5 prise a | kling4_0 1080p 5 s | 18,75 |
| 017b8cd4 | P5 prise b | kling4_0 1080p 5 s | 18,75 |
| 5fe0a020 | P6 prise a | kling4_0 1080p 5 s | 18,75 |
| d137fbd2 | P6 prise b | kling4_0 1080p 5 s | 18,75 |

Une première prise P2-a a échoué côté serveur avant création (HTTP 520, non facturée) ; relancée.
Solde Higgsfield : 1 184 → 959. Film : 225 / 225. Total projet : 251 crédits (devis 255).

| Plan | Retenue | Raccord début / fin (écart moyen, niveaux sur 255) | Écartée |
|---|---|---|---|
| P1 révélation K0 → K1 | b | 0,19 / 0,92 | a : équivalente |
| P2 vers la GH6 K1 → K2 | a | 0,88 / 0,98 | b : équivalente |
| P3 vers la D7100 K2 → K3 | a | 0,90 / 0,99 | b : équivalente |
| P4 vers l'iPhone K3 → K4 | a | 0,89 / 0,85 | b : objet fantôme en bas à droite (frames 34 à 46) |
| P5 vers le MacBook K4 → K5 | a | 0,72 / 1,03 | b : équivalente |
| P6 vue du dessus K5 → K6 | a | 0,99 / 0,73 | b : équivalente |

Aucune coupure détectée (saut image à image ≤ 3 × la médiane). 1920×1080, 24 i/s, 121 images par plan.
Prises retenues : `sources/film/retenus/P1.mp4` à `P6.mp4` ; aperçu monté : `rendu/film/apercu-film.mp4` (30 s).

## Retours sur le film v1 — 2026-12-18
- « je trouve ça flou » / « rien de net » : au milieu des plans, Kling fait fondre les détails fins (touches du clavier,
  molettes, inscriptions) pendant les grandes orbites. Un agrandissement ne corrige pas une forme fondue.
- Clavier sans lettres : venait du prompt (« no text, no lettering »).
- Détails des appareils différents d'une vue à l'autre : vues générées sans photo de référence du vrai matériel.
- Décisions du client (2026-12-18) :
  - refaire le film en IA, proprement (plans plus courts, références réelles) ;
  - Tailwind pour les prochaines sections (PR à part ; le film garde ses modules CSS) ;
  - MacBook réel : **MacBook Pro 13 pouces M1 avec Touch Bar, gris sidéral, AZERTY** (pas le 14 pouces argent) ;
  - D7100 **avec sa poignée d'alimentation** (MB-D15) + AF Nikkor 50 mm f/1.8D ;
  - iPhone 17 Pro Max orange **à la verticale** dans l'Osmo, écran = son profil Instagram (capture fournie, nettoyée :
    comptes tiers et badge retirés) ;
  - écran du Mac = **écran de montage générique** (viewer + timeline), sans interface ni logo Final Cut ;
  - **logos de marque visibles** sur le matériel (LUMIX, GH6, LEICA, Nikon, DJI) : à contrôler à 200 % sur chaque vue.
- Références : `sources/client/` (GH6 et Osmo = photos officielles, D7100 = photos d'annonce, MacBook = vignette 260 px).

### Plan v2 (préparé le 2026-12-18, aucun crédit dépensé)
- Maquette 3D mise à jour (`work/previz/maquette3d.html`, v1 gardée en `maquette3d-v1.html`).
- Écrans : `work/ecrans/ecran-iphone.png` (profil nettoyé, 1320×2868), `work/ecrans/ecran-mac.png` (remplacé le 2026-12-18 à la demande du client par la capture marketing Final Cut d'Apple, `sources/client/final-cut-apple.png`, écran 502×316 agrandi ; l'écran générique reste dans `tools/ecran_montage.py`). Agrandi en 4K (job 81390bf5, bytedance_image_upscale, 2 crédits) : l'agrandisseur invente du faux texte dans l'interface, donc seules les images (viewer, vignettes) viennent de la version 4K, le texte reste celui d'origine
  (2560×1600, `tools/ecran_montage.py` ; viewer = K1 en attendant une photo HD du client).
- 11 images clés au lieu de 7 : K1, K1b, K2, K2b, K3, K3b, K4, K4b, K5, K5b, K6 (+ K0 noir local).
  Chaque orbite est coupée en deux : la caméra bouge deux fois moins par plan, les détails fondent moins.
  Vues dans `work/v2/vues.json`, guides et masques 2560×1440 dans `work/v2/guides/`, planche `rendu/planche-guides-v2.jpg`.
- 11 plans : P1 révélation 5 s, P2–P11 orbites de 3 s, tous en 4K (Kling 4K : 27 cr. / 3 s, 45 cr. / 5 s).

| Étape | Détail | Crédits |
|---|---|---|
| A. Image maîtresse K1 | 2 essais + 1 retouche (nano_banana_3 4k) | 6 |
| B. 10 autres images clés | 2 essais chacune + réserve de retouches | 50 |
| C. Film | P1 5 s × 2 prises (90) + 10 plans 3 s × 2 prises (540) | 630 |
| **Total** | | **≈ 686** (solde 959, réserve ≈ 270) |

Risques : le texte des écrans et les logos peuvent encore bouger pendant les mouvements ; parade prévue sans crédits :
réincrustation des vraies captures sur les écrans dans la vidéo (suivi des 4 coins), et reprise des plans ratés sur la réserve.

### K1 v2 — 2026-12-18
| Job | Quoi | Modèle | Crédits |
|---|---|---|---|
| 81390bf5 | Agrandissement 4K de l'écran Final Cut | bytedance_image_upscale | 2 |
| 1f93e473 | K1 v2 essai a (guide v2 + 7 réf. produit + 2 écrans) | nano_banana_3 4k | 2 |
| 36cda15d | K1 v2 essai b (mêmes réf.) | nano_banana_3 4k | 2 |
| 71277cea | Retouche de b (badge GH6, « 12-60 », texte du cadre) | nano_banana_3 4k | 2 |
- Essai a écarté : « LEICA » et « 12-60 » sur l'objectif du Nikon. Essai b retenu : Nikon juste (AF NIKKOR, D7100),
  clavier AZERTY lettré, Osmo fidèle, profil Instagram lisible.
- La retouche a dégradé les petits textes (« D710 » sur le GH6) : on n'en garde que le cadre sans texte sous l'écran.
  Badge « GH6 » redessiné en local. Résultat : `sources/keyframes/v2/K1-d.png` (maîtresse v2 proposée).
- Fidélité au guide : médiane 1 px, 67 % du contour à ≤ 2 px, échelle 1,008 (v1 : 88 %). L'écart vient des formes réelles
  des appareils, plus détaillées que les volumes de la maquette ; positions et tailles tenues.
- Leçon : le générateur ne sait pas écrire de façon fiable un texte de moins de ~30 px ; les petits marquages se
  corrigent en local, pas par retouche.

### Images clés v2 K1b–K6 — 2026-12-18
- Premier tour : 20 essais (K3-a refusé à l'envoi, HTTP 520, non facturé, relancé) = 40 crédits.
- Défauts du premier tour : K2b recadré trop large sur les deux essais ; K3b et K4b avec le Lumix au premier plan à la
  place du Nikon (vérifié par une carte en couleurs de la maquette : mode `ids`, rouge GH6, vert D7100, bleu Mac, jaune Osmo).
- Second tour K2b, K3b, K4b avec la carte en couleurs en référence (image 11) : 6 essais = 12 crédits ; fidélité 72–82 %,
  appareils à leur place. À garder pour toutes les prochaines images : la carte en couleurs fixe l'identité des objets.
- Sélection (`sources/final-v2/`) :

| Vue | Essai | Fidélité (≤ 2 px) | Échelle |
|---|---|---|---|
| K1 | d (b corrigée en local) | 67 % | 1,008 |
| K1b | a | 63 % | 0,992 |
| K2 | b | 53 % | 1,004 |
| K2b | a (2e tour) | 74 % | 1,000 |
| K3 | a | 49 % | 1,004 |
| K3b | a (2e tour) | 80 % | 1,000 |
| K4 | b | 74 % | 1,004 |
| K4b | a (2e tour) | 82 % | 1,000 |
| K5 | a | 76 % | 1,000 |
| K5b | a | 60 % | 1,000 |
| K6 | a | 57 % | 1,000 |

- Gros plans contrôlés à 100 % : LUMIX, GH6, LEICA, Nikon, D7100, AF NIKKOR, 1:1.8 D justes ; seul le petit texte autour
  de la lentille du Leica est approximatif (« VAMIO »).
- Crédits étape B : 52 (devis ≈ 50). Total v2 à ce jour : 60. Solde : 899.

### Film v2 — 2026-12-18
- 22 prises Kling 4.0 en 4K (P1 5 s, P2–P11 3 s), toutes réussies : 630 crédits (devis 630). Solde : 269.
- Contrôle : aucune coupure, débuts et fins collés aux images clés (corrélation 0,90–0,97). Nouvelle mesure de netteté au
  fil du plan (`tools/v2_nettete.py`, calibrée sur la v1 : le P4 v1 qui fondait donne 0,48) ; seuil d'alerte 0,6.
- Prises retenues : P1-a, P2-b, P3-a, P4-a, P5-a, P6-b, P7-b, P8-b, P9-a, P10-a, P11-b (`sources/film-v2/retenus/`).
- Défaut restant : P8 (recul depuis l'iPhone qui découvre le Mac), creux 0,44 (prise a 0,33) : écran et clavier du Mac
  « peints » au milieu du plan. Une reprise coûterait 54 crédits (2 × 27).
- Montage (`tools/objet_montage_fondu.py`, fondu 0,25 s) : 32,5 s, 781 images ; maître 19,4 Mo, défilement 23,5 Mo,
  mobile 9,6 Mo (`work/v2/montage/`). Aperçu : `rendu/film-v2/apercu-film-v2.mp4`.
- Reprise de P8 (2026-12-18, demande client) : prises c (effa3b09) et d (0abbc893), prompt renforcé sur l'écran et le clavier,
  54 crédits. Résultat pire à la mesure (creux 0,29 et 0,28 contre 0,44 pour b) et pareil à l'œil ; d a en plus une
  accélération brusque (images 27–34). On garde P8-b : montage inchangé. Solde : 215.
- Cause : le Mac entre dans le champ pendant le mouvement ; Kling redessine son écran très détaillé à chaque image.
  Parade sans crédits : réincruster la vraie capture sur l'écran du Mac dans ce plan (suivi des 4 coins de l'écran).
- Écran du Mac réincrusté dans P8 (sans crédits) : `tools/v2_suivi_ecran.py` suit les 4 coins de l'écran (segmentation +
  continuité depuis la dernière image, homographie sur les 14 premières images où l'écran touche le bord), puis
  `tools/v2_incruste_ecran.py` y plaque l'écran net de K4b (recalé par ECC), fondu d'entrée de 4 images, gain lissé.
  Netteté : creux 0,44 → 0,65, médiane 0,76 → 0,85 ; dernière image plus proche de K4b (1,28 → 1,08).
  Plan retenu : `sources/film-v2/P8-b-ecran.mp4`. Film remonté ; extrait `rendu/film-v2/extrait-P8-corrige.mp4`.
- Retour client « problème avec le trépied » (2026-12-18). Diagnostic : entre 10,5 et 14 s l'Osmo se dédouble. Dans P4-a,
  un second Osmo avec son trépied apparaît à gauche du GH6 ; puis P5 démarre sur K2b, où l'Osmo n'est qu'un bras gris
  sans téléphone planté derrière le Nikon, qui se transforme en Osmo complet à droite. Cause racine : K2b, où l'Osmo
  est mal placé et coupé. Parade gratuite appliquée : P4-b au lieu de P4-a (pas de dédoublement, creux 0,74 contre 0,77).
  Reste la transformation au début de P5 (≈13–13,8 s). Vraie correction : refaire K2b (Osmo complet, à droite du Nikon
  comme dans K3), puis P4 et P5, pour environ 112 crédits.
- Retour client « c'est partout dans la vidéo » : le trépied de l'Osmo est faux dans presque toutes les images clés.
  Le vrai trépied de l'Osmo Mobile 3 est bas, avec trois pieds larges et plats, et la poignée posée directement dessus
  (`sources/client/osmo-mobile-3.png`). Dans le film, ce sont trois tiges fines et hautes de trépied photo (K1–K3) ; dans
  K3b, K4b et K5, la poignée devient un long tube lisse, sans boutons, posé sur des tiges. Cause : notre maquette 3D, qui
  modélisait le trépied par trois cylindres de 4 mm de rayon montant à 56 mm, et la poignée par un cylindre lisse.
  Les guides et la carte d'identité ont transmis cette forme. À corriger dans la maquette avant toute régénération.
  Coût d'une reprise complète : ≈ 25 crédits d'images + 315 crédits de film en une prise par plan (630 en deux) ;
  solde 215, insuffisant.
- Correction du trépied (2026-12-18, client : « tout, 1 prise ») :
  - Maquette : trépied DJI bas, trois pieds plats de 24 mm, moyeu de 34 mm ; vraie poignée avec son panneau
    (joystick, bouton rouge) ; gris de l'Osmo éclairci. Guides et cartes d'identité refaits (anciens dans
    `work/v2/old/guides-trepied-fin/`). K2b recadré (lacet 9°, distance 950) pour que l'Osmo, entier, soit à droite du
    Nikon.
  - Contrôle en pleine résolution : K1, K1b, K2 et K4 ont déjà le bon trépied (pieds larges et plats) et sont gardés.
    Faux : K2b, K3, K3b, K4b, K5, K5b et K6.
  - Méthode : retouche nano_banana_3 de l'Osmo seul (`work/v2/osmo_edit.sh`), puis recollage local du seul bas de
    l'Osmo et de son reflet (`tools/v2_recolle_osmo.py`), pour ne rien perdre du reste (textes, écrans). K2b est
    régénéré entièrement. Essai K1 (8ade3ee6, 2 crédits) : bras modifié et écrans abîmés, d'où le recollage local.
  - Résultat (14 crédits : K2b-c c111e449 ; retouches K3 82888b81, K3b 9290856a, K4b a7b477f9, K5 56929545,
    K5b f92ec344, K6 33217e71) : K2b-c adopté ; K3b, K4b, K5, K5b et K6 recollés (bas de l'Osmo seulement) ;
    K3 déjà correct, gardé. Anciennes versions dans `sources/final-v2/old-trepied/`. Planche :
    `rendu/keyframes-v2/planche-trepied-corrige.jpg`. Solde : 199.
  - Film : P1–P3 gardés (K0, K1, K1b et K2 justes). P4–P11 à refaire, une prise chacun (`work/v2/film_trepied.sh`,
    216 crédits). Prompts des plans : trépied décrit, « l'Osmo ne se dédouble jamais ». Il manque 17 crédits, plus une marge pour
    les reprises : recharge nécessaire.
  - Film (client : « 7 en 4K, garder P11 ») : P4–P10 refaits en 4K, une prise « t » chacun, 189 crédits
    (P4 f47d5d75, P5 79f0a5af, P6 d7a1ee3d, P7 54c72004, P8 1edb17d5, P9 d5cc6a6d, P10 9f45d8b3). P7 et P8 ont perdu
    la connexion côté client mais ont abouti : récupérés via `higgsfield generate list/get/wait`. Solde : 10.
  - Contrôle : raccords 0,91–0,97, aucun saut. L'Osmo est unique et le trépied juste partout. Creux de netteté : P4 0,36
    (le GH6 fond un peu), P6 0,29 (« Nikon » brouillé au milieu du plan, comme l'ancien P6), P7 0,51, P8 0,37 → 0,56 après
    réincrustation de l'écran du Mac (`work/v2/p8t_coins.json`). Plus de crédits pour reprendre ces plans.
  - P11 : ancienne prise gardée (ancien trépied, petit en vue de dessus). Anciens plans retenus :
    `sources/film-v2/retenus/old-trepied/`.
  - Montage : 32,5 s, 781 images ; maître 18,9 Mo, défilement 22,6 Mo, mobile 9,3 Mo. Aperçu :
    `rendu/film-v2/apercu-film-v2.mp4`.

## Sections de la page — 2026-12-19
- Tailwind CSS v4 installé (PR #4) ; le film garde ses modules CSS, rendu identique mesuré (47 éléments).
- Premières sections sans média (PR #5) : Matériel & logiciels, appel au contact, pied de page.
- À confirmer avec le client : délai de réponse (48 h affiché), ville affichée (Biarritz), marques du 100-300 mm et du
  10 mm, e-mail public, mentions légales.
- En attente de ses médias (originaux HD, aucune image générée) : 4 photos « Sur la route » avec leurs EXIF, le
  showreel, 6 à 9 projets (photos ou vidéo, client, année, rôle) ; les 4 chiffres de la transition de fin.
- 2026-12-19, plan de l'accueil élargi (choix du client) : Sur la route, Showreel, Projets (+ /projets/[slug]),
  Graphisme, Avant / après, Prestations, Méthode, Clients & avis, Instagram, Matériel, FAQ, Contact (PR #6 à #9).
- Brouillons à confirmer : offres, livrables et délais des prestations (7 j, 2-3 sem., 72 h, 2 sem.), les 4 étapes de la
  méthode, les 6 réponses de la FAQ (déplacements, droits, formats, acompte 30 %, retouches), les phrases des scènes.
- Jamais inventés : clients, avis, chiffres clés ; leurs emplacements restent « à fournir ».

## Photos du client — 2026-12-19

- 41 photos reprises de son site actuel (nomadshot.fr/work, galeries Événements, Sports, Portrait, Paysages, Divers),
  à sa demande, redimensionnées (2 400 px au plus pour les scènes plein écran, 1 600 pour les projets, 900 pour
  Instagram), métadonnées retirées, dans `public/photos/` (`route/`, `projets/`, `instagram/`).
- Sur la route : Bardenas (Partir), rocher de la Vierge (Repérer), grosse vague (Tourner), course hippique (Livrer).
- Projets : six séries photo tirées des galeries (Grosse houle, Courses hippiques, Maroc, Mariage, Montagne,
  Côte basque). À confirmer : titres, phrases, clients, années, rôles ; vraies vidéos pour les projets vidéo.
- Instagram : neuf photos du site en attendant le choix des vraies publications.
- Écartées : les photos de rugby (US Dax) qui portent le filigrane « @mypic_s », dont l'auteur est à confirmer.
- Toujours à fournir : Graphisme (aucun travail graphique sur le site actuel), Avant / après (photo brute et
  retouchée), réglages de prise de vue (EXIF retirés par l'hébergeur du site actuel).

## Back-office Sanity — 2026-12-19

- Studio sur `/studio` (Sanity 7, en français) : page d'accueil (sections à ajouter, supprimer, réordonner : Vidéo,
  Galerie, Texte, Projets, Sur la route, Graphisme, Avant / après, Prestations, Méthode, Clients et avis, Instagram,
  Matériel, Questions, Appel au contact), projets, réglages (e-mail, Instagram, ville, délai de réponse).
- Vidéos : liens Vimeo ou YouTube, lecteur chargé seulement au clic (choix du 2026-12-19).
- Sans `NEXT_PUBLIC_SANITY_PROJECT_ID`, le site garde le contenu écrit dans le code.
- Mise en route :
  1. Créer le projet sur sanity.io/manage (offre gratuite), noter son identifiant.
  2. `.env.local` : `NEXT_PUBLIC_SANITY_PROJECT_ID=<id>` (et `NEXT_PUBLIC_SANITY_DATASET=production`).
  3. sanity.io/manage > API > CORS origins : ajouter `http://localhost:3000` (avec « Allow credentials »), puis
     l'adresse du site en ligne.
  4. `npx sanity login`, puis `npm run cms:import` (`-- --dry` pour un aperçu) : copie le contenu et les 42 photos.
  5. En ligne : webhook sanity.io/manage > API > Webhooks vers `https://<site>/api/revalidate`, déclenché à la
     création, la mise à jour et la suppression, avec un secret recopié dans `SANITY_REVALIDATE_SECRET`.
  6. Inviter le client comme « Editor » dans le projet Sanity.
- Graphisme et Avant / après sont importés sans image : le studio les signale jusqu'à ce qu'il en ajoute.
