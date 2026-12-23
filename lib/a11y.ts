import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform } from 'react-native';

// Suit un réglage d'accessibilité du système, y compris s'il change pendant
// que l'app est ouverte. `read` et `event` doivent être des constantes de module.
function useSystemFlag(read: (() => Promise<boolean>) | null, event: string): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!read) return;
    let alive = true;
    read().then(v => { if (alive) setOn(!!v); }).catch(() => {});
    const sub = AccessibilityInfo.addEventListener(event as any, (v: any) => setOn(!!v));
    return () => { alive = false; sub?.remove(); };
  }, [read, event]);
  return on;
}

// « Augmenter le contraste » (iOS) / « Texte à contraste élevé » (Android).
const CONTRAST_EVENT = Platform.OS === 'ios' ? 'darkerSystemColorsChanged' : 'highTextContrastChanged';
const readContrast = Platform.OS === 'ios'
  ? () => AccessibilityInfo.isDarkerSystemColorsEnabled()
  : Platform.OS === 'android'
    ? () => AccessibilityInfo.isHighTextContrastEnabled()
    : null;

export const useHighContrast = () => useSystemFlag(readContrast, CONTRAST_EVENT);

// « Réduire les animations ». Reanimated respecte déjà ce réglage de lui-même ;
// ce hook sert aux transitions de la navigation native.
const readReduceMotion = () => AccessibilityInfo.isReduceMotionEnabled();
export const useReduceMotion = () => useSystemFlag(readReduceMotion, 'reduceMotionChanged');

// Fait lire un message par VoiceOver / TalkBack quand il apparaît à l'écran.
export function useAnnounce(message: string | null | undefined) {
  useEffect(() => {
    if (message) AccessibilityInfo.announceForAccessibility(message.replace('✅', '').trim());
  }, [message]);
}
