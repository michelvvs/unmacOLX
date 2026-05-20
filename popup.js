document.addEventListener('DOMContentLoaded', () => {
  const termInput = document.getElementById('termInput');
  const addBtn = document.getElementById('addBtn');
  const termList = document.getElementById('termList');

  // Load saved terms
  chrome.storage.sync.get({ terms: [] }, (data) => {
    data.terms.forEach(addTermToUI);
  });

  // Handle enter key
  termInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTerm();
    }
  });

  addBtn.addEventListener('click', addTerm);

  function addTerm() {
    const term = termInput.value.trim().toLowerCase();
    if (term) {
      chrome.storage.sync.get({ terms: [] }, (data) => {
        if (!data.terms.includes(term)) {
          const newTerms = [...data.terms, term];
          chrome.storage.sync.set({ terms: newTerms }, () => {
            addTermToUI(term);
            termInput.value = '';
          });
        } else {
          termInput.value = '';
        }
      });
    }
  }

  function addTermToUI(term) {
    const li = document.createElement('li');
    li.textContent = term;
    
    const removeBtn = document.createElement('span');
    removeBtn.textContent = '✕';
    removeBtn.className = 'removeBtn';
    removeBtn.title = 'Remover';
    
    removeBtn.addEventListener('click', () => {
      chrome.storage.sync.get({ terms: [] }, (data) => {
        const newTerms = data.terms.filter(t => t !== term);
        chrome.storage.sync.set({ terms: newTerms }, () => {
          li.remove();
        });
      });
    });
    
    li.appendChild(removeBtn);
    termList.appendChild(li);
  }
});
