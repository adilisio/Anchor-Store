import { describe, expect, it } from 'vitest';
import { CONTENT } from '../src/content/index';
import {
  addItem,
  createNewCharacter,
  getMonsterPracticalHint,
  performCombatAction,
  startCombat,
} from '../src/engine/index';
import {
  renderCenterViewport,
  renderNewMonsterCardBody,
} from '../src/ui/renderCenter';

describe('NEW-Monster Cards, Defeated Counts & Mall Directory of Horrors (Bestiary)', () => {
  it('marks monsters as NEW only on first sighting and increments defeatedCounts on victory', () => {
    const state = createNewCharacter({ name: 'Archivist', playerClass: 'security', seed: 101 }, CONTENT);
    expect(state.seenMonsterIds).toEqual([]);
    expect(state.defeatedCounts).toEqual({});

    // First encounter with Feral Mall Pigeon -> NEW!
    const first = startCombat(state, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);
    expect(first.ok).toBe(true);
    expect(first.data?.isNewMonster).toBe(true);
    expect(state.activeCombat?.isNewMonster).toBe(true);
    expect(state.seenMonsterIds).toContain('feral_pigeon_mob');

    // Defeat it -> defeatedCounts increments to 1
    state.activeCombat!.enemy.hp = 1;
    addItem(state, 'cologne_bomb', 1);
    const kill = performCombatAction(state, { type: 'item', itemId: 'cologne_bomb' }, CONTENT);
    expect(kill.data?.outcome).toBe('victory');
    expect(state.defeatedCounts.feral_pigeon_mob).toBe(1);

    // Second encounter with the same monster -> NOT new
    const second = startCombat(state, 'wishing_fountain', 'feral_pigeon_mob', CONTENT);
    expect(second.ok).toBe(true);
    expect(second.data?.isNewMonster).toBe(false);
    expect(state.activeCombat?.isNewMonster).toBe(false);
    expect(state.seenMonsterIds.filter((id) => id === 'feral_pigeon_mob').length).toBe(1);
  });

  it('produces meaningful practical hints for every monster in CONTENT', () => {
    for (const m of Object.values(CONTENT.monsters)) {
      const hint = getMonsterPracticalHint(m);
      expect(hint.length).toBeGreaterThan(20);
      if (m.element !== 'neutral') {
        expect(hint).toContain('2x dmg');
      }
      if (m.isBoss) {
        expect(hint).toContain('Boss');
      }
    }
  });

  it('renders NEW-monster card and Mall Directory of Horrors (showing seen monsters and masking unseen as ???)', () => {
    const state = createNewCharacter({ name: 'Cataloger', playerClass: 'goth', seed: 202 }, CONTENT);
    state.seenMonsterIds.push('feral_pigeon_mob');
    state.defeatedCounts.feral_pigeon_mob = 3;

    // NEW-monster card body contains stamp, name, description, doodle SVG, and practical hint
    const cardHtml = renderNewMonsterCardBody('late_fee_lich', CONTENT);
    expect(cardHtml).toContain('NEW!');
    expect(cardHtml).toContain('The Late-Fee Lich');
    expect(cardHtml).toContain(CONTENT.monsters.late_fee_lich.description);
    expect(cardHtml).toContain('Weak to Grease &amp; Cringe');
    expect(cardHtml).toContain('<svg');

    // Info Desk Bestiary shows seen monster details & defeated count, masks unseen as ???
    const infoHtml = renderCenterViewport({
      state,
      content: CONTENT,
      activeTab: 'infodesk',
      lastZoneId: 'wishing_fountain',
      toast: null,
      combatItemTrayOpen: false,
      pendingOverdrinkItemId: null,
      lastResolution: null,
      showCampaignEndScreen: false,
    });
    expect(infoHtml).toContain('Mall Directory of Horrors');
    expect(infoHtml).toContain('Feral Mall Pigeon');
    expect(infoHtml).toContain('Defeated: 3');
    expect(infoHtml).toContain('???');
    // Unseen boss description must NOT leak in bestiary
    expect(infoHtml).not.toContain('Animatronic Mall Santa');
  });
});
