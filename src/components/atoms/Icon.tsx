// Iconos exportados del Figma (página Icons).
// Outline: se inyectan inline para tintarlos con currentColor. Filled: bicolor fijo, se renderizan como <img> (evita choques de ids de gradientes).
const outline = import.meta.glob('../../assets/icons/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const filled = import.meta.glob('../../assets/icons-fill/*.svg', { query: '?url', import: 'default', eager: true }) as Record<string, string>;
const names = (g: Record<string, unknown>) => Object.keys(g).map((p) => p.split('/').pop()!.replace('.svg', '')).sort();
export const iconNames = names(outline);
export const filledIconNames = names(filled);
export type IconName = string;

/** Icon · 24px. `variant="outline"` toma el color por `currentColor` (azul Merlín por defecto); `filled` usa los colores del Figma. */
export const Icon = ({ name, size = 24, color = 'var(--merlin-action-primary)', variant = 'outline' }:
  { name: IconName; size?: number; color?: string; variant?: 'outline' | 'filled' }) => {
  if (variant === 'filled') return <img src={filled[`../../assets/icons-fill/${name}.svg`]} width={size} height={size} alt={name} />;
  const svg = outline[`../../assets/icons/${name}.svg`] ?? '';
  return <span role="img" aria-label={name} style={{ display: 'inline-flex', width: size, height: size, color }}
    dangerouslySetInnerHTML={{ __html: svg.replace('<svg ', `<svg width="${size}" height="${size}" `) }} />;
};
