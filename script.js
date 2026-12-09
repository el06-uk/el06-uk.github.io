/* Progressive enhancement: core content remains readable without JavaScript. */
document.addEventListener('DOMContentLoaded', () => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const menu = document.querySelector('#menu');
  const links = document.querySelector('#links');
  const mobile = window.matchMedia('(max-width:900px)');
  function syncMenu() {
    const expanded = mobile.matches && menu.getAttribute('aria-expanded') === 'true';
    menu.hidden = !mobile.matches;
    links.hidden = mobile.matches && !expanded;
    menu.setAttribute('aria-label', 'Menu');
  }
  function closeMenu() { menu.setAttribute('aria-expanded','false'); syncMenu(); }
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
    syncMenu();
  });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click',()=>{closeMenu();const target=document.getElementById(a.hash.slice(1));if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}));
  document.querySelector('.skip').addEventListener('click',()=>document.querySelector('#main').focus({preventScroll:true}));
  document.addEventListener('click', e=>{if(mobile.matches && menu.getAttribute('aria-expanded')==='true' && !e.target.closest('header'))closeMenu();});
  document.addEventListener('keydown', e => { if(e.key==='Escape' && mobile.matches && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();} });
  mobile.addEventListener('change',closeMenu); syncMenu();

  // Highlight the current section without changing the URL or browser history.
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const navSections = navLinks.map(link => ({link, section: document.getElementById(link.hash.slice(1))})).filter(item => item.section);
  const header = document.querySelector('header');
  let currentSection = null, navFramePending = false;
  const readingProgress = document.querySelector('#reading-progress');
  const progressFill = readingProgress.querySelector('span');
  function updateReadingProgress() {
    const root = document.scrollingElement || document.documentElement;
    const scrollable = root.scrollHeight - root.clientHeight;
    readingProgress.hidden = scrollable <= 0;
    const fraction = scrollable > 0 ? Math.max(0, Math.min(1, root.scrollTop / scrollable)) : 0;
    progressFill.style.transform = 'scaleX(' + fraction + ')';
  }
  function updateActiveNav() {
    navFramePending = false;
    updateReadingProgress();
    if (!navSections.length) return;
    const cutoff = Math.max(header.getBoundingClientRect().bottom + 36, window.innerHeight * .25);
    let active = navSections[0];
    for (const item of navSections) {
      if (item.section.getBoundingClientRect().top <= cutoff) active = item;
      else break;
    }
    const scrollRoot = document.scrollingElement || document.documentElement;
    if (scrollRoot.scrollTop > 0 && scrollRoot.scrollTop + window.innerHeight >= scrollRoot.scrollHeight - 4) {
      active = navSections[navSections.length - 1];
    }
    if (currentSection === active.section.id) return;
    currentSection = active.section.id;
    navSections.forEach(item => {
      if (item === active) item.link.setAttribute('aria-current', 'location');
      else item.link.removeAttribute('aria-current');
    });
  }
  function scheduleActiveNav() {
    if (!navFramePending) {
      navFramePending = true;
      requestAnimationFrame(updateActiveNav);
    }
  }
  window.addEventListener('scroll', scheduleActiveNav, {passive:true});
  window.addEventListener('resize', scheduleActiveNav, {passive:true});
  window.addEventListener('load', scheduleActiveNav, {once:true});
  window.addEventListener('hashchange', scheduleActiveNav);
  if ('ResizeObserver' in window) {
    const navObserver = new ResizeObserver(scheduleActiveNav);
    navObserver.observe(document.querySelector('main'));
    navObserver.observe(header);
    navObserver.observe(document.body);
  }
  updateActiveNav();
  // Persistent dark mode and a scroll-aware return-to-top control.
  const themeButton = document.querySelector('#theme-toggle');
  function syncTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', 'Dark mode');
    themeButton.querySelector('[aria-hidden]').textContent = dark ? '☀' : '☾';
    themeButton.querySelector('.theme-label').textContent = 'Dark';
    document.querySelector('meta[name="theme-color"]').content = dark ? '#14221c' : '#154734';
  }
  themeButton.hidden = false; syncTheme();
  themeButton.addEventListener('click', () => {
    const dark = document.documentElement.dataset.theme !== 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch(e) {}
    syncTheme();
  });
  const backTop = document.querySelector('#back-top');
  function syncBackTop(){backTop.hidden=window.scrollY<600;}
  window.addEventListener('scroll',syncBackTop,{passive:true});syncBackTop();
  backTop.addEventListener('click',()=>{document.querySelector('.brand').focus({preventScroll:true});window.scrollTo({top:0,behavior:reduced.matches?'auto':'smooth'});});
  // Filter experience cards by their category.
  const filters = document.querySelector('.filters');
  filters.hidden = false;
  const cards = [...document.querySelectorAll('.experience')];
  const experienceGrid = document.querySelector('#experience .cards');
  experienceGrid.dataset.activeFilter = 'all';
  filters.querySelectorAll('button').forEach(button => button.addEventListener('click', () => {
    filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed',String(b===button)));
    experienceGrid.dataset.activeFilter = button.dataset.filter;
    document.querySelector('#experience-law').classList.toggle('law-expanded', button.dataset.filter === 'law');
    cards.forEach(card => card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter);
    document.querySelector('#filter-status').textContent = cards.filter(c=>!c.hidden).length + ' experiences shown.';
    scheduleActiveNav();
  }));
  // Interactive evidence for skills; open project details or restore filtered cards.
  const skillButtons = [...document.querySelectorAll('.skill-tag')];
  const skillPanel = document.querySelector('#skill-evidence');
  const skillLink = document.querySelector('#skill-link');
  const skillAnnouncement = document.querySelector('#skill-announcement');
  const compactSkills = window.matchMedia('(max-width:700px)');
  function positionSkillPanel(button){
    if(compactSkills.matches && button)button.closest('.card').append(skillPanel);
    else document.querySelector('#skills .skill-grid').after(skillPanel);
  }
  compactSkills.addEventListener('change',()=>positionSkillPanel(skillButtons.find(button=>button.getAttribute('aria-expanded')==='true')));
  skillButtons.forEach(button => button.addEventListener('click',()=>{
    const selected=button.getAttribute('aria-expanded')==='true';
    skillButtons.forEach(item=>item.setAttribute('aria-expanded','false'));
    if(selected){skillPanel.hidden=true;skillAnnouncement.textContent='Skill details collapsed.';scheduleActiveNav();return;}
    button.setAttribute('aria-expanded','true');
    document.querySelector('#skill-name').textContent=button.textContent;
    document.querySelector('#skill-detail').textContent=button.dataset.detail;
    skillLink.hidden=!button.dataset.target;
    if(button.dataset.target){skillLink.href='#'+button.dataset.target;skillLink.textContent=button.dataset.linkLabel;}
    positionSkillPanel(button);
    skillPanel.hidden=false;
    skillAnnouncement.textContent=button.textContent+': '+button.dataset.detail+(button.dataset.target?' Related project link available.':'');
    scheduleActiveNav();
  }));
  function prepareEvidenceTarget(link){
    const id=link.hash.slice(1),target=document.getElementById(id);
    if(!target)return;
    if(target.classList.contains('experience')&&target.hidden)filters.querySelector('[data-filter="all"]').click();
    if(target.tagName==='DETAILS')target.open=true;
    target.closest('.reveal.pending')?.classList.remove('pending');
    target.setAttribute('tabindex','-1');target.focus({preventScroll:true});
  }
  document.querySelectorAll('.evidence-link').forEach(link=>link.addEventListener('click',()=>prepareEvidenceTarget(link)));
  document.querySelectorAll('.project-card').forEach(card=>card.addEventListener('toggle',()=>{
    card.querySelector('.case-action').textContent=card.open?'Collapse case study':'Explore case study';scheduleActiveNav();
  }));
  // Animate only when visible, and respect reduced-motion preferences.
  if ('IntersectionObserver' in window && !reduced.matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.remove('pending');reveal.unobserve(entry.target);}
    }),{threshold:0,rootMargin:'0px 0px 80px 0px'});
    // Only animate sections initially below the viewport. Tall sections need no minimum visible fraction.
    document.querySelectorAll('.reveal').forEach(el=>{
      if(el.getBoundingClientRect().top>window.innerHeight+80){el.classList.add('pending');reveal.observe(el);}
    });
    // Direct navigation and keyboard focus must never leave content invisible.
    document.addEventListener('focusin', e=>{const section=e.target.closest?.('.reveal.pending');if(section){section.classList.remove('pending');reveal.unobserve(section);}});
    const count = new IntersectionObserver(entries => entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      const el=entry.target, end=Number(el.dataset.count), decimals=Number(el.dataset.decimals||0);
      const numberFormat = new Intl.NumberFormat('en-US',{minimumFractionDigits:decimals,maximumFractionDigits:decimals});
      const format=n=>(el.dataset.prefix||'')+numberFormat.format(n)+(el.dataset.suffix||'');
      const start=performance.now();
      function frame(now){const t=Math.min((now-start)/950,1);el.textContent=format(end*(1-Math.pow(1-t,3)));if(t<1&&!reduced.matches)requestAnimationFrame(frame);else el.textContent=format(end);}
      requestAnimationFrame(frame);count.unobserve(el);
    }),{threshold:.5});
    document.querySelectorAll('[data-count]').forEach(el=>count.observe(el));
    reduced.addEventListener('change',()=>{if(reduced.matches)document.querySelectorAll('.pending').forEach(el=>el.classList.remove('pending'));});
  }
  // Only display successfully loaded images; keep captions with their image.
  const dialog=document.querySelector('#lightbox');
  const modalImage=dialog.querySelector('img');
  let opener;
  document.querySelectorAll('img.asset').forEach(img=>{
    const fail=()=>{const figure=img.closest('figure');if(figure && !figure.classList.contains('trophy-feature'))figure.hidden=true;else img.hidden=true;};
    const ready=()=>{
      if(!img.classList.contains('gallery')||typeof dialog.showModal!=='function'||img.parentElement.classList.contains('gallery-trigger'))return;
      const button=document.createElement('button');button.type='button';button.className='gallery-trigger';button.setAttribute('aria-label','Enlarge: '+img.alt);
      img.before(button);button.append(img);
      button.addEventListener('click',()=>{opener=button;modalImage.src=img.currentSrc||img.src;modalImage.alt=img.alt;dialog.querySelector('p').textContent=button.closest('figure').querySelector('figcaption')?.textContent||img.alt;dialog.showModal();});
    };
    img.addEventListener('error',fail);img.addEventListener('load',ready);
    if(img.complete){if(img.naturalWidth)ready();else fail();}
  });
  document.querySelector('#close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{if(opener && opener.isConnected && !opener.closest('[hidden]'))opener.focus();});
});
