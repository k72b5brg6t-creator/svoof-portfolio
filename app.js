const ru={resume:'Резюме · PDF',name:'СОФИЯ ВОРОБЬЕВА',navWork:'Проекты',navExpertise:'Резюме',navAbout:'Обо мне',navContact:'Контакты',talk:'Написать',intro:'ПРИВЕТ, Я СОФИЯ — UX/UI И ПРОДУКТОВЫЙ ДИЗАЙНЕР',headline1:'Превращаю сложные идеи<br>в понятные сайты и приложения —',headline2:'от концепции до запуска.',selected:'Избранные проекты',settloTitle:'Понятный путь<br>к новому дому',settloDesc:'Планирование переезда и адаптация в одном сервисе.',vehaTitle:'Пространство для задач,<br>проектов и приоритетов',vehaDesc:'Структура продукта, ключевые сценарии и система компонентов.',bloomTitle:'Бьюти-запись<br>для клиентов и мастеров',bloomDesc:'iOS-приложение для поиска бьюти-мастеров и управления записью.',case:'Смотреть кейс',how:'Как я работаю',skill1:'Определяю задачу продукта',skill1Desc:'Соотношу цели бизнеса с потребностями пользователей, формулирую проблему, гипотезы и критерии успеха.',skill2:'Проектирую структуру и взаимодействия',skill2Desc:'Перевожу требования в пользовательские сценарии и прототипы, прорабатываю ключевые действия и альтернативные пути.',skill3:'Проверяю гипотезы и уточняю решения',skill3Desc:'Тестирую прототипы с пользователями, анализирую затруднения и определяю, что изменить до разработки.',skill4:'Создаю систему для разработки',skill4Desc:'Собираю компоненты и правила использования, описываю состояния и поведение интерфейса, согласую решения с разработчиками.',aboutTitle:'Немного обо мне',aboutIntro:'Я София, продуктовый дизайнер с архитектурным образованием. С моими работами вы уже познакомились, теперь немного обо мне за пределами проектов.',fact1:'Могу проектировать не только интерфейсы, но и дома. Если вашему проекту вдруг понадобятся стены, тоже разберёмся :)',fact2:'Занимаюсь танцами больше восьми лет.',fact3:'Родилась в Беларуси, жила в России и Грузии. Поэтому на вопрос «откуда вы?» у меня обычно чуть больше одного ответа.',fact4:'Люблю рисовать маслом. Это помогает мне перезагрузиться.',reviews:'Каково со мной работать',contactTitle:'Ищете продуктового дизайнера?',contactDesc:'Открыта к работе в команде и совместным проектам',telegram:'Написать в Telegram',email:'Почта'};
Object.assign(ru,{"reviewKatya": "Я пришла к Софии с примерными референсами, но без чёткого понимания, как это собрать в единый сайт. Она с первого раза очень точно уловила мой стиль и предложила дизайн, который полностью совпал с моим видением. Это было прям то самое «вау, именно так я и хотела» 😍<br><br>Отдельно хочу отметить, насколько с ней легко общаться. Она спокойно всё объясняет, всегда на связи, очень бережно относится к пожеланиям 💫<br><br>С ней правда комфортно и надёжно, как будто вы давно знакомы. Я очень довольна результатом и с радостью рекомендую!", "reviewRoman": "Очень крутой специалист своего дела! София быстро вникла в продукт, провела анализ рынка, выявила сильные и слабые стороны продукта. Совместными усилиями нам удалось улучшить не только визуальную составляющую, но и пользовательский флоу.<br><br>София всегда была на связи, выполнила всё в срок и, как мне показалось, прониклась проектом как своим собственным, что сейчас очень редко встретишь.<br><br>Огромное спасибо Софии за качественную работу и вовлечённость! Обязательно буду обращаться ещё!!!!", "katyaName": "Катя", "katyaRole": "Владелица школы и бренда BLOOMROOM", "romanName": "Роман", "romanRole": "Основатель Veha"});
const nodes=[...document.querySelectorAll('[data-i18n]')];
const en=Object.fromEntries(nodes.map(el=>[el.dataset.i18n,el.innerHTML]));
let lang='en';
function setLanguage(value){lang=value;document.documentElement.lang=value;document.querySelector('.language').classList.toggle('is-en',value==='en');const dictionary=value==='ru'?ru:en;nodes.forEach(el=>{el.innerHTML=dictionary[el.dataset.i18n]??en[el.dataset.i18n]});updateMobileHeadline();document.querySelectorAll('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.lang===value)));try{localStorage.setItem('portfolio-language-v2',value)}catch{}}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',()=>animateLanguage(el.dataset.lang)));
document.querySelector('.language').classList.add('is-en');
try{if(localStorage.getItem('portfolio-language-v2')==='ru')setLanguage('ru')}catch{}
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if('IntersectionObserver' in window&&!reduced.matches){document.documentElement.classList.add('js');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))}
const badge=document.querySelector('.badge');
let target=0,angle=0,velocity=0,frame=0,lastTime=0;
function swing(time){const delta=Math.min((time-lastTime)/16.67||1,2);lastTime=time;velocity+=(target-angle)*.035*delta;velocity*=Math.pow(.86,delta);angle+=velocity*delta;badge.style.transform='rotate('+angle+'deg)';if(Math.abs(target-angle)>.005||Math.abs(velocity)>.005)frame=requestAnimationFrame(swing);else{frame=0;lastTime=0}}
function moveBadge(value){if(reduced.matches)return;target=value;if(!frame)frame=requestAnimationFrame(swing)}
let badgeReady=false;
function enableBadgeInteraction(){
 if(badgeReady)return;badgeReady=true;badge.style.animation='none';
 document.querySelector('.hero').addEventListener('pointermove',event=>{if(event.pointerType==='touch')return;const rect=badge.getBoundingClientRect();moveBadge(Math.max(-5,Math.min(5,(event.clientX-(rect.left+rect.width/2))/100)))});
 document.querySelector('.hero').addEventListener('pointerleave',()=>moveBadge(0));
}
badge.addEventListener('animationend',event=>{if(event.animationName==='badge-float-in')enableBadgeInteraction()});
if(reduced.matches)enableBadgeInteraction();
badge.addEventListener('click',()=>{if(!badgeReady)return;velocity=1.7;moveBadge(0)});
// Expressive motion stays limited to users who allow animation.
if(!reduced.matches){
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 let pending=false;
 function parallax(){pending=false;const height=innerHeight;document.querySelectorAll('.photos img').forEach((image,index)=>{const r=image.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<height){const progress=(r.top+r.height/2-height/2)/height;image.style.setProperty('--photo-shift',(Math.max(-1,Math.min(1,progress))*(index?24:-24))+'px')}})}
 document.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(parallax)}},{passive:true});parallax();
}

