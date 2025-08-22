// AI Prompt Master Pro - Content Script
// Handles page-level functionality and platform adaptations

class ContentScriptManager {
  constructor() {
    this.currentPlatform = null;
    this.floatingIcon = null;
    this.autoPasteEnabled = true;
    this.isInitialized = false;
    this.settings = {};
    
    this.init();
  }

  async init() {
    try {
      console.log('🔧 AI Prompt Master Pro - Content Script Starting...');
      
      // Load settings
      await this.loadSettings();
      
      // Detect current platform
      await this.detectPlatform();
      
      // Initialize floating icon if enabled
      if (this.settings.floatingIcon) {
        await this.initializeFloatingIcon();
      }
      
      // Apply platform-specific adaptations
      await this.applyPlatformAdaptations();
      
      // Setup message listeners
      this.setupMessageListeners();
      
      // Setup keyboard shortcuts
      this.setupKeyboardShortcuts();
      
      // Initialize auto-save functionality
      if (this.settings.autoSave) {
        await this.initializeAutoSave();
      }
      
      this.isInitialized = true;
      console.log('✅ AI Prompt Master Pro - Content Script Ready');
      
      // Notify background script
      this.sendMessageToBackground({ action: 'contentScriptReady' });
      
    } catch (error) {
      console.error('❌ Content Script initialization failed:', error);
    }
  }

  async loadSettings() {
    try {
      const response = await this.sendMessageToBackground({ action: 'getSettings' });
      if (response.success) {
        this.settings = response.settings;
      }
    } catch (error) {
      console.error('❌ Failed to load settings:', error);
      // Use default settings
      this.settings = {
        autoSave: true,
        autoPaste: true,
        floatingIcon: true,
        theme: 'dark',
        language: 'en'
      };
    }
  }

  async detectPlatform() {
    try {
      const response = await this.sendMessageToBackground({ action: 'getPlatformInfo' });
      if (response.success) {
        this.currentPlatform = response.platform;
        console.log(`🌐 Platform detected: ${this.currentPlatform.name}`);
      }
    } catch (error) {
      console.error('❌ Failed to detect platform:', error);
    }
  }

