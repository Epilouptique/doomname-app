# DoomName — Application Android

Application mobile officielle de [DoomName](https://www.doomname.com), service de surveillance de noms de domaine.

Disponible sur le **Google Play Store** (test interne / test ouvert).

Un variant **F-Droid** (sans dépendance Google Play Services / Firebase —
connexion Google et notifications push désactivées, tout le reste identique)
est prêt côté code et en cours de soumission au dépôt F-Droid ; voir
[`FDROID.md`](./FDROID.md) pour le détail et l'état d'avancement.

## Fonctionnalités

- **Vérification de disponibilité** d'un domaine avec suggestions dynamiques d'extensions courantes (.com, .io, .studio…) pendant la saisie
- **Mes alertes** : gestion des domaines surveillés (filtres Tous / Actifs / Désactivés, recherche, pagination 20/page), avec ajout direct depuis l'écran d'accueil
- **Connexion par magic link** (pas de mot de passe) — le lien reçu par e-mail ouvre automatiquement l'application via deep link (`doomname://`)
- **Paramètres** : préférences d'alertes (e-mail / période de grâce), accès à la documentation API, CGU/CGV, suppression de compte (RGPD)
- Thème clair/sombre automatique selon le système
- **iPhone, iPad et Mac Apple Silicon** : liste en deux colonnes sur grand écran, rotation et Split View sur iPad (voir [iPad et Mac](#ipad-et-mac))

## Accessibilité

Chaque règle ci-dessous conditionne une déclaration sur l'App Store (App Store
Connect → Accessibilité de l'app). La revérifier avant toute évolution d'écran.

- **VoiceOver / TalkBack / Contrôle vocal** : tout bouton-icône porte un `accessibilityLabel` (clés `a11y.*` des traductions). Le swipe des alertes est doublé par des actions personnalisées (Activer/Désactiver, Supprimer). Les résultats et erreurs sont annoncés via `useAnnounce` (`lib/a11y.ts`).
- **Texte agrandi** : pas de `height` fixe autour d'un texte (utiliser `minHeight`) ; les modales défilent.
- **Contraste** : `useColors` bascule sur la palette `HighContrast` (`constants/theme.ts`, texte ≥ 4,5:1, contours ≥ 3:1) quand « Augmenter le contraste » est actif. Texte posé sur `accent`, `success` ou `danger` : couleur `onFill`.
- **Sans la couleur seule** : l'état d'une alerte et le filtre actif se lisent aussi par l'icône ou le style du texte.
- **Animations réduites** : transitions en fondu ; Reanimated suit déjà le réglage système.

## Stack

- [Expo](https://expo.dev) SDK 54 / React Native 0.81.5
- [Expo Router](https://expo.github.io/router) (navigation par fichiers, 3 onglets)
- TypeScript
- `@react-native-async-storage/async-storage` pour la persistance de session
- `@expo/vector-icons` (Ionicons)

## Architecture

```
app/
├── index.tsx      — Vérifier (accueil, saisie de domaine)
├── manage.tsx     — Mes alertes (connexion + gestion)
├── settings.tsx   — Paramètres (alertes, API, CGV, suppression compte)
├── developer.tsx  — Documentation API (accessible depuis Paramètres)
├── cgv.tsx        — CGU/CGV (accessible depuis Paramètres)
└── _layout.tsx    — Navigation (Tabs), splash screen, polices

constants/
├── theme.ts       — Tokens de design (couleurs, rayons) pour les modes clair/sombre
└── layout.ts      — Largeurs et colonnes sur grand écran (iPad, Mac, tablettes)
```

## iPad et Mac

- `app.config.js` : `ios.supportsTablet` déclare l'iPad avec ses quatre orientations. L'iPhone reste en portrait.
- `constants/layout.ts` décide selon la largeur de la fenêtre, pas selon l'appareil : deux colonnes à partir de 700 points, une seule en dessous (iPhone, Split View étroit).
- **iPad** : nécessite un nouveau build (une mise à jour EAS Update ne suffit pas). Une fois l'iPad publié, Apple refuse qu'une version suivante le retire.
- **Mac Apple Silicon (M1 et suivants)** : aucun build à part, l'App Store y propose l'app iPad si la case est active dans App Store Connect > Tarifs et disponibilité. Les Mac Intel ne sont pas pris en charge.
- `assets/icon-ios.png` : icône iOS 1024 x 1024, opaque et sans coins arrondis (iOS applique son masque).

### Captures iPad

`docs/app-store/doomname-ipad-0X-*.png` (FR) et `doomname-ipad-en-0X-*.png` (EN), 2064 x 2752, à déposer dans l'emplacement « iPad 13 pouces », obligatoire dès que l'app prend en charge l'iPad. Les écrans montrés sont un rendu web du code de l'app avec des domaines fictifs. Pas de 04 (API) en anglais : la capture n'a pas été refaite depuis la traduction de cet écran.

### Avant de soumettre

1. Lancer le build iOS de production et l'essayer sur un iPad via TestFlight : rotation, Split View, connexion, glissement sur une alerte.
2. Déposer les captures iPad.
3. Laisser exclues la Chine, la Russie et la Biélorussie.

### Visuels d'en-tête et de recherche

Dans `docs/app-store/`, affichés à partir d'iOS / iPadOS 27. Le visuel de recherche remplace les captures dans les résultats.

- En-tête de la fiche, 3840 x 1646 : `doomname-ios-entete.png` (FR), `doomname-ios-en-entete.png` (EN)
- Résultat de recherche, 3840 x 2560 : `doomname-ios-recherche.png` (FR), `doomname-ios-en-recherche.png` (EN)

La fiche App Store n'existe qu'en français : les visuels EN ne servent pas encore.

## Publication de la 1.2.0

| | iOS | Android |
|---|---|---|
| Build | 1.2.0 (5), 23/12/2026 | 1.2.0 (15), 24/12/2026 |
| Lecteur d'écran | VoiceOver validé sur iPhone et iPad | TalkBack validé |
| État au 27/12/2026 | En ligne sur l'App Store (172 pays) | En ligne sur Google Play depuis le 26/12/2026 (175 pays) |

Déclarations d'accessibilité publiées sur l'App Store pour iPhone et iPad : VoiceOver, Contrôle vocal,
Police plus grande, Interface sombre, Différencier sans couleur seule, Contraste suffisant, Animations réduites.

À la prochaine version iOS : répondre « Non » aux questions d'âge sur le partage de position et les rencontres
(App Store Connect > Informations sur l'app). Le questionnaire est verrouillé sans version en préparation.

## API

L'app consomme l'API du service web hébergé sur Railway :
```
https://domainwatch-production-1943.up.railway.app
```
Le code source du serveur est dans le repo [domainwatch](https://github.com/Epilouptique/domainwatch).

## Lancer en développement

```bash
npm install
npx expo start
# Scanner le QR code avec Expo Go, ou lancer sur un émulateur
```

## Build de production

```bash
# Nécessite un compte Expo et le fichier eas.json configuré
npx eas build --platform android --profile production
```

## Visuels des stores

- `docs/app-store/` : App Store, 1290 x 2796, `doomname-ios-0X-*.png` (FR) et `doomname-ios-en-0X-*.png` (EN)
  - En-tête de la fiche, 3840 x 1646 : `doomname-ios-entete.png` (FR), `doomname-ios-en-entete.png` (EN)
  - Résultat de recherche, 3840 x 2560 : `doomname-ios-recherche.png` (FR), `doomname-ios-en-recherche.png` (EN)
  - PNG sans transparence, textes dans la zone sûre Apple, affichés à partir d'iOS / iPadOS 27
- `docs/playstore/` : Play Store, 1080 x 1920, `doomname-play-0X-*.png` (FR) et `doomname-play-en-0X-*.png` (EN)

Ordre : 01 hero, 02 liste, 03 filtres, 04 api, 05 confiance, 06 extension.

## Variables de configuration

Aucune variable d'environnement côté app — l'URL de l'API est définie directement dans le code source (`API_BASE` dans chaque écran). Le scheme Deep Link est `doomname` (configuré dans `app.json`).

---

Développé par Hugo Vial-Jaime — Agence [Dahu-Concept](https://dahu-concept.fr)
