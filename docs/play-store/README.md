# Fiche Play Store de DoomName

Fiche en ligne en 4 langues : `fr-FR` (par défaut), `en-US`, `en-GB`, `en-CA`.
Pays : tous sauf Chine, Russie et Biélorussie (règle permanente).

## Visuels

| Fichiers | Emplacement Play Console | Taille |
|---|---|---|
| `doomname-play-banniere.png`, `-banniere-en.png` | Image de présentation | 1024 x 500 |
| `doomname-play-01` à `06` | Téléphone, français | 1080 x 1920 |
| `doomname-play-en-01` à `06-sombre` | Téléphone, anglais | 1080 x 1920 |
| `doomname-play-tab7-*`, `tab7-en-*` | Tablette 7 pouces | 1080 x 1920 |
| `doomname-play-tab10-*`, `tab10-en-*` | Tablette 10 pouces | 1440 x 2560 |

- `en-04-api` est une illustration : l'écran Developer API de l'app 1.1.1 n'existe qu'en français.
- Les captures EN et tablettes viennent de l'export web de l'app, avec des domaines de démonstration.
- Générateurs, hors Git : `docs/captures-store/store/_generateur.py` (téléphone FR) et
  `_generateur-play.py` + `cap.js` (tout le reste). Export préalable :
  `APP_VARIANT=fdroid npx expo export --platform web`, avec `react-native-web` installé.

## Textes

| | Français | Anglais |
|---|---|---|
| Titre (30 max) | DoomName — Alertes domaines | DoomName - Domain Alerts |
| Description courte (80 max) | Nom de domaine pris ? Soyez alerté par notification et e-mail s'il se libère. | Get an alert when a taken domain name becomes available, by push or email. |

Descriptions complètes : `description-fr.txt` et `description-en.txt`.

La description courte ne doit contenir ni « gratuit » ni « free » : la Play Console
prévient que l'app risque alors de ne pas être mise en avant.

Tags : Connectivité réseau, Outils, Productivité, Professionnel, Vie privée et sécurité.
Catégorie : Outils.
