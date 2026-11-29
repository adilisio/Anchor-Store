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
  renderCompanionSvg,
  renderMonsterSvg,
  renderZoneIconSvg,
} from '../src/ui/art/monstersSvg';
import { renderCreationScreen } from '../src/ui/renderCreation';
import { renderLeftSidebar } from '../src/ui/renderSidebar';
import { renderRightPane } from '../src/ui/renderRightPane';
import { renderCenterViewport, type MainTab } from '../src/ui/renderCenter';

describe('SVG Art & UI View Renderers', () => {
  it('defines the exact GDD #wobbly-ink SVG filter', () => {
    const defs = renderGlobalSvgDefs();
    expect(defs).toContain('id="wobbly-ink"');
    expect(defs).toContain('type="fractalNoise"');
    expect(defs).toContain('baseFrequency="0.03"');
    expect(defs).toContain('numOctaves="2"');
    expect(defs).toContain('scale="2.2"');
  });

  it('renders a distinct wobbly-ink SVG doodle for Zones 1-3 monsters and valid SVGs for Zones 4-6', () => {
    const sliceZoneIds = new Set(['wishing_fountain', 'food_court', 'dept_store']);
    const sliceMonsterSvgs = new Map<string, string>();
    for (const m of Object.values(CONTENT.monsters)) {
      expect(m.visualKey, `Missing visualKey on ${m.id}`).toBeTruthy();
      const svg = renderMonsterSvg(m.visualKey!, m.name);
      expect(svg).toContain('filter="url(#wobbly-ink)"');
      expect(svg).toContain('stroke-linecap="round"');
      expect(svg).toContain('stroke-linejoin="round"');
      if (sliceZoneIds.has(m.zoneId)) {
        const normalized = svg.replace(/aria-label="[^"]*"/, '');
        expect(
          [...sliceMonsterSvgs.values()].includes(normalized),
          `Monster ${m.id} shares duplicate SVG geometry`,
        ).toBe(false);
        sliceMonsterSvgs.set(m.id, normalized);
      }
    }

    const sliceZoneSvgs = new Set<string>();
    for (const z of Object.values(CONTENT.zones)) {
      const svg = renderZoneIconSvg(z.id);
      expect(svg).toContain('filter="url(#wobbly-ink)"');
      if (sliceZoneIds.has(z.id)) {
        sliceZoneSvgs.add(svg);
      }
    }
    expect(sliceZoneSvgs.size).toBe(3);

    expect(renderCompanionSvg('feral_mall_pigeon')).toContain('wobbly-ink');
  });

  it('updates the SVG paper-doll hero layers for every visible equipment item', () => {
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
    }
  });

  it('renders creation screen, sidebars, all tabs, combat, non-combat, and 86d states cleanly', () => {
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
      });
      expect(center.length).toBeGreaterThan(200);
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
    });
    expect(combatHtml).toContain('Soggy Penny Elemental');
    expect(combatHtml).toContain('Laser Pointer');
    expect(combatHtml).toContain('Run Away');

    // Non-combat view
    state.activeCombat = null;
    state.activeNonCombat = {
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_fountain_standoff',
    };
    const ncHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'directory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
    });
    expect(ncHtml).toContain('The Coin-Fountain Standoff');

    // 86'd view
    state.activeNonCombat = null;
    state.passedOut = true;
    const passedOutLeft = renderLeftSidebar(state, CONTENT, false);
    expect(passedOutLeft).toContain("86'd");
  });
});
