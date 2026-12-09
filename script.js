(() => {
  'use strict';
  const WHATSAPP = '27677574436';
  const loadStylesheet = (href, key) => {
    if (document.querySelector(`link[data-${key}]`)) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet'; link.href = href; link.dataset[key] = 'true'; document.head.append(link);
  };
  loadStylesheet('site-enhancements.css', 'siteEnhancements');
  loadStylesheet('studio-polish.css', 'studioPolish');

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  menuButton?.addEventListener('click', () => {
    const open = nav?.classList.toggle('open') ?? false;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuButton.textContent = open ? '×' : '☰';
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false');
    if (menuButton) { menuButton.textContent = '☰'; menuButton.setAttribute('aria-label', 'Open navigation'); }
  }));

  // English is the published interface; forthcoming locales remain clearly marked.
  if (nav && !nav.querySelector('.language-picker')) {
    const wrapper = document.createElement('label'); wrapper.className = 'language-picker';
    const select = document.createElement('select'); select.setAttribute('aria-label', 'Site language');
    select.innerHTML = '<option value="en">EN</option><optgroup label="South African languages — planned"><option disabled>isiZulu — planned</option><option disabled>isiXhosa — planned</option><option disabled>isiNdebele — planned</option><option disabled>siSwati — planned</option><option disabled>Sesotho — planned</option><option disabled>Sepedi — planned</option><option disabled>Setswana — planned</option><option disabled>Tshivenda — planned</option><option disabled>itsonga — planned</option><option disabled>Afrikaans — planned</option><option disabled>South African Sign Language — planned</option></optgroup><optgroup label="More languages — planned"><option disabled>Português — planned</option><option disabled>Français — planned</option><option disabled>Español — planned</option><option disabled>Kiswahili — planned</option><option disabled>العربية — planned</option><option disabled>Deutsch — planned</option><option disabled>中文 — planned</option></optgroup>';
    const label = document.createElement('span'); label.className = 'visually-hidden'; label.textContent = 'Site language';
    wrapper.append(label, select); nav.append(wrapper);
  }

  // A compact, persistent studio guide connects character, navigation and page
  // sections. It uses approved portrait art; movement is interface feedback,
  // not a claim that the still image has new animated poses.
  const sections = [
    { id: 'home', title: 'Welcome to Developer Headquarters', button: 'Home' },
    { id: 'worlds', title: 'Explore the six Abantu districts', button: 'Worlds' },
    { id: 'services', title: 'Find the right digital service for your business', button: 'Services' },
    { id: 'templates', title: 'Browse website concepts for your industry', button: 'Templates' },
    { id: 'characters', title: 'Meet the AbantuWeb creative team', button: 'Our people' },
    { id: 'packages', title: 'Compare project packages and starting prices', button: 'Pricing' },
    { id: 'contact', title: 'Tell us what you are building', button: 'Contact' }
  ].filter((item) => document.getElementById(item.id));
  if (sections.length && !document.querySelector('.studio-guide')) {
    const guide = document.createElement('aside'); guide.className = 'studio-guide'; guide.setAttribute('aria-label', 'Sakhile website guide');
    const image = document.createElement('img'); image.src = 'sakhile-chiliza/avatar-800.png'; image.alt = ''; image.width = 52; image.height = 52; image.loading = 'lazy';
    const identity = document.createElement('div'); identity.className = 'studio-guide-identity';
    const name = document.createElement('strong'); name.textContent = 'Sakhile Chiliza';
    const role = document.createElement('span'); role.textContent = 'Lead Developer · Site guide'; identity.append(name, role);
    const top = document.createElement('div'); top.className = 'studio-guide-top'; top.append(image, identity);
    const message = document.createElement('p'); message.className = 'studio-guide-message'; message.setAttribute('aria-live', 'polite'); message.setAttribute('aria-atomic', 'true');
    const actions = document.createElement('div'); actions.className = 'studio-guide-actions'; actions.setAttribute('aria-label', 'Explore the website');
    sections.filter((item) => ['home', 'services', 'templates', 'characters', 'contact'].includes(item.id)).forEach((item) => {
      const button = document.createElement('button'); button.type = 'button'; button.textContent = item.button; button.dataset.target = item.id;
      button.addEventListener('click', () => document.getElementById(item.id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }));
      actions.append(button);
    });
    guide.append(top, message, actions); document.body.append(guide);
    const setActive = (id) => {
      const item = sections.find((section) => section.id === id); if (!item) return;
      message.textContent = item.title;
      actions.querySelectorAll('button').forEach((button) => {
        const active = button.dataset.target === id;
        button.classList.toggle('is-active', active);
        if (active) button.setAttribute('aria-current', 'location'); else button.removeAttribute('aria-current');
      });
      guide.dataset.scene = id;
    };
    setActive('home');
    if ('IntersectionObserver' in window) {
      const ratios = new Map();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
        const visible = [...ratios].filter(([, ratio]) => ratio > 0).sort((a, b) => b[1] - a[1])[0];
        if (visible) setActive(visible[0]);
      }, { threshold: [0.15, 0.35, 0.6], rootMargin: '-18% 0px -28% 0px' });
      sections.forEach((item) => observer.observe(document.getElementById(item.id)));
    }
  }

  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  const money = (amount) => `R${Number(amount).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;
  const extras = [...document.querySelectorAll('.addon')];
  const dialog = document.getElementById('order-dialog'); let selectedPlan = null;
  const extraTotal = () => extras.filter((input) => input.checked).reduce((sum, input) => sum + Number(input.dataset.price || 0), 0);
  const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
  const updateOrder = () => {
    if (!selectedPlan) return;
    const total = selectedPlan.price + extraTotal(); setText('dialog-plan', selectedPlan.name);
    setText('dialog-total', money(total)); setText('dialog-deposit', money(Math.ceil(total / 2)));
  };
  extras.forEach((input) => input.addEventListener('change', () => { setText('extra-total', money(extraTotal())); if (dialog?.open) updateOrder(); }));
  setText('extra-total', money(extraTotal()));
  document.querySelectorAll('.plan-button').forEach((button) => button.addEventListener('click', () => {
    const card = button.closest('.plan'); if (!card || !dialog?.showModal) return;
    selectedPlan = { name: card.dataset.plan || 'Website package', price: Number(card.dataset.price || 0) };
    updateOrder(); dialog.showModal();
  }));
  document.querySelector('.close-dialog')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { selectedPlan = null; });
  document.getElementById('send-order')?.addEventListener('click', () => {
    if (!selectedPlan) return;
    const chosen = extras.filter((input) => input.checked).map((input) => `${input.dataset.name} (${money(input.dataset.price)})`);
    const total = selectedPlan.price + extraTotal();
    const name = document.getElementById('client-name')?.value.trim() || 'Not provided';
    const message = [`Hi AbantuWeb.Designer, I'd like to get started.`, `Name: ${name}`, `Package: ${selectedPlan.name} (${money(selectedPlan.price)})`, `Extras: ${chosen.length ? chosen.join(', ') : 'None'}`, `Estimated total: ${money(total)}`, `Indicative 50% deposit: ${money(Math.ceil(total / 2))}`, 'Please contact me to confirm the brief and next steps.'].join('\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
})();
