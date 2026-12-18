/**
 * Guarded localStorage wrapper for persisting user listings and community requests.
 */
window.ThreadCycle = window.ThreadCycle || {};

window.ThreadCycle.storage = (function () {
  const STORAGE_KEY = "threadcycle";

  function load() {
    const state = { items: [], requests: [] };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        Object.assign(state, JSON.parse(raw));
      }
    } catch (err) {
      // Ignore storage errors (e.g. private browsing or restricted storage)
    }
    return state;
  }

  function save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore quota or storage errors
    }
  }

  return { load, save };
})();
