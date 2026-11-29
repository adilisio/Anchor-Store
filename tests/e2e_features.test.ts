import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  addItem,
  awardSubstats,
  canAdventure,
  canConsumeItem,
  checkBossRequirement,
  consumeItem,
  craftRecipe,
  createNewCharacter,
  equipItem,
  getDerivedStats,
  getRecipeStatus,
  isCriticallyLowHp,
  performCombatAction,
  performRollover,
  resolveNonCombatChoice,
  restAtFountain,
  startAdventure,
} from '../src/engine/index';
import { renderCenterViewport } from '../src/ui/renderCenter';
import { renderLeftSidebar, renderMobileStatusStrip } from '../src/ui/renderSidebar';

describe('End-to-End Vertical Slice Features (Milestone 4 Verification)', () => {
  it('handles Food/Booze/Buzz consumption, Overdrink warning + 86d lockout, and Next Day rollover', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 97 }, CONTENT);
    addItem(state, 'cold_soft_pretzel', 1); // Food size 2
    addItem(state, 'flat_can_of_surge', 1); // Buzz size 2
    addItem(state, 'warm_dumpster_malt', 6); // Booze size 2

    // Eat food & chug buzz
    expect(consumeItem(state, 'cold_soft_pretzel', CONTENT).ok).toBe(true);
    expect(consumeItem(state, 'flat_can_of_surge', CONTENT).ok).toBe(true);
    expect(state.organs.stomach).toBe(2);
    expect(state.organs.jitters).toBe(2);

    // Drink up to 10/10 Liver
    for (let i = 0; i < 5; i++) {
      expect(consumeItem(state, 'warm_dumpster_malt', CONTENT).ok).toBe(true);
    }
    expect(state.organs.liver).toBe(10);
    expect(state.passedOut).toBe(false);

    // Next booze drink flags willOverdrink and Inventory renders explicit confirmation warning
    const nextCheck = canConsumeItem(state, CONTENT.items.warm_dumpster_malt);
    expect(nextCheck.allowed).toBe(true);
    expect(nextCheck.willOverdrink).toBe(true);

    const invWarnHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'inventory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: 'warm_dumpster_malt',
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(invWarnHtml).toContain('OVERDRINK WARNING');
    expect(invWarnHtml).toContain('Confirm Nightcap');

    // Confirm overdrink -> Minutes granted, 86'd locks adventuring, mobile strip & sidebar show 86'd
    const minsBefore = state.minutes;
    const overRes = consumeItem(state, 'warm_dumpster_malt', CONTENT);
    expect(overRes.ok).toBe(true);
    expect(overRes.data?.overdrunk).toBe(true);
    expect(state.minutes).toBeGreaterThan(minsBefore);
    expect(state.passedOut).toBe(true);
    expect(canAdventure(state, 'wishing_fountain', CONTENT).allowed).toBe(false);

    const dir86 = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'directory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(dir86).toContain("86'd / PASSED OUT IN THE BALL PIT");
    expect(renderMobileStatusStrip(state, CONTENT)).toContain("86'd");

    // Next Day Rollover restores Minutes to 40, organs to 0, clears 86'd, full HP/MP
    state.hp = 1;
    state.mp = 0;
    performRollover(state, CONTENT);
    const derived = getDerivedStats(state, CONTENT);
    expect(state.minutes).toBe(40);
    expect(state.organs).toEqual({ stomach: 0, liver: 0, jitters: 0 });
    expect(state.passedOut).toBe(false);
    expect(state.hp).toBe(derived.maxHp);
    expect(state.mp).toBe(derived.maxMp);
    expect(canAdventure(state, 'wishing_fountain', CONTENT).allowed).toBe(true);
  });

  it('unlocks Tier 2 crafting after Level 2 class skill and crafts cleanly', () => {
    const sec = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 11 }, CONTENT);
    addItem(sec, 'cold_soft_pretzel', 1);
    addItem(sec, 'grease_packet', 1);

    // Locked at Level 1
    expect(getRecipeStatus(sec, 'recipe_double_buttered_pretzel', CONTENT)?.unlocked).toBe(false);
    const lockedCraftHtml = renderCenterViewport({
      state: sec,
      content: CONTENT,
      activeTab: 'craft',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(lockedCraftHtml).toContain('Food Court Clearance');

    // Level 2 unlocks Food Court Clearance -> Tier 2 pretzel craftable
    awardSubstats(sec, { guts: 10 }, CONTENT);
    expect(sec.level).toBe(2);
    expect(getRecipeStatus(sec, 'recipe_double_buttered_pretzel', CONTENT)?.canCraft).toBe(true);
    expect(craftRecipe(sec, 'recipe_double_buttered_pretzel', CONTENT).ok).toBe(true);
    expect(sec.inventory.double_buttered_pretzel).toBe(1);
  });

  it('adopts Feral Mall Pigeon via Fountain non-combat, renders weight in sidebar, triggers Sample Cartel Don boss, and finishes Spritzer Gauntlet', () => {
    const state = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 22 }, CONTENT);
    expect(state.quests.clear_the_drain?.status).toBe('active');

    // Adopt pigeon via coin_fountain_standoff non-combat
    state.activeNonCombat = {
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_fountain_standoff',
    };
    const adoptRes = resolveNonCombatChoice(state, 'adopt_pigeon', CONTENT);
    expect(adoptRes.ok).toBe(true);
    expect(state.companions.feral_mall_pigeon).toBeDefined();

    const sidebarHtml = renderLeftSidebar(state, CONTENT, false);
    expect(sidebarHtml).toContain('Feral Mall Pigeon');
    expect(sidebarHtml).toContain('1 lbs');

    // Complete Clear the Drain + reach Level 2 -> Food Court unlocks & Break the Sample Cartel auto-activates
    awardSubstats(state, { edge: 15 }, CONTENT);
    state.quests.clear_the_drain.progress =
      CONTENT.quests.clear_the_drain.targetProgress - 1;
    state.activeNonCombat = {
      zoneId: 'wishing_fountain',
      nonCombatId: 'coin_fountain_standoff',
    };
    resolveNonCombatChoice(state, 'adopt_pigeon', CONTENT);
    expect(state.quests.clear_the_drain.status).toBe('completed');
    expect(state.unlockedZoneIds).toContain('food_court');
    expect(state.quests.break_sample_cartel?.status).toBe('active');

    // Reach target progress in Food Court -> next adventure triggers Sample Cartel Don boss
    state.quests.break_sample_cartel.progress =
      CONTENT.quests.break_sample_cartel.targetProgress;
    const bossStart = startAdventure(state, 'food_court', CONTENT);
    expect(bossStart.ok).toBe(true);
    expect(state.activeCombat?.enemy.monsterId).toBe('sample_cartel_don');

    // Defeat Sample Cartel Don -> completes quest, unlocks Dept Store, auto-activates Spritzer Gauntlet at Lvl 3
    awardSubstats(state, { edge: 30 }, CONTENT); // Ensure Level 3
    state.activeCombat!.enemy.hp = 1;
    addItem(state, 'icee_slush_bomb', 1);
    const bossKill = performCombatAction(
      state,
      { type: 'item', itemId: 'icee_slush_bomb' },
      CONTENT,
    );
    expect(bossKill.data?.outcome).toBe('victory');
    expect(state.quests.break_sample_cartel.status).toBe('completed');
    expect(state.unlockedZoneIds).toContain('dept_store');
    expect(state.quests.spritzer_gauntlet?.status).toBe('active');

    // Finish Spritzer Gauntlet -> unlocks Video Rental & Electronics
    state.quests.spritzer_gauntlet.progress =
      CONTENT.quests.spritzer_gauntlet.targetProgress - 1;
    state.activeNonCombat = {
      zoneId: 'dept_store',
      nonCombatId: 'drakkar_noir_fogbank',
    };
    resolveNonCombatChoice(state, 'compliment_vest', CONTENT);
    expect(state.quests.spritzer_gauntlet.status).toBe('completed');
    expect(state.unlockedZoneIds).toContain('video_rental');

    // Finish Zones 6-10 -> renders closing-time campaign ending banner in Info Desk
    state.quests.thaw_the_thermostat = {
      questId: 'thaw_the_thermostat',
      status: 'completed',
      progress: 20,
      bossDefeated: true,
    };
    state.quests.banish_lava_lamp_cult = {
      questId: 'banish_lava_lamp_cult',
      status: 'completed',
      progress: 22,
      bossDefeated: true,
    };
    state.quests.crack_contraband_ring = {
      questId: 'crack_contraband_ring',
      status: 'completed',
      progress: 22,
      bossDefeated: true,
    };
    state.quests.climb_the_tower = {
      questId: 'climb_the_tower',
      status: 'completed',
      progress: 15,
      bossDefeated: false,
    };
    state.quests.dethrone_the_wisher = {
      questId: 'dethrone_the_wisher',
      status: 'completed',
      progress: 0,
      bossDefeated: true,
    };
    state.revealSeen = true;

    const infoDeskHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'infodesk',
      lastZoneId: 'management_office',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(infoDeskHtml).toContain('Attention shoppers, the mall is now closing.');
    expect(infoDeskHtml).toContain('Rewind Booth (coming soon)');
  });

  it('unlocks Tier 3 crafting via Level 2 class skill and triggers one-time Level 5 Organ Upgrade in Arcade', () => {
    const goth = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 44 }, CONTENT);
    awardSubstats(goth, { edge: 160 }, CONTENT); // Level 5 (learns Caffeinated Alchemy)
    goth.unlockedZoneIds.push('video_rental', 'the_arcade');

    // Tier 3 Buzz recipe unlocked by Level 2 skill Caffeinated Alchemy
    addItem(goth, 'jolt_cola_tallboy', 1);
    addItem(goth, 'static_battery_cell', 1);
    expect(getRecipeStatus(goth, 'recipe_overclocked_surge_elixir', CONTENT)?.canCraft).toBe(true);
    expect(craftRecipe(goth, 'recipe_overclocked_surge_elixir', CONTENT).ok).toBe(true);
    expect(goth.inventory.overclocked_surge_elixir).toBe(1);

    // First adventure in Arcade at Level 5 triggers Propped-Open Service Corridor
    const adv = startAdventure(goth, 'the_arcade', CONTENT);
    expect(adv.ok).toBe(true);
    expect(adv.data?.kind).toBe('noncombat');
    expect(adv.data?.nonCombatId).toBe('propped_service_door');

    const pick = resolveNonCombatChoice(goth, 'take_surge_cooler', CONTENT);
    expect(pick.ok).toBe(true);
    expect(goth.organUpgradeChosen).toBe('jitters');
    expect(goth.organUpgrades.jitters).toBe(3);

    // Won't trigger again once completed
    const adv2 = startAdventure(goth, 'the_arcade', CONTENT);
    expect(adv2.ok).toBe(true);
    expect(adv2.data?.nonCombatId).not.toBe('propped_service_door');
  });

  it('guards Adventure Again while Beaten Up (1 HP) and lets player recover via Fountain Rim bench', () => {
    const state = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 33 }, CONTENT);
    state.hp = 1;
    state.mp = 2;
    state.beatenUp = true;

    expect(isCriticallyLowHp(state, CONTENT)).toBe(true);

    // Resolution screen disables Adventure Again and offers Fountain Rim recovery
    const resHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'directory',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: {
        kind: 'defeat',
        zoneId: 'wishing_fountain',
        title: 'BEATEN UP!',
        messages: ['You got Beaten Up!'],
      },
      showCampaignEndScreen: false,
    });
    expect(resHtml).toContain('Heal up first');
    expect(resHtml).toContain('Sit on Fountain Rim');

    // Sitting on the Fountain Rim costs 1 Minute, restores HP & MP, clears Beaten Up
    const minsBefore = state.minutes;
    const restRes = restAtFountain(state, CONTENT);
    expect(restRes.ok).toBe(true);
    expect(state.minutes).toBe(minsBefore - 1);
    expect(state.beatenUp).toBe(false);
    expect(state.hp).toBeGreaterThan(10);
    expect(state.mp).toBeGreaterThan(2);
    expect(isCriticallyLowHp(state, CONTENT)).toBe(false);
  });

  it('enforces boss prep gates without softlocks (re-earns missing key item and spawns boss once resistance & key met)', () => {
    const state = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 77 }, CONTENT);
    awardSubstats(state, { guts: 95 }, CONTENT); // Level 4
    state.unlockedZoneIds.push('food_court', 'dept_store', 'video_rental');
    state.quests.clear_the_drain = { questId: 'clear_the_drain', status: 'completed', progress: 6, bossDefeated: false };
    state.quests.break_sample_cartel = { questId: 'break_sample_cartel', status: 'completed', progress: 10, bossDefeated: true };
    state.quests.spritzer_gauntlet = { questId: 'spritzer_gauntlet', status: 'completed', progress: 16, bossDefeated: false };
    state.quests.rewind_cursed_tape = {
      questId: 'rewind_cursed_tape',
      status: 'active',
      progress: CONTENT.quests.rewind_cursed_tape.targetProgress,
      bossDefeated: false,
    };

    // Missing 3 Rewind Override Tapes -> engine reliably surfaces Video Rental non-combats to earn all 3!
    const prepBefore = checkBossRequirement(state, CONTENT.quests.rewind_cursed_tape, CONTENT);
    expect(prepBefore.met).toBe(false);
    expect(prepBefore.missingItemId).toBe('rewind_override_key');
    expect(prepBefore.itemProgress).toEqual({ itemId: 'rewind_override_key', have: 0, need: 3 });

    for (let i = 0; i < 3; i++) {
      const ncAdv = startAdventure(state, 'video_rental', CONTENT);
      expect(ncAdv.ok).toBe(true);
      expect(ncAdv.data?.kind).toBe('noncombat');
      const nc = CONTENT.nonCombats[state.activeNonCombat!.nonCombatId];
      const keyChoice = nc.choices.find(
        (c) => c.success.items?.some((it) => it.itemId === 'rewind_override_key'),
      )!;
      expect(resolveNonCombatChoice(state, keyChoice.id, CONTENT).ok).toBe(true);
    }
    expect(state.inventory.rewind_override_key).toBe(3);

    // Equip +3 Static Res (RadioShack Headset) -> now both 3 keys + Static Res >= 2 are met!
    addItem(state, 'radioshack_headset', 1);
    equipItem(state, 'radioshack_headset', CONTENT);
    expect(checkBossRequirement(state, CONTENT.quests.rewind_cursed_tape, CONTENT).met).toBe(true);

    // Next adventure immediately spawns The Late-Fee Lich!
    const bossAdv = startAdventure(state, 'video_rental', CONTENT);
    expect(bossAdv.ok).toBe(true);
    expect(bossAdv.data?.kind).toBe('combat');
    expect(state.activeCombat?.enemy.monsterId).toBe('late_fee_lich');
  });
});
