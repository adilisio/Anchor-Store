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

    // =========================================================================
    // ZONE 4: VIDEO RENTAL & ELECTRONICS (3 Regular + Bigger Boss)
    // =========================================================================
    case 'vhs_wraith':
      return `
        <ellipse cx="64" cy="140" rx="30" ry="4" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <!-- Tilted VHS cassette base -->
        <rect x="34" y="106" width="60" height="28" rx="3" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="50" cy="120" r="6" fill="${PALETTE.paper}" />
        <circle cx="78" cy="120" r="6" fill="${PALETTE.paper}" />
        <!-- Erupting unrewound magnetic tape ghost -->
        <path d="M44 106 C26 86 24 44 48 32 C64 24 84 28 92 48 C102 72 94 94 82 106 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M32 76 Q14 72 18 54 M96 72 Q114 68 108 48" fill="none" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M46 54 L58 58 M82 54 L70 58" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="53" cy="63" r="3.5" fill="${PALETTE.magenta}" />
        <circle cx="75" cy="63" r="3.5" fill="${PALETTE.magenta}" />
        <path d="M50 82 Q57 74 64 82 Q71 90 78 82" fill="none" stroke="${PALETTE.teal}" stroke-width="3" />
      `;
    case 'crt_golem':
      return `
        <ellipse cx="64" cy="142" rx="36" ry="5" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <!-- Rabbit ears -->
        <line x1="56" y1="28" x2="36" y2="10" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <line x1="72" y1="28" x2="92" y2="10" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="36" cy="10" r="3" fill="${PALETTE.magenta}" />
        <circle cx="92" cy="10" r="3" fill="${PALETTE.magenta}" />
        <!-- CRT TV Head -->
        <rect x="34" y="28" width="60" height="44" rx="6" fill="${PALETTE.ink}" fill-opacity="0.16" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <rect x="41" y="34" width="46" height="32" rx="4" fill="${PALETTE.teal}" fill-opacity="0.32" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M45 43 L60 43 M66 47 L83 47 M46 57 L78 57" stroke="${PALETTE.paper}" stroke-width="2.6" stroke-dasharray="5 3" />
        <circle cx="54" cy="49" r="3" fill="${PALETTE.magenta}" />
        <circle cx="74" cy="49" r="3" fill="${PALETTE.magenta}" />
        <!-- Stacked TV Torso & Cord Fists -->
        <rect x="38" y="75" width="52" height="42" rx="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M38 86 L16 96 L20 112 M90 86 L112 96 L108 112" fill="none" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <path d="M52 117 L48 139 M76 117 L80 139" stroke="${PALETTE.ink}" stroke-width="3.5" />
      `;
    case 'battery_hoarder':
      return `
        <ellipse cx="64" cy="140" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- RadioShack Battery Hoarder -->
        <circle cx="64" cy="36" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="59" cy="35" r="2.2" fill="${PALETTE.ink}" />
        <circle cx="69" cy="35" r="2.2" fill="${PALETTE.ink}" />
        <path d="M56 44 Q64 40 72 44" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Bandolier of D-Cells -->
        <line x1="64" y1="50" x2="64" y2="104" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <rect x="46" y="60" width="36" height="30" rx="2" fill="${PALETTE.yellow}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="50" y="66" width="7" height="14" fill="${PALETTE.ink}" />
        <rect x="60" y="66" width="7" height="14" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="1.8" />
        <rect x="70" y="66" width="7" height="14" fill="${PALETTE.ink}" />
        <!-- Sparking 9-Volt Baton -->
        <path d="M46 72 L24 80 M82 72 L100 60" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="97" y="42" width="14" height="22" rx="2" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <polyline points="104,40 100,28 110,32 108,20" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.8" />
        <path d="M56 104 L50 137 M72 104 L78 137" stroke="${PALETTE.ink}" stroke-width="3.2" />
      `;
    case 'late_fee_lich':
      return `
        <!-- BOSS (156x172): The Late-Fee Lich -->
        <ellipse cx="78" cy="160" rx="50" ry="6" fill="${PALETTE.magenta}" fill-opacity="0.22" />
        <!-- Spectral Overdue Crown & Skull -->
        <path d="M52 28 L60 12 L70 24 L78 8 L86 24 L96 12 L104 28 Z" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="78" cy="48" r="20" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.5" />
        <circle cx="70" cy="45" r="5" fill="${PALETTE.ink}" />
        <circle cx="86" cy="45" r="5" fill="${PALETTE.ink}" />
        <circle cx="70" cy="45" r="2" fill="${PALETTE.magenta}" />
        <circle cx="86" cy="45" r="2" fill="${PALETTE.magenta}" />
        <path d="M68 58 L88 58 M72 54 L72 62 M78 54 L78 62 M84 54 L84 62" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Tattered Blue Shift-Manager Robes -->
        <path d="M46 70 L110 70 L122 146 L98 136 L78 150 L58 136 L34 146 Z" fill="${PALETTE.teal}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <rect x="66" y="84" width="24" height="14" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="70" y1="91" x2="86" y2="91" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <!-- Barcode Scanner Staff -->
        <line x1="28" y1="146" x2="28" y2="34" stroke="${PALETTE.ink}" stroke-width="4" />
        <rect x="16" y="24" width="24" height="14" rx="3" fill="${PALETTE.ink}" />
        <line x1="40" y1="31" x2="62" y2="38" stroke="${PALETTE.magenta}" stroke-width="3" stroke-dasharray="5 3" />
        <!-- Swirling 40-foot Late-Fee Receipt Tendril -->
        <path d="M110 88 C136 74 144 106 126 124 C112 138 144 144 138 158" fill="none" stroke="${PALETTE.paper}" stroke-width="9" />
        <path d="M110 88 C136 74 144 106 126 124 C112 138 144 144 138 158" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-dasharray="6 4" />
      `;

    // =========================================================================
    // ZONE 5: THE ARCADE & NEON CARPET (3 Regular + Bigger Boss)
    // =========================================================================
    case 'joystick_lurker':
      return `
        <ellipse cx="64" cy="140" rx="34" ry="4" fill="${PALETTE.magenta}" fill-opacity="0.2" />
        <!-- Arcade control deck & giant sticky ball-top joystick -->
        <polygon points="18,96 110,96 118,132 10,132" fill="${PALETTE.ink}" fill-opacity="0.82" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <line x1="44" y1="106" x2="44" y2="68" stroke="${PALETTE.ink}" stroke-width="4" />
        <circle cx="44" cy="64" r="12" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="80" cy="112" r="6" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="96" cy="112" r="6" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <!-- Sticky Lurker peeking & dripping over deck -->
        <path d="M58 96 C54 62 72 40 94 46 C112 52 114 78 104 96 Z" fill="${PALETTE.teal}" fill-opacity="0.5" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="76" cy="66" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="92" cy="66" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="76" cy="66" r="1.5" fill="${PALETTE.ink}" />
        <circle cx="92" cy="66" r="1.5" fill="${PALETTE.ink}" />
        <path d="M74 80 Q84 88 94 80" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
      `;
    case 'token_goblin':
      return `
        <ellipse cx="64" cy="140" rx="28" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <!-- Pointy-eared Token Goblin -->
        <polygon points="48,46 28,36 44,58" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <polygon points="80,46 100,36 84,58" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="64" cy="52" r="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="58" cy="50" r="2.5" fill="${PALETTE.magenta}" />
        <circle cx="70" cy="50" r="2.5" fill="${PALETTE.magenta}" />
        <path d="M55 60 Q64 67 73 60" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <!-- Change-machine apron overflowing with brass tokens -->
        <path d="M46 70 L82 70 L86 112 L42 112 Z" fill="${PALETTE.yellow}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="56" cy="86" r="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="72" cy="88" r="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="64" cy="99" r="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M54 112 L48 136 M74 112 L80 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M84 82 Q108 74 116 96" fill="none" stroke="${PALETTE.magenta}" stroke-width="3" stroke-dasharray="4 3" />
      `;
    case 'laser_tryhard':
      return `
        <ellipse cx="64" cy="140" rx="30" ry="4" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <!-- Sweatband & overly intense face -->
        <circle cx="64" cy="36" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <rect x="50" y="25" width="28" height="6" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M55 34 L62 37 M73 34 L66 37" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M58 44 L70 44" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Glowing Laser-Tag Vest -->
        <path d="M46 54 L82 54 L80 100 L48 100 Z" fill="${PALETTE.ink}" fill-opacity="0.88" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="64" cy="74" r="9" fill="${PALETTE.magenta}" stroke="${PALETTE.yellow}" stroke-width="2.6" />
        <!-- Dual-wielding laser phasers -->
        <path d="M46 66 L26 70 M82 66 L102 70" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <line x1="24" y1="70" x2="6" y2="62" stroke="${PALETTE.teal}" stroke-width="3" stroke-dasharray="5 3" />
        <line x1="104" y1="70" x2="122" y2="62" stroke="${PALETTE.teal}" stroke-width="3" stroke-dasharray="5 3" />
        <path d="M54 100 L44 136 M74 100 L86 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
      `;
    case 'high_score_king':
      return `
        <!-- BOSS (156x172): A.S.S. (The High-Score Monarch) -->
        <ellipse cx="78" cy="160" rx="52" ry="6" fill="${PALETTE.teal}" fill-opacity="0.25" />
        <!-- Glowing Arcade Marquee Arch Behind Boss -->
        <rect x="22" y="14" width="112" height="24" rx="4" fill="${PALETTE.ink}" stroke="${PALETTE.magenta}" stroke-width="3.2" />
        <text x="78" y="31" text-anchor="middle" fill="${PALETTE.yellow}" font-family="monospace" font-weight="900" font-size="11" textLength="102" lengthAdjust="spacingAndGlyphs">1ST: A.S.S. 999K</text>
        <!-- Ticket Crown & Smug Boss Head -->
        <polygon points="56,50 62,38 70,48 78,36 86,48 94,38 100,50" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="78" cy="64" r="17" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <rect x="63" y="58" width="13" height="6" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <rect x="80" y="58" width="13" height="6" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M68 72 Q78 79 88 72" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <!-- Flowing Prize-Ticket Cape & Arcade Champion Jacket -->
        <path d="M44 84 L112 84 L132 148 L24 148 Z" fill="${PALETTE.magenta}" fill-opacity="0.25" stroke="${PALETTE.ink}" stroke-width="3" stroke-dasharray="6 3" />
        <path d="M54 84 L102 84 L98 128 L58 128 Z" fill="${PALETTE.teal}" fill-opacity="0.7" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Dual Combo Lightning Fists -->
        <path d="M54 96 L24 88 M102 96 L132 88" stroke="${PALETTE.ink}" stroke-width="3.5" />
        <polyline points="20,84 10,70 22,64 12,50" fill="none" stroke="${PALETTE.yellow}" stroke-width="3.2" />
        <polyline points="136,84 146,70 134,64 144,50" fill="none" stroke="${PALETTE.yellow}" stroke-width="3.2" />
        <path d="M66 128 L58 158 M90 128 L98 158" stroke="${PALETTE.ink}" stroke-width="3.6" />
      `;

    // =========================================================================
    // ZONE 6: ANCHOR STORE CLEARANCE BASEMENT (3 Regular + Bigger Boss)
    // =========================================================================
    case 'vent_specter':
      return `
        <!-- Ceiling Metal HVAC Vent -->
        <rect x="24" y="12" width="80" height="22" rx="2" fill="${PALETTE.ink}" fill-opacity="0.18" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <line x1="34" y1="20" x2="94" y2="20" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <line x1="34" y1="27" x2="94" y2="27" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Roaring Icy Funnel Specter -->
        <path d="M36 34 C30 70 44 108 64 138 C84 108 98 70 92 34 Z" fill="${PALETTE.teal}" fill-opacity="0.38" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="54" cy="64" r="4.5" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <circle cx="74" cy="64" r="4.5" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <ellipse cx="64" cy="84" rx="8" ry="11" fill="${PALETTE.ink}" />
        <path d="M22 68 L34 68 M28 62 L28 74 M96 86 L108 86 M102 80 L102 92" stroke="${PALETTE.teal}" stroke-width="2.8" />
      `;
    case 'animatronic_santa':
      return `
        <ellipse cx="64" cy="142" rx="32" ry="4" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <!-- Crooked Mechanical Santa Hat -->
        <path d="M46 32 L64 10 L86 24 L82 32 Z" fill="${PALETTE.magenta}" fill-opacity="0.7" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="90" cy="24" r="5" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <!-- Cracked Animatronic Head & Beard -->
        <circle cx="64" cy="46" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="58" cy="43" r="2.5" fill="${PALETTE.magenta}" />
        <path d="M68 41 L73 46 M73 41 L68 46" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <path d="M48 54 L64 76 L80 54 Z" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <!-- Bolted Mechanical Suit & Brick Sack -->
        <rect x="44" y="64" width="40" height="44" rx="4" fill="${PALETTE.magenta}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <line x1="44" y1="88" x2="84" y2="88" stroke="${PALETTE.ink}" stroke-width="4" />
        <rect x="59" y="83" width="10" height="10" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M84 74 L106 80" stroke="${PALETTE.ink}" stroke-width="3" />
        <ellipse cx="106" cy="96" rx="14" ry="18" fill="${PALETTE.teal}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M54 108 L50 138 M74 108 L78 138" stroke="${PALETTE.ink}" stroke-width="3.2" />
      `;
    case 'stock_clerk':
      return `
        <ellipse cx="64" cy="142" rx="34" ry="4" fill="${PALETTE.teal}" fill-opacity="0.22" />
        <!-- Shivering Frostbitten Stock Clerk -->
        <circle cx="72" cy="38" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M64 26 L68 34 M76 25 L80 34" stroke="${PALETTE.teal}" stroke-width="2.6" />
        <circle cx="67" cy="37" r="2" fill="${PALETTE.ink}" />
        <circle cx="77" cy="37" r="2" fill="${PALETTE.ink}" />
        <path d="M64 46 L68 44 L72 46 L76 44 L80 46" fill="none" stroke="${PALETTE.teal}" stroke-width="2.6" />
        <path d="M58 54 L86 54 L84 100 L60 100 Z" fill="${PALETTE.teal}" fill-opacity="0.4" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M64 100 L58 136 M80 100 L86 136" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Frosted Box Cutter & Pallet Jack -->
        <path d="M58 68 L34 74" stroke="${PALETTE.ink}" stroke-width="3" />
        <polygon points="16,74 34,68 34,80" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M16 126 L56 126 L56 100" fill="none" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <circle cx="22" cy="134" r="5" fill="${PALETTE.ink}" />
        <circle cx="52" cy="134" r="5" fill="${PALETTE.ink}" />
      `;
    case 'thermostat_warden':
      return `
        <!-- BOSS (156x172): The Lockbox Thermostat Warden -->
        <ellipse cx="78" cy="162" rx="56" ry="6" fill="${PALETTE.teal}" fill-opacity="0.35" />
        <!-- Icicle Shoulder Spikes & Ductwork Helmet -->
        <polygon points="34,48 22,22 46,42" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <polygon points="122,48 134,22 110,42" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <rect x="52" y="18" width="52" height="34" rx="4" fill="${PALETTE.ink}" fill-opacity="0.18" stroke="${PALETTE.ink}" stroke-width="3.5" />
        <rect x="60" y="28" width="36" height="12" fill="${PALETTE.ink}" />
        <circle cx="69" cy="34" r="3.5" fill="${PALETTE.teal}" />
        <circle cx="87" cy="34" r="3.5" fill="${PALETTE.teal}" />
        <!-- Armored HVAC Torso with Locked 54°F Thermostat Box -->
        <rect x="34" y="54" width="88" height="72" rx="6" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.6" />
        <rect x="50" y="66" width="56" height="46" rx="4" fill="${PALETTE.yellow}" fill-opacity="0.38" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="78" cy="88" r="15" fill="${PALETTE.paper}" stroke="${PALETTE.teal}" stroke-width="3.2" />
        <text x="78" y="93" text-anchor="middle" fill="${PALETTE.ink}" font-family="monospace" font-weight="900" font-size="12">54°F</text>
        <!-- Twin Freon Exhaust Cannons -->
        <rect x="10" y="66" width="22" height="36" rx="3" fill="${PALETTE.teal}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="124" y="66" width="22" height="36" rx="3" fill="${PALETTE.teal}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M14 106 L8 122 M26 106 L28 124 M130 106 L128 124 M142 106 L148 122" stroke="${PALETTE.teal}" stroke-width="3" />
        <!-- Heavy Galvanized Legs -->
        <rect x="46" y="126" width="22" height="32" rx="3" fill="${PALETTE.ink}" fill-opacity="0.22" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <rect x="88" y="126" width="22" height="32" rx="3" fill="${PALETTE.ink}" fill-opacity="0.22" stroke="${PALETTE.ink}" stroke-width="3.4" />
      `;
    case 'sentient_jncos':
      return `
        <!-- Sentient JNCO Jeans (Zone 7 Cringe) -->
        <ellipse cx="64" cy="140" rx="44" ry="5" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <path d="M36 36 L92 36 L110 134 L68 134 L64 78 L60 134 L18 134 Z" fill="${PALETTE.teal}" fill-opacity="0.42" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <!-- Angry belt-loop eyes & zipper snarl -->
        <line x1="36" y1="44" x2="92" y2="44" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="52" cy="54" r="3.5" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="76" cy="54" r="3.5" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
        <path d="M46 48 L56 51 M82 48 L72 51" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M64 56 L64 72" stroke="${PALETTE.yellow}" stroke-width="2.6" stroke-dasharray="3 2" />
        <!-- Swinging wallet chain & giant cuffs -->
        <path d="M90 48 Q112 72 96 92" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" stroke-dasharray="4 3" />
        <path d="M22 122 L56 122 M72 122 L106 122" stroke="${PALETTE.magenta}" stroke-width="3" />
      `;
    case 'sticker_zealot':
      return `
        <!-- Bumper-Sticker Zealot (Zone 7 Cringe) -->
        <ellipse cx="64" cy="140" rx="30" ry="4" fill="${PALETTE.ink}" fill-opacity="0.12" />
        <circle cx="64" cy="36" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="59" cy="35" r="2.2" fill="${PALETTE.magenta}" />
        <circle cx="69" cy="35" r="2.2" fill="${PALETTE.magenta}" />
        <path d="M56 44 Q64 50 72 44" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Sandwich-board covered in bumper stickers -->
        <rect x="38" y="54" width="52" height="58" rx="3" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <rect x="43" y="60" width="42" height="11" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
        <text x="64" y="69" text-anchor="middle" fill="${PALETTE.ink}" font-family="monospace" font-weight="900" font-size="8">UFO 97</text>
        <rect x="43" y="76" width="42" height="11" fill="${PALETTE.teal}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2" />
        <text x="64" y="85" text-anchor="middle" fill="${PALETTE.ink}" font-family="monospace" font-weight="900" font-size="8">NO FEAR</text>
        <rect x="43" y="92" width="42" height="12" fill="${PALETTE.magenta}" fill-opacity="0.55" stroke="${PALETTE.ink}" stroke-width="2" />
        <path d="M52 112 L46 138 M76 112 L82 138" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M38 72 L16 66 M90 72 L112 62" stroke="${PALETTE.ink}" stroke-width="3" />
      `;
    case 'incense_elemental':
      return `
        <!-- Incense Elemental (Zone 7 Cringe) -->
        <ellipse cx="64" cy="138" rx="34" ry="5" fill="${PALETTE.magenta}" fill-opacity="0.24" />
        <path d="M40 132 L88 132 L78 118 L50 118 Z" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M56 118 C30 100 28 66 48 44 C60 28 84 30 92 50 C102 74 96 102 72 118 Z" fill="${PALETTE.magenta}" fill-opacity="0.34" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M44 82 Q64 66 84 82 M46 98 Q64 88 82 98" fill="none" stroke="${PALETTE.teal}" stroke-width="2.6" />
        <circle cx="54" cy="60" r="4" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <circle cx="74" cy="60" r="4" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M56 76 Q64 70 72 76" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <path d="M52 28 Q58 16 66 24 M74 26 Q82 14 88 22" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.6" />
      `;
    case 'lava_hierophant':
      return `
        <!-- BOSS (156x172): The Waxen Lava-Lamp Hierophant -->
        <ellipse cx="78" cy="162" rx="54" ry="6" fill="${PALETTE.magenta}" fill-opacity="0.3" />
        <!-- Velvet UV Halo & Brass Crown Cap -->
        <circle cx="78" cy="62" r="52" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.4" stroke-dasharray="6 5" />
        <polygon points="56,30 62,12 78,20 94,12 100,30" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Giant Glass Lava-Lamp Body -->
        <path d="M54 30 L34 114 L52 138 L104 138 L122 114 L102 30 Z" fill="${PALETTE.magenta}" fill-opacity="0.32" stroke="${PALETTE.ink}" stroke-width="3.6" />
        <!-- Glowing Floating Wax Blobs & Face -->
        <ellipse cx="78" cy="66" rx="22" ry="15" fill="${PALETTE.magenta}" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <circle cx="69" cy="64" r="3.5" fill="${PALETTE.yellow}" />
        <circle cx="87" cy="64" r="3.5" fill="${PALETTE.yellow}" />
        <path d="M68 74 Q78 80 88 74" fill="none" stroke="${PALETTE.paper}" stroke-width="2.6" />
        <ellipse cx="64" cy="102" rx="14" ry="11" fill="${PALETTE.teal}" fill-opacity="0.7" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <ellipse cx="94" cy="112" rx="12" ry="9" fill="${PALETTE.yellow}" fill-opacity="0.75" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <!-- Beaded-Curtain Sleeves -->
        <path d="M40 84 L12 74 M116 84 L144 74" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <path d="M18 76 L18 112 M26 78 L26 114 M130 78 L130 114 M138 76 L138 112" stroke="${PALETTE.teal}" stroke-width="2.4" stroke-dasharray="3 3" />
        <!-- Heavy Brass Lamp Base -->
        <polygon points="48,138 108,138 116,158 40,158" fill="${PALETTE.ink}" fill-opacity="0.86" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <line x1="56" y1="148" x2="100" y2="148" stroke="${PALETTE.yellow}" stroke-width="2.8" />
      `;
    case 'dumpster_raccoon':
      return `
        <!-- Dumpster Raccoon (Zone 8 Grease) -->
        <ellipse cx="64" cy="138" rx="34" ry="5" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <path d="M34 94 C32 68 54 58 78 64 C96 68 102 92 92 108 C76 122 40 120 34 94 Z" fill="${PALETTE.ink}" fill-opacity="0.22" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Striped Tail -->
        <path d="M90 92 Q114 78 110 54" fill="none" stroke="${PALETTE.ink}" stroke-width="7" />
        <path d="M94 86 L102 82 M103 74 L111 70 M107 62 L113 58" stroke="${PALETTE.paper}" stroke-width="3" />
        <!-- Bandit Mask Head & Hairnet -->
        <circle cx="48" cy="60" r="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <polygon points="36,48 33,36 44,44" fill="${PALETTE.ink}" />
        <polygon points="58,46 62,35 50,43" fill="${PALETTE.ink}" />
        <rect x="35" y="54" width="26" height="9" rx="4" fill="${PALETTE.ink}" />
        <circle cx="43" cy="58" r="2.2" fill="${PALETTE.yellow}" />
        <circle cx="53" cy="58" r="2.2" fill="${PALETTE.yellow}" />
        <polygon points="48,66 44,71 52,71" fill="${PALETTE.ink}" />
        <!-- Greasy Garlic Knot in Paws -->
        <circle cx="24" cy="86" r="7" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <path d="M46 116 L42 134 M74 116 L78 134" stroke="${PALETTE.ink}" stroke-width="3" />
      `;
    case 'rogue_forklift':
      return `
        <!-- Rogue Forklift (Zone 8 Grease) -->
        <ellipse cx="64" cy="140" rx="44" ry="5" fill="${PALETTE.ink}" fill-opacity="0.16" />
        <!-- Roll Cage & Flashing Beacon -->
        <path d="M52 72 L58 34 L100 34 L104 72" fill="none" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <circle cx="78" cy="26" r="6" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <path d="M68 18 L62 12 M88 18 L94 12" stroke="${PALETTE.yellow}" stroke-width="2.5" />
        <!-- Orange-Yellow Chassis -->
        <rect x="48" y="72" width="62" height="44" rx="5" fill="${PALETTE.yellow}" fill-opacity="0.78" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <path d="M56 86 L72 86 M56 96 L72 96" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Angry Headlight Eyes -->
        <circle cx="56" cy="79" r="3.5" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
        <!-- Vertical Mast & Steel Forks -->
        <line x1="42" y1="36" x2="42" y2="124" stroke="${PALETTE.ink}" stroke-width="4.5" />
        <path d="M42 114 L12 114 M42 122 L14 122" stroke="${PALETTE.ink}" stroke-width="3.6" />
        <!-- Heavy Wheels -->
        <circle cx="62" cy="122" r="12" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="62" cy="122" r="4" fill="${PALETTE.paper}" />
        <circle cx="96" cy="122" r="11" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="3" />
        <circle cx="96" cy="122" r="4" fill="${PALETTE.paper}" />
      `;
    case 'cologne_smuggler':
      return `
        <!-- Off-Brand Cologne Smuggler (Zone 8 Perfume) -->
        <ellipse cx="64" cy="140" rx="34" ry="4" fill="${PALETTE.teal}" fill-opacity="0.25" />
        <circle cx="64" cy="34" r="13" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M46 25 L82 25 L76 16 L52 16 Z" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <rect x="52" y="30" width="24" height="6" rx="2" fill="${PALETTE.ink}" />
        <!-- Flashed Open Trench Coat lined with Bootleg Bottles -->
        <path d="M48 50 L80 50 L102 118 L26 118 Z" fill="${PALETTE.ink}" fill-opacity="0.24" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <rect x="42" y="64" width="9" height="15" rx="1.5" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2" />
        <rect x="55" y="68" width="9" height="15" rx="1.5" fill="${PALETTE.magenta}" fill-opacity="0.65" stroke="${PALETTE.ink}" stroke-width="2" />
        <rect x="68" y="64" width="9" height="15" rx="1.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
        <rect x="80" y="72" width="9" height="15" rx="1.5" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2" />
        <!-- Perfume Mist Cloud -->
        <path d="M18 56 Q26 48 34 56 M96 54 Q104 46 112 54" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.6" />
        <path d="M54 118 L50 138 M74 118 L78 138" stroke="${PALETTE.ink}" stroke-width="3.2" />
      `;
    case 'pallet_king':
      return `
        <!-- BOSS (156x172): The Loading-Dock Pallet King -->
        <ellipse cx="78" cy="162" rx="60" ry="6" fill="${PALETTE.yellow}" fill-opacity="0.38" />
        <!-- Hardhat Crown -->
        <path d="M56 38 C56 18 100 18 100 38 Z" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <polygon points="62,22 70,10 78,20 86,10 94,22" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <rect x="58" y="38" width="40" height="22" rx="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="69" cy="48" r="3" fill="${PALETTE.ink}" />
        <circle cx="87" cy="48" r="3" fill="${PALETTE.ink}" />
        <path d="M68 55 L88 55" stroke="${PALETTE.ink}" stroke-width="3" />
        <!-- Stacked Oak Pallet Armor Torso -->
        <rect x="30" y="62" width="96" height="68" rx="4" fill="${PALETTE.yellow}" fill-opacity="0.58" stroke="${PALETTE.ink}" stroke-width="3.6" />
        <line x1="30" y1="80" x2="126" y2="80" stroke="${PALETTE.ink}" stroke-width="3" />
        <line x1="30" y1="98" x2="126" y2="98" stroke="${PALETTE.ink}" stroke-width="3" />
        <line x1="30" y1="114" x2="126" y2="114" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="54" y="68" width="48" height="24" rx="2" fill="${PALETTE.teal}" fill-opacity="0.6" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <text x="78" y="84" text-anchor="middle" fill="${PALETTE.ink}" font-family="monospace" font-weight="900" font-size="11">SURGE</text>
        <!-- Shrink-Wrapped Arms & Pressure-Washer Lance -->
        <rect x="10" y="70" width="18" height="42" rx="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3" />
        <rect x="128" y="70" width="18" height="42" rx="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3" />
        <path d="M12 114 L6 132 M22 114 L24 134" stroke="${PALETTE.yellow}" stroke-width="3.2" />
        <!-- Forklift-Grade Legs -->
        <rect x="44" y="130" width="24" height="28" rx="3" fill="${PALETTE.ink}" fill-opacity="0.75" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <rect x="88" y="130" width="24" height="28" rx="3" fill="${PALETTE.ink}" fill-opacity="0.75" stroke="${PALETTE.ink}" stroke-width="3.4" />
      `;
    case 'step_gear_gremlin':
      return `
        <!-- Escalator Step-Gear Gremlin (Zone 9 Grease) -->
        <ellipse cx="64" cy="138" rx="36" ry="5" fill="${PALETTE.yellow}" fill-opacity="0.32" />
        <!-- Jagged Escalator Comb-Plate Torso -->
        <rect x="34" y="64" width="60" height="44" rx="4" fill="${PALETTE.ink}" fill-opacity="0.22" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M36 76 L92 76 M36 86 L92 86 M36 96 L92 96" stroke="${PALETTE.yellow}" stroke-width="2.6" />
        <!-- Greasy Gear Head & Eyes -->
        <circle cx="64" cy="44" r="16" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="58" cy="42" r="3" fill="${PALETTE.magenta}" />
        <circle cx="70" cy="42" r="3" fill="${PALETTE.magenta}" />
        <path d="M55 52 L60 49 L64 53 L68 49 L73 52" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Oil Wrench & Cog Claws -->
        <path d="M34 74 L14 66 M94 74 L112 64" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <circle cx="114" cy="60" r="8" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M48 108 L44 134 M80 108 L84 134" stroke="${PALETTE.ink}" stroke-width="3.4" />
      `;
    case 'skylight_draft':
      return `
        <!-- Atrium Skylight Draft (Zone 9 A/C) -->
        <ellipse cx="64" cy="138" rx="34" ry="5" fill="${PALETTE.teal}" fill-opacity="0.3" />
        <path d="M26 30 L102 30 L84 128 C74 136 54 136 44 128 Z" fill="${PALETTE.teal}" fill-opacity="0.28" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <path d="M32 48 Q64 36 96 48 M38 72 Q64 60 90 72 M42 96 Q64 84 86 96" fill="none" stroke="${PALETTE.teal}" stroke-width="2.8" />
        <circle cx="52" cy="58" r="3.5" fill="${PALETTE.ink}" />
        <circle cx="76" cy="58" r="3.5" fill="${PALETTE.ink}" />
        <path d="M54 78 Q64 86 74 78" fill="none" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <polygon points="36,30 42,16 48,30" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <polygon points="80,30 86,16 92,30" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
      `;
    case 'handrail_shock':
      return `
        <!-- Rubber-Handrail Static Shock (Zone 9 Static) -->
        <ellipse cx="64" cy="140" rx="38" ry="5" fill="${PALETTE.magenta}" fill-opacity="0.2" />
        <path d="M22 126 C20 84 36 34 64 32 C92 30 108 82 104 126" fill="none" stroke="${PALETTE.ink}" stroke-width="11" />
        <path d="M22 126 C20 84 36 34 64 32 C92 30 108 82 104 126" fill="none" stroke="${PALETTE.teal}" stroke-width="2.8" stroke-dasharray="6 6" />
        <circle cx="56" cy="48" r="3.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="72" cy="48" r="3.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2" />
        <polyline points="42,74 58,64 52,88 72,76 66,104 86,90" fill="none" stroke="${PALETTE.magenta}" stroke-width="3.2" />
        <polyline points="14,52 24,60 16,72" fill="none" stroke="${PALETTE.yellow}" stroke-width="2.6" />
        <polyline points="114,52 104,60 112,72" fill="none" stroke="${PALETTE.yellow}" stroke-width="2.6" />
      `;
    case 'diffuser_sentry':
      return `
        <!-- Penthouse Diffuser Sentry (Zone 9 Perfume) -->
        <ellipse cx="64" cy="140" rx="30" ry="4" fill="${PALETTE.ink}" fill-opacity="0.14" />
        <rect x="44" y="34" width="40" height="62" rx="6" fill="${PALETTE.yellow}" fill-opacity="0.58" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <circle cx="64" cy="54" r="10" fill="${PALETTE.ink}" />
        <circle cx="64" cy="54" r="4" fill="${PALETTE.magenta}" />
        <line x1="50" y1="74" x2="78" y2="74" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <line x1="50" y1="84" x2="78" y2="84" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <!-- Twin Perfume Spray Nozzles & Mist -->
        <rect x="24" y="48" width="20" height="10" rx="2" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <rect x="84" y="48" width="20" height="10" rx="2" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <path d="M10 40 L22 50 M8 54 L22 54 M10 66 L22 57 M118 40 L106 50 M120 54 L106 54 M118 66 L106 57" stroke="${PALETTE.magenta}" stroke-width="2.4" />
        <path d="M54 96 L46 136 M74 96 L82 136 M64 96 L64 134" stroke="${PALETTE.ink}" stroke-width="3.2" />
      `;
    case 'vip_bouncer':
      return `
        <!-- Velvet-Rope VIP Bouncer (Zone 9 Cringe) -->
        <ellipse cx="64" cy="140" rx="34" ry="4" fill="${PALETTE.ink}" fill-opacity="0.16" />
        <circle cx="64" cy="36" r="14" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <!-- Indoor Mirror Shades & Earbud -->
        <rect x="50" y="31" width="12" height="6" rx="1.5" fill="${PALETTE.ink}" />
        <rect x="66" y="31" width="12" height="6" rx="1.5" fill="${PALETTE.ink}" />
        <line x1="62" y1="34" x2="66" y2="34" stroke="${PALETTE.ink}" stroke-width="2.4" />
        <path d="M57 44 L71 42" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <!-- Black Club-Promoter Suit -->
        <path d="M40 54 L88 54 L84 108 L44 108 Z" fill="${PALETTE.ink}" fill-opacity="0.86" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <polygon points="60,54 68,54 64,74" fill="${PALETTE.paper}" />
        <!-- Brass Stanchion & Velvet Rope -->
        <line x1="22" y1="60" x2="22" y2="136" stroke="${PALETTE.yellow}" stroke-width="4" />
        <circle cx="22" cy="56" r="5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.2" />
        <path d="M22 66 Q44 92 104 68" fill="none" stroke="${PALETTE.magenta}" stroke-width="4" />
        <path d="M54 108 L50 138 M74 108 L78 138" stroke="${PALETTE.ink}" stroke-width="3.4" />
      `;
    case 'wisher_boss':
      return `
        <!-- FINAL BOSS: The Peaked-in-'97 King (156x172 bespoke canvas) -->
        <ellipse cx="78" cy="164" rx="58" ry="6" fill="${PALETTE.ink}" fill-opacity="0.16" />
        <!-- Background Humming CRT Security Monitors -->
        <rect x="6" y="18" width="38" height="28" rx="3" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <rect x="10" y="22" width="30" height="20" rx="1.5" fill="${PALETTE.teal}" fill-opacity="0.45" />
        <line x1="12" y1="28" x2="36" y2="28" stroke="${PALETTE.paper}" stroke-width="1.6" />
        <line x1="12" y1="35" x2="34" y2="35" stroke="${PALETTE.yellow}" stroke-width="1.6" />
        <rect x="112" y="16" width="38" height="28" rx="3" fill="${PALETTE.ink}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <rect x="116" y="20" width="30" height="20" rx="1.5" fill="${PALETTE.magenta}" fill-opacity="0.38" />
        <polyline points="118,32 124,25 130,34 136,24 142,30" fill="none" stroke="${PALETTE.yellow}" stroke-width="2" />
        <!-- Executive Leather Swivel Chair Back -->
        <path d="M40 52 C40 38 116 38 116 52 L112 124 L44 124 Z" fill="${PALETTE.ink}" fill-opacity="0.22" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <!-- Stacked Surge Cases at Feet -->
        <rect x="108" y="128" width="34" height="28" rx="2" fill="${PALETTE.teal}" fill-opacity="0.4" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <text x="125" y="146" text-anchor="middle" font-size="9" font-weight="900" fill="${PALETTE.ink}">SURGE</text>
        <!-- Spiky Bright-Yellow Frosted Tips Hair -->
        <polygon points="56,36 52,16 64,28 69,10 78,26 87,10 92,28 104,16 100,36" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <!-- Smug Head & Indoor Shades / Cocky Grin -->
        <circle cx="78" cy="48" r="18" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.4" />
        <path d="M64 44 L74 46 M82 46 L92 44" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <circle cx="70" cy="49" r="2.6" fill="${PALETTE.ink}" />
        <circle cx="86" cy="49" r="2.6" fill="${PALETTE.ink}" />
        <path d="M69 57 Q78 63 89 55" fill="none" stroke="${PALETTE.magenta}" stroke-width="3" />
        <!-- White Puka Shell Necklace -->
        <circle cx="67" cy="67" r="3" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="73" cy="70" r="3.2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="79" cy="71" r="3.2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="85" cy="70" r="3.2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2" />
        <circle cx="91" cy="67" r="3" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2" />
        <!-- Untucked Plaid Flannel Over Dark Tee -->
        <path d="M46 72 L110 72 L114 128 L94 124 L86 130 L78 124 L70 130 L62 124 L42 128 Z" fill="${PALETTE.magenta}" fill-opacity="0.34" stroke="${PALETTE.ink}" stroke-width="3.2" />
        <rect x="66" y="72" width="24" height="52" fill="${PALETTE.ink}" fill-opacity="0.82" />
        <line x1="50" y1="88" x2="66" y2="88" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="50" y1="104" x2="66" y2="104" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="90" y1="88" x2="108" y2="88" stroke="${PALETTE.ink}" stroke-width="2" />
        <line x1="90" y1="104" x2="108" y2="104" stroke="${PALETTE.ink}" stroke-width="2" />
        <!-- Raised Left Arm Flipping Glowing Cursed Silver Dollar -->
        <path d="M46 82 L22 72 L24 54" fill="none" stroke="${PALETTE.ink}" stroke-width="3.6" />
        <circle cx="24" cy="42" r="11" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.8" />
        <text x="24" y="46" text-anchor="middle" font-size="11" font-weight="900" fill="${PALETTE.ink}">$1</text>
        <path d="M12 30 L17 34 M36 30 L31 34 M24 24 L24 29" stroke="${PALETTE.teal}" stroke-width="2.4" />
        <!-- Right Arm Holding Neon-Green Surge Tallboy -->
        <path d="M110 82 L132 94" fill="none" stroke="${PALETTE.ink}" stroke-width="3.6" />
        <rect x="128" y="74" width="16" height="28" rx="3" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.6" />
        <line x1="131" y1="86" x2="141" y2="82" stroke="${PALETTE.yellow}" stroke-width="2.8" />
        <!-- Baggy '97 Denim Jeans & Sneakers -->
        <path d="M56 126 L52 158 L68 158 L74 128 M82 128 L88 158 L104 158 L100 126" fill="${PALETTE.teal}" fill-opacity="0.32" stroke="${PALETTE.ink}" stroke-width="3.2" />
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

const BIG_BOSS_KEYS = new Set([
  'late_fee_lich',
  'high_score_king',
  'thermostat_warden',
  'lava_hierophant',
  'pallet_king',
  'wisher_boss',
]);

/**
 * Big dramatic swivel-chair reveal portrait for the Locked Management Office staged scene.
 */
export function renderBossRevealPortraitSvg(size = 186): string {
  const height = Math.round(size * (180 / 220));
  return `
