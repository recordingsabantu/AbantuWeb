(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = document.querySelector('.hero-world');
  const hero = document.querySelector('.hero-character');
  const defaultPortrait = hero?.getAttribute('src') || 'sakhile-chiliza/master-1024.png';
  const status = stage?.querySelector('.character-motion-status') || document.createElement('p');
  const actions = [
    ['home', 'welcome', 'Sakhile welcomes you', 'sakhile-chiliza/ABANTUWEB Gesture Animation Montage-6.gif'],
    ['worlds', 'explore', 'Sakhile explores the Abantu districts', 'sakhile-chiliza/AbantuWeb Character Pose Grid-4.gif'],
    ['services', 'build', 'Sakhile presents the digital services', 'sakhile-chiliza/Animated AbantuWeb Character Action Grid-7.gif'],
    ['templates', 'showcase', 'Sakhile showcases website concepts', 'sakhile-chiliza/Sakhile’s Animated Streetwear Poses-5.gif'],
    ['characters', 'team', 'Meet the AbantuWeb team', 'sakhile-chiliza/Nine Poses of a Confident Coder-1.gif'],
    ['packages', 'plan', 'Sakhile reviews project options', 'sakhile-chiliza/Animated Character Pose Grid-8.gif'],
    ['contact', 'connect', 'Sakhile is ready to hear about your project', 'sakhile-chiliza/Animated ABANTUWEB Character Poses-3.gif']
  ];
  const bySection = new Map(actions.map(([id, motion, label, gif]) => [id, { motion, label, gif }]));
  let timer = 0; let generation = 0; let activeSection = '';

  // Freeze the GIF into a single canvas frame after a short action beat so it
  // cannot loop indefinitely. All GIFs are same-origin repository assets.
  const playOnce = (image, gif, fallback, duration = 1800) => {
    const token = ++generation; window.clearTimeout(timer);
    if (reduce || !gif) { image.src = fallback; return; }
    image.classList.add('is-playing'); image.src = `${encodeURI(gif)}?motion=${Date.now()}`;
    timer = window.setTimeout(() => {
      if (token !== generation || !image.complete || !image.naturalWidth) { image.src = fallback; image.classList.remove('is-playing'); return; }
      try {
        const canvas = document.createElement('canvas'); canvas.width = image.naturalWidth; canvas.height = image.naturalHeight;
        canvas.getContext('2d').drawImage(image, 0, 0);
        image.src = canvas.toDataURL('image/png'); image.classList.remove('is-playing');
      } catch (_) { image.src = fallback; image.classList.remove('is-playing'); }
    }, duration);
  };

  // The actual selected GIF plays as a one-shot visual cue when a section is
  // reached; the following section starts its own approved source animation.
  if (stage && hero) {
    status.className = 'character-motion-status'; status.setAttribute('aria-live', 'polite'); status.setAttribute('aria-atomic', 'true');
    if (!status.isConnected) stage.append(status);
    hero.dataset.characterId = 'sakhile-chiliza'; stage.dataset.scene = 'welcome';
    const activate = (id) => {
      const action = bySection.get(id); if (!action || activeSection === id) return;
      activeSection = id; stage.dataset.scene = action.motion; stage.setAttribute('aria-label', `${action.label}; approved GIF action preview, played once.`);
      status.textContent = action.label;
      playOnce(hero, action.gif, defaultPortrait, 1900);
      const maweb = document.querySelector('.character-card.maweb img');
      if (maweb && id === 'characters') {
        const original = maweb.dataset.poster || 'MaWeb%20Animated%20Character%20Showcase.gif';
        maweb.dataset.characterId = 'maweb'; playOnce(maweb, 'MaWeb Animated Character Showcase.gif', original, 1800);
      }
    };
    const sections = actions.map(([id]) => document.getElementById(id)).filter(Boolean);
    if ('IntersectionObserver' in window) {
      const visible = new Map();
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
        const chosen = [...visible].filter(([, ratio]) => ratio > 0).sort((a, b) => b[1] - a[1])[0]; if (chosen) activate(chosen[0]);
      }, { threshold: [0.15, 0.35, 0.6], rootMargin: '-15% 0px -25% 0px' });
      sections.forEach((section) => observer.observe(section));
    }
    document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1); if (bySection.has(id)) activate(id);
    }));
    if (reduce) { stage.dataset.reducedMotion = 'true'; stage.setAttribute('aria-label', 'Sakhile Chiliza, AbantuWeb lead developer. Motion is disabled by your reduced motion preference.'); }
  }

  // The studio library has explicit preview buttons. Each preview plays only
  // after user activation, then freezes; reduced-motion users see the master.
  document.querySelectorAll('[data-motion-gif]').forEach((image) => {
    const button = document.querySelector(`[data-motion-target="${CSS.escape(image.id)}"]`);
    const fallback = image.dataset.poster || image.getAttribute('src');
    button?.addEventListener('click', () => {
      if (reduce) { image.src = fallback; return; }
      playOnce(image, image.dataset.motionGif, fallback, Number(image.dataset.duration || 1800));
      button.setAttribute('aria-label', `Playing ${button.dataset.motionLabel || 'character movement'} once`);
      window.setTimeout(() => button.setAttribute('aria-label', `Play ${button.dataset.motionLabel || 'character movement'} once`), 2000);
    });
  });
})();
