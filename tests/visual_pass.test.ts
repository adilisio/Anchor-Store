import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import { createNewCharacter, startCombat } from '../src/engine/index';
import { getItemIconKind, renderItemIconFor } from '../src/ui/art/itemIcons';
import { renderMonsterSvg } from '../src/ui/art/monstersSvg';
import { classifyCombatLogLine, renderCenterViewport } from '../src/ui/renderCenter';

const CSS_FILES = import.meta.glob('../src/ui/styles.css', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;
const stylesCssRaw = Object.values(CSS_FILES)[0] ?? '';

const baseProps = {
  content: CONTENT,
  activeTab: 'directory' as const,
  lastZoneId: 'wishing_fountain',
  toast: null,
  combatItemTrayOpen: false,
  pendingOverdrinkItemId: null,
  lastResolution: null,
  showCampaignEndScreen: false,
};

describe('Visual pass: combat dock, meters, log colors, result card, item icons', () => {
  it('renders the Arcade boss on the big 156x172 boss canvas so it is not clipped', () => {
    const svg = renderMonsterSvg('high_score_king', 'A.S.S.', 136, true);
    expect(svg).toContain('viewBox="0 0 156 172"');
  });

  it('gives every item a type icon', () => {
    for (const item of Object.values(CONTENT.items)) {
      expect(getItemIconKind(item), item.id).toBeTruthy();
      expect(renderItemIconFor(item)).toContain('<svg class="item-icon');
    }
  });

  it('color-codes combat log lines by who acted', () => {
    expect(classifyCombatLogLine('You attack Coin-Fishing Toddler for 4 damage!')).toBe('log-you');
    expect(classifyCombatLogLine('You attack X for 9 damage! [CRIT!]')).toBe('log-crit log-you');
    expect(
      classifyCombatLogLine('The Coin-Fishing Toddler clacks you in the shin with a plastic T-Rex claw for 2 damage!'),
    ).toBe('log-foe');
    expect(classifyCombatLogLine('The boss whips a shockwave for 59 (ac) damage! [HEAVY HIT!]')).toBe('log-crit log-foe');
    expect(classifyCombatLogLine('Encountered Coin-Fishing Toddler!')).toBe('log-sys');
    expect(classifyCombatLogLine('Found 9 Quarters.')).toBe('');
  });

  it('puts actions in a sticky dock, shows player meters, and compacts the NEW banner after round 1', () => {
    const state = createNewCharacter({ name: 'Viz', playerClass: 'goth', seed: 97 }, CONTENT);
    const start = startCombat(state, 'wishing_fountain', 'coin_fishing_toddler', CONTENT);
    expect(start.ok).toBe(true);
    const html = renderCenterViewport({ ...baseProps, state });
    expect(html).toContain('class="combat-dock"');
    expect(html).toContain('data-combatant="hero"');
    expect(html).toContain('data-combatant="foe"');
    expect(html).toContain('aria-label="Your HP"');

    state.activeCombat!.isNewMonster = true;
    state.activeCombat!.round = 1;
    expect(renderCenterViewport({ ...baseProps, state })).toContain('new-monster-desc');
    state.activeCombat!.round = 3;
    const later = renderCenterViewport({ ...baseProps, state });
    expect(later).toContain('new-monster-banner compact');
    expect(later).not.toContain('new-monster-desc');
  });

  it('marks final-boss phase thresholds on its HP bar', () => {
    const state = createNewCharacter({ name: 'Viz', playerClass: 'security', seed: 1997 }, CONTENT);
    state.level = 10;
    state.hp = 260;
    startCombat(state, 'management_office', 'the_wisher_boss', CONTENT);
    const html = renderCenterViewport({ ...baseProps, state });
    expect(html.match(/class="phase-tick"/g)?.length).toBe(2);
  });

  it('shows a result stamp, monster doodle and reward chips on victory', () => {
    const state = createNewCharacter({ name: 'Viz', playerClass: 'hustler', seed: 5 }, CONTENT);
    const item = Object.values(CONTENT.items)[0];
    const html = renderCenterViewport({
      ...baseProps,
      state,
      lastResolution: {
        kind: 'victory',
        zoneId: 'wishing_fountain',
        title: 'VICTORY!',
        messages: ['You attack Coin-Fishing Toddler for 4 damage!'],
        monsterId: 'coin_fishing_toddler',
        rewards: { quarters: 9, xp: 2, xpStatLabel: 'Hustle', items: [{ itemId: item.id, qty: 1 }] },
      },
    });
    expect(html).toContain('result-stamp win');
    expect(html).toContain('+9Q');
    expect(html).toContain('+2 Hustle XP');
    expect(html).toContain('resolution-art knocked-out');
  });

  it('keeps new motion inside prefers-reduced-motion and avoids overflow-x: hidden-only (breaks sticky)', () => {
    const css = stylesCssRaw;
    expect(css).toContain('overflow-x: clip');
    const reduced = css.slice(css.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toContain('.combatant-box.is-hit .art-svg');
    expect(reduced).toContain('.dmg-float');
  });
});
