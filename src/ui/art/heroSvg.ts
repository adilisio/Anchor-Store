import type { ContentRegistry, PlayerClass } from '../../content/types';
import type { EquipmentLoadout } from '../../engine/state';
import { PALETTE } from './svgDefs';

export interface HeroArtProps {
  playerClass: PlayerClass;
  equipment: EquipmentLoadout;
  content: ContentRegistry;
  size?: number;
  beatenUp?: boolean;
  passedOut?: boolean;
}

function getVisualKey(
  itemId: string | null,
  content: ContentRegistry,
): string | null {
  if (!itemId) return null;
  return content.items[itemId]?.equipment?.visualKey ?? null;
}

function renderFace(
  playerClass: PlayerClass,
  beatenUp: boolean,
  passedOut: boolean,
): string {
  if (passedOut) {
    return `
      <path d="M51 34 L57 40 M57 34 L51 40 M63 34 L69 40 M69 34 L63 40" stroke="${PALETTE.magenta}" stroke-width="2.6" />
      <circle cx="60" cy="46" r="3.5" fill="none" stroke="${PALETTE.ink}" stroke-width="2.5" />
      <path d="M77 20 L84 20 L77 27 L84 27" fill="none" stroke="${PALETTE.teal}" stroke-width="2.5" />
    `;
  }
  if (beatenUp) {
    return `
      <path d="M51 35 L56 39 M56 35 L51 39 M64 35 L69 39 M69 35 L64 39" stroke="${PALETTE.ink}" stroke-width="2.5" />
      <path d="M54 46 Q60 42 66 46" fill="none" stroke="${PALETTE.ink}" stroke-width="2.5" />
      <rect x="65" y="29" width="8" height="4" rx="1" transform="rotate(-20 69 31)" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
    `;
  }
  if (playerClass === 'security') {
    return `
      <circle cx="54" cy="36" r="2" fill="${PALETTE.ink}" />
      <circle cx="66" cy="36" r="2" fill="${PALETTE.ink}" />
      <path d="M50 32 L58 33 M62 33 L70 32" stroke="${PALETTE.ink}" stroke-width="2.5" />
      <path d="M54 44 L66 44" stroke="${PALETTE.ink}" stroke-width="2.6" />
    `;
  }
  if (playerClass === 'goth') {
    return `
      <path d="M46 28 Q54 20 62 29 Q68 23 73 34" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
      <path d="M51 36 L57 36 M63 36 L69 36" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <circle cx="54" cy="38" r="1.5" fill="${PALETTE.ink}" />
      <circle cx="66" cy="38" r="1.5" fill="${PALETTE.ink}" />
      <path d="M55 46 Q60 44 65 45" fill="none" stroke="${PALETTE.ink}" stroke-width="2.5" />
    `;
  }
  // Hustler: smirking 1997 shades
  return `
    <rect x="49" y="33" width="9" height="5" rx="1.5" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.5" />
    <rect x="62" y="33" width="9" height="5" rx="1.5" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.5" />
    <line x1="58" y1="35" x2="62" y2="35" stroke="${PALETTE.ink}" stroke-width="2.5" />
    <path d="M54 44 Q61 48 67 43" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" />
  `;
}

