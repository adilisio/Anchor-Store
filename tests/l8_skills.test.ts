import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  awardSubstats,
  castBuffSkill,
  createNewCharacter,
  getDerivedStats,
  getNonCombatRate,
  performCombatAction,
  performRollover,
  startCombat,
} from '../src/engine/index';
import { renderCenterViewport } from '../src/ui/renderCenter';

describe('Level 8 Skills: Mall Walker Pace, Blast Bad Muzak & Flash a Fake Badge', () => {
  it('Security L8 Mall Walker Pace buffs +5% Non-Combat rate and +25 Initiative out of combat', () => {
    const sec = createNewCharacter({ name: 'Paul', playerClass: 'security', seed: 801 }, CONTENT);
    awardSubstats(sec, { guts: 490, edge: 245, hustle: 245 }, CONTENT); // Level 8
    expect(sec.level).toBe(8);
    expect(sec.learnedSkillIds).toContain('mall_walker_pace');

    const baseNcRate = getNonCombatRate(sec, 'wishing_fountain', CONTENT);
    const baseInit = getDerivedStats(sec, CONTENT).initiativeBonus;
    const mpBefore = sec.mp;

    const castRes = castBuffSkill(sec, 'mall_walker_pace', CONTENT);
    expect(castRes.ok, castRes.error).toBe(true);
    expect(sec.mp).toBe(mpBefore - CONTENT.skills.mall_walker_pace.mpCost);
    expect(getNonCombatRate(sec, 'wishing_fountain', CONTENT)).toBe(baseNcRate + 5);
    expect(getDerivedStats(sec, CONTENT).initiativeBonus).toBe(baseInit + 25);

    // Skills tab displays Cast button for learned buff skill
    const skillsHtml = renderCenterViewport({
      state: sec,
      content: CONTENT,
      activeTab: 'skills',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(skillsHtml).toContain('data-action="cast-buff-skill"');
    expect(skillsHtml).toContain('Mall Walker Pace');

    // Rejects casting mid-combat
    startCombat(sec, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);
    expect(castBuffSkill(sec, 'mall_walker_pace', CONTENT).ok).toBe(false);
  });

  it('Goth L8 Blast Bad Muzak buffs +5% Combat rate (-5% NC) and +20% Spell Damage', () => {
    const goth = createNewCharacter({ name: 'Raven', playerClass: 'goth', seed: 802 }, CONTENT);
    awardSubstats(goth, { edge: 490 }, CONTENT); // Level 8
    expect(goth.level).toBe(8);
    expect(goth.learnedSkillIds).toContain('blast_bad_muzak');

    const baseNcRate = getNonCombatRate(goth, 'wishing_fountain', CONTENT);
    const baseSpellPct = getDerivedStats(goth, CONTENT).spellDamagePct;

    const castRes = castBuffSkill(goth, 'blast_bad_muzak', CONTENT);
    expect(castRes.ok, castRes.error).toBe(true);
    expect(getNonCombatRate(goth, 'wishing_fountain', CONTENT)).toBe(baseNcRate - 5);
    expect(getDerivedStats(goth, CONTENT).spellDamagePct).toBe(baseSpellPct + 20);
  });

  it('Hustler L8 Flash a Fake Badge grants 3 free 0-Minute skips/day vs normal monsters and staggers Bosses', () => {
    const hus = createNewCharacter({ name: 'Vince', playerClass: 'hustler', seed: 803 }, CONTENT);
    awardSubstats(hus, { guts: 245, edge: 245, hustle: 490 }, CONTENT); // Level 8
    expect(hus.level).toBe(8);
    expect(hus.learnedSkillIds).toContain('flash_fake_badge');

    // 3 free skips on normal monsters refund the 1 Minute spent to enter combat
    for (let i = 1; i <= 3; i++) {
      const minsBefore = hus.minutes;
      const totalBefore = hus.totalMinutesSpent;
      // Simulate spending 1 Minute to enter combat
      hus.minutes -= 1;
      hus.totalMinutesSpent += 1;
      startCombat(hus, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);
      const res = performCombatAction(
        hus,
        { type: 'skill', skillId: 'flash_fake_badge' },
        CONTENT,
      );
      expect(res.ok, res.error).toBe(true);
      expect(res.data?.outcome).toBe('ran');
      expect(hus.activeCombat).toBeNull();
      expect(hus.dailyFreeSkipsUsed).toBe(i);
      expect(hus.minutes).toBe(minsBefore);
      expect(hus.totalMinutesSpent).toBe(totalBefore);
    }

    // 4th use on a normal monster does NOT free-skip; falls back to Stun + Marked
    startCombat(hus, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);
    const fourth = performCombatAction(
      hus,
      { type: 'skill', skillId: 'flash_fake_badge' },
      CONTENT,
    );
    expect(fourth.ok).toBe(true);
    expect(fourth.data?.outcome).toBe('ongoing');
    expect(hus.activeCombat).not.toBeNull();
    expect(hus.activeCombat!.enemy.marked).toBe(true);

    // Rollover resets daily free skips to 0
    performRollover(hus, CONTENT);
    expect(hus.dailyFreeSkipsUsed).toBe(0);

    // Against a Boss: NEVER skips; staggers Boss (1-round Stun + Marked) without consuming free skips
    startCombat(hus, 'food_court', 'sample_cartel_don', CONTENT);
    const bossHpBefore = hus.activeCombat!.enemy.hp;
    const playerHpBefore = hus.hp;
    const bossRes = performCombatAction(
      hus,
      { type: 'skill', skillId: 'flash_fake_badge' },
      CONTENT,
    );
    expect(bossRes.ok).toBe(true);
    expect(bossRes.data?.outcome).toBe('ongoing');
    expect(hus.dailyFreeSkipsUsed).toBe(0);
    expect(hus.activeCombat!.enemy.marked).toBe(true);
    expect(hus.activeCombat!.enemy.hp).toBe(bossHpBefore);
    // Boss was stunned for its retaliation turn so player took 0 retaliation damage
    expect(hus.hp).toBe(playerHpBefore);
  });
});
