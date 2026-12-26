import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadDevanagari } from '@remotion/google-fonts/NotoSerifDevanagari';

const cormorant = loadCormorant('normal', {
  weights: ['400', '500', '600', '700'],
  subsets: ['latin'],
});

const cormorantItalic = loadCormorant('italic', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

const inter = loadInter('normal', {
  weights: ['400', '500', '600'],
  subsets: ['latin'],
});

const devanagari = loadDevanagari('normal', {
  weights: ['400', '600', '700'],
  subsets: ['devanagari', 'latin'],
});

export const DOC_FONTS = {
  serif: `${cormorant.fontFamily}, "Cormorant Garamond", Georgia, serif`,
  serifItalic: `${cormorantItalic.fontFamily}, "Cormorant Garamond", Georgia, serif`,
  sans: `${inter.fontFamily}, Inter, system-ui, sans-serif`,
  devanagari: `${devanagari.fontFamily}, "Noto Serif Devanagari", "Noto Sans Devanagari", serif`,
} as const;
