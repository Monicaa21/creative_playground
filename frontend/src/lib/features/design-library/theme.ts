import type { PaletteColor, ThemeColors, ThemeSlot } from '../../types';
import { contrastRatio, luminance, mix, readableOn, saturation } from './color-utils';

export { contrastRatio };

export const slots: { key: ThemeSlot; label: string; hint: string }[] = [
  { key: 'bg', label: 'Background', hint: 'Warna dasar halaman' },
  { key: 'surface', label: 'Surface', hint: 'Kartu & komponen' },
  { key: 'primary', label: 'Primary', hint: 'Tombol aksi utama' },
  { key: 'accent', label: 'Accent', hint: 'Highlight kecil: badge, ikon' },
  { key: 'text', label: 'Text', hint: 'Judul & paragraf' }
];

export function themeVars(c: ThemeColors): string {
  const isDark = luminance(c.bg) < 0.18;
  const glow = isDark ? mix(c.bg, '#ffffff', 0.12) : '#ffffff';

  const vars: Record<string, string> = {
    '--c-bg': c.bg,
    '--c-surface': c.surface,
    '--c-primary': c.primary,
    '--c-accent': c.accent,
    '--c-text': c.text,
    '--c-glow': glow,
    '--c-on-primary': readableOn(c.primary),
    '--c-on-accent': readableOn(c.accent)
  };
  return Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(';');
}

// Teks CSS yang bisa user salin ke project mereka sendiri
export function themeToCss(c: ThemeColors): string {
  return `:root {
  --c-bg: ${c.bg};
  --c-surface: ${c.surface};
  --c-primary: ${c.primary};
  --c-accent: ${c.accent};
  --c-text: ${c.text};
}`;
}

export function paletteToTheme(colors: PaletteColor[]): ThemeColors {
  const sorted = colors.map((c) => c.hex).sort((a, b) => luminance(b) - luminance(a));
  const bg = sorted[0];
  const text = sorted[sorted.length - 1];
  const middle = sorted.slice(1, -1).sort((a, b) => saturation(b) - saturation(a));

  const primary = middle[0] ?? text;
  const accent = middle[1] ?? mix(primary, bg, 0.5);
  const surface = mix(bg, '#ffffff', luminance(bg) > 0.5 ? 0.45 : 0.1);

  return { bg, surface, primary, accent, text };
}