<svg class="art-svg boss-reveal-portrait-svg" viewBox="0 0 220 180" width="${size}" height="${height}" role="img" aria-label="Management Office Reveal Portrait">
  <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
    <!-- CRT Monitor Wall Backdrop -->
    <rect x="6" y="8" width="208" height="164" rx="8" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3" />
    <rect x="16" y="18" width="52" height="36" rx="3" fill="${PALETTE.ink}" />
    <rect x="20" y="22" width="44" height="28" fill="${PALETTE.teal}" fill-opacity="0.5" />
    <circle cx="42" cy="36" r="6" fill="none" stroke="${PALETTE.paper}" stroke-width="2" />
    <rect x="152" y="18" width="52" height="36" rx="3" fill="${PALETTE.ink}" />
    <rect x="156" y="22" width="44" height="28" fill="${PALETTE.magenta}" fill-opacity="0.45" />
    <polyline points="160,40 168,28 176,42 184,26 196,36" fill="none" stroke="${PALETTE.yellow}" stroke-width="2.2" />
    <rect x="16" y="64" width="46" height="32" rx="3" fill="${PALETTE.ink}" />
    <rect x="20" y="68" width="38" height="24" fill="${PALETTE.yellow}" fill-opacity="0.4" />
    <rect x="158" y="64" width="46" height="32" rx="3" fill="${PALETTE.ink}" />
    <rect x="162" y="68" width="38" height="24" fill="${PALETTE.teal}" fill-opacity="0.4" />
    <!-- High-Back Swivel Chair -->
    <path d="M68 48 C68 28 152 28 152 48 L148 168 L72 168 Z" fill="${PALETTE.ink}" fill-opacity="0.2" stroke="${PALETTE.ink}" stroke-width="3" />
    <!-- Frosted Tips Spikes -->
    <polygon points="82,46 76,18 92,34 99,12 110,32 121,12 128,34 144,18 138,46" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="3" />
    <!-- Head & Smug Grin -->
    <circle cx="110" cy="64" r="24" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="3.6" />
    <path d="M93 58 L105 61 M115 61 L127 58" stroke="${PALETTE.ink}" stroke-width="3" />
    <circle cx="100" cy="65" r="3" fill="${PALETTE.ink}" />
    <circle cx="120" cy="65" r="3" fill="${PALETTE.ink}" />
    <path d="M97 75 Q110 84 125 73" fill="none" stroke="${PALETTE.magenta}" stroke-width="3.2" />
    <!-- Puka Shell Necklace -->
    <circle cx="94" cy="91" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <circle cx="102" cy="95" r="4.2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <circle cx="110" cy="96" r="4.2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <circle cx="118" cy="95" r="4.2" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <circle cx="126" cy="91" r="4" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <!-- Untucked Plaid Flannel Shoulders -->
    <path d="M64 168 L72 100 L148 100 L156 168 Z" fill="${PALETTE.magenta}" fill-opacity="0.34" stroke="${PALETTE.ink}" stroke-width="3.2" />
    <rect x="94" y="100" width="32" height="68" fill="${PALETTE.ink}" fill-opacity="0.82" />
    <line x1="72" y1="120" x2="94" y2="120" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <line x1="70" y1="142" x2="94" y2="142" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <line x1="126" y1="120" x2="148" y2="120" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <line x1="126" y1="142" x2="150" y2="142" stroke="${PALETTE.ink}" stroke-width="2.2" />
    <!-- Glowing Cursed Silver Dollar Held Up -->
    <circle cx="48" cy="126" r="16" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="3" />
    <text x="48" y="131" text-anchor="middle" font-size="14" font-weight="900" fill="${PALETTE.ink}">$1</text>
    <path d="M32 108 L38 114 M64 108 L58 114 M48 100 L48 107" stroke="${PALETTE.teal}" stroke-width="2.6" />
    <!-- Surge Tallboy Can on Desk -->
    <rect x="164" y="122" width="24" height="40" rx="4" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2.8" />
    <text x="176" y="146" text-anchor="middle" font-size="8" font-weight="900" fill="${PALETTE.ink}">SURGE</text>
  </g>
