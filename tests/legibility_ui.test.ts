import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  addItem,
  addOrRefreshBuff,
  createNewCharacter,
  describeCombatItemOneLiner,
  describeSkillFormula,
  describeSkillOneLiner,
  getDerivedStats,
  startCombat,
} from '../src/engine/index';
import { renderInfoPopover } from '../src/ui/overlayQueue';
import { renderCenterViewport } from '../src/ui/renderCenter';
import { renderRightPane } from '../src/ui/renderRightPane';

describe('Part 4: Inline Buffs, Skills Tab, Combat Skill/Item Legibility & Consumable Effects', () => {
  it('generates accurate engine-driven formulas and one-liners for every skill and combat item', () => {
    const state = createNewCharacter({ name: 'Scholar', playerClass: 'goth', seed: 10 }, CONTENT);
    const derived = getDerivedStats(state, CONTENT);

    for (const sk of Object.values(CONTENT.skills)) {
      const formula = describeSkillFormula(sk, derived);
      const short = describeSkillOneLiner(sk);
      expect(formula.length, `Formula missing for ${sk.id}`).toBeGreaterThan(15);
      expect(short.length, `One-liner missing for ${sk.id}`).toBeGreaterThan(5);
    }

    // Spot-check exact engine formula numbers
    expect(describeSkillFormula(CONTENT.skills.maglite_bonk, derived)).toContain('1.25 ×');
    expect(describeSkillFormula(CONTENT.skills.maglite_bonk, derived)).toContain('35% chance to Stun');
    expect(describeSkillFormula(CONTENT.skills.sarcastic_sigh, derived)).toContain('1.2 × Edge');
    expect(describeSkillFormula(CONTENT.skills.polyester_uniform, derived)).toContain('+25% Max HP');

    // Combat item summaries include damage, element weaknesses, and healing
    expect(describeCombatItemOneLiner(CONTENT.items.grease_grenade)).toContain('28 Grease dmg');
    expect(describeCombatItemOneLiner(CONTENT.items.grease_grenade)).toContain('2x vs A/C & Static');
    expect(describeCombatItemOneLiner(CONTENT.items.security_trauma_kit)).toContain('+36 HP');
    expect(describeCombatItemOneLiner(CONTENT.items.security_trauma_kit)).toContain('+14 MP');
  });

  it('renders inline buff effects in the right pane and detail popovers on tap', () => {
    const state = createNewCharacter({ name: 'Buffed', playerClass: 'security', seed: 20 }, CONTENT);
    addOrRefreshBuff(state, {
      id: 'auntie_matter_coat',
      name: 'Auntie-Matter Glaze',
      description: 'Warm synthetic butter shields you from fryer oil.',
      durationMinutes: 10,
      modifiers: { guts: 3, resistances: { grease: 1 } },
    });

    const rightHtml = renderRightPane(state, CONTENT);
    expect(rightHtml).toContain('Auntie-Matter Glaze:');
    expect(rightHtml).toContain('+3 Guts, +1 Grease Res');
    expect(rightHtml).toContain('10m');
    expect(rightHtml).toContain('data-action="inspect-buff"');

    const popHtml = renderInfoPopover({ kind: 'buff', buffId: 'auntie_matter_coat' }, state, CONTENT);
    expect(popHtml).toContain('ACTIVE BUFF DETAILS');
    expect(popHtml).toContain('Auntie-Matter Glaze');
    expect(popHtml).toContain('+3 Guts, +1 Grease Res');
    expect(popHtml).toContain('Warm synthetic butter shields you');
  });

  it('renders the Skills tab listing all class skills with unlocked formulas and greyed-out locked labels', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 30 }, CONTENT);
    const html = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'skills',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });

    expect(html).toContain('Hustler Skills');
    expect(html).toContain('Laser Pointer');
    expect(html).toContain('LEARNED');
    expect(html).toContain('4 MP');
    expect(html).toContain('Dumpster Mixology');
    expect(html).toContain('Unlocks at Level 2');
    expect(html).toContain('Spritz &amp; Swipe');
    expect(html).toContain('Unlocks at Level 4');
    expect(html).toContain('Smooth Talker');
    expect(html).toContain('Unlocks at Level 6');
    expect(html).toContain('skill-card locked');
  });

  it('renders combat skill buttons and combat items with MP cost, one-line effects, and ⓘ inspect popovers', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 40 }, CONTENT);
    addItem(state, 'grease_grenade', 1);
    startCombat(state, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);

    const html = renderCenterViewport({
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

    expect(html).toContain('Sarcastic Sigh (3 MP)');
    expect(html).toContain('1.2×Edge+3 Static');
    expect(html).toContain('data-action="inspect-skill"');
    expect(html).toContain('Thermos of Sbarro Grease');
    expect(html).toContain('28 Grease dmg');
    expect(html).toContain('data-action="inspect-item"');

    const skillPop = renderInfoPopover({ kind: 'skill', skillId: 'sarcastic_sigh' }, state, CONTENT);
    expect(skillPop).toContain('SKILL REFERENCE');
    expect(skillPop).toContain('1.2 × Edge');

    const itemPop = renderInfoPopover({ kind: 'item', itemId: 'grease_grenade' }, state, CONTENT);
    expect(itemPop).toContain('COMBAT ITEM DETAILS');
    expect(itemPop).toContain('28 Grease dmg');
  });

  it('shows Minutes range, organ cost, and full buff effects for consumables in Inventory', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 50 }, CONTENT);
    addItem(state, 'double_buttered_pretzel', 1);
    addItem(state, 'pixy_surge_reduction', 1);

    const invHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'inventory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });

    expect(invHtml).toContain('Double-Buttered Auntie-Matter Pretzel');
    expect(invHtml).toContain('+7–9 Min');
    expect(invHtml).toContain('Cost: 3 Stomach');
    expect(invHtml).toContain('Auntie-Matter Glaze (10 Min)');
    expect(invHtml).toContain('+3 Guts, +1 Grease Res');
    expect(invHtml).toContain('Surge Buzz (10 Min)');
    expect(invHtml).toContain('+25% Spell Dmg');
  });

  it('formats equal min/max consumable Minutes as "+1 Min" instead of "+1–1 Min" in Inventory and Shop', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 60 }, CONTENT);
    addItem(state, 'lukewarm_nugget_cup', 1);
    addItem(state, 'kiosk_espresso_shot', 1);

    const invHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'inventory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(invHtml).toContain('+1 Min');
    expect(invHtml).not.toContain('+1–1 Min');

    const shopHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'shop',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(shopHtml).toContain('+1 Min');
    expect(shopHtml).not.toContain('+1–1 Min');
  });

  it('does not repeat stat-list buff descriptions inside the buff detail popover', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 61 }, CONTENT);
    const espressoBuff = CONTENT.items.kiosk_espresso_shot.consumable!.buff!;
    addOrRefreshBuff(state, espressoBuff);

    const popHtml = renderInfoPopover(
      { kind: 'buff', buffId: espressoBuff.id },
      state,
      CONTENT,
    );
    expect(popHtml).toContain('Espresso Twitch');
    expect(popHtml).toContain('+10 Init');
    expect(popHtml).not.toContain('+10 Initiative');
  });
});
