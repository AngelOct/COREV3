/* BBP Core v3.10.56 — authoritative Core startup.
   This file is intentionally separate from the historical application bundle.
   A failure in a retired page patch must not return startup ownership to the
   old Environment-name / dotted-grid flow. */
(function bootstrapCorePage() {
  const root = document.documentElement;
  root.classList.add('bbp-core-startup-41056');

  const activateCore = () => {
    const hub = document.getElementById('hubScreen');
    const concept = document.getElementById('conceptScreen');
    const environment = document.getElementById('environmentScreen');

    hub?.classList.remove('is-active', 'is-leaving');
    concept?.classList.remove('is-active', 'is-leaving');
    environment?.classList.add('is-active', 'current-environment-mounted-375');

    try {
      if (typeof window.switchScreen === 'function') {
        window.switchScreen('environment');
      }
    } catch (error) {
      console.warn('[BBP Core startup] screen routing fallback used.', error);
    }

    try {
      if (typeof window.__bbpOpenCurrentEnvironment375 === 'function') {
        window.__bbpOpenCurrentEnvironment375();
      } else {
        return false;
      }
    } catch (error) {
      console.error('[BBP Core startup] could not mount Core workspace.', error);
      return false;
    }

    environment?.classList.add('is-active', 'current-environment-mounted-375');
    root.classList.add('bbp-core-mounted-41056');
    return true;
  };

  let attempts = 0;
  const waitForCore = () => {
    attempts += 1;
    if (activateCore() || attempts >= 180) return;
    window.setTimeout(waitForCore, 25);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', waitForCore, { once: true });
  } else {
    waitForCore();
  }

  window.addEventListener('pageshow', () => {
    window.setTimeout(activateCore, 0);
  });
})();
