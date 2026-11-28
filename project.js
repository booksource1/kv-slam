const copy = document.querySelector('#copy-citation');
const status = document.querySelector('#copy-status');
if (navigator.clipboard) {
  copy.hidden = false;
  let resetLabel;
  copy.addEventListener('click', async () => {
    clearTimeout(resetLabel);
    try {
      await navigator.clipboard.writeText(document.querySelector('#bibtex').textContent);
      copy.textContent = 'Copied';
      status.textContent = 'BibTeX copied to clipboard.';
    } catch {
      copy.textContent = 'Copy unavailable';
      status.textContent = 'Select and copy the BibTeX text manually.';
    }
    resetLabel = setTimeout(() => {
      copy.textContent = 'Copy BibTeX';
    }, 2200);
  });
}
