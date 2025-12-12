// script.js - Fullscreen + Open in Figma (canonical file link plugged in)
document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('openBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const openLink = document.getElementById('openLink');
  const figmaFrame = document.getElementById('figmaFrame');
  const embedWrap = document.getElementById('embedWrap');
  const embedContainer = document.getElementById('embedContainer');

  // ---------- CONFIG: put your canonical Figma FILE link here ----------
  // This is the corrected file link you provided (uses /file/ path).
  const figmaFileUrl = 'https://www.figma.com/file/780dFhcxMUVEiJHRb02ajK/APEX-PAY?node-id=0-1';
  // ---------------------------------------------------------------------

  // Ensure the fallback/open link points to the file url
  if (openLink) openLink.setAttribute('href', figmaFileUrl);

  // Open in new tab (Figma editor / file)
  function openInFigma() {
    try {
      const newWin = window.open(figmaFileUrl, '_blank', 'noopener');
      if (newWin) newWin.focus();
      else console.warn('Popup blocked — user may need to allow popups for this site.');
    } catch (err) {
      console.error('Error opening Figma link:', err);
    }
  }

  openBtn?.addEventListener('click', openInFigma);
  openBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInFigma();
    }
  });

  // Fullscreen helpers with vendor fallbacks
  async function requestFullscreen(el) {
    if (!el) return;
    if (el.requestFullscreen) return el.requestFullscreen();
    if (el.webkitRequestFullscreen) return el.webkitRequestFullscreen(); // Safari
    if (el.msRequestFullscreen) return el.msRequestFullscreen();
  }

  async function exitFullscreen() {
    if (document.exitFullscreen) return document.exitFullscreen();
    if (document.webkitExitFullscreen) return document.webkitExitFullscreen();
    if (document.msExitFullscreen) return document.msExitFullscreen();
  }

  async function toggleFullscreen() {
    try {
      const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
      if (isFs) {
        await exitFullscreen();
      } else {
        // Request fullscreen on the embedContainer so toolbar + iframe become fullscreen
        await requestFullscreen(embedContainer || embedWrap || document.documentElement);
      }
    } catch (err) {
      console.warn('Fullscreen toggle error:', err);
    }
  }

  fullscreenBtn?.addEventListener('click', toggleFullscreen);
  fullscreenBtn?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  // Update fullscreen button label depending on state
  function updateFsButton() {
    const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
    if (fullscreenBtn) fullscreenBtn.textContent = isFs ? 'Exit Fullscreen' : 'Fullscreen';
  }

  document.addEventListener('fullscreenchange', updateFsButton);
  document.addEventListener('webkitfullscreenchange', updateFsButton);
  document.addEventListener('msfullscreenchange', updateFsButton);

  // Optional: Log when iframe loads
  figmaFrame?.addEventListener('load', () => {
    console.log('Figma embed loaded.');
  });

  // Safety: if user is viewing inside some restrictive container, inform them
  // (non-blocking, just console hint).
  if (!window.open) console.warn('window.open appears to be disabled in this environment.');
});
