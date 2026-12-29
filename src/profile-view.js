import { profile } from './profile.js';

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function emptyState(host, title, guidance) {
  const block = element('div', '', 'missing-content');
  block.append(element('p', title), element('small', guidance));
  host.append(block);
}
function emailLink() {
  const link = element('a', profile.email);
  link.href = `mailto:${profile.email}`;
  return link;
}

export function renderProfile() {
  document.querySelectorAll('[data-profile]').forEach(node => {
    node.textContent = profile[node.dataset.profile] || '待补充';
  });
  document.title = `${profile.name} / ${document.body.dataset.page === 'resume' ? '个人简历' : '作品集'}`;
  if (profile.email) {
    document.querySelector('#resume-email')?.replaceChildren(emailLink());
    document.querySelector('#contact-email').replaceChildren(emailLink());
  }

  if (document.querySelector('#resume')) renderResume();

  const contacts = document.querySelector('#contact-list');
  for (const [label, value] of [['微信', profile.wechat], ['电话', profile.phone]]) {
    if (value) contacts.append(element('dt', label), element('dd', value));
  }
  for (const social of profile.links) {
    const url = new URL(social.url, window.location.origin);
    if (!['https:', 'http:'].includes(url.protocol)) continue;
    const link = element('a', `${social.label} ↗`);
    link.href = url.href; link.target = '_blank'; link.rel = 'noopener noreferrer';
    document.querySelector('#social-links').append(link);
  }
}

function renderResume() {
  document.querySelector('#biography').textContent = profile.biography || profile.introduction;
  document.querySelector('.resume-data-note').hidden = Boolean(profile.biography);
  const experience = document.querySelector('#experience-list');
  if (!profile.experience.length) emptyState(experience, '工作经历待补充', '公司 / 岗位 / 任职时间 / 主要职责与成果');
  for (const job of profile.experience) {
    const entry = element('article', '', 'experience-entry');
    const heading = element('div', '', 'entry-heading');
    heading.append(element('h4', job.company), element('span', job.period, 'entry-period'));
    entry.append(heading, element('p', job.role, 'entry-role'), element('p', job.description, 'entry-description'));
    experience.append(entry);
  }

  const education = document.querySelector('#education-list');
  if (!profile.education.length) emptyState(education, '教育背景待补充', '学校 / 学历与专业 / 起止时间');
  for (const study of profile.education) {
    const entry = element('article', '', 'experience-entry');
    const heading = element('div', '', 'entry-heading');
    heading.append(element('h4', study.school), element('span', study.period, 'entry-period'));
    entry.append(heading, element('p', study.degree, 'entry-role'));
    education.append(entry);
  }

  const tools = document.querySelector('#tools-list');
  if (!profile.tools.length) emptyState(tools, '工具与技能待补充', '展示实际使用的软件、制作流程与专业技能。');
  else {
    tools.classList.add('tool-tags');
    profile.tools.forEach(tool => tools.append(element('span', tool)));
  }

  document.querySelector('.print-resume').addEventListener('click', () => window.print());
}
