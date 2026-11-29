import { GAME_TITLE } from './engine/index';

const app = document.getElementById('app');
if (app) {
  app.textContent = `${GAME_TITLE} — Engine core loaded.`;
}
