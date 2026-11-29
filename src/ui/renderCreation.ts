import { INFO_DESK_NPC } from '../content/index';
import type { ContentRegistry, PlayerClass } from '../content/types';
import { createEmptyEquipment } from '../engine/index';
import { renderHeroSvg } from './art/heroSvg';
import { renderInfoDeskClerkSvg } from './art/npcSvg';
import { escapeHtml } from './helpers';

interface ClassMeta {
  id: PlayerClass;
  title: string;
  prime: string;
  economy: string;
  bonus: string;
  blurb: string;
  previewEquip: Partial<ReturnType<typeof createEmptyEquipment>>;
}

const CLASS_CARDS: ClassMeta[] = [
  {
    id: 'security',
    title: 'Security',
    prime: 'Guts (Tank & Stun)',
    economy: 'Food / Stomach',
    bonus: '+50% Base Max HP',
    blurb:
      'Overworked mall cop swinging four-pound Maglites, writing devastating citations, and scavenging breakroom feasts.',
    previewEquip: {
      weapon: 'd_cell_maglite',
      shirt: 'security_polo',
      pants: 'pleated_khakis',
      offhand: 'laminated_clipboard',
    },
  },
  {
    id: 'goth',
    title: 'Goth',
    prime: 'Edge (Static & Bleed)',
    economy: 'Buzz / Jitters',
    bonus: '+50% Base Max MP',
    blurb:
      'Hot Topic occultist weaponizing sarcastic sighs, chrome wallet chains, and hyper-caffeinated Surge reductions.',
    previewEquip: {
      weapon: 'spiked_wallet_chain',
      shirt: 'oversized_band_tee',
      pants: 'jnco_jeans',
      hat: 'velour_bucket_hat',
    },
  },
  {
    id: 'hustler',
    title: 'Hustler',
    prime: 'Hustle (Crit, Blind & Loot)',
    economy: 'Booze / Liver',
    bonus: 'Tempo, Dodge & Pickpocket',
    blurb:
      'Mid-aisle schemer pairing laser-pointer marks, bootleg cologne spritzes, and contraband nightcap cocktails.',
    previewEquip: {
      weapon: 'keychain_laser_pointer',
      shirt: 'shiny_kiosk_vest',
      pants: 'tear_away_track_pants',
      hat: 'clearance_visor',
    },
  },
];

export function renderCreationScreen(
  draftName: string,
  selectedClass: PlayerClass,
  content: ContentRegistry,
  devMode = false,
): string {
  const cardsHtml = CLASS_CARDS.map((card) => {
    const equip = { ...createEmptyEquipment(), ...card.previewEquip };
    const isSelected = card.id === selectedClass;
    return `
      <div
        class="class-card ${isSelected ? 'selected' : ''}"
        role="button"
        tabindex="0"
        data-action="select-class"
        data-class="${card.id}"
        aria-pressed="${isSelected}"
      >
        ${renderHeroSvg({ playerClass: card.id, equipment: equip, content, size: 112 })}
        <h3>${card.title}</h3>
        <div>
          <span class="tag">${card.prime}</span>
          <span class="tag teal">${card.economy}</span>
        </div>
        <p><strong>${card.bonus}</strong></p>
        <p>${escapeHtml(card.blurb)}</p>
      </div>
    `;
  }).join('');

  return `
    <div class="creation-wrap">
      <div class="creation-receipt-top">
        <div class="banner-stamp">SUBURBAN MALL TIME-LOOP RECEIPT #101797</div>
        <h1>ANCHOR STORE '97</h1>
        <p class="creation-tagline">
          It is eternally <strong>Friday, October 17, 1997</strong>. Someone's wish welded the security gates shut&mdash;and you're trapped inside too.
          Every lock you break brings the mall closer to closing time and the way out.
        </p>
        <div class="npc-desk-header creation-desk-note">
          ${renderInfoDeskClerkSvg(68)}
          <div>
            <span class="tag teal">${escapeHtml(INFO_DESK_NPC.nameTag)}</span>
            <p style="margin:4px 0 0; font-size:12.5px;">
              &ldquo;${escapeHtml(INFO_DESK_NPC.throughline)} <em>${escapeHtml(INFO_DESK_NPC.catchphrase)}</em>&rdquo;
            </p>
          </div>
        </div>
      </div>

      <form id="creation-form" data-action="start-run">
        <div class="name-field-row">
          <label for="hero-name-input"><strong>SHOPPER NAME:</strong></label>
          <input
            id="hero-name-input"
            class="name-input"
            type="text"
            maxlength="24"
            placeholder="e.g. Paul, Raven, Vince..."
            value="${escapeHtml(draftName)}"
            required
          />
          <button type="submit" class="btn-primary">
            Clock In (Start Day 1) &rarr;
          </button>
          ${
            devMode
              ? `<button type="button" class="btn-yellow" data-action="dev-jump-zone-7">[Dev: Jump to Zone 7 (L6)]</button>
                 <button type="button" class="btn-primary" data-action="dev-jump-office">[Dev: Jump to Office (L10)]</button>
                 <button type="button" class="btn-small" data-action="dev-jump-late-game">[Dev: Jump to L6 Warden]</button>`
              : ''
          }
        </div>

        <div class="class-grid">
          ${cardsHtml}
        </div>
      </form>
    </div>
  `;
}
