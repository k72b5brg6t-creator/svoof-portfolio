let lang='ru';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const toast=document.querySelector('.toast');
function notice(text){toast.textContent=text;toast.classList.add('visible');setTimeout(()=>toast.classList.remove('visible'),4000)}
document.querySelectorAll('.case-intro a').forEach(a=>{if(!a.hasAttribute('href'))a.href='index.html#work'});
document.querySelectorAll('[data-name="Контакт"],[data-name="Contact / Telegram"]').forEach(el=>{if(el.tagName!=='A'&&!el.querySelector('a')){el.setAttribute('role','link');el.tabIndex=0;el.addEventListener('click',()=>window.open('https://t.me/bysofia21','_blank','noopener'));el.addEventListener('keydown',e=>{if(e.key==='Enter')el.click()})}});
document.querySelectorAll('a').forEach(a=>{if(a.href.includes('t.me/'))a.rel='noopener'});
const isVeha=location.pathname.includes('veha');
const next=document.querySelector('#part-'+(isVeha?'12':'14'));

const back=document.querySelector('[data-node-id="532:4449"]');if(back){const a=document.createElement('a');a.href='index.html#work';a.className=back.className;a.innerHTML=back.innerHTML;back.replaceWith(a)}
if(isVeha){document.querySelector('#research').id='hypotheses';document.querySelector('#part-5').id='research'}

// Apply shared geometry only to the portfolio framing, keeping the displayed product UI intact.
document.querySelectorAll('.case-header [data-name="Header / Music and name"]>p').forEach(el=>{const a=document.createElement('a');a.href='index.html';a.className=el.className;a.dataset.nodeId=el.dataset.nodeId;a.textContent=el.textContent;el.replaceWith(a)});
document.querySelectorAll('.case-section [data-name]').forEach(el=>{
 const name=el.dataset.name;
 if(/Gradient button|Контакт$|Contact \/ Telegram/.test(name))el.classList.add('case-action');
 if(/Case \/ Hypothesis card|Case \/ Insight card|Bloom \/ Гипотеза/.test(name)){el.classList.add('case-panel','hypothesis-card');el.parentElement.classList.add('hypothesis-row')}
 if(/Единая карточка|Screens$|Скриншоты|Two columns$|Подложка|Rounded invitation/.test(name))el.classList.add('case-panel');
});
const bloomPreview=document.querySelector('[data-node-id="532:5249"]');
if(bloomPreview){bloomPreview.classList.add('bloom-mockup');bloomPreview.innerHTML='<img src="assets/bloom.webp" alt="Bloom app presented in a phone mockup" width="1672" height="941">'}

