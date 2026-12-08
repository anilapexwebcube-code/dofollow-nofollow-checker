// Keyboard shortcut: turn the on-page DO / NO badges on or off.
const KEY = 'dfnf:overlay';

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== 'toggle-badges') return;
  const cfg = (await chrome.storage.local.get(KEY))[KEY] || {};
  await chrome.storage.local.set({ [KEY]: { ...cfg, enabled: cfg.enabled === false } });
});
