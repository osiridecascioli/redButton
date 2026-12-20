// Progress bar — visual feedback for task completion
// Thin bar above the status bar, fills per action completed.

/**
 * Set progress bar to a percentage (0–100).
 * @param {number} pct
 */
function setProgress(pct) {
  const fill = document.getElementById('progress-bar-fill');
  if (fill) fill.style.width = pct + '%';
}

/**
 * Flash the bar complete (green pulse), then reset to 0%.
 */
function completeProgress() {
  const fill = document.getElementById('progress-bar-fill');
  if (!fill) return;
  fill.style.width = '100%';
  fill.classList.add('complete');
  setTimeout(() => {
    fill.classList.remove('complete');
    fill.style.width = '0%';
  }, 800);
}