document.querySelectorAll('.case-section:not(.case-header) [data-name]').forEach(el=>{
 if(el.querySelector('img')||el.closest('.case-intro,#contact')||el.querySelector('svg')||(!el.querySelector('.case-secondary')&&!el.classList.contains('hypothesis-card')))return;
 const css=getComputedStyle(el);
 if(css.backgroundColor!=='rgba(0, 0, 0, 0)'&&parseFloat(css.paddingTop)>=24)el.classList.add('prose-panel');
});
const sections=[...document.querySelectorAll('.case-section')];
const records=sections.map(section=>({section,root:section.firstElementChild}));
function fitSections(){
 const mobile=innerWidth<=760;
 records.forEach(({section,root})=>{
  if(root.classList.contains('veha-v2')){root.style.width='100%';root.style.height='auto';root.style.transform='none';section.style.height='auto';return}
  root.style.transform='';root.style.transformOrigin='';root.style.setProperty('--case-scale','1');section.style.height='';root.style.width='1312px';root.style.height=mobile?'auto':'';root.style.minHeight=mobile?'':(root.dataset.designHeight||0)+'px';
  if(!mobile||root.dataset.nodeId==='532:4484'){root.classList.remove('mobile-device-gallery');root.querySelectorAll(':scope > .case-figure-wrap').forEach(w=>{const c=w.firstElementChild;c.style.width='';c.style.transform='';c.style.transformOrigin='';w.replaceWith(c)});root.querySelectorAll(':scope > .mobile-copy').forEach(c=>{c.style.width='';c.style.maxWidth='';c.classList.remove('mobile-copy')})}
  if(mobile&&root.dataset.nodeId==='532:4484'){
   const scale=section.clientWidth/1312;root.style.width='1312px';root.style.height='676px';root.style.transformOrigin='top left';root.style.transform='scale('+scale+')';root.style.borderRadius=(20/scale)+'px';section.style.height=(676*scale)+'px';return;
  }
  if(mobile&&root.classList.contains('next-case-card')){root.style.width='100%';root.style.height='auto';root.style.minHeight='0';return}
  if(mobile&&!section.classList.contains('case-header')){
   root.style.width='100%';
   [...root.children].forEach(child=>{
    if(child.classList.contains('case-figure-wrap'))return;
    if(child.matches('a,p')||!child.querySelector('img')||child.dataset.nodeId==='532:4526'){
     child.style.maxWidth='100%';child.style.width='100%';child.classList.add('mobile-copy');
    }else{
     if(!child.parentElement.classList.contains('case-figure-wrap')){
      const wrap=document.createElement('div');wrap.className='case-figure-wrap';child.before(wrap);wrap.append(child);
     }
    }
   });
   root.querySelectorAll(':scope > .case-figure-wrap').forEach(wrap=>{
    const child=wrap.firstElementChild;const device=false;const hidden=getComputedStyle(child).display==='none';wrap.hidden=hidden;if(hidden){wrap.style.height='0px';return}const stacked=child.dataset.name==='System previews'||child.dataset.name==='Два места под приоритизацию';child.classList.toggle('mobile-stacked-figures',stacked);const base=stacked?640:1312;child.style.width=base+'px';child.style.flexShrink='0';child.style.transform='';const scale=(device?Math.min(250,section.clientWidth-64):section.clientWidth)/base;child.style.setProperty('--figure-scale',scale);
    child.querySelectorAll('img').forEach(img=>{if(img.offsetWidth>=400&&img.offsetHeight>=150&&img.parentElement.children.length===1){img.classList.add('mobile-export');img.parentElement.classList.add('mobile-export-frame')}});
    child.style.setProperty('--surface-scale',scale);
    // Presentation surfaces only; keep the product's own controls and phone shells intact.
    child.classList.toggle('mobile-presentation-surface',Number.parseFloat(getComputedStyle(child).borderTopLeftRadius)>0);
    child.querySelectorAll('div').forEach(frame=>{
     const css=getComputedStyle(frame);const large=frame.offsetWidth>=base*.42&&frame.offsetHeight>=150;
     const imageFrame=large&&frame.querySelector('img')&&(frame.children.length===1||frame.classList.contains('mobile-export-frame'));
     frame.classList.toggle('mobile-image-surface',Boolean(imageFrame));
    });
    const h=child.offsetHeight;child.style.transformOrigin='top left';child.style.transform='scale('+scale+')';wrap.style.height=h*scale+'px';
   });
  }else{
   const scale=section.classList.contains('case-header')?1:Math.min(1,section.clientWidth/1312);root.style.transformOrigin='top left';const h=root.offsetHeight;root.style.setProperty('--case-scale',scale);root.style.transform='scale('+scale+')';section.style.height=h*scale+'px';
  }
 });
}
let imageLayoutFrame=0;document.querySelectorAll('img').forEach(img=>img.addEventListener('load',()=>{cancelAnimationFrame(imageLayoutFrame);imageLayoutFrame=requestAnimationFrame(fitSections)}));
window.addEventListener('resize',fitSections);window.addEventListener('load',fitSections);document.fonts.ready.then(fitSections);fitSections();
if(!reduced.matches&&'IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.02});sections.slice(2).forEach(el=>{el.classList.add('motion-ready');observer.observe(el)})}

document.querySelectorAll('[data-name="Email / Link to add"],[data-node-id="532:4822"],[data-node-id="532:5269"]').forEach(el=>{const a=document.createElement("a");a.className=el.className;a.dataset.name=el.dataset.name;a.href="mailto:vvvorobeva.s@gmail.com";a.textContent="vvvorobeva.s@gmail.com";el.replaceWith(a)});

// Share the language preference with the homepage and translate case prose.
const translations=window.caseTranslations;
const originalText=new Map();
const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
for(let node=walker.nextNode();node;node=walker.nextNode()){
 if(node.textContent.trim())originalText.set(node,node.textContent);
}
const originalBlocks=new Map();
Object.keys(translations.ids).forEach(id=>{const el=document.querySelector('[data-node-id="'+id+'"]');if(el)originalBlocks.set(el,el.innerHTML)});
function setCaseLanguage(value){
 lang=value;document.documentElement.lang=value;document.querySelectorAll('.case-header [data-name="Language switcher / RU active"]').forEach(el=>{el.classList.add('language');el.classList.toggle('is-en',value==='en')});
 originalBlocks.forEach((source,el)=>{el.innerHTML=source});
 // Restoring a block recreates its text nodes; collect any new ones.
 const walk=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);
 for(let node=walk.nextNode();node;node=walk.nextNode()){if(node.textContent.trim()&&!originalText.has(node))originalText.set(node,node.textContent)}
 originalText.forEach((source,node)=>{if(!node.isConnected)return;const key=source.replace(/\s+/g,' ').trim();node.textContent=value==='en'&&translations.phrases[key]?source.replace(source.trim(),translations.phrases[key]):source});
 if(value==='en')Object.entries(translations.ids).forEach(([id,text])=>{const el=document.querySelector('[data-node-id="'+id+'"]');if(el)el.textContent=text});
 document.querySelectorAll('.case-header [data-name="RU / Active"],.case-header [data-name="ENG / Inactive"]').forEach(el=>{
  const selected=el.dataset.name.startsWith(value==='ru'?'RU':'ENG');el.style.background=selected?'#202024':'transparent';el.style.color=selected?'white':'#616d74';el.setAttribute('aria-pressed',String(selected));el.querySelectorAll('p').forEach(p=>p.style.color='inherit');
 });
 try{localStorage.setItem('portfolio-language-v2',value)}catch{}
 document.querySelectorAll("img[data-src-en]").forEach(img=>{img.src=value==="en"?img.dataset.srcEn:img.dataset.srcRu});
 requestAnimationFrame(fitSections);
}
document.querySelectorAll('.case-header [data-name="RU / Active"],.case-header [data-name="ENG / Inactive"]').forEach(el=>{
 const value=el.dataset.name.startsWith('RU')?'ru':'en';el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',value==='ru'?'Русский':'English');el.addEventListener('click',()=>animateCaseLanguage(value));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();animateCaseLanguage(value)}});
});
let selectedLanguage='en';try{selectedLanguage=localStorage.getItem('portfolio-language-v2')||'en'}catch{}
setCaseLanguage(selectedLanguage);

