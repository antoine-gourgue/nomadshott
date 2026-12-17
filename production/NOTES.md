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
