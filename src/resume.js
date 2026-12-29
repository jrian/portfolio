import './site.js';
import './resume-design.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mountArtwork } from './artworks.js';
import { projects } from './projects.js';

gsap.registerPlugin(ScrollTrigger);
const artInstances = [];

document.fonts.ready.then(() => {
  const hero = projects.find(project => project.id === 'soft-matter');
  artInstances.push(mountArtwork(document.querySelector('#identity-art'), hero));
  for (const [category, id] of [['ae', 'form-flow'], ['ai', 'elsewhere'], ['3d', 'balance']]) {
    const project = projects.find(project => project.id === id);
    artInstances.push(mountArtwork(document.querySelector(`[data-practice-art="${category}"]`), project));
  }
  ScrollTrigger.refresh();
});

gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.from('.identity-main > *,.identity-art', {
    y: 20,
    opacity: 0,
    duration: .8,
    stagger: .08,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });
  gsap.utils.toArray('.resume-reveal').forEach(section => {
    gsap.from(section, { y: 24, opacity: 0, duration: .7, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: section, start: 'top 92%', once: true } });
  });
});

const contentLinks = [...document.querySelectorAll('.resume-index a')];
for (const link of contentLinks) {
  ScrollTrigger.create({
    trigger: link.getAttribute('href'),
    start: link.hash === '#contact' ? 'top 85%' : 'top 45%',
    end: 'bottom 45%',
    onEnter: () => highlight(link),
    onEnterBack: () => highlight(link),
  });
}
function highlight(active) {
  contentLinks.forEach(link => { if (link === active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
}
window.addEventListener('pagehide', () => artInstances.forEach(art => art.dispose()), { once: true });
