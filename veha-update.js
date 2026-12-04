// Case text and static Figma exports use the same native responsive layout.
document.querySelectorAll('.veha-v2 [data-figma-node="532:4449"]').forEach(el=>{const a=document.createElement('a');a.href='index.html#work';a.innerHTML=el.innerHTML;a.className=el.className;el.replaceWith(a)});
document.querySelectorAll('.veha-v2 [data-figma-node="532:4456"]').forEach(el=>{el.setAttribute('role','heading');el.setAttribute('aria-level','1')});

// Fit each complete mobile matrix without splitting words between letters.
const fitVehaTables=()=>{document.querySelectorAll('.veha-v2 .veha-table-scroll').forEach(w=>{const t=w.querySelector('table');if(!t)return;t.style.zoom='1';t.style.width='100%';if(innerWidth>760)return;const available=w.clientWidth;t.style.width=available+'px';const natural=t.getBoundingClientRect().width;if(natural>available)t.style.zoom=String(available/natural);});};
new ResizeObserver(fitVehaTables).observe(document.documentElement);
document.fonts.ready.then(fitVehaTables);
new MutationObserver(fitVehaTables).observe(document.querySelector('.case-content'),{subtree:true,characterData:true,childList:true});
