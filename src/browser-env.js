// Which browser are we in, and the few things that differ between them.
//
// Chrome-family browsers (Chrome, Edge, Brave, Opera, Vivaldi, Arc) share one
// build and one store. Firefox runs the same code with two differences that
// matter to Skim: local files need a host permission the reader can grant from
// a button and, since Firefox 153, a switch in the add-on manager as well (see
// file-access-check.js), and its store is addons.mozilla.org.

export function isFirefox() {
  try {
    return typeof chrome !== 'undefined' && chrome.runtime.getURL('').startsWith('moz-extension:');
  } catch {
    return false;
  }
}

// The way to Firefox's local-files switch. Extensions may not open about:addons,
// so all we can do is describe it. `list` is the <ol> to fill.
export function fillFirefoxFileSteps(list) {
  const key = /mac/i.test(navigator.platform) ? '⌘⇧A' : 'Ctrl+Shift+A';
  const steps = [
    ['Open ', 'Add-ons and themes', ` from the Firefox menu (${key})`],
    ['Click ', 'Skim', ', then the ', 'Permissions and data', ' tab'],
    ['Turn on ', 'Access local files on your computer'],
  ];
  list.replaceChildren(...steps.map((parts) => {
    const li = document.createElement('li');
    parts.forEach((text, i) => {
      if (i % 2 === 0) { li.append(text); return; }
      const strong = document.createElement('strong');
      strong.textContent = text;
      li.append(strong);
    });
    return li;
  }));
}

const FILE_ORIGINS = { origins: ['file:///*'] };

// Ask for local-file access. Must run inside a click handler (Firefox only
// shows the permission prompt for a user gesture). Resolves true when granted.
// On Chrome there is no prompt: open Skim's card on chrome://extensions, scrolled
// to the switch, and resolve false (the caller keeps polling for the grant).
export async function requestFileAccess() {
  if (isFirefox()) {
    try { return await chrome.permissions.request(FILE_ORIGINS); } catch { return false; }
  }
  try {
    await chrome.tabs.create({ url: `chrome://extensions/?id=${chrome.runtime.id}#:~:text=Allow%20access%20to%20file%20URLs` });
  } catch {
    await chrome.tabs.create({ url: chrome.runtime.getURL('src/file-access/file-access.html') }).catch(() => {});
  }
  return false;
}
