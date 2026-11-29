import { PALETTE } from './svgDefs';

function monsterBody(visualKey: string): string {
  switch (visualKey) {
    case 'pigeon':
      return `
        <ellipse cx="64" cy="136" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Plump feral mall pigeon -->
        <path d="M38 92 C35 66 56 58 76 68 C94 76 98 98 84 108 C68 118 42 114 38 92 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M78 72 L106 60 L96 86 Z" fill="${PALETTE.teal}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="48" cy="56" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <polygon points="34,56 22,60 35,63" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="44" cy="54" r="2.5" fill="${PALETTE.magenta}" />
        <path d="M40 49 L49 51" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M52 84 Q66 78 78 90" fill="none" stroke="${PALETTE.teal}" stroke-width="2.8" />
        <path d="M56 112 L52 132 M52 132 L45 134 M52 132 L58 134" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M72 112 L74 132 M74 132 L68 134 M74 132 L81 134" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="24" cy="132" r="3" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'toddler':
      return `
        <ellipse cx="64" cy="138" rx="26" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Coin-fishing toddler with plastic T-Rex grabber claw -->
        <circle cx="66" cy="58" r="15" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M62 43 Q66 34 72 42" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="61" cy="57" r="2" fill="${PALETTE.ink}" />
        <circle cx="71" cy="57" r="2" fill="${PALETTE.ink}" />
        <path d="M60 66 Q66 61 72 66" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.8" />
        <path d="M55 74 L77 74 L80 108 L52 108 Z" fill="${PALETTE.teal}" fill-opacity="0.4" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M58 108 L54 134 M74 108 L78 134" stroke="${PALETTE.ink}" stroke-width="3" />
        <!-- Giant plastic grabber claw -->
        <path d="M54 84 L20 68" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M20 68 L10 56 L22 60 M20 68 L10 78 L22 73" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <circle cx="26" cy="126" r="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
      `;
    case 'penny_elemental':
      return `
        <ellipse cx="64" cy="138" rx="36" ry="5" fill="${PALETTE.teal}" fill-opacity="0.3" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <!-- Soggy Penny Elemental -->
        <path d="M32 132 C26 98 34 62 50 48 C62 36 82 40 90 58 C100 82 100 112 92 132 Z" fill="${PALETTE.teal}" fill-opacity="0.28" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <circle cx="54" cy="68" r="6" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="74" cy="68" r="6" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="54" cy="68" r="2" fill="${PALETTE.ink}" />
        <circle cx="74" cy="68" r="2" fill="${PALETTE.ink}" />
        <path d="M50 86 Q64 96 78 86" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="46" cy="106" r="6" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="78" cy="112" r="7" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="62" cy="122" r="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M32 82 L16 74 M94 84 L110 74" stroke="${PALETTE.ink}" stroke-width="3" />
      `;
    case 'toothpick_ambusher':
      return `
        <ellipse cx="64" cy="138" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Toothpick Ambusher -->
        <circle cx="70" cy="40" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M56 30 L84 30 L80 22 L60 22 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="65" cy="39" r="2" fill="${PALETTE.ink}" />
        <circle cx="75" cy="39" r="2" fill="${PALETTE.ink}" />
        <path d="M62 47 Q70 53 78 47" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.8" />
        <path d="M56 58 L84 58 L86 106 L54 106 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M60 106 L54 136 M80 106 L86 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Lunging silver sample tray -->
        <path d="M58 72 L30 78" stroke="${PALETTE.ink}" stroke-width="3" />
        <ellipse cx="26" cy="78" rx="18" ry="6" fill="${PALETTE.yellow}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <line x1="18" y1="76" x2="14" y2="62" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="26" y1="76" x2="26" y2="60" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="34" y1="76" x2="38" y2="62" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="16" cy="69" r="3" fill="${PALETTE.magenta}" />
        <circle cx="26" cy="68" r="3" fill="${PALETTE.magenta}" />
        <circle cx="36" cy="69" r="3" fill="${PALETTE.magenta}" />
      `;
    case 'oil_slime':
      return `
        <ellipse cx="64" cy="136" rx="40" ry="5" fill="${PALETTE.yellow}" fill-opacity="0.45" />
        <!-- Sbarro Oil Slime -->
        <path d="M22 128 C18 92 34 52 64 48 C94 44 108 86 106 128 C94 136 80 124 66 132 C52 138 34 124 22 128 Z" fill="${PALETTE.yellow}" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <path d="M44 76 L58 82 M84 76 L70 82" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="52" cy="86" r="3" fill="${PALETTE.ink}" />
        <circle cx="76" cy="86" r="3" fill="${PALETTE.ink}" />
        <path d="M50 104 Q64 114 78 104" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="40" cy="66" r="5" fill="${PALETTE.magenta}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="88" cy="108" r="6" fill="${PALETTE.magenta}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="38" cy="112" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'pretzel_roller':
      return `
        <ellipse cx="64" cy="138" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Rogue Pretzel Roller -->
        <circle cx="64" cy="40" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M50 30 L64 16 L78 30 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M56 36 L62 39 M72 36 L66 39" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M58 47 L70 46" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <line x1="64" y1="54" x2="64" y2="104" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M64 104 L52 136 M64 104 L76 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M64 68 L36 74 M64 68 L94 74" stroke="${PALETTE.ink}" stroke-width="3" />
        <!-- Giant weaponized twisted pretzel -->
        <path d="M18 68 C14 52 38 52 36 68 C34 80 20 80 18 68 Z" fill="${PALETTE.yellow}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M22 60 L32 74 M32 60 L22 74" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <!-- Rolling pin -->
        <rect x="92" y="64" width="18" height="9" rx="2" fill="${PALETTE.teal}" fill-opacity="0.4" stroke="${PALETTE.ink}" stroke-width="2.5" />
      `;
    case 'sample_cartel_don':
      return `
        <ellipse cx="64" cy="142" rx="40" ry="5" fill="${PALETTE.magenta}" fill-opacity="0.22" />
        <!-- BOSS: The Sample Cartel Don -->
        <path d="M40 34 C38 14 54 10 64 16 C74 10 90 14 88 34 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="64" cy="48" r="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <!-- Boss sunglasses & mustache -->
        <rect x="50" y="42" width="12" height="7" rx="1.5" fill="${PALETTE.ink}" />
        <rect x="66" y="42" width="12" height="7" rx="1.5" fill="${PALETTE.ink}" />
        <line x1="62" y1="45" x2="66" y2="45" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M55 55 Q64 51 73 55" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Pinstripe boss suit -->
        <path d="M42 66 L86 66 L90 116 L38 116 Z" fill="${PALETTE.ink}" fill-opacity="0.88" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <line x1="52" y1="68" x2="50" y2="114" stroke="${PALETTE.yellow}" stroke-width="2" />
        <line x1="64" y1="68" x2="64" y2="114" stroke="${PALETTE.yellow}" stroke-width="2" />
        <line x1="76" y1="68" x2="78" y2="114" stroke="${PALETTE.yellow}" stroke-width="2" />
        <path d="M52 116 L48 139 M76 116 L80 139" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <!-- Dual flaming sample trays -->
        <ellipse cx="22" cy="84" rx="15" ry="6" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <ellipse cx="106" cy="84" rx="15" ry="6" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M16 78 Q22 62 28 78 M100 78 Q106 62 112 78" fill="${PALETTE.magenta}" fill-opacity="0.7" stroke="${PALETTE.ink}" stroke-width="2.4" />
      `;
    case 'drakkar_phantom':
      return `
        <ellipse cx="64" cy="138" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <!-- Chunky black cologne bottle base -->
        <rect x="46" y="102" width="36" height="32" rx="6" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="57" y="92" width="14" height="10" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <!-- Billowing perfume phantom -->
        <path d="M64 92 C36 90 22 68 32 46 C40 28 58 22 72 28 C96 32 104 60 90 78 C82 88 72 92 64 92 Z" fill="${PALETTE.magenta}" fill-opacity="0.28" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="54" cy="54" r="5" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <circle cx="74" cy="54" r="5" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <circle cx="54" cy="54" r="2" fill="${PALETTE.magenta}" />
        <circle cx="74" cy="54" r="2" fill="${PALETTE.magenta}" />
        <path d="M52 70 Q58 65 64 70 Q70 75 76 70" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M22 46 Q14 40 20 32 M102 50 Q112 44 106 34" fill="none" stroke="${PALETTE.teal}" stroke-width="2.6" />
      `;
    case 'mannequin_mimic':
      return `
        <ellipse cx="64" cy="139" rx="26" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Faceless Mannequin Mimic -->
        <ellipse cx="64" cy="36" rx="12" ry="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M60 22 L66 36 L62 50" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.2" />
        <path d="M48 56 L80 56 L74 96 L54 96 Z" fill="${PALETTE.teal}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="3" />
        <!-- Jointed detachable limbs -->
        <circle cx="46" cy="60" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="82" cy="60" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <path d="M44 62 L24 78 L34 94" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M84 62 L104 48 L110 66" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M58 96 L48 136 M70 96 L82 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Price tag -->
        <rect x="82" y="78" width="22" height="12" rx="1.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <line x1="76" y1="74" x2="82" y2="82" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'fragrance_clerk':
      return `
        <ellipse cx="64" cy="138" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Aggressive Fragrance Clerk -->
        <path d="M46 34 C44 16 84 16 82 34" fill="${PALETTE.yellow}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="64" cy="40" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="59" cy="38" r="2" fill="${PALETTE.ink}" />
        <circle cx="69" cy="38" r="2" fill="${PALETTE.ink}" />
        <path d="M56 46 Q64 52 72 46" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.8" />
        <path d="M48 56 L80 56 L82 104 L46 104 Z" fill="${PALETTE.ink}" fill-opacity="0.85" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M58 56 L64 72 L70 56" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M56 104 L52 136 M72 104 L76 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Dual crystal spritzers -->
        <path d="M48 68 L28 74 M80 68 L100 74" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="18" y="68" width="12" height="16" rx="2" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <rect x="98" y="68" width="12" height="16" rx="2" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <path d="M14 70 L6 64 M14 74 L5 74 M114 70 L122 64 M114 74 L123 74" stroke="${PALETTE.magenta}" stroke-width="2.4" />
      `;
    default:
      return `
        <circle cx="64" cy="76" r="28" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="54" cy="70" r="3" fill="${PALETTE.ink}" />
        <circle cx="74" cy="70" r="3" fill="${PALETTE.ink}" />
        <path d="M52 86 L76 86" stroke="${PALETTE.ink}" stroke-width="3" />
      `;
  }
}

export function renderMonsterSvg(
  visualKey: string,
  name: string,
  size = 152,
): string {
  return `
<svg class="art-svg monster-svg" viewBox="0 0 128 152" width="${size}" height="${Math.round(size * 1.18)}" role="img" aria-label="${name}">
  <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
    ${monsterBody(visualKey)}
  </g>
</svg>`.trim();
}

export function renderCompanionSvg(companionId: string, size = 48): string {
  const key = companionId === 'feral_mall_pigeon' ? 'pigeon' : 'pigeon';
  return `
<svg class="art-svg companion-svg" viewBox="0 0 128 152" width="${size}" height="${Math.round(size * 1.12)}" role="img" aria-label="Companion doodle">
  <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
    ${monsterBody(key)}
  </g>
</svg>`.trim();
}

export function renderZoneIconSvg(zoneId: string, size = 44): string {
  let inner = '';
  if (zoneId === 'wishing_fountain') {
    inner = `
      <ellipse cx="32" cy="48" rx="22" ry="8" fill="${PALETTE.teal}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <path d="M32 46 L32 22 M32 22 Q20 14 14 32 M32 22 Q44 14 50 32" fill="none" stroke="${PALETTE.teal}" stroke-width="2.8" />
      <circle cx="24" cy="46" r="3" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
      <circle cx="40" cy="49" r="3" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
    `;
  } else if (zoneId === 'food_court') {
    inner = `
      <path d="M12 46 L32 14 L52 46 Z" fill="${PALETTE.yellow}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <circle cx="28" cy="34" r="3.5" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
      <circle cx="38" cy="39" r="3.5" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
      <path d="M12 46 Q32 52 52 46" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
    `;
  } else {
    inner = `
      <rect x="18" y="24" width="28" height="30" rx="4" fill="${PALETTE.magenta}" fill-opacity="0.28" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <rect x="26" y="15" width="12" height="9" fill="${PALETTE.ink}" />
      <path d="M48 19 L58 13 M49 24 L60 24 M48 29 L58 35" stroke="${PALETTE.teal}" stroke-width="2.6" />
    `;
  }

  return `
<svg class="art-svg zone-icon-svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
  <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`.trim();
}
