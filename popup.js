document.addEventListener('DOMContentLoaded', () => {
  const folderList = document.getElementById('folderList');
  const addFolderBtn = document.getElementById('addFolderBtn');
  const promptList = document.getElementById('promptList');
  const addPromptBtn = document.getElementById('addPromptBtn');
  const discoverBtn = document.getElementById('discoverBtn');
  
  // Load folders and prompts
  loadFolders();
  
  // Add folder button functionality
  addFolderBtn.addEventListener('click', () => {
    const folderName = prompt('Enter folder name:');
    if (folderName && folderName.trim()) {
      createFolder(folderName.trim());
    }
  });
  
  // Add prompt button functionality
  addPromptBtn.addEventListener('click', () => {
    const promptText = prompt('Enter prompt text:');
    if (promptText && promptText.trim()) {
      const promptTitle = prompt('Enter prompt title (optional):') || 'Untitled Prompt';
      createPrompt(promptTitle.trim(), promptText.trim());
    }
  });
  
  // Discover prompts button functionality
  discoverBtn.addEventListener('click', () => {
    showDiscoveryOptions();
  });
  
  // Function to show discovery options
  function showDiscoveryOptions() {
    const options = `
      <div style="padding: 20px; background: #f9fafb; border-radius: 8px; margin: 10px 0;">
        <h3 style="margin: 0 0 15px 0; color: #374151;">🔍 Discover New Prompts</h3>
        <p style="margin: 0 0 15px 0; color: #6b7280; font-size: 14px;">
          Get fresh prompts from legitimate sources. Choose a category:
        </p>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px;">
          <button onclick="discoverPrompts('writing')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">✍️ Writing</button>
          <button onclick="discoverPrompts('coding')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">💻 Coding</button>
          <button onclick="discoverPrompts('analysis')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">📊 Analysis</button>
          <button onclick="discoverPrompts('business')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">💼 Business</button>
          <button onclick="discoverPrompts('education')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">🎓 Education</button>
          <button onclick="discoverPrompts('creative')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">🎨 Creative</button>
          <button onclick="discoverPrompts('communication')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">💬 Communication</button>
          <button onclick="discoverPrompts('problems')" class="discovery-btn" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px; background: white; cursor: pointer; font-size: 12px;">🧩 Problem Solving</button>
        </div>
        <div style="margin-top: 15px;">
          <button onclick="discoverPrompts('all')" class="discovery-btn" style="width: 100%; padding: 10px; background: #ef4444; color: white; border: none; border-radius: 4px; cursor: pointer; font-weight: 500;">🎯 Discover All Categories</button>
        </div>
        <div style="margin-top: 10px;">
          <button onclick="closeDiscoveryOptions()" style="width: 100%; padding: 8px; background: #6b7280; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px;">Cancel</button>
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
  }
  
  // Function to close discovery options
  function closeDiscoveryOptions() {
    const modal = document.getElementById('discovery-modal');
    if (modal) {
      modal.remove();
    }
  }
  
  // Function to discover prompts (make it globally accessible)
  window.discoverPrompts = async function(category) {
    closeDiscoveryOptions();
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
  };
  
  // Function to close discovery options (make it globally accessible)
  window.closeDiscoveryOptions = function() {
    closeDiscoveryOptions();
  };
  
  // Function to load folders
  async function loadFolders() {
    try {
      const response = await browser.runtime.sendMessage({ action: 'getFolders' });
      const folders = response.folders || [];
      
      folderList.innerHTML = '';
      
      if (folders.length === 0) {
        folderList.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">No folders yet. Create your first folder to get started!</p>';
        return;
      }
      
      folders.forEach(folder => {
        const folderElement = createFolderElement(folder);
        folderList.appendChild(folderElement);
      });
    } catch (error) {
      console.error('Error loading folders:', error);
      folderList.innerHTML = '<p style="text-align: center; color: #EF4444; padding: 20px;">Error loading folders. Please try again.</p>';
    }
  }
  
  // Function to create folder element
  function createFolderElement(folder) {
    const div = document.createElement('div');
    div.className = 'folder-item';
    div.innerHTML = `
      <div class="folder-header">
        <h3 class="folder-name">${escapeHtml(folder.name)}</h3>
        <div class="folder-actions">
          <button class="btn-add-prompt" data-folder-id="${folder.id}" title="Add prompt to this folder">+ Add Prompt</button>
          <button class="btn-delete-folder" data-folder-id="${folder.id}" title="Delete folder">🗑️</button>
        </div>
      </div>
      <div class="prompt-container" id="prompts-${folder.id}">
        ${folder.prompts && folder.prompts.length > 0 ? folder.prompts.map(prompt => createPromptHTML(prompt)).join('') : '<p class="no-prompts">No prompts in this folder yet.</p>'}
      </div>
    `;
    
    // Add event listeners
    const addPromptBtn = div.querySelector('.btn-add-prompt');
    const deleteFolderBtn = div.querySelector('.btn-delete-folder');
    
    addPromptBtn.addEventListener('click', () => {
      const promptText = prompt('Enter prompt text:');
      if (promptText && promptText.trim()) {
        const promptTitle = prompt('Enter prompt title (optional):') || 'Untitled Prompt';
        createPromptInFolder(promptTitle.trim(), promptText.trim(), folder.id);
      }
    });
    
    deleteFolderBtn.addEventListener('click', () => {
      if (confirm(`Are you sure you want to delete the folder "${folder.name}" and all its prompts?`)) {
        deleteFolder(folder.id);
      }
    });
    
    return div;
  }
  
  // Function to create prompt HTML
  function createPromptHTML(prompt) {
    return `
      <div class="prompt-item" data-prompt-id="${prompt.id}">
        <div class="prompt-title">${escapeHtml(prompt.title)}</div>
        <div class="prompt-content">${escapeHtml(prompt.text)}</div>
        <div class="prompt-actions">
          <button class="btn-copy" data-prompt-id="${prompt.id}" data-text="${escapeHtml(prompt.text)}" title="Copy to clipboard">📋 Copy</button>
          <button class="btn-delete-prompt" data-prompt-id="${prompt.id}" title="Delete prompt">🗑️ Delete</button>
        </div>
        <div class="prompt-timestamp">Created: ${new Date(prompt.timestamp).toLocaleString()}</div>
      </div>
    `;
  }
  
  // Function to create a new folder
  async function createFolder(name) {
    try {
      const response = await browser.runtime.sendMessage({ 
        action: 'createFolder', 
        name: name 
      });
      
      if (response.success) {
        showNotification('Folder created successfully!', 'success');
        loadFolders(); // Refresh the list
      } else {
        showNotification('Failed to create folder: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error creating folder:', error);
      showNotification('Error creating folder. Please try again.', 'error');
    }
  }
  
  // Function to create a new prompt
  async function createPrompt(title, text) {
    try {
      // Get folders first
      const foldersResponse = await browser.runtime.sendMessage({ action: 'getFolders' });
      const folders = foldersResponse.folders || [];
      
      if (folders.length === 0) {
        showNotification('Please create a folder first.', 'error');
        return;
      }
      
      // Use the first folder or ask user to choose
      let folderId = folders[0].id;
      if (folders.length > 1) {
        const folderNames = folders.map((f, i) => `${i + 1}. ${f.name}`).join('\n');
        const choice = prompt(`Which folder?\n${folderNames}\n\nEnter the number (1-${folders.length}):`);
        const folderIndex = parseInt(choice) - 1;
        if (folderIndex >= 0 && folderIndex < folders.length) {
          folderId = folders[folderIndex].id;
        } else {
          showNotification('Invalid folder selection.', 'error');
          return;
        }
      }
      
      const response = await browser.runtime.sendMessage({ 
        action: 'savePrompt', 
        title: title, 
        text: text, 
        folderId: folderId 
      });
      
      if (response.success) {
        showNotification('Prompt created successfully!', 'success');
        loadFolders(); // Refresh the list
      } else {
        showNotification('Failed to create prompt: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error creating prompt:', error);
      showNotification('Error creating prompt. Please try again.', 'error');
    }
  }
  
  // Function to create a prompt in a specific folder
  async function createPromptInFolder(title, text, folderId) {
    try {
      const response = await browser.runtime.sendMessage({ 
        action: 'savePrompt', 
        title: title, 
        text: text, 
        folderId: folderId 
      });
      
      if (response.success) {
        showNotification('Prompt added successfully!', 'success');
        loadFolders(); // Refresh the list
      } else {
        showNotification('Failed to add prompt: ' + (response.error || 'Unknown error'), 'error');
      }
    } catch (error) {
      console.error('Error creating prompt:', error);
      showNotification('Error adding prompt. Please try again.', 'error');
    }
  }
  
  // Function to delete a folder
  async function deleteFolder(folderId) {
    try {
      // Get current folders
      const response = await browser.runtime.sendMessage({ action: 'getFolders' });
      const folders = response.folders || [];
      
      // Remove the folder
      const updatedFolders = folders.filter(folder => folder.id !== folderId);
      
      // Save updated folders
      await new Promise((resolve) => {
        browser.storage.local.set({ folders: updatedFolders }, resolve);
      });
      
      showNotification('Folder deleted successfully!', 'success');
      loadFolders(); // Refresh the list
    } catch (error) {
      console.error('Error deleting folder:', error);
      showNotification('Error deleting folder. Please try again.', 'error');
    }
  }
  
  // Function to copy text to clipboard
  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      showNotification('Prompt copied to clipboard!', 'success');
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      showNotification('Failed to copy to clipboard.', 'error');
    }
  }
  
  // Function to delete a prompt
  async function deletePrompt(promptId) {
    try {
      // Get current folders
      const response = await browser.runtime.sendMessage({ action: 'getFolders' });
      const folders = response.folders || [];
      
      // Find and remove the prompt
      let promptDeleted = false;
      const updatedFolders = folders.map(folder => {
        const promptIndex = folder.prompts.findIndex(p => p.id === promptId);
        if (promptIndex !== -1) {
          folder.prompts.splice(promptIndex, 1);
          promptDeleted = true;
        }
        return folder;
      });
      
      if (promptDeleted) {
        // Save updated folders
        await new Promise((resolve) => {
          browser.storage.local.set({ folders: updatedFolders }, resolve);
        });
        
        showNotification('Prompt deleted successfully!', 'success');
        loadFolders(); // Refresh the list
      } else {
        showNotification('Prompt not found.', 'error');
      }
    } catch (error) {
      console.error('Error deleting prompt:', error);
      showNotification('Error deleting prompt. Please try again.', 'error');
    }
  }
  
  // Function to escape HTML to prevent XSS
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
  
  // Function to show notifications
  function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add notification styles if not already added
    if (!document.querySelector('style[data-notification-styles]')) {
      const style = document.createElement('style');
      style.setAttribute('data-notification-styles', 'true');
      style.textContent = `
        .notification {
          position: fixed;
          top: 20px;
          right: 20px;
          padding: 12px 20px;
          border-radius: 8px;
          color: white;
          font-weight: 500;
          z-index: 10000;
          max-width: 300px;
          word-wrap: break-word;
          animation: slideIn 0.3s ease-out;
        }
        .notification-success {
          background-color: #10B981;
        }
        .notification-error {
          background-color: #EF4444;
        }
        .notification-info {
          background-color: #3B82F6;
        }
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `;
      document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.style.animation = 'slideIn 0.3s ease-out reverse';
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }
    }, 3000);
  }
  
  // Event delegation for dynamic elements
  document.addEventListener('click', (event) => {
    // Handle copy button clicks
    if (event.target.classList.contains('btn-copy')) {
      const text = event.target.getAttribute('data-text');
      if (text) {
        copyToClipboard(text);
      }
    }
    
    // Handle delete prompt button clicks
    if (event.target.classList.contains('btn-delete-prompt')) {
      const promptId = event.target.getAttribute('data-prompt-id');
      if (promptId) {
        if (confirm('Are you sure you want to delete this prompt?')) {
          deletePrompt(promptId);
        }
      }
    }
  });
  
  // Listen for storage changes to update the UI in real-time
  browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.folders) {
      loadFolders();
    }
  });
});