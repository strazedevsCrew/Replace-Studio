'use strict';
(() => {
  const modal = document.querySelector('#news-modal');
  const card = document.querySelector('#news-card');
  const close = document.querySelector('#news-x');
  const releaseLink = document.querySelector('#news-release-link');
  let previousFocus, closing = false;
  const inertElements = [];
  async function dismiss() {
    if (closing) return;
    closing = true;
    close.disabled = true;
    const animations = [];
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animations.push(modal.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in-out', fill: 'forwards' }));
      animations.push(card.animate([{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(8px) scale(.98)' }], { duration: 220, easing: 'ease-in-out', fill: 'forwards' }));
    }
    try {
      await Promise.all([window.api.releaseNotesSeen(), ...animations.map(animation => animation.finished)]);
      modal.hidden = true;
      inertElements.forEach(element => { element.inert = false; });
      previousFocus?.focus();
    } catch (error) {
      document.querySelector('#news-error').hidden = false;
    } finally {
      animations.forEach(animation => animation.cancel());
      closing = false;
      close.disabled = false;
    }
  }
  close.addEventListener('click', dismiss);
  releaseLink.addEventListener('click', () => {
    window.api.openExternal(releaseLink.dataset.url).catch(() => {
      const error = document.querySelector('#news-error');
      error.textContent = 'Die Versionshinweise konnten nicht geöffnet werden. Bitte versuche es erneut.';
      error.hidden = false;
    });
  });
  // Keep keyboard navigation inside the dialog; Escape also acknowledges it.
  modal.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); dismiss(); }
    if (event.key === 'Tab') {
      const focusable = [document.querySelector('#news-body'), releaseLink, close];
      const index = focusable.indexOf(document.activeElement);
      event.preventDefault();
      focusable[(index + (event.shiftKey ? focusable.length - 1 : 1)) % focusable.length].focus();
    }
  });
  window.api.releaseNotes().then(notes => {
    if (!notes) return;
    document.querySelector('#news-version').textContent = notes.version;
    releaseLink.dataset.url = 'https://github.com/strazedevsCrew/Replace-Studio/releases/tag/v' + encodeURIComponent(notes.version);
    document.querySelector('#news-heading').textContent = notes.title || '';
    document.querySelector('#news-heading').hidden = !notes.title;
    document.querySelector('#news-intro').textContent = notes.intro || '';
    document.querySelector('#news-intro').hidden = !notes.intro;
    const content = document.querySelector('#news-sections');
    const releases = notes.releases || [notes];
    // Older bundled notes keep their full text for the release page.
    const keywords = {
      '2.0.435': ['Hover-Abstand'],
      '2.0.434': ['Scrollkorrektur'],
      '2.0.433': ['Scrolloptimierung']
    };
    for (const release of releases) {
      const block = document.createElement('section');
      const title = document.createElement('h3');
      const highlights = release.keywords || keywords[release.version] || [release.title];
      title.textContent = release.version + ' · ' + highlights.join(' · ');
      block.append(title);
      if (release.version === notes.version) {
        for (const section of release.sections || []) {
          const paragraph = document.createElement('p');
          paragraph.textContent = section.title + ': ' + section.text;
          block.append(paragraph);
        }
      }
      content.append(block);
    }
    previousFocus = document.activeElement;
    for (const sibling of document.body.children) {
      if (sibling !== modal && !sibling.inert && !['SCRIPT', 'STYLE'].includes(sibling.tagName)) {
        sibling.inert = true;
        inertElements.push(sibling);
      }
    }
    modal.hidden = false;
    // Start on the dialog so no button appears active before interaction.
    card.focus({ preventScroll: true });
  }).catch(error => console.error('Neuigkeiten konnten nicht geladen werden:', error));
})();
