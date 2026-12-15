const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
let config;
let apps = [];
let currentFilter = 'all';
let toastTimer;
let lastShareButton;
const grid = $('#app-grid');
const filters = $('#filters');
const categoryNames = () => new Map(config.categories.map(({ id, label }) => [id, label]));
const safeUrl = (value) => {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; }
  catch { return null; }
};

// Никакие данные не отправляются, пока в конфигурации не указан счётчик.
function track(name, details = {}) {
  const payload = { name, ...details };
  window.dispatchEvent(new CustomEvent('digitalka:analytics', { detail: payload }));
  const analytics = config?.analytics;
  if (analytics?.provider === 'yandex' && /^\d+$/.test(String(analytics.id)) && window.ym) {
    window.ym(Number(analytics.id), 'reachGoal', name, details);
  }
}
function initializeAnalytics() {
  const { provider, id } = config.analytics || {};
  if (provider !== 'yandex' || !/^\d+$/.test(String(id))) return;
  window.ym = window.ym || function (...args) { (window.ym.a = window.ym.a || []).push(args); };
  window.ym.l = Date.now();
  const script = document.createElement('script');
  script.src = 'https://mc.yandex.ru/metrika/tag.js';
  script.async = true;
  document.head.append(script);
  window.ym(Number(id), 'init', { clickmap: false, trackLinks: false, accurateTrackBounce: true, webvisor: false });
}
function node(tag, className, content) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;
  return element;
}
function renderCards() {
  const visible = apps.filter(app => currentFilter === 'all' || app.categories.includes(currentFilter));
  grid.classList.toggle('is-filtered', currentFilter !== 'all');
  const fragment = document.createDocumentFragment();
  for (const app of visible) {
    const colors = ['yellow', 'pink', 'blue', 'green', 'coral', 'aqua', 'lilac', 'neutral'];
    const layout = ['featured', 'standard', 'compact'].includes(app.layout) ? app.layout : 'standard';
    const card = node('article', `app-card card-${colors.includes(app.color) ? app.color : 'neutral'} card-${layout}`);
    card.dataset.appId = app.id;
    const headingId = `app-${app.id}`;
    card.setAttribute('aria-labelledby', headingId);
    const image = node('img', 'card-illustration');
    image.src = app.illustration;
    image.alt = '';
    image.width = 520;
    image.height = 520;
    image.loading = 'lazy';
    image.decoding = 'async';
    const content = node('div', 'card-content');
    const title = node('h3', 'card-title', app.title);
    title.id = headingId;
    content.append(node('span', app.status === 'coming-soon' ? 'card-status' : 'card-price', app.status === 'coming-soon' ? 'В разработке' : app.price));
    content.append(title, node('p', 'card-description', app.summary || app.description));
    const href = safeUrl(app.url);
    if (app.status === 'published' && href && app.buttonText) {
      const link = node('a', 'card-link', app.buttonText);
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${app.buttonText} — ${app.title} (откроется в новой вкладке)`);
      link.addEventListener('click', () => track('open_app', { app_id: app.id }));
      content.append(link);
    }
    card.append(image, content);
    fragment.append(card);
  }
  if (!visible.length) fragment.append(node('p', 'empty-message', 'В этой категории пока нет приложений. Загляните в «Все».'));
  grid.replaceChildren(fragment);
  grid.setAttribute('aria-busy', 'false');
  $('#filter-status').textContent = `Карточек в категории «${categoryNames().get(currentFilter)}»: ${visible.length}.`;
}
function renderFilters() {
  const fragment = document.createDocumentFragment();
  for (const category of config.categories) {
    const button = node('button', 'filter', category.label);
    button.type = 'button';
    button.dataset.category = category.id;
    button.setAttribute('aria-pressed', String(category.id === currentFilter));
    button.addEventListener('click', () => {
      currentFilter = category.id;
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      renderCards();
    });
    fragment.append(button);
  }
  filters.replaceChildren(fragment);
  filters.hidden = false;
}
function applyConfig() {
  $$('[data-author]').forEach(element => { element.textContent = config.author; });
  $$('[data-instagram]').forEach(link => { link.href = safeUrl(config.social.instagram) || link.href; });
  $$('[data-instagram-label]').forEach(element => { element.textContent = config.social.instagramLabel; });
  $$('[data-project-contact], [data-contact-link]').forEach(contact => {
    contact.href = safeUrl(config.contact.url) || contact.href;
    if (contact.matches('[data-contact-link]')) {
      contact.setAttribute('aria-label', `Заказать разработку — ${config.contact.buttonText}`);
    } else {
      const label = contact.querySelector('[data-contact-label]');
      if (label) label.textContent = config.contact.buttonText;
      else contact.textContent = config.contact.buttonText;
    }
  });
  // Сохраняем выразительные переносы слогана, если текст не менялся.
  if (config.tagline !== 'Цифровое. Прикладное. Нескучное.') $('[data-tagline]').textContent = config.tagline;
}
function toast(message) {
  const element = $('#toast');
  clearTimeout(toastTimer);
  element.textContent = message;
  element.hidden = false;
  toastTimer = setTimeout(() => { element.hidden = true; }, 4200);
}
function shareData() {
  const canonical = safeUrl(config?.url);
  return {
    title: `${config?.name || 'Диджиталка'} by ${config?.author || 'Евгения Лугинова'}`,
    text: config?.description || 'Цифровое. Прикладное. Нескучное.',
    url: canonical || new URL('./', location.href).href
  };
}
async function copyLink(url) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(url); return true; }
  } catch { /* Встроенный браузер может запретить Clipboard API. */ }
  const field = node('textarea');
  field.value = url;
  field.setAttribute('readonly', '');
  field.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0';
  document.body.append(field);
  field.select();
  field.setSelectionRange(0, url.length);
  let copied = false;
  try { copied = document.execCommand('copy'); } catch { copied = false; }
  field.remove();
  lastShareButton?.focus({ preventScroll: true });
  return copied;
}
async function share(button) {
  lastShareButton = button;
  const data = shareData();
  if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
    try {
      await navigator.share(data);
      track('share_site', { method: 'native' });
      return;
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  if (await copyLink(data.url)) {
    toast('Ссылка скопирована. Можно делиться!');
    track('share_site', { method: 'copy' });
  } else {
    const panel = $('#share-fallback');
    panel.hidden = false;
    const input = $('#share-url');
    input.value = data.url;
    input.focus();
    input.select();
  }
}
$$('[data-share]').forEach(button => button.addEventListener('click', () => share(button)));
function closeShare() { $('#share-fallback').hidden = true; lastShareButton?.focus({ preventScroll: true }); }
$('#close-share').addEventListener('click', closeShare);
const menu = $('.menu-toggle');
function closeMenu() { menu.setAttribute('aria-expanded', 'false'); $('#main-nav').classList.remove('is-open'); }
menu.addEventListener('click', () => {
  const expanded = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(expanded));
  $('#main-nav').classList.toggle('is-open', expanded);
});
$$('#main-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!$('#share-fallback').hidden) closeShare();
  else if (menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.header') && menu.getAttribute('aria-expanded') === 'true') closeMenu();
});
window.matchMedia('(min-width: 860px)').addEventListener('change', closeMenu);
$$('[data-contact]').forEach(link => link.addEventListener('click', () => track('contact_click', { placement: link.dataset.contact })));
$('#year').textContent = new Date().getFullYear();
async function loadJSON(file) {
  const url = new URL(file, import.meta.url);
  url.searchParams.set('v', '2');
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Не удалось загрузить ${file}: ${response.status}`);
  return response.json();
}
async function start() {
  const [settings, catalog] = await Promise.allSettled([loadJSON('./site.config.json'), loadJSON('./apps.json')]);
  if (settings.status === 'fulfilled') { config = settings.value; applyConfig(); initializeAnalytics(); }
  else config = { categories: [{ id: 'all', label: 'Все' }, { id: 'life', label: 'Для жизни' }, { id: 'blog', label: 'Для блога' }, { id: 'mood', label: 'Для настроения' }] };
  track('site_visit');
  if (catalog.status === 'fulfilled') {
    apps = catalog.value.filter(app => !app.hidden && ['published', 'coming-soon'].includes(app.status)).sort((a, b) => a.order - b.order);
    renderFilters();
    renderCards();
  } else {
    grid.setAttribute('aria-busy', 'false');
    const error = node('div', 'load-status');
    error.append(node('p', '', 'Не удалось загрузить каталог. Проверьте соединение и попробуйте ещё раз.'));
    const retry = node('button', 'button button-outline', 'Загрузить ещё раз');
    retry.type = 'button';
    retry.addEventListener('click', () => { retry.disabled = true; retry.textContent = 'Загружаем…'; start(); });
    error.append(retry);
    grid.replaceChildren(error);
  }
}
start();
