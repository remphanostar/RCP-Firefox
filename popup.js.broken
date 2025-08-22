document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM Content Loaded - Initializing RCP Popup');
  
  // Prevent the popup from closing when file inputs change
  document.addEventListener('change', (e) => {
    if (e.target.type === 'file') {
      console.log('File input change detected, preventing default behavior');
      e.preventDefault();
      e.stopPropagation();
    }
  }, true); // Use capture phase
  
  const folderList = document.getElementById('folderList');
  const addFolderBtn = document.getElementById('addFolderBtn');
  const addPromptBtn = document.getElementById('addPromptBtn');
  const saveSelectionBtn = document.getElementById('saveSelectionBtn');
  const discoverBtn = document.getElementById('discoverBtn');
  const resetBtn = document.getElementById('resetBtn');
  const openFullBtn = document.getElementById('openFullBtn');
  const importFileBtn = document.getElementById('importFileBtn');
  const manageCategoriesBtn = document.getElementById('manageCategoriesBtn');
  const debugToggleBtn = document.getElementById('debugToggleBtn');
  const fileInput = document.getElementById('fileInput');
  const debugFileInput = document.getElementById('debugFileInput');
  const debugOutput = document.getElementById('debugOutput');
  const debugFileInputDiv = document.getElementById('debug-file-input');
  const searchInput = document.getElementById('search-input');
  const statsText = document.getElementById('stats-text');
  const compactToggle = document.getElementById('compact-toggle');
  
  // Debug: Check if all elements are found
  console.log('Element check results:');
  console.log('folderList:', folderList);
  console.log('addFolderBtn:', addFolderBtn);
  console.log('addPromptBtn:', addPromptBtn);
  console.log('saveSelectionBtn:', saveSelectionBtn);
  console.log('discoverBtn:', discoverBtn);
  console.log('resetBtn:', resetBtn);
  console.log('openFullBtn:', openFullBtn);
  console.log('importFileBtn:', importFileBtn);
  console.log('manageCategoriesBtn:', manageCategoriesBtn);
  console.log('debugToggleBtn:', debugToggleBtn);
  console.log('fileInput:', fileInput);
  console.log('debugFileInput:', debugFileInput);
  console.log('debugOutput:', debugOutput);
  console.log('debugFileInputDiv:', debugFileInputDiv);
  console.log('searchInput:', searchInput);
  console.log('statsText:', statsText);
  console.log('compactToggle:', compactToggle);
  
  // Check if critical elements are missing
  if (!addFolderBtn || !addPromptBtn || !saveSelectionBtn || !importFileBtn) {
    console.error('Critical elements not found!');
    return;
  }
  
  let folders = [];
  let isCompactMode = true;
  let searchTerm = '';
  let expandedFolders = new Set();
  let isManageMode = false;

  // Load compact mode preference
  loadCompactMode();
  
  // Load folders and prompts
  loadFolders();
  
  // Add folder button functionality
  addFolderBtn.addEventListener('click', () => {
    console.log('Add Folder button clicked');
    const folderName = prompt('Enter folder name:');
    if (folderName && folderName.trim()) {
      createFolder(folderName.trim());
    }
  });
  
  // Add prompt button functionality
  addPromptBtn.addEventListener('click', () => {
    console.log('Add Prompt button clicked');
    const promptText = prompt('Enter prompt text:');
    if (promptText && promptText.trim()) {
      const promptTitle = prompt('Enter prompt title (optional):') || 'Untitled Prompt';
      createPrompt(promptTitle.trim(), promptText.trim());
    }
  });
  
  // Save selection button functionality
  saveSelectionBtn.addEventListener('click', async () => {
    try {
      // Get the active tab to check if there's any selected text
      const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
      
      if (!activeTab || !activeTab.id) {
        showNotification('No active tab found.', 'error');
        return;
      }

      // Try to get selected text from the active tab
      const results = await browser.scripting.executeScript({
        target: { tabId: activeTab.id },
        func: () => {
          const selection = window.getSelection();
          return selection ? selection.toString().trim() : '';
        }
      });

      const selectedText = results && results[0] ? results[0].result : '';
      
      if (!selectedText) {
        showNotification('Please highlight some text on the page first, then click this button.', 'info');
        return;
      }

      // Store the selected text temporarily and open category selection
      await browser.storage.local.set({ 
        pendingPromptText: selectedText,
        pendingPromptSource: 'popup'
      });

      // Inject the category selector
      await browser.scripting.executeScript({
        target: { tabId: activeTab.id },
        files: ['category-selector.js']
      });

      // Close the popup
      window.close();
      
    } catch (error) {
      console.error('Error handling save selection:', error);
      showNotification('Failed to save selection. Please try again.', 'error');
    }
  });
  
  // Debug toggle button functionality
  if (debugToggleBtn) {
    debugToggleBtn.addEventListener('click', () => {
      console.log('Debug toggle button clicked');
      if (debugFileInputDiv) {
        const isVisible = debugFileInputDiv.style.display !== 'none';
        debugFileInputDiv.style.display = isVisible ? 'none' : 'block';
        debugToggleBtn.textContent = isVisible ? '🐛 Debug' : '🔍 Hide Debug';
      }
    });
  }
  
  // Debug file input functionality
  if (debugFileInput) {
    debugFileInput.addEventListener('change', (e) => {
      console.log('Debug file input change event triggered');
      console.log('Files selected:', e.target.files);
      if (debugOutput) {
        const files = e.target.files;
        if (files && files.length > 0) {
          const fileNames = Array.from(files).map(file => file.name).join(', ');
          debugOutput.textContent = `Selected: ${fileNames}`;
        } else {
          debugOutput.textContent = '';
        }
      }
    });
  }
  
  // Discover prompts button functionality
  discoverBtn.addEventListener('click', () => {
    showDiscoveryOptions();
  });
  
  // Reset library button functionality
  resetBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to reset the prompt library? This will remove all prompts and folders.')) {
      resetLibrary();
    }
  });

  // Open full UI button functionality
  openFullBtn.addEventListener('click', () => {
    browser.tabs.create({ url: browser.runtime.getURL('full-ui.html') });
    window.close();
  });
  
  // Import file button functionality
  importFileBtn.addEventListener('click', () => {
    console.log('Import File button clicked');
    showImportFileModal();
  });
  
  // File input change handler
  fileInput.addEventListener('change', (e) => {
    console.log('File input change event triggered');
    console.log('Files selected:', e.target.files);
    e.preventDefault();
    e.stopPropagation();
    handleFileImport(e.target.files);
  });
  
  // Function to handle file input change
  function handleFileImport(files) {
    console.log('handleFileImport called with files:', files);
    if (files && files.length > 0) {
      // Store the files globally for later processing
      window.selectedFiles = files;
      updateSelectedFilesDisplay();
    }
  }
  
  // Function to update selected files display
  function updateSelectedFilesDisplay() {
    console.log('updateSelectedFilesDisplay called');
    const selectedFilesDiv = document.getElementById('selected-files');
    const modalFileInput = document.getElementById('modal-file-input');
    console.log('selectedFilesDiv found:', !!selectedFilesDiv);
    console.log('modalFileInput found:', !!modalFileInput);
    console.log('fileInput found:', !!fileInput);
    
    if (!selectedFilesDiv) return;
    
    // Try to get files from multiple sources in order of preference
    let files = null;
    
    // First try: Global selected files (most reliable)
    if (window.selectedFiles && window.selectedFiles.length > 0) {
      files = window.selectedFiles;
      console.log('Using globally stored files for display:', files);
    }
    // Second try: Modal file input
    else if (modalFileInput && modalFileInput.files && modalFileInput.files.length > 0) {
      files = modalFileInput.files;
      console.log('Using modal file input files for display:', files);
    }
    // Third try: Hidden file input
    else if (fileInput && fileInput.files && fileInput.files.length > 0) {
      files = fileInput.files;
      console.log('Using hidden file input files for display:', files);
    }
    
    if (files && files.length > 0) {
      const fileNames = Array.from(files).map(file => file.name).join(', ');
      selectedFilesDiv.textContent = `Selected: ${fileNames}`;
      console.log('Updated display with:', fileNames);
    } else {
      selectedFilesDiv.textContent = '';
      console.log('Cleared display');
    }
  }
  
  // Manage categories button functionality
  manageCategoriesBtn.addEventListener('click', () => {
    toggleManageMode();
  });
  
  // Search functionality
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.toLowerCase();
    renderFolders();
  });

  // Compact mode toggle
  compactToggle.addEventListener('click', () => {
    isCompactMode = !isCompactMode;
    compactToggle.classList.toggle('active', isCompactMode);
    browser.storage.local.set({ compactMode: isCompactMode });
    renderFolders();
  });
  
  // Function to load compact mode preference
  async function loadCompactMode() {
    try {
      const result = await browser.storage.local.get(['compactMode']);
      isCompactMode = result.compactMode !== false; // Default to true
      compactToggle.classList.toggle('active', isCompactMode);
    } catch (error) {
      console.error('Error loading compact mode preference:', error);
    }
  }
  
  // Function to toggle manage mode
  function toggleManageMode() {
    isManageMode = !isManageMode;
    manageCategoriesBtn.textContent = isManageMode ? '📋 View Mode' : '⚙️ Manage';
    renderFolders();
  }
  
  // Function to show discovery options
  function showDiscoveryOptions() {
    const options = `
      <div style="padding: 20px; background: #f9fafb; border-radius: 8px; margin: 10px 0;">
        <h3 style="margin: 0 0 15px 0; color: #374151;">🔍 Discover New Prompts</h3>
        <p style="margin: 0 0 15px 0; color: #6b7280; font-size: 12px;">
          Get fresh prompts from legitimate sources. Choose a category:
        </p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 6px;">
          <button class="discovery-btn" data-category="writing" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">✍️ Writing</button>
          <button class="discovery-btn" data-category="coding" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">💻 Coding</button>
          <button class="discovery-btn" data-category="analysis" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">📊 Analysis</button>
          <button class="discovery-btn" data-category="business" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">💼 Business</button>
          <button class="discovery-btn" data-category="education" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">🎓 Education</button>
          <button class="discovery-btn" data-category="creative" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">🎨 Creative</button>
          <button class="discovery-btn" data-category="communication" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">💬 Communication</button>
          <button class="discovery-btn" data-category="problems" style="padding: 6px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 11px;">🧩 Problem Solving</button>
        </div>
        <div style="margin-top: 12px;">
          <button class="discovery-btn" data-category="all" style="width: 100%; padding: 8px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: 500; font-size: 11px;">🎯 Discover All Categories</button>
        </div>
        <div style="margin-top: 8px;">
          <button id="close-discovery-btn" style="width: 100%; padding: 6px; background: #6b7280; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 10px;">Cancel</button>
        </div>
      </div>
    `;
    
    // Create discovery modal
    const modal = document.createElement('div');
    modal.id = 'discovery-modal';
    modal.innerHTML = options;
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.5);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    
    document.body.appendChild(modal);
    
    // Add event listeners to discovery buttons
    const discoveryBtns = modal.querySelectorAll('.discovery-btn');
    discoveryBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-category');
        closeDiscoveryOptions();
        discoverPrompts(category);
      });
    });
    
    // Add close button listener
    const closeBtn = modal.querySelector('#close-discovery-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeDiscoveryOptions);
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeDiscoveryOptions();
      }
    });
  }
  
  // Function to close discovery options
  function closeDiscoveryOptions() {
    const modal = document.getElementById('discovery-modal');
    if (modal) {
      modal.remove();
    }
  }
  
  // Function to discover prompts
  async function discoverPrompts(category) {
    showNotification(`Discovering ${category} prompts...`, 'info');
    
    try {
      const response = await browser.runtime.sendMessage({ 
        action: 'discoverPrompts', 
        category: category 
      });
      
      if (response.success) {
        showNotification(`Discovered ${response.count} new ${category} prompts!`, 'success');
        loadFolders(); // Refresh the list
      } else {
        showNotification('Failed to discover prompts: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error discovering prompts:', error);
      showNotification('Error discovering prompts. Please try again.', 'error');
    }
  }
  
  // Function to show import file modal
  function showImportFileModal() {
    console.log('showImportFileModal called');
    // Remove any existing modal first
    const existingModal = document.getElementById('import-file-modal');
    if (existingModal) {
      existingModal.remove();
    }
    
    const modal = document.createElement('div');
    modal.id = 'import-file-modal';
    modal.innerHTML = `
      <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; align-items: center; justify-content: center;">
        <div style="background: linear-gradient(135deg, #1a0000 0%, #330000 100%); border: 2px solid #ffd700; border-radius: 12px; padding: 24px; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto; box-shadow: 0 0 30px rgba(255, 215, 0, 0.5);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
            <h3 style="margin: 0; color: #ffd700; font-size: 18px; font-weight: 600; text-shadow: 2px 2px 4px rgba(0,0,0,0.8);">Import Files</h3>
            <button id="close-import-modal" style="background: none; border: none; color: #ffd700; font-size: 24px; cursor: pointer; padding: 4px; border-radius: 4px;">&times;</button>
          </div>
          <div style="margin-bottom: 20px;">
            <p style="color: #ffcc00; margin-bottom: 16px; font-size: 12px; text-shadow: 1px 1px 2px rgba(0,0,0,0.8);">
              Import markdown (.md), text (.txt), or JSON files into your prompt library. Each file will be processed and added as a prompt to the selected category.
            </p>
            <div style="margin-bottom: 16px;">
              <label style="display: block; margin-bottom: 6px; font-weight: 500; color: #ffd700; text-shadow: 1px 1px 2px rgba(0,0,0,0.8);">Select Category</label>
              <select id="import-category-select" style="width: 100%; padding: 10px 12px; border: 1px solid #ffd700; border-radius: 6px; font-size: 14px; background: linear-gradient(135deg, rgba(26,0,0,0.8) 0%, rgba(51,0,0,0.9) 100%); color: #ffd700; box-shadow: inset 0 1px 3px rgba(0,0,0,0.5);">
                <option value="">Choose a category...</option>
              </select>
            </div>
            <div style="margin-bottom: 16px;">
              <label style="display: block; margin-bottom: 6px; font-weight: 500; color: #ffd700; text-shadow: 1px 1px 2px rgba(0,0,0,0.8);">Or create new category</label>
              <input type="text" id="import-new-category" placeholder="Enter new category name" style="width: 100%; padding: 10px 12px; border: 1px solid #ffd700; border-radius: 6px; font-size: 14px; background: linear-gradient(135deg, rgba(26,0,0,0.8) 0%, rgba(51,0,0,0.9) 100%); color: #ffd700; box-shadow: inset 0 1px 3px rgba(0,0,0,0.5);">
            </div>
            <div style="margin-bottom: 20px;">
              <label style="display: block; margin-bottom: 6px; font-weight: 500; color: #ffd700; text-shadow: 1px 1px 2px rgba(0,0,0,0.8);">Select Files</label>
              <input type="file" id="modal-file-input" accept=".md,.txt,.json" multiple style="width: 100%; padding: 8px; background: linear-gradient(135deg, rgba(26,0,0,0.8) 0%, rgba(51,0,0,0.9) 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 4px; margin-bottom: 8px;">
              <button id="choose-files-btn" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #8b0000 0%, #dc143c 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 500; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
                📁 Alternative File Chooser
              </button>
              <div id="selected-files" style="margin-top: 10px; color: #ffcc00; font-size: 12px; text-shadow: 1px 1px 2px rgba(0,0,0,0.8);"></div>
            </div>
          </div>
          <div style="display: flex; gap: 12px; justify-content: flex-end;">
            <button id="cancel-import-btn" style="padding: 10px 20px; background: linear-gradient(135deg, #4a4a4a 0%, #6d6d6d 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 500; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">Cancel</button>
            <button id="process-import-btn" style="padding: 10px 20px; background: linear-gradient(135deg, #8b0000 0%, #dc143c 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 6px; cursor: pointer; font-size: 14px; font-weight: 500; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">Import Files</button>
          </div>
        </div>
      </div>
    `;
    
    console.log('Modal HTML created, appending to body');
    document.body.appendChild(modal);
    
    // Load categories into the select
    loadCategoriesIntoSelect();
    
    // Add event listeners using proper event handling
    console.log('Adding event listeners to modal buttons');
    const closeModalBtn = document.getElementById('close-import-modal');
    const cancelBtn = document.getElementById('cancel-import-btn');
    const chooseFilesBtn = document.getElementById('choose-files-btn');
    const processBtn = document.getElementById('process-import-btn');
    
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeImportFileModal();
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeImportFileModal();
      });
    }
    if (chooseFilesBtn) {
      chooseFilesBtn.addEventListener('click', (e) => {
        console.log('Choose Files button clicked');
        e.preventDefault();
        e.stopPropagation();
        if (fileInput) {
          console.log('Making file input visible temporarily');
          // Try to make the file input visible and position it over the button
          fileInput.style.display = 'block';
          fileInput.style.position = 'absolute';
          fileInput.style.top = chooseFilesBtn.offsetTop + 'px';
          fileInput.style.left = chooseFilesBtn.offsetLeft + 'px';
          fileInput.style.width = chooseFilesBtn.offsetWidth + 'px';
          fileInput.style.height = chooseFilesBtn.offsetHeight + 'px';
          fileInput.style.opacity = '0';
          fileInput.style.zIndex = '1000';
          
          // Add a one-time event listener to hide it after selection
          const hideFileInput = (event) => {
            event.preventDefault();
            event.stopPropagation();
            fileInput.style.display = 'none';
            fileInput.style.position = '';
            fileInput.style.top = '';
            fileInput.style.left = '';
            fileInput.style.width = '';
            fileInput.style.height = '';
            fileInput.style.opacity = '';
            fileInput.style.zIndex = '';
            fileInput.removeEventListener('change', hideFileInput);
            // Update the display to show selected files
            updateSelectedFilesDisplay();
          };
          
          fileInput.addEventListener('change', hideFileInput, { once: true });
          
          // Trigger the click
          setTimeout(() => {
            console.log('Triggering file input click');
            fileInput.click();
          }, 100);
        } else {
          console.error('fileInput element not found');
        }
      });
    }
    if (processBtn) {
      processBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        processImportFiles();
      });
    }
    
    // Add event listener for the modal file input
    if (modalFileInput) {
      modalFileInput.addEventListener('change', (e) => {
        console.log('Modal file input change event triggered');
        console.log('Files selected:', e.target.files);
        e.preventDefault();
        e.stopPropagation();
        updateSelectedFilesDisplay();
      });
    }
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        e.preventDefault();
        e.stopPropagation();
        closeImportFileModal();
      }
    });
  }
  
  // Function to close import file modal
  function closeImportFileModal() {
    const modal = document.getElementById('import-file-modal');
    if (modal) {
      modal.remove();
    }
  }
  
  // Function to load categories into select
  function loadCategoriesIntoSelect() {
    const select = document.getElementById('import-category-select');
    if (!select) return;
    
    // Clear existing options except the first one
    while (select.children.length > 1) {
      select.removeChild(select.lastChild);
    }
    
    // Add folder options
    folders.forEach(folder => {
      const option = document.createElement('option');
      option.value = folder.name;
      option.textContent = folder.name;
      select.appendChild(option);
    });
  }
  
  // Function to update selected files display
  function updateSelectedFilesDisplay() {
    const selectedFilesDiv = document.getElementById('selected-files');
    if (!selectedFilesDiv || !fileInput) return;
    
    const files = fileInput.files;
    if (files.length > 0) {
      const fileNames = Array.from(files).map(file => file.name).join(', ');
      selectedFilesDiv.textContent = `Selected: ${fileNames}`;
    } else {
      selectedFilesDiv.textContent = '';
    }
  }
  
  // Function to process import files
  async function processImportFiles() {
    const categorySelect = document.getElementById('import-category-select');
    const newCategoryInput = document.getElementById('import-new-category');
    const modalFileInput = document.getElementById('modal-file-input');
    
    // Try to get files from multiple sources in order of preference
    let filesToProcess = null;
    
    // First try: Global selected files (most reliable)
    if (window.selectedFiles && window.selectedFiles.length > 0) {
      filesToProcess = window.selectedFiles;
      console.log('Using globally stored files:', filesToProcess);
    }
    // Second try: Modal file input
    else if (modalFileInput && modalFileInput.files && modalFileInput.files.length > 0) {
      filesToProcess = modalFileInput.files;
      console.log('Using modal file input files:', filesToProcess);
    }
    // Third try: Hidden file input
    else if (fileInput && fileInput.files && fileInput.files.length > 0) {
      filesToProcess = fileInput.files;
      console.log('Using hidden file input files:', filesToProcess);
    }
    
    if (!filesToProcess || filesToProcess.length === 0) {
      showNotification('Please select files to import.', 'error');
      return;
    }
    
    let targetCategory = categorySelect.value;
    const newCategory = newCategoryInput.value.trim();
    
    if (!targetCategory && !newCategory) {
      showNotification('Please select a category or create a new one.', 'error');
      return;
    }
    
    if (newCategory) {
      targetCategory = newCategory;
      // Create new folder if it doesn't exist
      const folderExists = folders.some(folder => folder.name === newCategory);
      if (!folderExists) {
        await createFolder(newCategory);
      }
    }
    
    const files = filesToProcess;
    let importedCount = 0;
    let processedFiles = 0;
    
    for (const file of files) {
      try {
        const text = await readFileContent(file);
        
        // Handle different file types
        if (file.name.endsWith('.json')) {
          // Process JSON file
          try {
            const data = JSON.parse(text);
            
            // Check if it's a single folder structure or array of folders
            let foldersToProcess = [];
            if (Array.isArray(data)) {
              foldersToProcess = data;
            } else if (data.name && Array.isArray(data.prompts)) {
              foldersToProcess = [data];
            } else {
              throw new Error('Invalid JSON format');
            }
            
            for (const folderData of foldersToProcess) {
              if (folderData.name && Array.isArray(folderData.prompts)) {
                // Create folder if it doesn't exist
                let folderExists = folders.some(folder => folder.name === folderData.name);
                if (!folderExists) {
                  await createFolder(folderData.name);
                }
                
                // Import prompts
                for (const prompt of folderData.prompts) {
                  if (prompt.title && prompt.text) {
                    await createPrompt(prompt.title, prompt.text, folderData.name);
                    importedCount++;
                  }
                }
              }
            }
          } catch (jsonError) {
            console.error('Error parsing JSON file:', file.name, jsonError);
            showNotification(`Failed to parse JSON file ${file.name}`, 'error');
          }
        } else {
          // Process markdown/text files - create a single prompt from the file content
          const promptTitle = file.name.replace(/\.(md|txt)$/, '');
          await createPrompt(promptTitle, text, targetCategory);
          importedCount++;
        }
        
        processedFiles++;
        
      } catch (error) {
        console.error('Error importing file:', file.name, error);
        showNotification(`Failed to import ${file.name}: ${error.message}`, 'error');
      }
    }
    
    // Clear the global files storage
    window.selectedFiles = null;
    
    closeImportFileModal();
    showNotification(`Successfully imported ${importedCount} prompts from ${processedFiles} files into "${targetCategory}"`, 'success');
    loadFolders(); // Refresh the list
  }
  
  // Function to read file content
  function readFileContent(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    });
  }
  
  // Function to load folders and prompts
  async function loadFolders() {
    try {
      console.log('Loading folders...');
      const response = await browser.runtime.sendMessage({ action: 'getFolders' });
      folders = response.folders || [];
      console.log('Folders loaded:', folders);
      
      updateStats();
      renderFolders();
    } catch (error) {
      console.error('Error loading folders:', error);
      if (folderList) {
        folderList.innerHTML = '<div style="color: #ffcc00; padding: 20px; text-align: center;">Error loading folders</div>';
      }
    }
  }
  
  // Function to update statistics
  function updateStats() {
    if (statsText) {
      const totalPrompts = folders.reduce((sum, folder) => sum + (folder.prompts ? folder.prompts.length : 0), 0);
      statsText.textContent = `${folders.length} folders, ${totalPrompts} prompts`;
    }
  }
  
  // Function to render folders
  function renderFolders() {
    if (!folderList) return;
    
    console.log('Rendering folders...');
    
    if (isManageMode) {
      renderManageInterface();
      return;
    }
    
    if (folders.length === 0) {
      folderList.innerHTML = `
        <div style="text-align: center; color: #ffcc00; padding: 30px 15px;">
          <div style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;">📁</div>
          <h3 style="margin: 0 0 8px 0; color: #ffd700;">No folders yet</h3>
          <p style="margin: 0; font-size: 12px;">Create your first folder to get started</p>
        </div>
      `;
      return;
    }
    
    let html = '';
    const filteredFolders = folders.filter(folder => 
      folder.name.toLowerCase().includes(searchTerm) ||
      (folder.prompts && folder.prompts.some(prompt => 
        prompt.title.toLowerCase().includes(searchTerm) ||
        prompt.text.toLowerCase().includes(searchTerm)
      ))
    );
    
    filteredFolders.forEach(folder => {
      const isExpanded = expandedFolders.has(folder.name);
      const folderId = folder.name.replace(/\s+/g, '-').toLowerCase();
      
      html += `
        <div class="folder-item" data-folder-id="${folderId}">
          <div class="folder-header ${isExpanded ? '' : 'collapsed'}" onclick="toggleFolder('${folder.name}')">
            <div class="folder-info">
              <button class="folder-toggle ${isExpanded ? 'expanded' : ''}" onclick="event.stopPropagation(); toggleFolder('${folder.name}')">▶</button>
              <h3 class="folder-name">${folder.name}</h3>
            </div>
            <div class="folder-actions">
              <span class="folder-count">${folder.prompts ? folder.prompts.length : 0}</span>
              <button class="btn-add-prompt" onclick="event.stopPropagation(); addPromptToFolder('${folder.name}')">+</button>
              <button class="btn-delete-folder" onclick="event.stopPropagation(); deleteFolder('${folder.name}')">🗑</button>
            </div>
          </div>
          <div class="prompt-container ${isExpanded ? 'expanded' : ''}" id="prompts-${folderId}">
      `;
      
      if (folder.prompts && folder.prompts.length > 0) {
        const filteredPrompts = folder.prompts.filter(prompt =>
          prompt.title.toLowerCase().includes(searchTerm) ||
          prompt.text.toLowerCase().includes(searchTerm)
        );
        
        if (filteredPrompts.length > 0) {
          filteredPrompts.forEach(prompt => {
            const promptId = `${folderId}-${prompt.id}`;
            html += renderPrompt(prompt, folder.name, isCompactMode);
          });
        } else {
          html += '<div class="no-prompts">No matching prompts</div>';
        }
      } else {
        html += '<div class="no-prompts">No prompts in this folder</div>';
      }
      
      html += `
          </div>
        </div>
      `;
    });
    
    if (filteredFolders.length === 0) {
      html = `
        <div style="text-align: center; color: #ffcc00; padding: 30px 15px;">
          <div style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;">🔍</div>
          <h3 style="margin: 0 0 8px 0; color: #ffd700;">No results found</h3>
          <p style="margin: 0; font-size: 12px;">Try adjusting your search terms</p>
        </div>
      `;
    }
    
    folderList.innerHTML = html;
  }
  
  // Function to render manage interface
  function renderManageInterface() {
    if (!folderList) return;
    
    let html = `
      <div style="background: linear-gradient(135deg, rgba(139, 0, 0, 0.8) 0%, rgba(51, 0, 0, 0.9) 100%); border: 2px solid #ffd700; border-radius: 8px; padding: 20px; margin-bottom: 15px;">
        <h3 style="margin: 0 0 15px 0; color: #ffd700; text-align: center; font-size: 16px;">📊 Library Management</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
          <div style="text-align: center; padding: 10px; background: rgba(255, 215, 0, 0.1); border-radius: 6px;">
            <div style="font-size: 24px; font-weight: bold; color: #ffd700;">${folders.length}</div>
            <div style="font-size: 12px; color: #ffcc00;">Folders</div>
          </div>
          <div style="text-align: center; padding: 10px; background: rgba(255, 215, 0, 0.1); border-radius: 6px;">
            <div style="font-size: 24px; font-weight: bold; color: #ffd700;">${folders.reduce((sum, folder) => sum + (folder.prompts ? folder.prompts.length : 0), 0)}</div>
            <div style="font-size: 12px; color: #ffcc00;">Prompts</div>
          </div>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
          <button onclick="exportLibrary()" style="padding: 10px; background: linear-gradient(135deg, #228b22 0%, #32cd32 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 500;">📤 Export All</button>
          <button onclick="clearAllData()" style="padding: 10px; background: linear-gradient(135deg, #8b0000 0%, #dc143c 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 500;">🗑️ Clear All</button>
        </div>
      </div>
    `;
    
    if (folders.length > 0) {
      html += `
        <div style="background: linear-gradient(135deg, rgba(139, 0, 0, 0.8) 0%, rgba(51, 0, 0, 0.9) 100%); border: 2px solid #ffd700; border-radius: 8px; padding: 20px;">
          <h4 style="margin: 0 0 15px 0; color: #ffd700; font-size: 14px;">📁 Folder Management</h4>
      `;
      
      folders.forEach(folder => {
        const promptCount = folder.prompts ? folder.prompts.length : 0;
        html += `
          <div style="display: flex; justify-content: space-between; align-items: center; padding: 10px; background: rgba(255, 215, 0, 0.1); border-radius: 6px; margin-bottom: 8px;">
            <div>
              <div style="font-weight: bold; color: #ffd700; font-size: 13px;">${folder.name}</div>
              <div style="font-size: 11px; color: #ffcc00;">${promptCount} prompts</div>
            </div>
            <div style="display: flex; gap: 5px;">
              <button onclick="renameFolder('${folder.name}')" style="padding: 5px 8px; background: linear-gradient(135deg, #1a237e 0%, #3949ab 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 4px; cursor: pointer; font-size: 10px;">✏️</button>
              <button onclick="deleteFolder('${folder.name}')" style="padding: 5px 8px; background: linear-gradient(135deg, #8b0000 0%, #dc143c 100%); color: #ffd700; border: 1px solid #ffd700; border-radius: 4px; cursor: pointer; font-size: 10px;">🗑️</button>
            </div>
          </div>
        `;
      });
      
      html += '</div>';
    }
    
    folderList.innerHTML = html;
  }
  
  // Function to render a single prompt
  function renderPrompt(prompt, folderName, isCompact) {
    const promptId = `${folderName}-${prompt.id}`;
    const displayText = isCompact ? 
      (prompt.text.length > 100 ? prompt.text.substring(0, 100) + '...' : prompt.text) :
      prompt.text;
    
    return `
      <div class="prompt-item" data-prompt-id="${promptId}">
        <div class="prompt-header">
          <h4 class="prompt-title">${prompt.title}</h4>
          <span class="prompt-source">${prompt.source || 'custom'}</span>
        </div>
        <div class="prompt-content">${displayText}</div>
        <div class="prompt-actions">
          <button class="btn-copy" onclick="copyPrompt('${promptId}')">📋</button>
          <button class="btn-edit-prompt" onclick="editPrompt('${folderName}', '${prompt.id}')">✏️</button>
          <button class="btn-delete-prompt" onclick="deletePrompt('${folderName}', '${prompt.id}')">🗑️</button>
        </div>
        <div class="prompt-timestamp">${prompt.timestamp || ''}</div>
      </div>
    `;
  }
  
  // Function to create a new folder
  async function createFolder(folderName) {
    try {
      console.log('Creating folder:', folderName);
      const response = await browser.runtime.sendMessage({
        action: 'createFolder',
        name: folderName
      });
      
      if (response.success) {
        showNotification(`Folder "${folderName}" created successfully!`, 'success');
        loadFolders();
      } else {
        showNotification('Failed to create folder: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error creating folder:', error);
      showNotification('Error creating folder. Please try again.', 'error');
    }
  }
  
  // Function to create a new prompt
  async function createPrompt(title, text, folderName = null) {
    try {
      // If no folder specified, use the first folder or ask user to select
      let targetFolder = folderName;
      if (!targetFolder) {
        if (folders.length === 0) {
          showNotification('Please create a folder first.', 'error');
          return;
        }
        targetFolder = folders[0].name;
      }
      
      const response = await browser.runtime.sendMessage({
        action: 'createPrompt',
        folderName: targetFolder,
        prompt: {
          title: title,
          text: text,
          source: 'custom',
          timestamp: new Date().toISOString()
        }
      });
      
      if (response.success) {
        showNotification(`Prompt "${title}" created successfully!`, 'success');
        loadFolders();
      } else {
        showNotification('Failed to create prompt: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error creating prompt:', error);
      showNotification('Error creating prompt. Please try again.', 'error');
    }
  }
  
  // Function to delete a folder
  async function deleteFolder(folderName) {
    if (!confirm(`Are you sure you want to delete the folder "${folderName}" and all its prompts?`)) {
      return;
    }
    
    try {
      const response = await browser.runtime.sendMessage({
        action: 'deleteFolder',
        name: folderName
      });
      
      if (response.success) {
        showNotification(`Folder "${folderName}" deleted successfully!`, 'success');
        expandedFolders.delete(folderName);
        loadFolders();
      } else {
        showNotification('Failed to delete folder: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error deleting folder:', error);
      showNotification('Error deleting folder. Please try again.', 'error');
    }
  }
  
  // Function to delete a prompt
  async function deletePrompt(folderName, promptId) {
    if (!confirm('Are you sure you want to delete this prompt?')) {
      return;
    }
    
    try {
      const response = await browser.runtime.sendMessage({
        action: 'deletePrompt',
        folderName: folderName,
        promptId: promptId
      });
      
      if (response.success) {
        showNotification('Prompt deleted successfully!', 'success');
        loadFolders();
      } else {
        showNotification('Failed to delete prompt: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error deleting prompt:', error);
      showNotification('Error deleting prompt. Please try again.', 'error');
    }
  }
  
  // Function to copy a prompt
  async function copyPrompt(promptId) {
    try {
      // Find the prompt in the folders
      let promptText = '';
      for (const folder of folders) {
        if (folder.prompts) {
          const prompt = folder.prompts.find(p => `${folder.name}-${p.id}` === promptId);
          if (prompt) {
            promptText = prompt.text;
            break;
          }
        }
      }
      
      if (promptText) {
        await navigator.clipboard.writeText(promptText);
        showNotification('Prompt copied to clipboard!', 'success');
      } else {
        showNotification('Prompt not found.', 'error');
      }
    } catch (error) {
      console.error('Error copying prompt:', error);
      showNotification('Error copying prompt. Please try again.', 'error');
    }
  }
  
  // Function to edit a prompt
  async function editPrompt(folderName, promptId) {
    try {
      // Find the prompt in the folders
      let prompt = null;
      const folder = folders.find(f => f.name === folderName);
      if (folder && folder.prompts) {
        prompt = folder.prompts.find(p => p.id === promptId);
      }
      
      if (prompt) {
        const newTitle = prompt('Enter new title:', prompt.title);
        if (newTitle === null) return; // User cancelled
        
        const newText = prompt('Enter new text:', prompt.text);
        if (newText === null) return; // User cancelled
        
        const response = await browser.runtime.sendMessage({
          action: 'updatePrompt',
          folderName: folderName,
          promptId: promptId,
          prompt: {
            title: newTitle.trim() || prompt.title,
            text: newText.trim() || prompt.text,
            source: prompt.source,
            timestamp: prompt.timestamp
          }
        });
        
        if (response.success) {
          showNotification('Prompt updated successfully!', 'success');
          loadFolders();
        } else {
          showNotification('Failed to update prompt: ' + (response.error || 'Unknown error'), 'error');
        }
      } else {
        showNotification('Prompt not found.', 'error');
      }
    } catch (error) {
      console.error('Error editing prompt:', error);
      showNotification('Error editing prompt. Please try again.', 'error');
    }
  }
  
  // Function to add prompt to folder
  function addPromptToFolder(folderName) {
    const promptText = prompt('Enter prompt text:');
    if (promptText && promptText.trim()) {
      const promptTitle = prompt('Enter prompt title (optional):') || 'Untitled Prompt';
      createPrompt(promptTitle.trim(), promptText.trim(), folderName);
    }
  }
  
  // Function to toggle folder expansion
  function toggleFolder(folderName) {
    if (expandedFolders.has(folderName)) {
      expandedFolders.delete(folderName);
    } else {
      expandedFolders.add(folderName);
    }
    renderFolders();
  }
  
  // Function to reset library
  async function resetLibrary() {
    try {
      const response = await browser.runtime.sendMessage({ action: 'resetLibrary' });
      if (response.success) {
        showNotification('Library reset successfully!', 'success');
        expandedFolders.clear();
        loadFolders();
      } else {
        showNotification('Failed to reset library: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error resetting library:', error);
      showNotification('Error resetting library. Please try again.', 'error');
    }
  }
  
  // Function to export library
  async function exportLibrary() {
    try {
      const exportData = {
        folders: folders,
        exportDate: new Date().toISOString(),
        version: '1.0'
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `rcp-export-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      showNotification('Library exported successfully!', 'success');
    } catch (error) {
      console.error('Error exporting library:', error);
      showNotification('Error exporting library. Please try again.', 'error');
    }
  }
  
  // Function to clear all data
  async function clearAllData() {
    if (!confirm('Are you sure you want to clear ALL data? This will delete all folders and prompts permanently.')) {
      return;
    }
    
    if (!confirm('This action cannot be undone. Are you absolutely sure?')) {
      return;
    }
    
    try {
      const response = await browser.runtime.sendMessage({ action: 'clearAllData' });
      if (response.success) {
        showNotification('All data cleared successfully!', 'success');
        expandedFolders.clear();
        loadFolders();
      } else {
        showNotification('Failed to clear data: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error clearing data:', error);
      showNotification('Error clearing data. Please try again.', 'error');
    }
  }
  
  // Function to rename folder
  async function renameFolder(oldName) {
    const newName = prompt('Enter new folder name:', oldName);
    if (!newName || !newName.trim() || newName.trim() === oldName) {
      return;
    }
    
    try {
      const response = await browser.runtime.sendMessage({
        action: 'renameFolder',
        oldName: oldName,
        newName: newName.trim()
      });
      
      if (response.success) {
        showNotification(`Folder renamed to "${newName.trim()}" successfully!`, 'success');
        expandedFolders.delete(oldName);
        loadFolders();
      } else {
        showNotification('Failed to rename folder: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error renaming folder:', error);
      showNotification('Error renaming folder. Please try again.', 'error');
    }
  }
  
  // Function to show notification
  function showNotification(message, type = 'info') {
    console.log('Showing notification:', message, type);
    
    // Remove any existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 3000);
  }
  
  // Make functions globally available for inline event handlers
  window.toggleFolder = toggleFolder;
  window.addPromptToFolder = addPromptToFolder;
  window.deleteFolder = deleteFolder;
  window.copyPrompt = copyPrompt;
  window.editPrompt = editPrompt;
  window.deletePrompt = deletePrompt;
  window.exportLibrary = exportLibrary;
  window.clearAllData = clearAllData;
  window.renameFolder = renameFolder;
  
  console.log('Popup script initialized successfully');
});