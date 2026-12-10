(() => {
  'use strict';

  const phone = '27677574436';
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  const closeMenu = () => {
    nav?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  };

  menuButton?.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('open', expanded);
  });
  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const money = (amount) => `R${Number(amount).toLocaleString('en-ZA', { maximumFractionDigits: 0 })}`;
  const extras = [...document.querySelectorAll('.addon')];
  const extraTotal = () => extras.filter((input) => input.checked).reduce((sum, input) => sum + Number(input.dataset.price || 0), 0);
  const totalLabel = document.getElementById('extra-total');
  const selectedExtras = () => extras.filter((input) => input.checked).map((input) => `${input.dataset.name} (${money(input.dataset.price)})`);
  const updateExtras = () => {
    if (totalLabel) totalLabel.textContent = money(extraTotal());
  };
  extras.forEach((input) => input.addEventListener('change', updateExtras));
  updateExtras();

  document.querySelectorAll('.plan-button').forEach((button) => {
    button.addEventListener('click', () => {
      const card = button.closest('.plan');
      if (!card) return;
      const plan = card.dataset.plan || 'Website package';
      const price = Number(card.dataset.price || 0);
      const chosen = selectedExtras();
      const message = [
        'Hi AbantuWeb.Designer, I would like to get started.',
        `Package: ${plan} (from ${money(price)})`,
        `Extras: ${chosen.length ? chosen.join(', ') : 'None'}`,
        `Estimated starting total: ${money(price + extraTotal())}`,
        'Please let me know the next steps.'
      ].join('\n');
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    });
  });

  document.getElementById('contact-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;
    const name = form.elements.namedItem('name')?.value.trim();
    const project = form.elements.namedItem('message')?.value.trim();
    const message = `Hi AbantuWeb.Designer, my name is ${name}. I would like to talk about: ${project}`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });

  // Subtle 3D tilt is pointer-only and disabled for touch and reduced-motion users.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.character-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
})();