</svg>`.trim();
}

export function renderMonsterSvg(
  visualKey: string,
  name: string,
  size = 152,
  isBoss = false,
): string {
  const bigCanvas = BIG_BOSS_KEYS.has(visualKey);
  const viewBox = bigCanvas ? '0 0 156 172' : '0 0 128 152';
  const renderedWidth = isBoss || bigCanvas ? Math.round(size * 1.24) : size;
  const renderedHeight = Math.round(
    renderedWidth * (bigCanvas ? 172 / 156 : 152 / 128),
  );
  return `
<svg class="art-svg monster-svg ${isBoss || bigCanvas ? 'boss-svg' : ''}" viewBox="${viewBox}" width="${renderedWidth}" height="${renderedHeight}" role="img" aria-label="${name}">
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
  } else if (zoneId === 'dept_store') {
    inner = `
      <rect x="18" y="24" width="28" height="30" rx="4" fill="${PALETTE.magenta}" fill-opacity="0.28" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <rect x="26" y="15" width="12" height="9" fill="${PALETTE.ink}" />
      <path d="M48 19 L58 13 M49 24 L60 24 M48 29 L58 35" stroke="${PALETTE.teal}" stroke-width="2.6" />
    `;
  } else if (zoneId === 'video_rental') {
    inner = `
      <rect x="8" y="18" width="48" height="30" rx="3" fill="${PALETTE.ink}" fill-opacity="0.85" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <circle cx="22" cy="33" r="6" fill="${PALETTE.paper}" />
      <circle cx="42" cy="33" r="6" fill="${PALETTE.paper}" />
      <rect x="27" y="29" width="10" height="8" fill="${PALETTE.yellow}" />
      <polyline points="12,12 18,16 24,10 30,15" fill="none" stroke="${PALETTE.magenta}" stroke-width="2.6" />
    `;
  } else if (zoneId === 'the_arcade') {
    inner = `
      <path d="M16 54 L18 14 L46 14 L48 54 Z" fill="${PALETTE.teal}" fill-opacity="0.35" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <rect x="21" y="18" width="22" height="14" rx="2" fill="${PALETTE.ink}" />
      <line x1="25" y1="25" x2="39" y2="25" stroke="${PALETTE.yellow}" stroke-width="2.5" />
      <line x1="27" y1="40" x2="27" y2="33" stroke="${PALETTE.ink}" stroke-width="2.6" />
      <circle cx="27" cy="32" r="3" fill="${PALETTE.magenta}" />
      <circle cx="38" cy="39" r="2.5" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="1.8" />
    `;
  } else if (zoneId === 'clearance_basement') {
    inner = `
      <rect x="12" y="14" width="40" height="36" rx="5" fill="${PALETTE.teal}" fill-opacity="0.32" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <circle cx="32" cy="32" r="11" fill="${PALETTE.paper}" stroke="${PALETTE.ink}" stroke-width="2.6" />
      <line x1="32" y1="32" x2="25" y2="26" stroke="${PALETTE.magenta}" stroke-width="2.8" />
      <polygon points="18,50 22,58 26,50" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2" />
      <polygon points="38,50 42,58 46,50" fill="${PALETTE.teal}" stroke="${PALETTE.ink}" stroke-width="2" />
    `;
  } else if (zoneId === 'novelty_wing') {
    // 1997 Lava Lamp
    inner = `
      <path d="M24 52 L20 34 C20 20 26 12 32 12 C38 12 44 20 44 34 L40 52 Z" fill="${PALETTE.magenta}" fill-opacity="0.32" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <circle cx="31" cy="36" r="5" fill="${PALETTE.yellow}" />
      <circle cx="35" cy="24" r="3.5" fill="${PALETTE.teal}" />
      <rect x="20" y="50" width="24" height="6" rx="1.5" fill="${PALETTE.ink}" />
    `;
  } else if (zoneId === 'service_corridors') {
    // Loading Dock Forklift / Pallet
    inner = `
      <rect x="22" y="28" width="28" height="20" rx="3" fill="${PALETTE.yellow}" fill-opacity="0.72" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <line x1="18" y1="16" x2="18" y2="50" stroke="${PALETTE.ink}" stroke-width="3.2" />
      <line x1="8" y1="48" x2="18" y2="48" stroke="${PALETTE.ink}" stroke-width="3" />
      <circle cx="28" cy="50" r="5" fill="${PALETTE.ink}" />
      <circle cx="44" cy="50" r="5" fill="${PALETTE.ink}" />
      <circle cx="36" cy="22" r="3.5" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
    `;
  } else if (zoneId === 'escalator_tower') {
    // Escalator Tower: Ascending Escalator & Shutter Lock
    inner = `
      <path d="M10 52 L48 16 L54 16 L54 24 L20 52 Z" fill="${PALETTE.teal}" fill-opacity="0.38" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <path d="M12 44 L42 16" fill="none" stroke="${PALETTE.ink}" stroke-width="2.6" />
      <rect x="38" y="34" width="16" height="16" rx="2" fill="${PALETTE.yellow}" stroke="${PALETTE.ink}" stroke-width="2.6" />
      <path d="M42 34 C42 26 50 26 50 34" fill="none" stroke="${PALETTE.ink}" stroke-width="2.4" />
    `;
  } else {
    // Locked Management Office: Mahogany Door & Glowing CRT Wall
    inner = `
      <rect x="14" y="10" width="36" height="46" rx="3" fill="${PALETTE.yellow}" fill-opacity="0.45" stroke="${PALETTE.ink}" stroke-width="2.8" />
      <rect x="20" y="16" width="24" height="14" rx="2" fill="${PALETTE.ink}" />
      <line x1="24" y1="23" x2="40" y2="23" stroke="${PALETTE.teal}" stroke-width="2.4" />
      <circle cx="42" cy="39" r="3" fill="${PALETTE.magenta}" stroke="${PALETTE.ink}" stroke-width="2" />
    `;
  }

  return `
<svg class="art-svg zone-icon-svg" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">
  <g filter="url(#wobbly-ink)" stroke-linecap="round" stroke-linejoin="round">
    ${inner}
  </g>
</svg>`.trim();
}
