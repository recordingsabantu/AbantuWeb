(() => {
  'use strict';
  const WHATSAPP = '27677574436';
  const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const addStyle = (href, key) => {
    if (document.querySelector(`link[data-${key}]`)) return;
    const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; link.dataset[key] = 'true'; document.head.append(link);
  };
  if (document.querySelector('.hero-world')) {
    addStyle('hero-refinement.css', 'heroRefinement');
    addStyle('character-motion.css', 'characterMotion');
    const motion = document.createElement('script'); motion.src = 'character-motion.js'; motion.defer = true; document.head.append(motion);
  }
  addStyle('site-enhancements.css', 'siteEnhancements');
  addStyle('studio-polish.css', 'studioPolish');

  const menuButton = document.querySelector('.menu-toggle'); const nav = document.querySelector('.nav');
  menuButton?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
    menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); menuButton.textContent = open ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) { menuButton.textContent = '☰'; menuButton.setAttribute('aria-label', 'Open navigation'); }
  }));
  if (nav && !nav.querySelector('.language-picker')) {
    const wrapper = document.createElement('label'); wrapper.className = 'language-picker';
    const select = document.createElement('select'); select.setAttribute('aria-label', 'Site language');
    select.innerHTML = '<option value="en">EN</option><optgroup label="South African languages — planned"><option disabled>isiZulu — planned</option><option disabled>isiXhosa — planned</option><option disabled>isiNdebele — planned</option><option disabled>siSwati — planned</option><option disabled>Sesotho — planned</option><option disabled>Sepedi — planned</option><option disabled>Setswana — planned</option><option disabled>Tshivenda — planned</option><option disabled>itsonga — planned</option><option disabled>Afrikaans — planned</option><option disabled>South African Sign Language — planned</option></optgroup><optgroup label="More languages — planned"><option disabled>Português — planned</option><option disabled>Français — planned</option><option disabled>Español — planned</option><option disabled>Kiswahili — planned</option><option disabled>العربية — planned</option><option disabled>Deutsch — planned</option><option disabled>中文 — planned</option></optgroup>';
    wrapper.append(select); nav.append(wrapper);
  }

  // One unobtrusive site guide; its buttons navigate to real page sections.
  const guideSections = [
    ['home', 'Welcome to Developer Headquarters', 'Home'], ['worlds', 'Explore the six Abantu districts', 'Worlds'],
    ['services', 'Find the right digital service for your business', 'Services'], ['templates', 'Browse website concepts for your industry', 'Templates'],
    ['characters', 'Meet the AbantuWeb creative team', 'People'], ['packages', 'Compare project packages and starting prices', 'Pricing'], ['contact', 'Tell us what you are building', 'Contact']
  ].filter(([id]) => document.getElementById(id));
  if (guideSections.length && !document.querySelector('.studio-guide')) {
    const guide = document.createElement('aside'); guide.className = 'studio-guide'; guide.setAttribute('aria-label', 'Sakhile website guide');
    const toggle = document.createElement('button'); toggle.className = 'studio-guide-toggle'; toggle.type = 'button'; toggle.setAttribute('aria-expanded', 'true'); toggle.textContent = 'Hide guide';
    const top = document.createElement('div'); top.className = 'studio-guide-top';
    const avatar = document.createElement('img'); avatar.src = 'sakhile-chiliza/avatar-800.png'; avatar.alt = ''; avatar.width = 48; avatar.height = 48; avatar.loading = 'lazy';
    const identity = document.createElement('div'); identity.className = 'studio-guide-identity';
    const name = document.createElement('strong'); name.textContent = 'Sakhile Chiliza'; const role = document.createElement('span'); role.textContent = 'Lead Developer · Site guide'; identity.append(name, role); top.append(avatar, identity);
    const message = document.createElement('p'); message.className = 'studio-guide-message'; message.setAttribute('aria-live', 'polite'); message.setAttribute('aria-atomic', 'true');
    const actions = document.createElement('div'); actions.className = 'studio-guide-actions'; actions.setAttribute('aria-label', 'Explore the website');
    guideSections.filter(([id]) => ['home', 'services', 'templates', 'characters', 'contact'].includes(id)).forEach(([id, , label]) => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = label; button.dataset.target = id;
      button.addEventListener('click', () => document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })); actions.append(button);
    });
    const content = document.createElement('div'); content.className = 'studio-guide-content'; content.append(top, message, actions); guide.append(toggle, content); document.body.append(guide);
    toggle.addEventListener('click', () => { const collapsed = guide.classList.toggle('is-collapsed'); toggle.textContent = collapsed ? 'Meet Sakhile' : 'Hide guide'; toggle.setAttribute('aria-expanded', String(!collapsed)); });
    const activate = (id) => {
      const item = guideSections.find(([section]) => section === id); if (!item) return;
      message.textContent = item[1]; actions.querySelectorAll('button').forEach((button) => {
        const active = button.dataset.target === id; button.classList.toggle('is-active', active);
        if (active) button.setAttribute('aria-current', 'location'); else button.removeAttribute('aria-current');
      }); guide.dataset.scene = id;
    };
    activate('home');
    if ('IntersectionObserver' in window) {
      const ratios = new Map();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
        const visible = [...ratios].filter(([, ratio]) => ratio > 0).sort((a, b) => b[1] - a[1])[0]; if (visible) activate(visible[0]);
      }, { threshold: [0.15, 0.35, 0.6], rootMargin: '-18% 0px -28% 0px' });
      guideSections.forEach(([id]) => observer.observe(document.getElementById(id)));
    }
  }

  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  const money = (amount) => `R${Number(amount).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;
  const extras = [...document.querySelectorAll('.addon')]; const dialog = document.getElementById('order-dialog'); let selectedPlan = null;
  const extraTotal = () => extras.filter((input) => input.checked).reduce((sum, input) => sum + Number(input.dataset.price || 0), 0);
  const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
  const updateOrder = () => { if (!selectedPlan) return; const total = selectedPlan.price + extraTotal(); setText('dialog-plan', selectedPlan.name); setText('dialog-total', money(total)); setText('dialog-deposit', money(Math.ceil(total / 2))); };
  extras.forEach((input) => input.addEventListener('change', () => { setText('extra-total', money(extraTotal())); if (dialog?.open) updateOrder(); })); setText('extra-total', money(extraTotal()));
  document.querySelectorAll('.plan-button').forEach((button) => button.addEventListener('click', () => {
    const card = button.closest('.plan'); if (!card || !dialog?.showModal) return;
    selectedPlan = { name: card.dataset.plan || 'Website package', price: Number(card.dataset.price || 0) }; updateOrder(); dialog.showModal();
  }));
  document.querySelector('.close-dialog')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); }); dialog?.addEventListener('close', () => { selectedPlan = null; });
  document.getElementById('send-order')?.addEventListener('click', () => {
    if (!selectedPlan) return; const chosen = extras.filter((input) => input.checked).map((input) => `${input.dataset.name} (${money(input.dataset.price)})`);
    const total = selectedPlan.price + extraTotal(); const name = document.getElementById('client-name')?.value.trim() || 'Not provided';
    const message = [`Hi AbantuWeb.Designer, I'd like to get started.`, `Name: ${name}`, `Package: ${selectedPlan.name} (${money(selectedPlan.price)})`, `Extras: ${chosen.length ? chosen.join(', ') : 'None'}`, `Estimated total: ${money(total)}`, `Indicative 50% deposit: ${money(Math.ceil(total / 2))}`, 'Please contact me to confirm the brief and next steps.'].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
})();
