import './site.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { mountArtwork } from './artworks.js';
import { projects, categories } from './projects.js';

gsap.registerPlugin(ScrollTrigger, Flip);
const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('.project-dialog');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let currentFilter = 'all', currentProject, detailArtwork, previousFocus;
let entranceTween;
const artworkInstances = [];

function createMediaElement(media, { preview = false } = {}) {
  const isVideo = media.type === 'video';
  const node = document.createElement(isVideo ? 'video' : 'img');
  node.src = media.src;
  if (isVideo) {
    node.controls = !preview;
    node.muted = preview;
    node.loop = preview;
    node.autoplay = preview && !motion.matches;
    node.playsInline = true;
    node.preload = 'metadata';
    if (media.poster) node.poster = media.poster;
  } else {
    node.alt = media.alt || media.caption || '作品画面';
    node.loading = preview ? 'eager' : 'lazy';
  }
  return node;
}

function mountProjectCover(host, project, options = {}) {
  if (!project.cover?.src) return mountArtwork(host, project, options);
  const node = createMediaElement(project.cover, { preview: !options.interactive });
  host.append(node);
  let observer;
  if (node.tagName === 'VIDEO' && !options.interactive) {
    observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !motion.matches) node.play().catch(() => {});
      else node.pause();
    });
    observer.observe(node);
  }
  return { dispose() { observer?.disconnect(); if (node.tagName === 'VIDEO') node.pause(); } };
}

for (const p of projects) {
  const card = document.createElement('article');
  card.className = `project-card${p.art === 'sculpture' ? ' light-label' : ''}`;
  card.dataset.category = p.category; card.dataset.project = p.id;
  card.style.setProperty('--span', p.span); card.style.setProperty('--art-bg', p.color);
  card.innerHTML = '<button class="project-open"><div class="artwork" role="img"></div><span class="project-label"><span class="project-title"><span class="project-english"></span><span class="project-subtitle"></span></span><span class="open-arrow" aria-hidden="true">↗</span></span><span class="project-meta"><span class="project-category"></span><span class="project-sample"></span></span></button>';
  card.querySelector('.project-english').textContent = p.title;
  card.querySelector('.project-subtitle').textContent = p.subtitle;
  card.querySelector('.project-category').textContent = categories[p.category];
  card.querySelector('.project-sample').textContent = p.status === 'placeholder' ? '示意项目' : p.year;
  card.querySelector('.artwork').setAttribute('aria-label', `${p.subtitle}${p.status === 'placeholder' ? '，示意封面' : ''}`);
  const button = card.querySelector('button');
  button.setAttribute('aria-label', `查看 ${p.title}，${categories[p.category]}`);
  button.addEventListener('click', () => openProject(p.id));
  grid.append(card);
}
document.querySelectorAll('[data-filter]').forEach(button => {
  const category = button.dataset.filter;
  const count = projects.filter(project => category === 'all' || project.category === category).length;
  button.querySelector('sup').textContent = String(count).padStart(2, '0');
});
document.querySelector('#filter-status').textContent = `显示全部 ${projects.length} 个项目`;
document.querySelector('.work-footnote p:last-child').hidden = projects.every(project => project.status !== 'placeholder');
// Fonts are local; wait before drawing the typographic concept artwork.
document.fonts.ready.then(() => { for (const p of projects) artworkInstances.push(mountProjectCover(grid.querySelector(`[data-project="${p.id}"] .artwork`), p)); });