let languageChange=0;
function animateCaseLanguage(value){
 if(value===lang)return;
 document.querySelector('.case-header .language')?.classList.toggle('is-en',value==='en');
 if(reduced.matches){setCaseLanguage(value);return}
 const token=++languageChange,targets=[...document.querySelectorAll('.case-section')].filter(el=>{const r=el.getBoundingClientRect();return !el.classList.contains('case-header')&&r.bottom>0&&r.top<innerHeight});
 targets.forEach(el=>el.animate([{opacity:1,filter:'blur(0px)'},{opacity:0,filter:'blur(3px)'}],{duration:160,fill:'forwards'}));
 setTimeout(()=>{if(token!==languageChange)return;setCaseLanguage(value);targets.forEach(el=>{el.getAnimations().forEach(a=>a.cancel());el.animate([{opacity:0,filter:'blur(3px)',translate:'0 5px'},{opacity:1,filter:'blur(0px)',translate:'0 0'}],{duration:320,easing:'cubic-bezier(.22,1,.36,1)'})})},160);
}

const mobileNav=document.createElement("nav");mobileNav.className="mobile-case-nav";mobileNav.innerHTML='<a href="index.html#work">Projects</a><a href="#contact">Contact</a>';document.querySelector(".case-header>div").append(mobileNav);function mobileLabels(){const a=mobileNav.querySelectorAll("a");a[0].textContent=lang==="ru"?"Проекты":"Projects";a[1].textContent=lang==="ru"?"Контакты":"Contact"}mobileLabels();new MutationObserver(mobileLabels).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});

// Semantic headings for assistive navigation without changing Figma typography.
document.querySelectorAll('.case-section:not(.case-header):not(.case-intro)>div').forEach(root=>{
 const title=root.querySelector(':scope>h1,:scope>h2,:scope>h3')?null:root.querySelector(':scope>p');if(title){title.setAttribute('role','heading');title.setAttribute('aria-level','2')}
});
const caseTitle=document.querySelector('.case-intro [data-name="Title and description"]')||document.querySelector('.case-intro [data-node-id="532:4455"]');
if(caseTitle){const title=caseTitle.firstElementChild;if(title){title.setAttribute('role','heading');title.setAttribute('aria-level','1')}}

// Headings use no final full stop in either language.
function cleanHeadingStops(root){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const texts=[];while(walker.nextNode())if(walker.currentNode.textContent.trim())texts.push(walker.currentNode);
 for(const node of texts){const parent=node.parentElement;const last=parent===root?node===texts[texts.length-1]:!parent.nextElementSibling||parent.matches('[class*="lang-"],[data-i18n]');if(last){const value=node.textContent.replace(/(?<!\.)\.(\s*)$/,'$1');if(value!==node.textContent)node.textContent=value}}
}
const punctuationHeadings=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')];
document.querySelectorAll('.case-page p').forEach(p=>{const s=getComputedStyle(p);if(parseFloat(s.fontSize)>=24&&parseInt(s.fontWeight)>=500&&!p.classList.contains('case-secondary'))punctuationHeadings.push(p)});
for(const heading of new Set(punctuationHeadings)){cleanHeadingStops(heading);new MutationObserver(()=>cleanHeadingStops(heading)).observe(heading,{childList:true,subtree:true,characterData:true})}