function renderPantsLayer(visualKey: string | null): string {
  switch (visualKey) {
    case 'khakis':
      return `
        <path d="M51 98 L45 136 L55 136 L60 108 L65 136 L75 136 L69 98 Z" fill="${PALETTE.yellow}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <line x1="52" y1="104" x2="50" y2="132" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <line x1="68" y1="104" x2="70" y2="132" stroke="${PALETTE.ink}" stroke-width="2.2" />
      `;
    case 'jnco_jeans':
      return `
        <path d="M50 98 L36 138 L57 138 L60 112 L63 138 L84 138 L70 98 Z" fill="${PALETTE.teal}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M40 128 L52 128 M68 128 L80 128" stroke="${PALETTE.magenta}" stroke-width="2.5" />
      `;
    case 'track_pants':
      return `
        <path d="M51 98 L45 137 L56 137 L60 108 L64 137 L75 137 L69 98 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <line x1="48" y1="102" x2="45" y2="135" stroke="${PALETTE.magenta}" stroke-width="2.6" stroke-dasharray="3 4" />
        <line x1="72" y1="102" x2="75" y2="135" stroke="${PALETTE.magenta}" stroke-width="2.6" stroke-dasharray="3 4" />
      `;
    case 'cargo_pants':
      return `
        <path d="M49 98 L41 137 L57 137 L60 110 L63 137 L79 137 L71 98 Z" fill="${PALETTE.ink}" fill-opacity="0.18" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="39" y="112" width="9" height="11" rx="1.5" fill="${PALETTE.yellow}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2.3" />
        <rect x="72" y="112" width="9" height="11" rx="1.5" fill="${PALETTE.yellow}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2.3" />
      `;
    case 'thermal_pants':
      return `
        <path d="M50 98 L43 137 L56 137 L60 109 L64 137 L77 137 L70 98 Z" fill="${PALETTE.magenta}" fill-opacity="0.28" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M47 110 L57 110 M45 122 L56 122 M63 110 L73 110 M64 122 L75 122" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="51" y1="100" x2="49" y2="135" stroke="${PALETTE.teal}" stroke-width="2" />
        <line x1="69" y1="100" x2="71" y2="135" stroke="${PALETTE.teal}" stroke-width="2" />
      `;
    case 'cult_jncos':
      return `
        <path d="M48 98 L30 140 L57 140 L60 112 L63 140 L90 140 L72 98 Z" fill="${PALETTE.ink}" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M35 126 L53 126 M67 126 L85 126" stroke="${PALETTE.magenta}" stroke-width="2.6" />
        <circle cx="44" cy="116" r="3" fill="${PALETTE.teal}" />
        <circle cx="76" cy="116" r="3" fill="${PALETTE.teal}" />
      `;
    case 'dock_dungarees':
      return `
        <path d="M49 98 L42 138 L57 138 L60 108 L63 138 L78 138 L71 98 Z" fill="${PALETTE.yellow}" fill-opacity="0.52" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="44" y="114" width="11" height="9" rx="1" fill="${PALETTE.ink}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2" />
        <rect x="65" y="114" width="11" height="9" rx="1" fill="${PALETTE.ink}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="42" y1="133" x2="57" y2="133" stroke="${PALETTE.ink}" stroke-width="3" />
        <line x1="63" y1="133" x2="78" y2="133" stroke="${PALETTE.ink}" stroke-width="3" />
      `;
    default:
      return '';
  }
}

function renderShirtLayer(visualKey: string | null): string {
  switch (visualKey) {
    case 'security_polo':
      return `
        <path d="M47 58 L73 58 L71 99 L49 99 Z" fill="${PALETTE.teal}" fill-opacity="0.4" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M55 58 L60 66 L65 58" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <polygon points="65,68 67,72 71,72 68,75 69,79 65,76 61,79 62,75 59,72 63,72" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="1.8" />
      `;
    case 'band_tee':
      return `
        <path d="M43 58 L77 58 L75 103 L45 103 Z" fill="${PALETTE.ink}" fill-opacity="0.88" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M52 72 L60 66 L68 72 L60 84 Z" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.6" />
        <line x1="52" y1="90" x2="68" y2="90" stroke="${PALETTE.paper}" stroke-width="2.4" />
      `;
    case 'kiosk_vest':
      return `
        <path d="M48 58 L72 58 L72 99 L48 99 Z" fill="${PALETTE.teal}" fill-opacity="0.7" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <line x1="60" y1="58" x2="60" y2="99" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <rect x="50" y="76" width="7" height="7" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
        <rect x="63" y="76" width="7" height="7" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'arcade_windbreaker':
      return `
        <path d="M44 57 L76 57 L74 100 L46 100 Z" fill="${PALETTE.teal}" fill-opacity="0.6" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <polyline points="45,76 53,68 60,76 67,68 75,76" fill="none" stroke="${PALETTE.magenta}" stroke-width="3.2" />
        <polyline points="46,87 53,80 60,87 67,80 74,87" fill="none" stroke="${PALETTE.yellow}" stroke-width="2.6" />
      `;
    case 'down_parka':
      return `
        <path d="M41 56 C40 70 40 88 43 102 L77 102 C80 88 80 70 79 56 Z" fill="${PALETTE.teal}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <line x1="42" y1="69" x2="78" y2="69" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="42" y1="81" x2="78" y2="81" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="43" y1="93" x2="77" y2="93" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="72" cy="96" r="3.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'wizard_hoodie':
      return `
        <path d="M42 56 L78 56 L76 102 L44 102 Z" fill="${PALETTE.ink}" fill-opacity="0.86" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="60" cy="75" r="9" fill="${PALETTE.magenta}" fill-opacity="0.6" stroke="${PALETTE.teal}" stroke-width="2.4" />
        <text x="60" y="79" text-anchor="middle" fill="${PALETTE.paper}" font-family="monospace" font-weight="900" font-size="9">8</text>
        <path d="M49 93 L71 93" stroke="${PALETTE.yellow}" stroke-width="2.4" />
      `;
    case 'dock_jacket':
      return `
        <path d="M42 56 L78 56 L76 101 L44 101 Z" fill="${PALETTE.yellow}" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="44" y="67" width="32" height="5" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="1.8" />
        <rect x="44" y="83" width="32" height="5" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="1.8" />
        <line x1="60" y1="56" x2="60" y2="101" stroke="${PALETTE.ink}" stroke-width="2.6" />
      `;
    default:
      return '';
  }
}

