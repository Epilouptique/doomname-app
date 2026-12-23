import { useWindowDimensions } from 'react-native';

// Grands écrans (iPad, Mac Apple Silicon, tablettes Android). Tout dépend de la
// largeur de la FENÊTRE, jamais du modèle d'appareil : en Split View ou dans une
// fenêtre Mac étroite, l'app retrouve ainsi la mise en page iPhone.
export const LIST_GAP = 10;
export const SCREEN_PADDING = 16;
const TWO_COLUMNS_MIN_WIDTH = 700;
const HOME_MAX_WIDTH = 1080;
const MODAL_MAX_WIDTH = 440;
const TEXT_MAX_WIDTH = 720;

// Distance de glissement qui déclenche l'action d'une ligne : la moitié de la
// ligne, plafonnée sur grand écran (sans effet sur iPhone).
export const SWIPE_MAX_THRESHOLD = 210;

const centered = (maxWidth: number) =>
  ({ width: '100%', maxWidth, alignSelf: 'center' }) as const;

export const homeWidth = centered(HOME_MAX_WIDTH);
export const textWidth = centered(TEXT_MAX_WIDTH);
export const modalWidth = { width: '100%', maxWidth: MODAL_MAX_WIDTH } as const;

// Sur iOS, <Modal> se limite au portrait si on ne précise rien. Les orientations
// réellement permises restent celles de l'Info.plist (iPhone : portrait seul).
export const MODAL_ORIENTATIONS: Array<
  'portrait' | 'portrait-upside-down' | 'landscape' | 'landscape-left' | 'landscape-right'
> = ['portrait', 'portrait-upside-down', 'landscape', 'landscape-left', 'landscape-right'];

/** Nombre de colonnes de la liste d'alertes et largeur d'une ligne. */
export function useListLayout() {
  const { width } = useWindowDimensions();
  const columns = width >= TWO_COLUMNS_MIN_WIDTH ? 2 : 1;
  const content = Math.min(width, HOME_MAX_WIDTH) - SCREEN_PADDING * 2;
  const itemWidth = Math.floor((content - LIST_GAP * (columns - 1)) / columns);
  return { columns, itemWidth };
}