function setFilter(category, { animate = true } = {}) {
  if (category === currentFilter) return;
  const cards = [...grid.children];
  entranceTween?.progress(1);
  Flip.killFlipsOf(cards, true);
  const state = animate ? Flip.getState(cards) : null;
  currentFilter = category;
  grid.classList.toggle('filtered', category !== 'all');
  cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
  document.querySelectorAll('[data-filter]').forEach(button => { const active = button.dataset.filter === category; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  const count = cards.filter(c => !c.hidden).length;
  document.querySelector('#filter-status').textContent = `显示${category === 'all' ? '全部' : category.toUpperCase()} ${count} 个项目`;
  if (animate && !motion.matches) Flip.from(state, { duration: .55, ease: 'power3.inOut', absolute: false, nested: true, onEnter: elements => gsap.fromTo(elements, { opacity: 0 }, { opacity: 1, duration: .35 }), onComplete: () => ScrollTrigger.refresh() });
  else ScrollTrigger.refresh();
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));

const requestedCategory = new URLSearchParams(location.search).get('category');
if (['ae', 'ai', '3d'].includes(requestedCategory)) setFilter(requestedCategory, { animate: false });

async function openProject(id) {
  const p = projects.find(p => p.id === id); currentProject = id;
  if (!dialog.open) previousFocus = document.activeElement;
  detailArtwork?.dispose();
  document.querySelector('#detail-title').textContent = p.title;
  document.querySelector('#detail-category').textContent = categories[p.category];
  document.querySelector('#detail-description').textContent = p.description;
  document.querySelector('#detail-status').textContent = p.status === 'placeholder' ? '示意项目 / 真实项目内容待补充' : 'Project / 项目展示';
  document.querySelector('#detail-process').textContent = p.process || '个人职责、制作过程与交付成果待补充。';
  const meta = document.querySelector('#detail-meta');
  meta.replaceChildren();
  for (const [label, value] of [['创作方向', p.focus], ['我的职责', p.role || '待补充'], ['使用工具', p.tools.length ? p.tools.join(' / ') : '待补充'], ['项目时间', p.year || '待补充']]) {
    const term = document.createElement('dt'), detail = document.createElement('dd');
    term.textContent = label; detail.textContent = value; meta.append(term, detail);
  }
  const mediaHost = document.querySelector('#detail-media');
  mediaHost.replaceChildren();
  for (const media of p.media) {
    const figure = document.createElement('figure');
    figure.append(createMediaElement(media));
    if (media.caption) { const caption = document.createElement('figcaption'); caption.textContent = media.caption; figure.append(caption); }
    mediaHost.append(figure);
  }
  const art = document.querySelector('#detail-art'); art.replaceChildren(); art.style.background = p.color;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  detailArtwork = mountProjectCover(art, p, { interactive: true });
  if (!motion.matches) gsap.fromTo(art, { opacity: .4 }, { opacity: 1, duration: .45 });
}
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { detailArtwork?.dispose(); detailArtwork = null; document.querySelector('#detail-art').replaceChildren(); document.querySelector('#detail-media').replaceChildren(); previousFocus?.focus({ preventScroll: true }); });
function navigateProject(direction) { const visible = projects.filter(p => currentFilter === 'all' || p.category === currentFilter); const i = visible.findIndex(p => p.id === currentProject); openProject(visible[(i + direction + visible.length) % visible.length].id); }
document.querySelector('#previous-project').addEventListener('click', () => navigateProject(-1));
document.querySelector('#next-project').addEventListener('click', () => navigateProject(1));
dialog.addEventListener('keydown', event => { if (event.key === 'ArrowRight') navigateProject(1); if (event.key === 'ArrowLeft') navigateProject(-1); });

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.site-header', { y: -14, opacity: 0, duration: .8, ease: 'power3.out' });
  gsap.from('.intro-identity,.intro-copy', { y: 20, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out' });
  gsap.from('.work-toolbar', { y: 16, opacity: 0, duration: .8, delay: .1, ease: 'power3.out' });
  entranceTween = gsap.from('.project-card:not([hidden])', { y: 35, opacity: 0, duration: .9, stagger: .09, delay: .2, ease: 'power3.out', clearProps: 'transform,opacity' });
});
function highlightNavigation(id) {
  document.querySelectorAll('[data-nav]').forEach(link => {
    const active = link.dataset.nav === id;
    link.classList.toggle('current', active);
    if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
  });
}
for (const id of ['work', 'contact']) {
  ScrollTrigger.create({ trigger: `#${id}`, start: id === 'contact' ? 'top 80%' : 'top 40%', end: 'bottom 40%', onEnter: () => highlightNavigation(id), onEnterBack: () => highlightNavigation(id) });
}
ScrollTrigger.create({ trigger: '#home', start: 'top top', onEnterBack: () => highlightNavigation('work') });
window.addEventListener('pagehide', () => { artworkInstances.forEach(a => a.dispose()); detailArtwork?.dispose(); }, { once: true });