let languageChange=0;
function animateLanguage(value){
 if(value===lang)return;
 document.querySelector('.language').classList.toggle('is-en',value==='en');
 const token=++languageChange,targets=[...document.querySelectorAll('[data-i18n]')].filter(el=>{const r=el.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&!el.closest('.language')});
 const noMotion=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(noMotion){setLanguage(value);return}
 targets.forEach(el=>el.animate([{opacity:1,filter:'blur(0px)'},{opacity:0,filter:'blur(3px)'}],{duration:160,fill:'forwards'}));
 setTimeout(()=>{if(token!==languageChange)return;setLanguage(value);targets.forEach(el=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{opacity:0,filter:'blur(3px)',translate:'0 5px'},{opacity:1,filter:'blur(0px)',translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'})})},160);
}

// On narrow screens, let readers expand each complete testimonial.
document.querySelectorAll('.testimonials .quote').forEach(card=>{
 const text=card.querySelector(':scope > p'),button=document.createElement('button');
 button.className='review-toggle';button.type='button';button.setAttribute('aria-expanded','false');
 const label=()=>{const ru=document.documentElement.lang==='ru';button.textContent=button.getAttribute('aria-expanded')==='true'?(ru?'Свернуть':'Read less'):(ru?'Читать полностью':'Read more')};
 label();text.after(button);card.classList.add('review-collapsed');
 button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));card.classList.toggle('review-collapsed',!open);label()});
 new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
});
const photoHint=document.createElement('p');photoHint.className='photo-hint';
function updatePhotoHint(){photoHint.textContent=document.documentElement.lang==='ru'?'Листайте фотографии · 1 / 2':'Swipe photos · 1 / 2'}
updatePhotoHint();const photos=document.querySelector('.photos');photos.after(photoHint);
photos.addEventListener('scroll',()=>{const page=Math.round(photos.scrollLeft/Math.max(1,photos.clientWidth)) + 1;photoHint.textContent=(document.documentElement.lang==='ru'?'Листайте фотографии · ':'Swipe photos · ')+Math.min(2,page)+' / 2'},{passive:true});
new MutationObserver(updatePhotoHint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

// The project link covers its entire card while staying a native keyboard link.
const projectCursor=document.createElement('div');
projectCursor.className='project-cursor';projectCursor.setAttribute('aria-hidden','true');document.body.append(projectCursor);
const cursorLabel=()=>{projectCursor.textContent=document.documentElement.lang==='ru'?'Смотреть кейс':'Explore the project'};
cursorLabel();new MutationObserver(cursorLabel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.querySelectorAll('.work .project').forEach(card=>{
 card.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch'||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  projectCursor.style.left=event.clientX+'px';projectCursor.style.top=event.clientY+'px';projectCursor.classList.add('is-visible');
 });
 card.addEventListener('pointerleave',()=>projectCursor.classList.remove('is-visible'));
 card.addEventListener('click',()=>projectCursor.classList.remove('is-visible'));
});
window.addEventListener('scroll',()=>projectCursor.classList.remove('is-visible'),{passive:true});
document.querySelectorAll('.photos img').forEach(image=>{
 const wrap=document.createElement('div');wrap.className='photo-frame';image.before(wrap);wrap.append(image);
 const stars=document.createElement('span');stars.className='photo-sparkles';stars.setAttribute('aria-hidden','true');stars.innerHTML='<span>✦</span><span>✧</span><span>✦</span>';wrap.append(stars);
});

