import './style.css';
import './personal.css';
import './portfolio-design.css';
import { renderProfile } from './profile-view.js';

renderProfile();

const themeButton = document.querySelector('.theme-toggle');
function updateThemeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeButton.setAttribute('aria-label', dark ? '切换浅色主题' : '切换深色主题');
}
themeButton.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('portfolio-theme', next); } catch {}
  updateThemeLabel();
});
updateThemeLabel();
