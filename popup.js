document.addEventListener('DOMContentLoaded', () => {
  const selectedTextArea = document.getElementById('selectedText');
  const saveBtn = document.getElementById('saveBtn');
  
  // Get the last selected text from storage
  browser.storage.local.get('lastSelectedText', (result) => {
    if (result.lastSelectedText) {
      selectedTextArea.value = result.lastSelectedText;
    }
  });
  
  saveBtn.addEventListener('click', () => {
    const text = selectedTextArea.value.trim();
    if (text) {
      // Save to storage
      browser.storage.local.get('prompts', (result) => {
        const prompts = result.prompts || [];
        prompts.push({
          text: text,
          timestamp: Date.now(),
          id: Date.now().toString()
        });
        
        browser.storage.local.set({ prompts: prompts }, () => {
          alert('Prompt saved successfully!');
          selectedTextArea.value = '';
        });
      });
    }
  });
});