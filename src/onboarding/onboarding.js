import { renderMarkdown } from '../render.js';
import { isFileAccessAllowed, needsFirefoxFileSwitch } from '../file-access-check.js';
import { fillFirefoxFileSteps, isFirefox, requestFileAccess } from '../browser-env.js';

async function watchFileAccess() {
  const status = document.getElementById('file-status');
  const step = document.getElementById('step-file');
  const tick = async () => {
    const ok = await isFileAccessAllowed();
    status.textContent = ok ? '✓ enabled' : 'not enabled yet';
    status.classList.toggle('ok', ok);
    step.classList.toggle('done', ok);
    if (ok) {
      // Access just got granted (this loop stops here), so clear the "!" badge
      // immediately instead of waiting for the next install/startup check.
      chrome.runtime.sendMessage({ type: 'skim-refresh-badge' }).catch(() => {});
    } else {
      setTimeout(tick, 1000);
    }
  };
  tick();
}

// Firefox: local files need a host permission, which the reader grants from a
// prompt behind this same button, and since Firefox 153 a switch in the add-on
// manager, which we can only give directions to.
if (isFirefox()) {
  document.getElementById('file-intro').textContent = 'Firefox asks once before an add-on may read files on your computer.';
  document.getElementById('open-settings').textContent = 'Allow local files';
  document.getElementById('file-hint').textContent = 'Click it and accept the prompt. This page notices automatically.';
  needsFirefoxFileSwitch().then((needed) => {
    if (!needed) return;
    document.getElementById('file-intro').textContent = 'Firefox keeps add-ons away from the files on your computer until you allow it. One switch:';
    document.getElementById('open-settings').hidden = true;
    fillFirefoxFileSteps(document.getElementById('file-steps'));
    document.getElementById('file-hint').textContent = 'Then come back. This page notices automatically.';
  });
}

document.getElementById('open-settings').addEventListener('click', () => { requestFileAccess(); });

fetch(chrome.runtime.getURL('examples/sample.md'))
  .then((r) => r.text())
  .then((src) => { document.getElementById('demo').innerHTML = renderMarkdown(src); })
  .catch(() => { document.getElementById('demo').textContent = 'Sample unavailable.'; });

watchFileAccess();
