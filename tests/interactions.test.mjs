import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
const base = new URL('../', import.meta.url);
const html = await readFile(new URL('index.html',base),'utf8');
const source = await readFile(new URL('script.js',base),'utf8');
const defaults = JSON.parse(await readFile(new URL('site.config.json',base),'utf8'));
const catalog = JSON.parse(await readFile(new URL('apps.json',base),'utf8'));
const settle = () => new Promise(resolve=>setImmediate(resolve));
async function app(options={}) {
  const {window,document} = parseHTML(html);
  let clipboard='';const calls=[];const events=[];
  window.addEventListener('digitalka:analytics',event=>events.push(event.detail));
  document.execCommand = () => options.legacyCopy ?? false;
  const navigator={clipboard:{writeText:async text=>{if(options.clipboardError)throw new Error('denied');clipboard=text;}}};
  if(options.native)navigator.share=async data=>{calls.push(data);if(options.nativeError)throw Object.assign(new Error('native'),{name:options.nativeError});};
  const settings=structuredClone(options.config || defaults);
  const context=vm.createContext({window,document,navigator,console,URL,CustomEvent:window.CustomEvent,setTimeout:()=>1,clearTimeout:()=>{},location:{href:'https://example.test/digitalka/'},fetch:async url=>({ok:!options.failCatalog||!url.pathname.endsWith('apps.json'),status:503,json:async()=>url.pathname.endsWith('apps.json')?(options.apps||structuredClone(catalog)):settings})});
  window.matchMedia=()=>({addEventListener(){}});
  vm.runInContext(source.replaceAll('import.meta.url',JSON.stringify('https://example.test/digitalka/script.js')),context);
  await settle();await settle();
  const click=async selector=>{document.querySelector(selector).click();await settle();};
  return {document,window,click,events,calls,get clipboard(){return clipboard;}};
}
test('каталог: четыре карточки, три действующие ссылки, у будущего проекта нет кнопки',async()=>{
 const ui=await app();assert.equal(ui.document.querySelectorAll('.app-card').length,4);assert.equal(ui.document.querySelectorAll('.card-link').length,3);assert.equal(ui.document.querySelector('[data-app-id="coming-next"] a'),null);
 for(const a of ui.document.querySelectorAll('.card-link')){assert.equal(a.target,'_blank');assert.ok(a.rel.includes('noopener'));}
});
test('все фильтры, включая приложение с двумя категориями',async()=>{
 const ui=await app();
 for(const [category,count] of [['life',1],['blog',1],['mood',2],['all',4]]){
  await ui.click(`[data-category="${category}"]`);assert.equal(ui.document.querySelectorAll('.app-card').length,count);assert.equal(ui.document.querySelectorAll('[aria-pressed="true"]').length,1);assert.ok(ui.document.querySelector('#filter-status').textContent.includes(String(count)));
 }
});
test('скрытые и черновые карточки не публикуются, порядок из конфигурации',async()=>{
 const data=structuredClone(catalog);data[0].hidden=true;data[1].status='draft';data[3].order=-1;
 const ui=await app({apps:data});assert.equal(ui.document.querySelectorAll('.app-card').length,2);assert.equal(ui.document.querySelector('.app-card').dataset.appId,'coming-next');
});
test('в пустой категории есть понятное сообщение',async()=>{
 const ui=await app({apps:catalog.filter(a=>a.id==='coming-next')});await ui.click('[data-category="blog"]');assert.ok(ui.document.querySelector('.empty-message'));assert.equal(ui.document.querySelectorAll('.card-link').length,0);
});
test('текст конфигурации не исполняется как HTML',async()=>{
 const data=structuredClone(catalog);data[0].title='<img src=x onerror=alert(1)>';data[0].url='javascript:alert(1)';const ui=await app({apps:data});assert.equal(ui.document.querySelector('.card-title').textContent,data[0].title);assert.equal(ui.document.querySelector('.card-title img'),null);assert.equal(ui.document.querySelector('[data-app-id="yapping-roulette"] a'),null);
});
test('мобильное меню открывается и закрывается после перехода и Escape',async()=>{
 const ui=await app();await ui.click('.menu-toggle');assert.equal(ui.document.querySelector('.menu-toggle').getAttribute('aria-expanded'),'true');await ui.click('#main-nav a');assert.equal(ui.document.querySelector('.menu-toggle').getAttribute('aria-expanded'),'false');await ui.click('.menu-toggle');const event=new ui.window.Event('keydown');event.key='Escape';ui.document.dispatchEvent(event);assert.equal(ui.document.querySelector('.menu-toggle').getAttribute('aria-expanded'),'false');
});
test('копирование ссылки и уведомление при отсутствии Web Share',async()=>{
 const ui=await app();await ui.click('[data-share]');assert.equal(ui.clipboard,defaults.url);assert.equal(ui.document.querySelector('#toast').hidden,false);assert.ok(ui.events.some(e=>e.name==='share_site'&&e.method==='copy'));
});
test('Web Share получает правильную ссылку, отмена не вызывает копирование',async()=>{
 const ui=await app({native:true});await ui.click('[data-share]');assert.equal(ui.calls[0].url,defaults.url);assert.equal(ui.clipboard,'');assert.ok(ui.events.some(e=>e.name==='share_site'&&e.method==='native'));
 const cancel=await app({native:true,nativeError:'AbortError'});await cancel.click('[data-share]');assert.equal(cancel.clipboard,'');assert.equal(cancel.document.querySelector('#toast').hidden,true);
});
test('ошибка Web Share переключает на копирование',async()=>{
 const ui=await app({native:true,nativeError:'NotAllowedError'});await ui.click('[data-share]');assert.equal(ui.clipboard,defaults.url);
});
test('события посещения, открытия приложения и связи; счётчики не загружаются',async()=>{
 const ui=await app();await ui.click('.card-link');await ui.click('[data-project-contact]');assert.deepEqual(ui.events.map(e=>e.name),['site_visit','open_app','contact_click']);assert.equal(ui.document.querySelector('script[src*="metrika"]'),null);
});
test('контакт редактируется через конфигурацию',async()=>{
 const cfg=structuredClone(defaults);cfg.contact={url:'https://t.me/example',buttonText:'Написать в Telegram'};const ui=await app({config:cfg});assert.equal(ui.document.querySelector('[data-project-contact]').getAttribute('href'),cfg.contact.url);assert.equal(ui.document.querySelector('[data-project-contact]').textContent,cfg.contact.buttonText);
});
test('ошибка загрузки каталога: сообщение, повторная попытка, aria-busy сброшен',async()=>{
 const ui=await app({failCatalog:true});assert.equal(ui.document.querySelector('#app-grid').getAttribute('aria-busy'),'false');assert.ok(ui.document.querySelector('#app-grid button'));assert.ok(ui.document.querySelector('#app-grid').textContent.includes('Не удалось'));
});

test('обе кнопки заказа ведут в WhatsApp пользователя, подпись и иконка сохранены',async()=>{
 const ui=await app();
 const targets=ui.document.querySelectorAll('[data-project-contact], [data-contact-link]');
 assert.equal(targets.length,2);
 for(const a of targets){assert.equal(a.getAttribute('href'),'https://wa.me/79248604162');assert.equal(a.target,'_blank');assert.ok(a.rel.includes('noopener'));}
 assert.equal(ui.document.querySelector('[data-contact-label]').textContent,'Написать в WhatsApp');
 assert.ok(ui.document.querySelector('[data-project-contact] svg'));
});
test('короткий текст и раскладка берутся из каталога, фильтрация убирает асимметричное размещение',async()=>{
 const ui=await app();
 const card=ui.document.querySelector('[data-app-id="yapping-roulette"]');
 assert.ok(card.classList.contains('card-featured'));
 assert.equal(card.querySelector('.card-description').textContent,catalog[0].summary);
 await ui.click('[data-category="blog"]');
 assert.ok(ui.document.querySelector('#app-grid').classList.contains('is-filtered'));
 await ui.click('[data-category="all"]');
 assert.equal(ui.document.querySelector('#app-grid').classList.contains('is-filtered'),false);
});
