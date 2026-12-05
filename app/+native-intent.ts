// Universal Links (iOS) / App Links (Android) : quand l'OS ouvre l'app depuis
// https://www.doomname.com/open-app.html?token=…, le chemin brut n'a pas
// d'écran correspondant côté expo-router (c'est une page web, pas une route
// de l'app). On le réécrit ici vers /manage?token=…, qui lui redirige déjà
// vers l'écran principal (voir app/manage.tsx — c'était jusqu'ici uniquement
// la cible du schéma personnalisé doomname://manage).
//
// Sans ce fichier, taper le magic link depuis Mail/Gmail une fois l'app
// installée afficherait l'écran "unmatched route" d'expo-router.
export function redirectSystemPath({ path, initial }: { path: string; initial: boolean }) {
  try {
    const url = new URL(path, 'https://www.doomname.com');
    if (/\/open-app\.html$/.test(url.pathname) || /\/manage\.html$/.test(url.pathname)) {
      const token = url.searchParams.get('token');
      return token ? `/manage?token=${encodeURIComponent(token)}` : '/';
    }
  } catch {
    // path non parsable en URL (ne devrait pas arriver) : on laisse tel quel.
  }
  return path;
}
