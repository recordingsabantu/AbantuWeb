(() => {
  'use strict';
  const stage = document.querySelector('.hero-world');
  const portrait = document.querySelector('.hero-character');
  if (!stage || !portrait) return;

  // The available Sakhile master is a single approved still. Animate the scene
  // with restrained CSS parallax cues; never claim it is a new pose or gesture.
  const cues = {
    home: { motion: 'welcome', label: 'Sakhile welcomes you to AbantuWeb', action: 'Welcoming visitors' },
    worlds: { motion: 'explore', label: 'Sakhile introduces the Abantu districts', action: 'Exploring the districts' },
    services: { motion: 'build', label: 'Sakhile presents the digital services', action: 'Building digital experiences' },
    templates: { motion: 'showcase', label: 'Sakhile presents the website concepts', action: 'Showcasing website concepts' },
    characters: { motion: 'team', label: 'Sakhile introduces the AbantuWeb team', action: 'Introducing the team' },
    packages: { motion: 'plan', label: 'Sakhile reviews the project options', action: 'Planning a project' },
    contact: { motion: 'connect', label: 'Sakhile is ready to hear about your project', action: 'Ready to hear your idea' }
  };
  const status = document.createElement('p');
  status.className = 'character-motion-status';
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');
  status.textContent = cues.home.label;
  stage.append(status);
  portrait.dataset.characterId = 'sakhile-chiliza';
  portrait.dataset.motionSource = 'approved-master-css-scene-cue';

  let current = 'home';
  const activate = (id) => {
    const cue = cues[id];
    if (!cue || current === id) return;
    current = id;
    stage.dataset.scene = cue.motion;
    stage.setAttribute('aria-label', `${cue.label}. Subtle scene animation uses approved still artwork; no new pose is implied.`);
    status.textContent = cue.label;
    portrait.classList.remove('character-cue');
    // Restart the short entrance cue only when the user enters a new section.
    void portrait.offsetWidth;
    portrait.classList.add('character-cue');
  };
  stage.dataset.scene = cues.home.motion;
  stage.setAttribute('aria-label', `${cues.home.label}. Subtle scene animation uses approved still artwork; no new pose is implied.`);

  const sections = Object.keys(cues).map((id) => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const visibility = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0));
      const winner = [...visibility.entries()].sort((a, b) => b[1] - a[1])[0];
      if (winner && winner[1] > 0) activate(winner[0]);
    }, { threshold: [0.15, 0.35, 0.6], rootMargin: '-15% 0px -25% 0px' });
    sections.forEach((section) => observer.observe(section));
  } else {
    // Accessible fallback: only update when the user activates a page link.
    document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1); if (cues[id]) activate(id);
    }));
  }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.dataset.reducedMotion = 'true';
  }
})();