function renderHatLayer(visualKey: string | null): string {
  switch (visualKey) {
    case 'visor':
      return `
        <path d="M45 27 Q60 22 75 27 L83 32 Q60 35 45 29 Z" fill="${PALETTE.teal}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M46 26 Q60 21 74 26" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
      `;
    case 'bucket_hat':
      return `
        <path d="M46 27 L49 14 Q60 11 71 14 L74 27 Z" fill="${PALETTE.magenta}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M39 29 Q60 24 81 29 Q60 33 39 29 Z" fill="${PALETTE.magenta}" fill-opacity="0.6" stroke="${PALETTE.ink}" stroke-width="2.8" />
      `;
    case 'frosted_wig':
      return `
        <path d="M43 30 L45 17 L51 23 L54 11 L60 20 L66 11 L69 22 L75 16 L77 30 Q60 24 43 30 Z" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.8" />
      `;
    case 'demo_headset':
      return `
        <path d="M43 37 C43 16 77 16 77 37" fill="none" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <rect x="38" y="32" width="7" height="12" rx="3" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <rect x="75" y="32" width="7" height="12" rx="3" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <path d="M41 44 Q35 54 44 60" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.2" />
      `;
    case 'fleece_beanie':
      return `
        <path d="M45 29 C46 13 74 13 75 29 Z" fill="${PALETTE.teal}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="44" y="25" width="32" height="6" rx="2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="60" cy="13" r="4.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.4" />
      `;
    case 'blacklight_beret':
      return `
        <ellipse cx="60" cy="22" rx="21" ry="8" fill="${PALETTE.magenta}" fill-opacity="0.68" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M60 14 L63 9" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <circle cx="53" cy="22" r="2.2" fill="${PALETTE.teal}" />
        <circle cx="67" cy="22" r="2.2" fill="${PALETTE.yellow}" />
      `;
    case 'dock_hardhat':
      return `
        <path d="M44 28 C44 12 76 12 76 28 Z" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M40 28 L80 28" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <line x1="60" y1="14" x2="60" y2="27" stroke="${PALETTE.ink}" stroke-width="2.4" />
      `;
    default:
      return '';
  }
}

