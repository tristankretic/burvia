(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const sl = root.lang === 'sl';
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('.menu-button');
  const nav = document.querySelector('#navigation');
  const siblings = [document.querySelector('main'), document.querySelector('footer')];
  let isOpen = false;
  function setMenu(open) {
    isOpen = open;
    header.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? (sl ? 'Zapri' : 'Close') : (sl ? 'Meni' : 'Menu');
    document.body.classList.toggle('menu-active', open);
    siblings.forEach(el => { if(el) el.inert = open; });
    if(open) nav.querySelector('a')?.focus(); else menu.focus();
  }
  menu?.addEventListener('click', () => setMenu(!isOpen));
  document.addEventListener('keydown', e => {
    if(!isOpen) return;
    if(e.key === 'Escape') { e.preventDefault(); setMenu(false); }
    if(e.key === 'Tab') {
      const nodes = [menu, ...nav.querySelectorAll('a')];
      const index = nodes.indexOf(document.activeElement);
      if(e.shiftKey && index === 0) { e.preventDefault(); nodes.at(-1).focus(); }
      else if(!e.shiftKey && index === nodes.length - 1) { e.preventDefault(); nodes[0].focus(); }
    }
  });
  const wide = matchMedia('(min-width: 861px)');
  wide.addEventListener('change', e => { if(e.matches && isOpen) setMenu(false); });
  const scroll = () => header?.classList.toggle('scrolled', window.scrollY > 24);
  scroll(); window.addEventListener('scroll', scroll, {passive: true});

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if(!reduce.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting) { entry.target.classList.add('seen'); observer.unobserve(entry.target); }
    }), {threshold: 0.06});
    document.querySelectorAll('[data-reveal]').forEach(el => {
      if(el.getBoundingClientRect().top > innerHeight) { el.classList.add('will-reveal'); observer.observe(el); }
    });
    reduce.addEventListener('change', () => document.querySelectorAll('.will-reveal').forEach(el => el.classList.add('seen')));
  }
  document.querySelectorAll('form[data-form]').forEach(form => {
    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('[role="status"]');
    const endpoint = (window.BURVIA_CONFIG || {})[form.dataset.form + 'Action'] || '';
    button.disabled = false;
    status.textContent = endpoint ? '' : (sl ? 'Obrazec še ni povezan. Podatki ne bodo poslani.' : 'Form not connected yet. Your details will not be sent.');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if(!form.reportValidity()) return;
      if(form.elements['company-website'].value) return;
      if(!endpoint) {
        status.textContent = sl ? 'Obrazec še ni povezan. Poskusite znova, ko bo prijava na voljo.' : 'Form not connected yet. Please return when sign-ups are available.';
        status.focus(); return;
      }
      if(!endpoint.startsWith('https://') && !endpoint.startsWith('/')) {
        status.textContent = sl ? 'Obrazec trenutno ni na voljo.' : 'This form is currently unavailable.'; return;
      }
      button.disabled = true; form.setAttribute('aria-busy','true');
      status.textContent = sl ? 'Pošiljanje …' : 'Sending …';
      try {
        const response = await fetch(endpoint, {method:'POST', body:new URLSearchParams(new FormData(form)), headers:{Accept:'application/json'}});
        if(!response.ok) throw new Error('Submission failed');
        status.textContent = sl ? 'Hvala. Vaše sporočilo je bilo poslano.' : 'Thank you. Your submission has been sent.';
        form.reset();
      } catch {
        status.textContent = sl ? 'Pošiljanje ni uspelo. Poskusite znova.' : 'We could not send your submission. Please try again.';
      } finally { button.disabled = false; form.removeAttribute('aria-busy'); status.focus(); }
    });
  });
})();

