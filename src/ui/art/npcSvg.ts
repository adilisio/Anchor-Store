import { PALETTE } from './svgDefs';

/**
 * Hand-drawn wobbly-ink SVG portrait for Marlene Novak, the Information Desk clerk.
 */
export function renderInfoDeskClerkSvg(size = 96): string {
  return `
    <svg
      class="npc-portrait-svg"
      width="${size}"
      height="${size}"
      viewBox="0 0 112 112"
      role="img"
      aria-label="Marlene Novak at the Information Desk"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
        <!-- Info desk counter backdrop -->
        <rect x="6" y="6" width="100" height="100" rx="6" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M10 18 L102 18" stroke="${PALETTE.teal}" stroke-width="2" stroke-opacity="0.45" />
        <!-- Teased 1997 mall bangs & bob -->
        <path d="M32 54 C28 30 40 16 56 16 C72 16 84 30 80 54 C76 46 72 40 56 40 C40 40 36 46 32 54 Z" fill="${PALETTE.ink}" fill-opacity="0.14" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M38 30 Q48 20 60 28 Q70 22 76 32" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Head -->
        <circle cx="56" cy="46" r="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3" />
        <!-- Oversized 90s glasses + beaded chain -->
        <rect x="42" y="40" width="12" height="9" rx="2" fill="${PALETTE.teal}" fill-opacity="0.18" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <rect x="58" y="40" width="12" height="9" rx="2" fill="${PALETTE.teal}" fill-opacity="0.18" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="54" y1="44" x2="58" y2="44" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="48" cy="44.5" r="1.8" fill="${PALETTE.ink}" />
        <circle cx="64" cy="44.5" r="1.8" fill="${PALETTE.ink}" />
        <!-- Deadpan eyebrows & flat expression -->
        <line x1="43" y1="37" x2="53" y2="38" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <line x1="59" y1="38" x2="69" y2="37" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M50 55 L62 54" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Clip-on PA headset -->
        <path d="M72 44 C78 46 78 55 64 56" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.4" />
        <circle cx="63" cy="56" r="2.2" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="1.6" />
        <!-- Mall blazer & name tag -->
        <path d="M30 88 C32 68 42 63 56 63 C70 63 80 68 82 88 Z" fill="${PALETTE.teal}" fill-opacity="0.32" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="60" y="70" width="17" height="8" rx="1.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="63" y1="74" x2="74" y2="74" stroke="${PALETTE.ink}" stroke-width="1.8" />
        <!-- Desk edge + coffee mug + binder -->
        <rect x="10" y="86" width="92" height="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="16" y="74" width="13" height="12" rx="2" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M29 77 C34 77 34 83 29 83" fill="none" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <rect x="82" y="76" width="14" height="10" fill="${PALETTE.magenta}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <text x="56" y="98" text-anchor="middle" font-family="monospace" font-size="9" font-weight="900" fill="${PALETTE.ink}">INFO DESK</text>
      </g>
    </svg>
  `;
}

/**
 * Hand-drawn receipt-style "LEVEL UP!" SVG burst stamp for the level-up celebration modal.
 */
export function renderLevelUpBurstSvg(): string {
  return `
    <svg
      class="levelup-burst-svg"
      width="240"
      height="86"
      viewBox="0 0 240 86"
      role="img"
      aria-label="LEVEL UP!"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
        <polygon
          points="14,44 30,22 52,26 70,8 96,20 120,6 144,20 170,8 188,26 210,22 226,44 210,66 186,62 168,78 144,66 120,80 96,66 72,78 54,62 30,66"
          fill="${PALETTE.yellow}"
          stroke="${PALETTE.ink}"
          stroke-width="3.2"
        />
        <polygon
          points="26,44 40,29 60,32 76,18 98,27 120,16 142,27 164,18 180,32 200,29 214,44 200,59 180,56 164,70 142,60 120,70 98,60 76,70 60,56 40,59"
          fill="${PALETTE.paper}"
          fill-opacity="0.55"
          stroke="${PALETTE.magenta}"
          stroke-width="2"
        />
        <text
          x="120"
          y="53"
          text-anchor="middle"
          font-family="monospace"
          font-size="28"
          font-weight="900"
          letter-spacing="2"
          fill="${PALETTE.ink}"
        >LEVEL UP!</text>
      </g>
    </svg>
  `;
}