  async initializeFloatingIcon() {
    try {
      // Remove existing floating icon if any
      const existingIcon = document.getElementById('ai-prompt-master-floating-icon');
      if (existingIcon) {
        existingIcon.remove();
      }

      // Create floating icon
      this.floatingIcon = document.createElement('div');
      this.floatingIcon.id = 'ai-prompt-master-floating-icon';
      this.floatingIcon.innerHTML = '🤖';
      this.floatingIcon.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #4A90E2 0%, #E91E63 100%);
        border: none;
        border-radius: 50%;
        color: white;
        font-size: 24px;
        cursor: pointer;
        z-index: 999999;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        transition: all 0.3s ease;
        opacity: 0.8;
      `;

      // Add hover effects
      this.floatingIcon.addEventListener('mouseenter', () => {
        this.floatingIcon.style.transform = 'scale(1.1)';
        this.floatingIcon.style.opacity = '1';
        this.floatingIcon.style.boxShadow = '0 6px 20px rgba(74, 144, 226, 0.6)';
      });

      this.floatingIcon.addEventListener('mouseleave', () => {
        this.floatingIcon.style.transform = 'scale(1)';
        this.floatingIcon.style.opacity = '0.8';
        this.floatingIcon.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.4)';
      });

      // Add click handler
      this.floatingIcon.addEventListener('click', () => {
        this.handleFloatingIconClick();
      });

      // Make it draggable
      this.makeDraggable(this.floatingIcon);

      // Add to page
      document.body.appendChild(this.floatingIcon);

      // Animate entrance
      setTimeout(() => {
        this.floatingIcon.style.animation = 'bounceIn 0.6s ease-out';
      }, 100);

      console.log('✅ Floating icon initialized');
    } catch (error) {
      console.error('❌ Failed to initialize floating icon:', error);
    }
  }

  makeDraggable(element) {
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    element.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);

    function dragStart(e) {
      initialX = e.clientX - xOffset;
      initialY = e.clientY - yOffset;

      if (e.target === element) {
        isDragging = true;
        element.style.cursor = 'grabbing';
      }
    }

    function drag(e) {
      if (isDragging) {
        e.preventDefault();
        currentX = e.clientX - initialX;
        currentY = e.clientY - initialY;

        xOffset = currentX;
        yOffset = currentY;

        element.style.transform = `translate(${currentX}px, ${currentY}px)`;
      }
    }

    function dragEnd() {
      initialX = currentX;
      initialY = currentY;
      isDragging = false;
      element.style.cursor = 'grab';
    }
  }

  async applyPlatformAdaptations() {
    if (!this.currentPlatform) return;

    try {
      console.log(`🔧 Applying adaptations for ${this.currentPlatform.name}...`);

      // Apply platform-specific CSS
      await this.injectPlatformStyles();

      // Apply platform-specific JavaScript
      await this.injectPlatformScripts();

      // Apply platform-specific enhancements
      await this.applyPlatformEnhancements();

      console.log('✅ Platform adaptations applied');
    } catch (error) {
      console.error('❌ Failed to apply platform adaptations:', error);
    }
  }

  async injectPlatformStyles() {
    const platformStyles = this.getPlatformStyles();
    if (platformStyles) {
      const styleElement = document.createElement('style');
      styleElement.textContent = platformStyles;
      styleElement.id = 'ai-prompt-master-platform-styles';
      document.head.appendChild(styleElement);
    }
  }

  getPlatformStyles() {
    const platformId = this.currentPlatform?.id;
    
    const styles = {
      chatgpt: `
        /* ChatGPT Enhancements */
        textarea#prompt-textarea {
          transition: all 0.3s ease;
        }
        
        textarea#prompt-textarea:focus {
          box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.3) !important;
        }
        
        .ai-prompt-master-enhanced {
          border: 2px solid #4A90E2 !important;
          border-radius: 8px !important;
        }
      `,
      claude: `
        /* Claude AI Enhancements */
        div[contenteditable="true"] {
          transition: all 0.3s ease;
        }
        
        div[contenteditable="true"]:focus {
          box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.3) !important;
        }
        
        .ai-prompt-master-enhanced {
          border: 2px solid #4A90E2 !important;
          border-radius: 8px !important;
        }
      `,
      gemini: `
        /* Gemini Enhancements */
        rich-textarea[aria-label*="Message"] {
          transition: all 0.3s ease;
        }
        
        rich-textarea[aria-label*="Message"]:focus {
          box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.3) !important;
        }
        
        .ai-prompt-master-enhanced {
          border: 2px solid #4A90E2 !important;
          border-radius: 8px !important;
        }
      `,
      universal: `
        /* Universal Enhancements */
        .ai-prompt-master-enhanced {
          border: 2px solid #4A90E2 !important;
          border-radius: 8px !important;
          transition: all 0.3s ease;
        }
        
        .ai-prompt-master-enhanced:focus {
          box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.3) !important;
        }
      `
    };

    return styles[platformId] || styles.universal;
  }

  async injectPlatformScripts() {
    const platformId = this.currentPlatform?.id;
    
    // Platform-specific script injections would go here
    // This is a placeholder for future platform-specific functionality
    
    console.log(`📜 Injecting platform scripts for ${platformId}`);
  }

  async applyPlatformEnhancements() {
    const platformId = this.currentPlatform?.id;
    
    switch (platformId) {
      case 'chatgpt':
        await this.enhanceChatGPT();
        break;
      case 'claude':
        await this.enhanceClaude();
        break;
      case 'gemini':
        await this.enhanceGemini();
        break;
      case 'deepseek':
        await this.enhanceDeepSeek();
        break;
      case 'civitai':
        await this.enhanceCivitAI();
        break;
      case 'novelai':
        await this.enhanceNovelAI();
        break;
      default:
        await this.enhanceUniversal();
    }
  }

  async enhanceChatGPT() {
    try {
      // Auto-focus prompt textarea
      const textarea = document.querySelector('textarea#prompt-textarea');
      if (textarea) {
        textarea.addEventListener('focus', () => {
          textarea.classList.add('ai-prompt-master-enhanced');
        });
        
        textarea.addEventListener('blur', () => {
          textarea.classList.remove('ai-prompt-master-enhanced');
        });
      }

      // Preserve textarea content
      this.preserveTextareaContent('textarea#prompt-textarea');
      
      console.log('✅ ChatGPT enhancements applied');
    } catch (error) {
      console.error('❌ Failed to enhance ChatGPT:', error);
    }
  }

  async enhanceClaude() {
    try {
      // Auto-focus contenteditable div
      const contentDiv = document.querySelector('div[contenteditable="true"]');
      if (contentDiv) {
        contentDiv.addEventListener('focus', () => {
          contentDiv.classList.add('ai-prompt-master-enhanced');
        });
        
        contentDiv.addEventListener('blur', () => {
          contentDiv.classList.remove('ai-prompt-master-enhanced');
        });
      }

      // Center header
      const header = document.querySelector('header');
      if (header) {
        header.style.display = 'flex';
        header.style.justifyContent = 'center';
        header.style.alignItems = 'center';
      }
      
      console.log('✅ Claude enhancements applied');
    } catch (error) {
      console.error('❌ Failed to enhance Claude:', error);
    }
  }

  async enhanceGemini() {
    try {
      // Auto-focus rich textarea
      const richTextarea = document.querySelector('rich-textarea[aria-label*="Message"]');
      if (richTextarea) {
        richTextarea.addEventListener('focus', () => {
          richTextarea.classList.add('ai-prompt-master-enhanced');
        });
        
        richTextarea.addEventListener('blur', () => {
          richTextarea.classList.remove('ai-prompt-master-enhanced');
        });
      }
      
      console.log('✅ Gemini enhancements applied');
    } catch (error) {
      console.error('❌ Failed to enhance Gemini:', error);
    }
  }

  async enhanceDeepSeek() {
    try {
      // Auto-focus textarea
      const textarea = document.querySelector('textarea[placeholder*="Message"]');
      if (textarea) {
        textarea.addEventListener('focus', () => {
          textarea.classList.add('ai-prompt-master-enhanced');
        });
        
        textarea.addEventListener('blur', () => {
          textarea.classList.remove('ai-prompt-master-enhanced');
        });
      }
      
      console.log('✅ DeepSeek enhancements applied');
    } catch (error) {
      console.error('❌ Failed to enhance DeepSeek:', error);
    }
  }

  async enhanceCivitAI() {
    try {
      // Enhance prompt and negative prompt fields
      const promptField = document.querySelector('textarea[name="prompt"]');
      const negativePromptField = document.querySelector('textarea[name="negativePrompt"]');
      
      [promptField, negativePromptField].forEach(field => {
        if (field) {
          field.addEventListener('focus', () => {
            field.classList.add('ai-prompt-master-enhanced');
          });
          
          field.addEventListener('blur', () => {
            field.classList.remove('ai-prompt-master-enhanced');
          });
        }
      });
      
      console.log('✅ CivitAI enhancements applied');
    } catch (error) {
      console.error('❌ Failed to enhance CivitAI:', error);
    }
  }

  async enhanceNovelAI() {
    try {
      // Enhance prompt fields
      const promptFields = document.querySelectorAll('textarea[id="prompt"], textarea[id="negativePrompt"]');
      
      promptFields.forEach(field => {
        field.addEventListener('focus', () => {
          field.classList.add('ai-prompt-master-enhanced');
        });
        
        field.addEventListener('blur', () => {
          field.classList.remove('ai-prompt-master-enhanced');
        });
      });
      
      console.log('✅ NovelAI enhancements applied');
    } catch (error) {
      console.error('❌ Failed to enhance NovelAI:', error);
    }
  }

  async enhanceUniversal() {
    try {
      // Universal enhancements for all text inputs
      const textInputs = document.querySelectorAll('textarea, input[type="text"], [contenteditable="true"]');
      
      textInputs.forEach(input => {
        input.addEventListener('focus', () => {
          input.classList.add('ai-prompt-master-enhanced');
        });
        
        input.addEventListener('blur', () => {
          input.classList.remove('ai-prompt-master-enhanced');
        });
      });
      
      console.log('✅ Universal enhancements applied');
    } catch (error) {
      console.error('❌ Failed to apply universal enhancements:', error);
    }
  }

  preserveTextareaContent(selector) {
    try {
      const textarea = document.querySelector(selector);
      if (!textarea) return;

      const storageKey = `ai-prompt-master-textarea-${window.location.pathname}`;
      
      // Restore saved content
      const savedContent = localStorage.getItem(storageKey);
      if (savedContent && !textarea.value) {
        textarea.value = savedContent;
      }
      
      // Auto-save content
      textarea.addEventListener('input', () => {
        localStorage.setItem(storageKey, textarea.value);
      });
      
      // Clear saved content when submitted
      const form = textarea.closest('form');
      if (form) {
        form.addEventListener('submit', () => {
          localStorage.removeItem(storageKey);
        });
      }
      
      console.log('✅ Textarea preservation enabled');
    } catch (error) {
      console.error('❌ Failed to preserve textarea content:', error);
    }
  }

  async initializeAutoSave() {
    try {
      // Auto-save functionality for all form fields
      const formFields = document.querySelectorAll('textarea, input[type="text"], input[type="email"], input[type="password"]');
      
      formFields.forEach(field => {
        const fieldId = field.id || field.name || field.className || 'unknown';
        const storageKey = `ai-prompt-master-autosave-${window.location.hostname}-${fieldId}`;
        
        // Restore saved content
        const savedContent = localStorage.getItem(storageKey);
        if (savedContent && !field.value) {
          if (field.tagName === 'TEXTAREA' || field.tagName === 'INPUT') {
            field.value = savedContent;
          } else if (field.isContentEditable) {
            field.textContent = savedContent;
          }
        }
        
        // Auto-save on input
        field.addEventListener('input', () => {
          const content = field.tagName === 'TEXTAREA' || field.tagName === 'INPUT' 
            ? field.value 
            : field.textContent;
          
          localStorage.setItem(storageKey, content);
          
          // Notify background script
          this.sendMessageToBackground({
            action: 'autosave',
            fieldId: fieldId,
            content: content,
            timestamp: Date.now()
          });
        });
      });
      
      console.log('✅ Auto-save initialized');
    } catch (error) {
      console.error('❌ Failed to initialize auto-save:', error);
    }
  }

  setupMessageListeners() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Keep message channel open for async responses
    });
  }

  async handleMessage(message, sender, sendResponse) {
    try {
      console.log('📨 Content script received message:', message.action);

      switch (message.action) {
        case 'pastePrompt':
          await this.pastePrompt(message.prompt, message.targetSelector);
          sendResponse({ success: true });
          break;
          
        case 'showToast':
          this.showToast(message.message, message.type);
          sendResponse({ success: true });
          break;
          
        case 'enhanceUI':
          await this.applyPlatformAdaptations();
          sendResponse({ success: true });
          break;
          
        case 'getSelection':
          const selection = this.getSelection();
          sendResponse({ success: true, selection });
          break;
          
        case 'injectScript':
          await this.injectScript(message.script);
          sendResponse({ success: true });
          break;
          
        case 'updateSettings':
          this.settings = message.settings;
          await this.applySettings();
          sendResponse({ success: true });
          break;
          
        default:
          console.warn('❓ Unknown message action:', message.action);
          sendResponse({ success: false, error: 'Unknown action' });
      }
    } catch (error) {
      console.error('❌ Error handling message:', error);
      sendResponse({ success: false, error: error.message });
    }
  }

  async pastePrompt(prompt, targetSelector = null) {
    try {
      let targetElement;
      
      if (targetSelector) {
        targetElement = document.querySelector(targetSelector);
      } else {
        // Auto-detect target element
        targetElement = this.findBestTargetElement();
      }
      
      if (!targetElement) {
        throw new Error('No suitable target element found');
      }
      
      // Process variables in prompt
      const processedPrompt = await this.processPromptVariables(prompt);
      
      // Insert the prompt
      if (targetElement.tagName === 'TEXTAREA' || targetElement.tagName === 'INPUT') {
        const start = targetElement.selectionStart;
        const end = targetElement.selectionEnd;
        const text = targetElement.value;
        
        targetElement.value = text.substring(0, start) + processedPrompt + text.substring(end);
        targetElement.selectionStart = targetElement.selectionEnd = start + processedPrompt.length;
      } else if (targetElement.isContentEditable) {
        const selection = window.getSelection();
        const range = selection.getRangeAt(0);
        range.deleteContents();
        range.insertNode(document.createTextNode(processedPrompt));
      }
      
      // Focus the element
      targetElement.focus();
      
      // Trigger input event
      const inputEvent = new Event('input', { bubbles: true });
      targetElement.dispatchEvent(inputEvent);
      
      console.log('✅ Prompt pasted successfully');
      
      // Show notification
      this.showToast('Prompt pasted successfully!', 'success');
      
    } catch (error) {
      console.error('❌ Failed to paste prompt:', error);
      this.showToast('Failed to paste prompt', 'error');
      throw error;
    }
  }

  findBestTargetElement() {
    // Try to find the best target element for pasting
    const selectors = [
      'textarea#prompt-textarea', // ChatGPT
      'div[contenteditable="true"]', // Claude
      'rich-textarea[aria-label*="Message"]', // Gemini
      'textarea[placeholder*="Message"]', // DeepSeek
      'textarea[name="prompt"]', // CivitAI
      'textarea[id="prompt"]', // NovelAI
      'textarea', // Generic textareas
      'input[type="text"]', // Text inputs
      '[contenteditable="true"]' // Content editable elements
    ];
    
    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element && this.isElementVisible(element)) {
        return element;
      }
    }
    
    return null;
  }

  isElementVisible(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.height > 0 &&
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }

  async processPromptVariables(prompt) {
    // Process variables in the prompt
    let processedPrompt = prompt.content || prompt;
    
    // Replace built-in variables
    const variables = {
      '{{date}}': new Date().toLocaleDateString(),
      '{{time}}': new Date().toLocaleTimeString(),
      '{{datetime}}': new Date().toLocaleString(),
      '{{timestamp}}': Date.now().toString(),
      '{{url}}': window.location.href,
      '{{title}}': document.title,
      '{{selection}}': this.getSelection() || '',
      '{{clipboard}}': await this.getClipboardContent() || ''
    };
    
    for (const [variable, value] of Object.entries(variables)) {
      processedPrompt = processedPrompt.replace(new RegExp(variable, 'g'), value);
    }
    
    return processedPrompt;
  }

  getSelection() {
    const selection = window.getSelection();
    return selection ? selection.toString().trim() : '';
  }

  async getClipboardContent() {
    try {
      const text = await navigator.clipboard.readText();
      return text;
    } catch (error) {
      console.warn('⚠️ Could not read clipboard:', error);
      return '';
    }
  }

  async injectScript(scriptContent) {
    try {
      const script = document.createElement('script');
      script.textContent = scriptContent;
      document.head.appendChild(script);
      script.remove();
      console.log('✅ Script injected successfully');
    } catch (error) {
      console.error('❌ Failed to inject script:', error);
    }
  }

  setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Ctrl+Shift+P: Open extension popup
      if (e.ctrlKey && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        this.openExtensionPopup();
      }
      
      // Ctrl+Shift+V: Quick paste
      if (e.ctrlKey && e.shiftKey && e.key === 'V') {
        e.preventDefault();
        this.quickPaste();
      }
      
      // Ctrl+Shift+S: Save selection
      if (e.ctrlKey && e.shiftKey && e.key === 'S') {
        e.preventDefault();
        this.saveSelection();
      }
    });
  }

  async openExtensionPopup() {
    try {
      await chrome.action.openPopup();
    } catch (error) {
      console.error('❌ Failed to open extension popup:', error);
    }
  }

  async quickPaste() {
    try {
      const response = await this.sendMessageToBackground({ action: 'getLastUsedPrompt' });
      if (response.success && response.prompt) {
        await this.pastePrompt(response.prompt);
      } else {
        this.showToast('No recently used prompt found', 'info');
      }
    } catch (error) {
      console.error('❌ Failed to quick paste:', error);
    }
  }

  async saveSelection() {
    try {
      const selection = this.getSelection();
      if (selection) {
        await chrome.storage.local.set({
          pendingPromptText: selection,
          pendingPromptSource: 'content-script'
        });
        
        await this.openExtensionPopup();
        this.showToast('Selection saved! Choose a folder to save as prompt.', 'success');
      } else {
        this.showToast('No text selected. Please select text first.', 'info');
      }
    } catch (error) {
      console.error('❌ Failed to save selection:', error);
    }
  }

  handleFloatingIconClick() {
    // Create and show floating menu
    this.showFloatingMenu();
  }

  showFloatingMenu() {
    // Remove existing menu
    const existingMenu = document.getElementById('ai-prompt-master-floating-menu');
    if (existingMenu) {
      existingMenu.remove();
    }
    
    // Create menu
    const menu = document.createElement('div');
    menu.id = 'ai-prompt-master-floating-menu';
    menu.innerHTML = `
      <div class="ai-prompt-master-menu-header">
        <h3>🤖 AI Prompt Master Pro</h3>
        <button class="ai-prompt-master-menu-close">×</button>
      </div>
      <div class="ai-prompt-master-menu-content">
        <button class="ai-prompt-master-menu-item" data-action="open-popup">
          📋 Open Extension
        </button>
        <button class="ai-prompt-master-menu-item" data-action="quick-paste">
          📋 Quick Paste
        </button>
        <button class="ai-prompt-master-menu-item" data-action="save-selection">
          💾 Save Selection
        </button>
        <button class="ai-prompt-master-menu-item" data-action="optimize-selection">
          🧠 Optimize Selection
        </button>
        <button class="ai-prompt-master-menu-item" data-action="hide-icon">
          👁️ Hide Icon
        </button>
      </div>
    `;
    
    // Style the menu
    menu.style.cssText = `
      position: fixed;
      bottom: 80px;
      right: 20px;
      width: 250px;
      background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
      border: 1px solid #404040;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
      z-index: 999998;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      color: #ffffff;
      overflow: hidden;
    `;
    
    // Add styles for menu items
    const style = document.createElement('style');
    style.textContent = `
      .ai-prompt-master-menu-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        background: linear-gradient(135deg, #4A90E2 0%, #E91E63 100%);
        border-bottom: 1px solid #404040;
      }
      
      .ai-prompt-master-menu-header h3 {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
      }
      
      .ai-prompt-master-menu-close {
        background: none;
        border: none;
        color: #ffffff;
        font-size: 18px;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 4px;
        transition: background 0.2s ease;
      }
      
      .ai-prompt-master-menu-close:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      
      .ai-prompt-master-menu-content {
        padding: 8px;
      }
      
      .ai-prompt-master-menu-item {
        width: 100%;
        padding: 10px 12px;
        margin: 2px 0;
        background: transparent;
        border: none;
        border-radius: 6px;
        color: #ffffff;
        text-align: left;
        cursor: pointer;
        transition: all 0.2s ease;
        font-size: 13px;
      }
      
      .ai-prompt-master-menu-item:hover {
        background: rgba(74, 144, 226, 0.2);
        transform: translateX(4px);
      }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(menu);
    
    // Add event listeners
    const closeBtn = menu.querySelector('.ai-prompt-master-menu-close');
    closeBtn.addEventListener('click', () => {
      menu.remove();
    });
    
    const menuItems = menu.querySelectorAll('.ai-prompt-master-menu-item');
    menuItems.forEach(item => {
      item.addEventListener('click', () => {
        const action = item.getAttribute('data-action');
        this.handleMenuAction(action);
        menu.remove();
      });
    });
    
    // Close menu when clicking outside
    setTimeout(() => {
      document.addEventListener('click', function closeMenu(e) {
        if (!menu.contains(e.target) && !this.floatingIcon.contains(e.target)) {
          menu.remove();
          document.removeEventListener('click', closeMenu);
        }
      }.bind(this));
    }, 100);
  }

  async handleMenuAction(action) {
    try {
      switch (action) {
        case 'open-popup':
          await this.openExtensionPopup();
          break;
        case 'quick-paste':
          await this.quickPaste();
          break;
        case 'save-selection':
          await this.saveSelection();
          break;
        case 'optimize-selection':
          await this.optimizeSelection();
          break;
        case 'hide-icon':
          if (this.floatingIcon) {
            this.floatingIcon.style.display = 'none';
            this.showToast('Floating icon hidden. Reload page to show again.', 'info');
          }
          break;
      }
    } catch (error) {
      console.error('❌ Failed to handle menu action:', error);
    }
  }

  async optimizeSelection() {
    try {
      const selection = this.getSelection();
      if (selection) {
        const response = await this.sendMessageToBackground({
          action: 'optimizeText',
          text: selection
        });
        
        if (response.success) {
          await navigator.clipboard.writeText(response.optimizedText);
          this.showToast('Text optimized and copied to clipboard!', 'success');
        }
      } else {
        this.showToast('No text selected. Please select text first.', 'info');
      }
    } catch (error) {
      console.error('❌ Failed to optimize selection:', error);
    }
  }

  showToast(message, type = 'info') {
    // Remove existing toast
    const existingToast = document.querySelector('.ai-prompt-master-toast');
    if (existingToast) {
      existingToast.remove();
    }
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = 'ai-prompt-master-toast';
    toast.textContent = message;
    
    // Style toast
    const colors = {
      success: '#4CAF50',
      error: '#F44336',
      warning: '#FF9800',
      info: '#2196F3'
    };
    
    toast.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 12px 20px;
      background: ${colors[type]};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
      z-index: 999999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      font-weight: 500;
      max-width: 300px;
      word-wrap: break-word;
      animation: slideIn 0.3s ease-out;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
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
    
    document.body.appendChild(toast);
    
    // Remove toast after 3 seconds
    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease-out reverse';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3000);
  }

  async applySettings() {
    // Apply settings changes
    if (this.floatingIcon) {
      this.floatingIcon.style.display = this.settings.floatingIcon ? 'flex' : 'none';
    }
    
    // Re-apply adaptations if needed
    await this.applyPlatformAdaptations();
  }

  sendMessageToBackground(message) {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(message, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(response);
        }
      });
    });
  }
}

// Initialize the content script manager
const contentScriptManager = new ContentScriptManager();

// Export for debugging
window.aiPromptMasterContentScript = contentScriptManager;

console.log('🚀 AI Prompt Master Pro - Content Script Loaded');