let bannedTerms = [];

// Load initial terms
chrome.storage.sync.get({ terms: [] }, (data) => {
  bannedTerms = data.terms.map(t => t.toLowerCase());
  filterAds();
});

// Listen for updates from popup
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.terms) {
    bannedTerms = changes.terms.newValue.map(t => t.toLowerCase());
    
    // Also un-hide elements if a term was removed so we can re-evaluate
    document.querySelectorAll('[data-olx-filtered]').forEach(el => {
      el.style.display = '';
      el.removeAttribute('data-olx-filtered');
    });
    
    filterAds();
  }
});

function filterAds() {
  if (bannedTerms.length === 0) return;

  // OLX often uses h2 or specific heading tags for ad titles.
  // We'll search for all h2 elements.
  const titles = document.querySelectorAll('h2');
  
  titles.forEach(titleElement => {
    const titleText = titleElement.textContent.toLowerCase();
    const shouldHide = bannedTerms.some(term => titleText.includes(term));
    
    if (shouldHide) {
      // The ad container is usually the closest <li> or a specific wrapper <div> or <section> or <a>
      const container = titleElement.closest('li') || titleElement.closest('section') || titleElement.closest('a') || titleElement.closest('[data-ds-component="DS-AdCard"]');
      
      if (container && container.style.display !== 'none') {
        container.style.display = 'none';
        container.setAttribute('data-olx-filtered', 'true');
      }
    }
  });
}

// Observe DOM changes to filter dynamically loaded ads (infinite scroll or framework rendering)
const observer = new MutationObserver((mutations) => {
  let shouldFilter = false;
  for (const mutation of mutations) {
    if (mutation.addedNodes.length > 0) {
      shouldFilter = true;
      break;
    }
  }
  if (shouldFilter) {
    // Small timeout to not freeze the UI if many mutations happen
    clearTimeout(window.filterTimeout);
    window.filterTimeout = setTimeout(filterAds, 100);
  }
});

// Start observing the document
observer.observe(document.body, { childList: true, subtree: true });