function renderWeaponLayer(visualKey: string | null): string {
  switch (visualKey) {
    case 'maglite':
      return `
        <line x1="88" y1="84" x2="108" y2="54" stroke="${PALETTE.ink}" stroke-width="5.5" />
        <line x1="103" y1="62" x2="111" y2="50" stroke="${PALETTE.yellow}" stroke-width="3.5" />
        <path d="M108 46 L116 39 M112 52 L120 49" stroke="${PALETTE.yellow}" stroke-width="2.5" />
      `;
    case 'wallet_chain':
      return `
        <path d="M84 88 Q98 104 106 80 Q112 62 100 56" fill="none" stroke="${PALETTE.ink}" stroke-width="3" stroke-dasharray="4 3" />
        <polygon points="100,56 108,52 104,61" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2.2" />
      `;
    case 'laser_pointer':
      return `
        <line x1="86" y1="82" x2="99" y2="77" stroke="${PALETTE.ink}" stroke-width="4" />
        <line x1="101" y1="76" x2="119" y2="70" stroke="${PALETTE.magenta}" stroke-width="2.6" stroke-dasharray="5 3" />
        <circle cx="117" cy="71" r="2.8" fill="${PALETTE.magenta}" />
      `;
    case 'frozen_pretzel':
      return `
        <path d="M90 82 L106 60" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M98 54 C96 42 115 42 113 54 C112 63 100 63 98 54 Z" fill="${PALETTE.teal}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M102 48 L109 58 M109 48 L102 58" stroke="${PALETTE.paper}" stroke-width="2.2" />
      `;
    case 'price_gun':
      return `
        <path d="M88 86 L92 75 L108 75 L108 82 L96 82 L94 90 Z" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <rect x="110" y="74" width="7" height="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'fryer_skimmer':
      return `
        <line x1="86" y1="85" x2="104" y2="56" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <ellipse cx="109" cy="49" rx="10" ry="7" fill="${PALETTE.yellow}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M102 49 L116 49 M109 43 L109 55" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="113" cy="62" r="2.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="1.8" />
      `;
    case 'degaussing_wand':
      return `
        <line x1="86" y1="84" x2="100" y2="66" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <circle cx="108" cy="56" r="10" fill="none" stroke="${PALETTE.teal}" stroke-width="3.4" />
        <path d="M106 42 L110 34 M118 52 L122 48 M116 64 L122 68" stroke="${PALETTE.magenta}" stroke-width="2.5" />
      `;
    case 'laser_phaser':
      return `
        <path d="M86 84 L92 72 L110 70 L112 79 L95 81 L93 89 Z" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <polyline points="113,74 118,69 121,76 124,71" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.8" />
      `;
    case 'space_heater':
      return `
        <rect x="88" y="65" width="24" height="22" rx="3" fill="${PALETTE.yellow}" fill-opacity="0.8" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M93 72 L107 72 M93 77 L107 77 M93 82 L107 82" stroke="${PALETTE.magenta}" stroke-width="2.4" />
        <path d="M114 68 L122 64 M114 76 L123 76 M114 84 L122 88" stroke="${PALETTE.magenta}" stroke-width="2.4" />
      `;
    case 'lava_flail':
      return `
        <path d="M86 84 Q96 76 104 62" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-dasharray="3 2" />
        <path d="M100 58 L106 38 L116 42 L110 62 Z" fill="${PALETTE.magenta}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="109" cy="49" r="3" fill="${PALETTE.yellow}" />
        <rect x="103" y="34" width="12" height="5" fill="${PALETTE.ink}" />
      `;
    case 'incense_censer':
      return `
        <path d="M86 84 Q98 68 108 66" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" stroke-dasharray="3 2" />
        <circle cx="110" cy="74" r="8" fill="${PALETTE.teal}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M106 62 Q112 52 106 44 M114 62 Q120 52 114 44" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.4" />
      `;
    case 'barcode_blaster':
      return `
        <path d="M86 86 L91 72 L112 72 L110 80 L96 80 L94 90 Z" fill="${PALETTE.ink}" fill-opacity="0.82" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <line x1="113" y1="76" x2="123" y2="76" stroke="${PALETTE.teal}" stroke-width="3.2" />
        <line x1="116" y1="70" x2="122" y2="66" stroke="${PALETTE.teal}" stroke-width="2.2" />
        <line x1="116" y1="82" x2="122" y2="86" stroke="${PALETTE.teal}" stroke-width="2.2" />
      `;
    default:
      return '';
  }
}

function renderOffhandLayer(visualKey: string | null): string {
  switch (visualKey) {
    case 'clipboard':
      return `
        <rect x="15" y="69" width="18" height="24" rx="2" fill="${PALETTE.yellow}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <rect x="20" y="66" width="8" height="5" fill="${PALETTE.ink}" />
        <line x1="19" y1="77" x2="29" y2="77" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="19" y1="83" x2="29" y2="83" stroke="${PALETTE.ink}" stroke-width="2" />
      `;
    case 'vhs_tape':
      return `
        <rect x="12" y="73" width="22" height="14" rx="1.5" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.5" />
        <circle cx="18" cy="80" r="2.5" fill="${PALETTE.paper}" />
        <circle cx="28" cy="80" r="2.5" fill="${PALETTE.paper}" />
        <path d="M15 69 L20 65 M25 69 L30 65" stroke="${PALETTE.magenta}" stroke-width="2.2" />
      `;
    case 'cologne_tester':
      return `
        <rect x="14" y="66" width="18" height="27" rx="3" fill="${PALETTE.teal}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="19" y="60" width="8" height="6" fill="${PALETTE.ink}" />
        <path d="M10 62 L6 58 M10 65 L5 65" stroke="${PALETTE.magenta}" stroke-width="2.2" />
      `;
    case 'crt_buckler':
      return `
        <rect x="10" y="64" width="24" height="26" rx="5" fill="${PALETTE.teal}" fill-opacity="0.4" stroke="${PALETTE.ink}" stroke-width="3" />
        <line x1="14" y1="71" x2="30" y2="71" stroke="${PALETTE.paper}" stroke-width="2.2" />
        <line x1="14" y1="78" x2="28" y2="78" stroke="${PALETTE.paper}" stroke-width="2.2" />
        <path d="M15 68 L27 84" stroke="${PALETTE.magenta}" stroke-width="2.2" />
      `;
    case 'strategy_guide':
      return `
        <path d="M10 69 L22 72 L34 69 L34 91 L22 94 L10 91 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <line x1="22" y1="72" x2="22" y2="94" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="13" y1="77" x2="19" y2="78" stroke="${PALETTE.yellow}" stroke-width="3" />
        <line x1="25" y1="78" x2="31" y2="77" stroke="${PALETTE.magenta}" stroke-width="2.5" />
      `;
    case 'beaded_curtain':
      return `
        <line x1="11" y1="64" x2="34" y2="64" stroke="${PALETTE.ink}" stroke-width="3" />
        <line x1="14" y1="64" x2="14" y2="96" stroke="${PALETTE.magenta}" stroke-width="2.6" stroke-dasharray="3 3" />
        <line x1="22" y1="64" x2="22" y2="98" stroke="${PALETTE.teal}" stroke-width="2.6" stroke-dasharray="3 3" />
        <line x1="30" y1="64" x2="30" y2="95" stroke="${PALETTE.yellow}" stroke-width="2.6" stroke-dasharray="3 3" />
      `;
    case 'pallet_buckler':
      return `
        <rect x="9" y="65" width="25" height="28" rx="3" fill="${PALETTE.yellow}" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="3" />
        <line x1="9" y1="74" x2="34" y2="74" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="9" y1="84" x2="34" y2="84" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="14" cy="69" r="1.8" fill="${PALETTE.ink}" />
        <circle cx="29" cy="69" r="1.8" fill="${PALETTE.ink}" />
      `;
    default:
      return '';
  }
}

export function renderHeroSvg({
  playerClass,
  equipment,
  content,
  size = 148,
  beatenUp = false,
  passedOut = false,
}: HeroArtProps): string {
  const hatKey = getVisualKey(equipment.hat, content);
  const weaponKey = getVisualKey(equipment.weapon, content);
  const offhandKey = getVisualKey(equipment.offhand, content);
  const shirtKey = getVisualKey(equipment.shirt, content);
  const pantsKey = getVisualKey(equipment.pants, content);

  return `
<svg class="art-svg hero-svg" viewBox="0 0 124 152" width="${size}" height="${Math.round(size * 1.22)}" role="img" aria-label="Stick-figure ${playerClass} hero">
  <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
    <g id="layer-body">
      <ellipse cx="60" cy="144" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
      <!-- Head -->
      <circle cx="60" cy="38" r="15" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
      ${renderFace(playerClass, beatenUp, passedOut)}
      <!-- Spine & Limbs -->
      <line x1="60" y1="53" x2="60" y2="100" stroke="${PALETTE.ink}" stroke-width="3.2" />
      <path d="M60 66 L33 82" stroke="${PALETTE.ink}" stroke-width="3" />
      <path d="M60 66 L88 83" stroke="${PALETTE.ink}" stroke-width="3" />
      <path d="M60 100 L48 139 L40 140" fill="none" stroke="${PALETTE.ink}" stroke-width="3.2" />
      <path d="M60 100 L72 139 L80 140" fill="none" stroke="${PALETTE.ink}" stroke-width="3.2" />
    </g>
    <g id="layer-pants">${renderPantsLayer(pantsKey)}</g>
    <g id="layer-shirt">${renderShirtLayer(shirtKey)}</g>
    <g id="layer-hat">${renderHatLayer(hatKey)}</g>
    <g id="layer-offhand">${renderOffhandLayer(offhandKey)}</g>
    <g id="layer-weapon">${renderWeaponLayer(weaponKey)}</g>
  </g>
</svg>`.trim();
}
