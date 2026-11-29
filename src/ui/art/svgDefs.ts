/**
 * Shared global SVG filter defs matching GDD Section 9 exactly:
 * - #wobbly-ink: feTurbulence (fractalNoise, baseFrequency=0.03, numOctaves=2)
 *   + feDisplacementMap (scale=2.2)
 * - Exact 1997 Mall Palette constants
 */
export const PALETTE = {
  ink: '#1a1a1a',
  paper: '#fdfbf7',
  teal: '#00bfa5',
  magenta: '#ff2e93',
  yellow: '#ffd600',
} as const;

export function renderGlobalSvgDefs(): string {
  return `
<svg class="svg-global-defs" aria-hidden="true" width="0" height="0" focusable="false">
  <defs>
    <filter id="wobbly-ink" x="-15%" y="-15%" width="130%" height="130%">
      <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" result="noise" />
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" />
    </filter>
  </defs>
</svg>`.trim();
}