// Touch screens reveal the same photo decoration when it enters view.
if('IntersectionObserver' in window){
 const photoObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  entry.target.classList.toggle('sparkles-visible',entry.isIntersecting&&matchMedia('(max-width:760px)').matches);
 }),{threshold:.4});
 document.querySelectorAll('.photo-frame').forEach(frame=>photoObserver.observe(frame));
}

function updateMobileHeadline(){
 const first=document.querySelector('[data-i18n="headline1"]');
 if(lang==='ru'&&first)first.innerHTML=innerWidth<=760?ru.headline1.replace(/<br\s*\/?>/g,' '):ru.headline1;
}
window.addEventListener('resize',updateMobileHeadline);updateMobileHeadline();

// Headings use no final full stop in either language.
function cleanHeadingStops(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const texts=[];while(walker.nextNode())if(walker.currentNode.textContent.trim())texts.push(walker.currentNode);
 for(const node of texts){const parent=node.parentElement;const last=parent===root?node===texts[texts.length-1]:!parent.nextElementSibling||parent.matches('[class*="lang-"],[data-i18n]');if(last){const value=node.textContent.replace(/(?<!\.)\.(\s*)$/,'$1');if(value!==node.textContent)node.textContent=value}}
}
const punctuationHeadings=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')];
document.querySelectorAll('.case-page p').forEach(p=>{const s=getComputedStyle(p);if(parseFloat(s.fontSize)>=24&&parseInt(s.fontWeight)>=500&&!p.classList.contains('case-secondary'))punctuationHeadings.push(p)});
for(const heading of new Set(punctuationHeadings)){cleanHeadingStops(heading);new MutationObserver(()=>cleanHeadingStops(heading)).observe(heading,{childList:true,subtree:true,characterData:true})}
