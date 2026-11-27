/* Single-document navigation: all content is present in index.html. */
(() => {
  'use strict';
  document.documentElement.classList.add('js-enabled');
  const nav = document.getElementById('site-nav');
  const menu = document.querySelector('.menu-toggle');
  const theme = document.querySelector('.theme-toggle');
  const mq = matchMedia('(max-width:760px)');
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); };
  const syncMenu = () => { menu.hidden = !mq.matches; closeMenu(); };
  syncMenu(); mq.addEventListener('change',syncMenu);
  menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
  const dark = matchMedia('(prefers-color-scheme: dark)');
  function syncTheme(){const isDark=(document.documentElement.dataset.theme|| (dark.matches?'dark':'light'))==='dark';theme.textContent=isDark?'Light mode':'Dark mode';theme.setAttribute('aria-label',isDark?'Switch to light mode':'Switch to dark mode');theme.setAttribute('aria-pressed',String(isDark));}
  theme.hidden=false;syncTheme();dark.addEventListener('change',syncTheme);
  theme.addEventListener('click',()=>{const next=theme.getAttribute('aria-pressed')==='true'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('jm-theme',next);}catch{}syncTheme();});
  const main=document.getElementById('main');
  const pages=[...main.querySelectorAll('[data-page]')];
  const header=document.querySelector('.site-header');
  const hashId=hash=>{try{return decodeURIComponent(hash.slice(1));}catch{return hash.slice(1);}};
  let currentPage=null, currentHash=null;
  function updateOffsets(){
    const headerHeight=header.getBoundingClientRect().height;
    document.documentElement.style.setProperty('--header-height',`${headerHeight}px`);
    const sectionNav=currentPage?.querySelector('.section-nav');
    document.documentElement.style.setProperty('--subnav-height',`${sectionNav?.getBoundingClientRect().height||0}px`);
  }
  const observer=typeof ResizeObserver==='function'?new ResizeObserver(updateOffsets):null;
  observer?.observe(header);
  main.querySelectorAll('.section-nav').forEach(el=>observer?.observe(el));
  window.addEventListener('resize',updateOffsets);
  function initPage(main){
    if(main.dataset.initialized) return;
    main.dataset.initialized='true';
    main.querySelectorAll('img[data-fallback]').forEach(img=>{
      const fallback=()=>{if(img.getAttribute('src')!==img.dataset.fallback){img.src=img.dataset.fallback;img.alt='Portrait placeholder';}};
      img.addEventListener('error',fallback);if(img.complete&&!img.naturalWidth)fallback();
    });
    const filters=main.querySelector('#publication-filters');
    if(filters){
      const search=main.querySelector('#pub-search'),year=main.querySelector('#pub-year'),topic=main.querySelector('#pub-topic'),count=main.querySelector('#pub-count'),rows=[...main.querySelectorAll('#publication-list .publication')];
      // Populate options from article metadata so new years and topics need no JS edits.
      for(const [select,key] of [[year,'year'],[topic,'topic']]){
        const values=[...new Set(rows.map(r=>r.dataset[key]).filter(Boolean))].sort((a,b)=>key==='year'?b.localeCompare(a):a.localeCompare(b));
        select.replaceChildren(new Option(key==='year'?'All years':'All topics',''),...values.map(v=>new Option(v,v)));
      }
      const update=()=>{const q=search.value.toLowerCase().trim();let visible=0;rows.forEach(row=>{const show=(!q||row.textContent.toLowerCase().includes(q))&&(!year.value||row.dataset.year===year.value)&&(!topic.value||row.dataset.topic===topic.value);row.hidden=!show;if(show)visible++;});count.textContent=`Showing ${visible} of ${rows.length} articles.`;};
      filters.hidden=false;search.addEventListener('input',update);year.addEventListener('change',update);topic.addEventListener('change',update);main.querySelector('#pub-reset').addEventListener('click',()=>{search.value='';year.value='';topic.value='';update();search.focus();});update();
      main.resetPublicationFilters=()=>{search.value='';year.value='';topic.value='';update();};
    }
    const control=main.querySelector('#metric-control'), load=main.querySelector('#load-metrics'), note=main.querySelector('#metric-note');
    if(control&&load){control.hidden=false;load.addEventListener('click',()=>{
      load.disabled=true;load.textContent='External badges requested';note.textContent='Badges appear when providers return data. Missing badges do not indicate zero citations.';
      ['https://d1bxh8uas1mnw7.cloudfront.net/assets/embed.js','https://badge.dimensions.ai/badge.js'].forEach(src=>{const s=document.createElement('script');s.src=src;s.async=true;s.onerror=()=>{note.textContent='One or more external badge services could not load. The publication list remains available.';};document.head.appendChild(s);});
    },{once:true});}
  }
  // Main views are switched in place. All subsections of the active view stay visible.
  function highlightPanel(panel){
    const bar=currentPage?.querySelector('.section-nav');
    if(!bar)return;
    bar.querySelectorAll('[data-section-link]').forEach(a=>{
      if(a.dataset.sectionLink===panel?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
    });
    const selected=bar.querySelector('[aria-current=location]');
    if(selected&&bar.scrollWidth>bar.clientWidth){
      const a=selected.getBoundingClientRect(),b=bar.getBoundingClientRect();
      if(a.left<b.left||a.right>b.right)bar.scrollLeft+=a.left-b.left-8;
    }
  }
  function scrollOffset(){return header.getBoundingClientRect().height+(currentPage?.querySelector('.section-nav')?.getBoundingClientRect().height||0)+20;}
  // Scrollspy highlights the subsection reached by ordinary scrolling, without changing history.
  let scrollFrame=0;
  function syncActiveSection(){
    scrollFrame=0;
    if(!currentPage)return;
    const panels=[...currentPage.querySelectorAll('[data-panel]')];
    if(!panels.length)return;
    const line=scrollOffset()+8;
    let active=panels[0];
    for(const panel of panels){if(panel.getBoundingClientRect().top<=line)active=panel;else break;}
    const last=panels.at(-1);
    if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3&&last.getBoundingClientRect().top<window.innerHeight)active=last;
    highlightPanel(active);
  }
  function queueScrollspy(){if(!scrollFrame)scrollFrame=requestAnimationFrame(syncActiveSection);}
  window.addEventListener('scroll',queueScrollspy,{passive:true});
  window.addEventListener('resize',queueScrollspy);
  function show(hash,{focus=false,scroll=true}={}){
    const id=hashId(hash)||'home';
    const target=document.getElementById(id);
    const page=target?.closest('[data-page]')||pages[0];
    currentPage=page;currentHash=hash;
    pages.forEach(p=>p.hidden=p!==page);
    const panels=[...page.querySelectorAll('[data-panel]')];
    panels.forEach(p=>p.hidden=false);
    const panel=target?.closest('[data-panel]')||panels[0];
    highlightPanel(panel);
    nav.querySelectorAll('a').forEach(a=>{
      if(a.hash==='#'+page.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    if(target?.hidden&&target.matches('#publication-list .publication'))main.resetPublicationFilters?.();
    document.title=page.id==='home'?'Jubayer Mumin | Physician & Epidemiology Researcher':`${page.getAttribute('aria-label')} | Jubayer Mumin`;
    updateOffsets();
    if(focus){
      const el=(target&&target!==page?target:null)||page.querySelector('h1')||page;
      if(!el.hasAttribute('tabindex'))el.setAttribute('tabindex','-1');el.focus({preventScroll:true});
    }
    if(scroll){
      if(target&&target!==page&&page.contains(target)){
        // Clear both sticky bars for direct links and subsection shortcuts.
        window.scrollTo({top:Math.max(0,window.scrollY+target.getBoundingClientRect().top-scrollOffset()),behavior:'instant'});
      }else window.scrollTo({top:0,behavior:'instant'});
      queueScrollspy();
    }
  }
  initPage(main);
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  show(location.hash,{scroll:false});
  requestAnimationFrame(()=>show(location.hash,{scroll:true}));
  document.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(!a||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||a.hasAttribute('download')||a.classList.contains('skip')||(a.target&&a.target!=='_self'))return;
    const href=a.getAttribute('href');
    if(!href.startsWith('#')||!document.getElementById(hashId(href))?.closest('[data-page]'))return;
    event.preventDefault();closeMenu();
    if(location.hash!==href)history.pushState(null,'',href);
    show(href,{focus:true});
  });
  function syncHistory(){if(currentHash!==location.hash){closeMenu();show(location.hash,{focus:true});}}
  window.addEventListener('popstate',syncHistory);
  window.addEventListener('hashchange',syncHistory);
})();
