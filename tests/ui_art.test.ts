import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  addItem,
  createEmptyEquipment,
  createNewCharacter,
  equipItem,
  startCombat,
} from '../src/engine/index';
import { renderGlobalSvgDefs } from '../src/ui/art/svgDefs';
import { renderHeroSvg } from '../src/ui/art/heroSvg';
import {
  renderBossRevealPortraitSvg,
  renderCompanionSvg,
  renderMonsterSvg,
  renderZoneIconSvg,
} from '../src/ui/art/monstersSvg';
import { renderCreationScreen } from '../src/ui/renderCreation';
import { renderLeftSidebar } from '../src/ui/renderSidebar';
import { renderRightPane } from '../src/ui/renderRightPane';
import { renderCenterViewport, renderCampaignEndScreen, type MainTab } from '../src/ui/renderCenter';
import { escapeHtml } from '../src/ui/helpers';

describe('SVG Art & UI View Renderers (Zones 1-6)', () => {
  it('defines the exact GDD #wobbly-ink SVG filter', () => {
    const defs = renderGlobalSvgDefs();
    expect(defs).toContain('id="wobbly-ink"');
    expect(defs).toContain('type="fractalNoise"');
    expect(defs).toContain('baseFrequency="0.03"');
    expect(defs).toContain('numOctaves="2"');
    expect(defs).toContain('scale="2.2"');
  });

  it('renders a distinct wobbly-ink SVG doodle for EVERY monster (all 22) and EVERY zone (6 + Novelty teaser), with bigger bosses', () => {
    const monsterSvgs = new Map<string, string>();
    for (const m of Object.values(CONTENT.monsters)) {
      expect(m.visualKey, `Missing visualKey on ${m.id}`).toBeTruthy();
      const svg = renderMonsterSvg(m.visualKey!, m.name, 136, Boolean(m.isBoss));
      expect(svg).toContain('filter="url(#wobbly-ink)"');
      expect(svg).toContain('stroke-linecap="round"');
      expect(svg).toContain('stroke-linejoin="round"');

      // Bosses render visibly larger than regular monsters
      const widthMatch = svg.match(/width="(\d+)"/);
      expect(widthMatch).not.toBeNull();
      const width = Number(widthMatch![1]);
      if (m.isBoss) {
        expect(width, `Boss ${m.id} should be bigger than regular monsters`).toBeGreaterThan(136);
      } else {
        expect(width).toBe(136);
      }

      const normalized = svg.replace(/aria-label="[^"]*"/, '');
      expect(
        [...monsterSvgs.values()].includes(normalized),
        `Monster ${m.id} shares duplicate SVG geometry`,
      ).toBe(false);
      monsterSvgs.set(m.id, normalized);
    }
    expect(monsterSvgs.size).toBe(Object.keys(CONTENT.monsters).length);

    const zoneSvgs = new Set<string>();
    for (const zId of Object.keys(CONTENT.zones)) {
      const svg = renderZoneIconSvg(zId);
      expect(svg).toContain('filter="url(#wobbly-ink)"');
      zoneSvgs.add(svg);
    }
    expect(zoneSvgs.size).toBe(Object.keys(CONTENT.zones).length);

    expect(renderCompanionSvg('feral_mall_pigeon')).toContain('wobbly-ink');
    const portraitSvg = renderBossRevealPortraitSvg(200);
    expect(portraitSvg).toContain('filter="url(#wobbly-ink)"');
    expect(portraitSvg).toContain('SURGE');
  });

  it('updates the SVG paper-doll hero layers for every visible equipment item (incl. all 12 new Zone 4-6 items)', () => {
    const base = renderHeroSvg({
      playerClass: 'security',
      equipment: createEmptyEquipment(),
      content: CONTENT,
    });
    expect(base).toContain('id="layer-body"');
    expect(base).toContain('id="layer-hat"');
    expect(base).toContain('id="layer-weapon"');
    expect(base).toContain('id="layer-offhand"');
    expect(base).toContain('id="layer-shirt"');
    expect(base).toContain('id="layer-pants"');

    const newGearIds = [
      'radioshack_headset',
      'clearance_fleece_beanie',
      'fryer_skimmer_mace',
      'crt_degaussing_wand',
      'overclocked_laser_phaser',
      'space_heater_cannon',
      'crt_glass_buckler',
      'arcade_strategy_guide',
      'neon_arcade_windbreaker',
      'clearance_down_parka',
      'ripstop_cargo_pants',
      'basement_thermal_pants',
      'blacklight_beanie',
      'loading_dock_hardhat',
      'lava_lamp_flail',
      'incense_censer_chain',
      'barcode_scanner_blaster',
      'beaded_curtain_shawl',
      'pallet_jack_shield',
      'velvet_wizard_hoodie',
      'hi_vis_dock_jacket',
      'ultra_wide_jnco_fortress',
      'steel_toe_work_slacks',
    ];
    const newGearSvgs = new Set<string>();

    const visibleSlots = ['hat', 'weapon', 'offhand', 'shirt', 'pants'] as const;
    for (const item of Object.values(CONTENT.items)) {
      if (item.category !== 'equipment' || !item.equipment) continue;
      if (item.equipment.slot === 'accessory') continue;
      expect(visibleSlots).toContain(item.equipment.slot);
      const eq = createEmptyEquipment();
      eq[item.equipment.slot] = item.id;
      const dressed = renderHeroSvg({
        playerClass: 'security',
        equipment: eq,
        content: CONTENT,
      });
      expect(
        dressed,
        `Equipping ${item.id} did not change Hero SVG`,
      ).not.toBe(base);
      if (newGearIds.includes(item.id)) {
        newGearSvgs.add(dressed);
      }
    }
    expect(newGearSvgs.size).toBe(newGearIds.length);
  });

  it('renders creation screen, 6-zone directory + Novelty teaser, L5 organ upgrade screen, all NCs, and campaign end screen', () => {
    const creation = renderCreationScreen('Paul', 'security', CONTENT);
    expect(creation).toContain("ANCHOR STORE '97");
    expect(creation).toContain('Security');
    expect(creation).toContain('Goth');
    expect(creation).toContain('Hustler');

    const state = createNewCharacter(
      { name: 'Vince', playerClass: 'hustler', seed: 1997 },
      CONTENT,
    );
    addItem(state, 'keychain_laser_pointer', 1);
    equipItem(state, 'keychain_laser_pointer', CONTENT);
    addItem(state, 'warm_dumpster_malt', 1);

    const left = renderLeftSidebar(state, CONTENT, false);
    expect(left).toContain('Vince');
    expect(left).toContain('Stomach (Food)');
    expect(left).toContain('Liver (Booze)');
    expect(left).toContain('Jitters (Buzz)');

    const right = renderRightPane(state, CONTENT);
    expect(right).toContain('[Dev: Next Day &gt;&gt;]');

    const tabs: MainTab[] = ['directory', 'inventory', 'craft', 'infodesk', 'shop'];
    for (const tab of tabs) {
      const center = renderCenterViewport({
        state,
        content: CONTENT,
        activeTab: tab,
        lastZoneId: 'wishing_fountain',
        toast: null,
        combatItemTrayOpen: false,
        pendingOverdrinkItemId: null,
        lastResolution: null,
        showCampaignEndScreen: false,
      });
      expect(center.length).toBeGreaterThan(200);
      if (tab === 'directory') {
        expect(center).toContain('Video Rental &amp; Electronics');
        expect(center).toContain('The Arcade &amp; Neon Carpet');
        expect(center).toContain('Anchor Store Clearance Basement');
        expect(center).toContain('The Back-Corner Novelty Wing');
        expect(center).toContain('Service Corridors &amp; Loading Dock');
        expect(center).toContain('The Escalator Tower');
        expect(center).toContain('The Locked Management Office');
      }
    }

    // Combat view
    startCombat(state, 'wishing_fountain', 'soggy_penny_elemental', CONTENT);
    const combatHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'directory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: true,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(combatHtml).toContain('Soggy Penny Elemental');
    expect(combatHtml).toContain('Laser Pointer');
    expect(combatHtml).toContain('Run Away');

    // Every single non-combat renders cleanly (including L5 Organ Upgrade screen)
    state.activeCombat = null;
    for (const nc of Object.values(CONTENT.nonCombats)) {
      state.activeNonCombat = { zoneId: nc.zoneId, nonCombatId: nc.id };
      const ncHtml = renderCenterViewport({
        state,
        content: CONTENT,
        activeTab: 'directory',
        lastZoneId: nc.zoneId,
        toast: null,
        combatItemTrayOpen: false,
        pendingOverdrinkItemId: null,
        lastResolution: null,
        showCampaignEndScreen: false,
      });
      expect(ncHtml).toContain(escapeHtml(nc.title));
      if (nc.id === 'propped_service_door') {
        expect(ncHtml).toContain('Stretch-Waist Khakis');
        expect(ncHtml).toContain('Laminated Fake ID');
        expect(ncHtml).toContain('Cracked Surge Cooler');
        expect(ncHtml).toContain('10 &rarr; 13');
      }
    }

    // End-of-campaign summary screen (after reveal & final boss)
    state.activeNonCombat = null;
    state.level = 10;
    state.day = 6;
    state.totalMinutesSpent = 420;
    state.organUpgradeChosen = 'liver';
    state.revealSeen = true;
    const endHtml = renderCampaignEndScreen(state, CONTENT, false);
    expect(endHtml).toContain('6 Days');
    expect(endHtml).toContain('420 Min');
    expect(endHtml).toContain('Lvl 10 Hustler');
    expect(endHtml).toContain('Attention shoppers, the mall is now closing.');
    expect(endHtml).toContain('Rewind Booth (coming soon)');
    expect(endHtml).toContain('Start a New Run');
    expect(endHtml).toContain('data-action="request-new-run"');

    const confirmEndHtml = renderCampaignEndScreen(state, CONTENT, true);
    expect(confirmEndHtml).toContain('data-action="confirm-new-run"');
    expect(confirmEndHtml).toContain('data-action="cancel-new-run"');

    // 86'd view
    state.passedOut = true;
    const passedOutLeft = renderLeftSidebar(state, CONTENT, false);
    expect(passedOutLeft).toContain("86'd");
  });
});
