// AI Prompt Master Pro - Platform Adapters Module
// Handles platform-specific adaptations and optimizations

class PlatformAdapters {
  constructor() {
    this.platforms = new Map();
    this.currentPlatform = null;
    this.adapters = new Map();
    this.initializePlatforms();
  }

  async initialize() {
    console.log('🔧 Initializing platform adapters...');
    
    // Load platform configurations
    await this.loadPlatformConfigs();
    
    // Initialize adapters
    await this.initializeAdapters();
    
    console.log('✅ Platform adapters initialized successfully');
  }

  initializePlatforms() {
    // Define supported platforms
    this.platforms.set('chatgpt', {
      id: 'chatgpt',
      name: 'ChatGPT',
      urlPattern: /^https:\/\/chat\.openai\.com/,
      features: {
        autoPaste: true,
        autoFocus: true,
        preserveTextarea: true,
        customUI: true,
        conversationContinuation: true
      },
      selectors: {
        inputField: 'textarea[id="prompt-textarea"]',
        submitButton: 'button[data-testid="send-button"]',
        conversationArea: 'div[data-testid="conversation-turn-"]'
      },
      adaptations: {
        injectors: ['chatgpt-injector'],
        styles: ['chatgpt-styles'],
        scripts: ['chatgpt-enhancements']
      }
    });

    this.platforms.set('claude', {
      id: 'claude',
      name: 'Claude AI',
      urlPattern: /^https:\/\/claude\.ai/,
      features: {
        autoPaste: true,
        autoFocus: true,
        preserveTextarea: true,
        customUI: true,
        headerCentering: true
      },
      selectors: {
        inputField: 'div[contenteditable="true"]',
        submitButton: 'button[aria-label="Send Message"]',
        conversationArea: 'div[data-is-streaming="false"]'
      },
      adaptations: {
        injectors: ['claude-injector'],
        styles: ['claude-styles'],
        scripts: ['claude-enhancements']
      }
    });

    this.platforms.set('gemini', {
      id: 'gemini',
      name: 'Google Gemini',
      urlPattern: /^https:\/\/gemini\.google\.com/,
      features: {
        autoPaste: true,
        autoFocus: true,
        preserveTextarea: true,
        customUI: true,
        advancedEditor: true
      },
      selectors: {
        inputField: 'rich-textarea[aria-label*="Message"]',
        submitButton: 'button[aria-label="Send message"]',
        conversationArea: 'model-response'
      },
      adaptations: {
        injectors: ['gemini-injector'],
        styles: ['gemini-styles'],
        scripts: ['gemini-enhancements']
      }
    });

    this.platforms.set('deepseek', {
      id: 'deepseek',
      name: 'DeepSeek',
      urlPattern: /^https:\/\/chat\.deepseek\.com/,
      features: {
        autoPaste: true,
        autoFocus: true,
        preserveTextarea: true,
        customUI: true,
        systemPromptInjection: true
      },
      selectors: {
        inputField: 'textarea[placeholder*="Message"]',
        submitButton: 'button[class*="send"]',
        conversationArea: 'div[class*="message"]'
      },
      adaptations: {
        injectors: ['deepseek-injector'],
        styles: ['deepseek-styles'],
        scripts: ['deepseek-enhancements']
      }
    });

    this.platforms.set('civitai', {
      id: 'civitai',
      name: 'CivitAI',
      urlPattern: /^https:\/\/civitai\.com/,
      features: {
        autoPaste: true,
        tagAutocomplete: true,
        batchOperations: true,
        promptManagement: true
      },
      selectors: {
        inputField: 'textarea[name="prompt"]',
        negativePromptField: 'textarea[name="negativePrompt"]',
        generateButton: 'button[type="submit"]'
      },
      adaptations: {
        injectors: ['civitai-injector'],
        styles: ['civitai-styles'],
        scripts: ['civitai-enhancements']
      }
    });

    this.platforms.set('novelai', {
      id: 'novelai',
      name: 'NovelAI',
      urlPattern: /^https:\/\/novelai\.net/,
      features: {
        autoPaste: true,
        presetManagement: true,
        wildcardSupport: true,
        batchGeneration: true
      },
      selectors: {
        inputField: 'textarea[id="prompt"]',
        negativePromptField: 'textarea[id="negativePrompt"]',
        generateButton: 'button[class*="generate"]'
      },
      adaptations: {
        injectors: ['novelai-injector'],
        styles: ['novelai-styles'],
        scripts: ['novelai-enhancements']
      }
    });

    this.platforms.set('pixai', {
      id: 'pixai',
      name: 'PixAI',
      urlPattern: /^https:\/\/pixai\.art/,
      features: {
        autoPaste: true,
        textareaModification: true,
        promptEnhancement: true
      },
      selectors: {
        inputField: 'textarea[placeholder*="Prompt"]',
        generateButton: 'button[class*="generate"]'
      },
      adaptations: {
        injectors: ['pixai-injector'],
        styles: ['pixai-styles'],
        scripts: ['pixai-enhancements']
      }
    });

    this.platforms.set('universal', {
      id: 'universal',
      name: 'Universal',
      urlPattern: null,
      features: {
        autoPaste: true,
        basicEnhancements: true
      },
      selectors: {
        inputField: 'textarea, input[type="text"], [contenteditable="true"]',
        submitButton: 'button[type="submit"], button:contains("Send"), button:contains("Submit")'
      },
      adaptations: {
        injectors: ['universal-injector'],
        styles: ['universal-styles'],
        scripts: ['universal-enhancements']
      }
    });
  }

  async loadPlatformConfigs() {
    // Load custom platform configurations from storage
    // This would allow users to add custom platforms
    try {
      const customPlatforms = await this.getCustomPlatforms();
      for (const platform of customPlatforms) {
        this.platforms.set(platform.id, platform);
      }
    } catch (error) {
      console.warn('⚠️ Failed to load custom platform configurations:', error);
    }
  }

  async getCustomPlatforms() {
    // In a real implementation, this would load from storage
    return [];
  }

  async initializeAdapters() {
    // Initialize platform-specific adapters
    for (const [platformId, platform] of this.platforms) {
      try {
        const adapter = await this.createAdapter(platform);
        this.adapters.set(platformId, adapter);
      } catch (error) {
        console.error(`❌ Failed to initialize adapter for ${platformId}:`, error);
      }
    }
  }

  async createAdapter(platform) {
    return {
      platformId: platform.id,
      platformName: platform.name,
      
      async detect(url) {
        return platform.urlPattern ? platform.urlPattern.test(url) : false;
      },

      async inject(tab) {
        if (!platform.features.autoPaste) return;
        
        try {
          await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: [`lib/injectors/${platform.adaptations.injectors[0]}.js`]
          });
        } catch (error) {
          console.error(`❌ Failed to inject adapter for ${platform.name}:`, error);
        }
      },

      async enhanceUI(tab) {
        if (!platform.features.customUI) return;
        
        try {
          await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: (selectors, features) => {
              // Apply UI enhancements
              if (features.headerCentering) {
                const header = document.querySelector('header');
                if (header) {
                  header.style.display = 'flex';
                  header.style.justifyContent = 'center';
                  header.style.alignItems = 'center';
                }
              }

              if (features.autoFocus) {
                const inputField = document.querySelector(selectors.inputField);
                if (inputField) {
                  inputField.focus();
                }
              }

              if (features.preserveTextarea) {
                const textareas = document.querySelectorAll('textarea');
                textareas.forEach(textarea => {
                  textarea.addEventListener('input', () => {
                    localStorage.setItem(`textarea_${textarea.id || textarea.name}`, textarea.value);
                  });
                  
                  // Restore saved content
                  const saved = localStorage.getItem(`textarea_${textarea.id || textarea.name}`);
                  if (saved && !textarea.value) {
                    textarea.value = saved;
                  }
                });
              }
            },
            args: [platform.selectors, platform.features]
          });
        } catch (error) {
          console.error(`❌ Failed to enhance UI for ${platform.name}:`, error);
        }
      },

      async autoPaste(tab, prompt) {
        if (!platform.features.autoPaste) return false;
        
        try {
          const result = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: (prompt, selectors) => {
              const inputField = document.querySelector(selectors.inputField);
              if (inputField) {
                if (inputField.tagName === 'TEXTAREA' || inputField.tagName === 'INPUT') {
                  inputField.value = prompt;
                  inputField.focus();
                  inputField.dispatchEvent(new Event('input', { bubbles: true }));
                  inputField.dispatchEvent(new Event('change', { bubbles: true }));
                } else if (inputField.isContentEditable) {
                  inputField.textContent = prompt;
                  inputField.focus();
                  inputField.dispatchEvent(new Event('input', { bubbles: true }));
                }
                return true;
              }
              return false;
            },
            args: [prompt, platform.selectors]
          });
          
          return result && result[0] && result[0].result;
        } catch (error) {
          console.error(`❌ Failed to auto-paste for ${platform.name}:`, error);
          return false;
        }
      },

      async getPlatformTools() {
        const tools = [];
        
        if (platform.features.conversationContinuation) {
          tools.push({
            id: 'continue-conversation',
            title: 'Continue Conversation',
            description: 'Automatically continue the current conversation'
          });
        }
        
        if (platform.features.tagAutocomplete) {
          tools.push({
            id: 'tag-autocomplete',
            title: 'Tag Autocomplete',
            description: 'Enable tag autocomplete functionality'
          });
        }
        
        if (platform.features.batchOperations) {
          tools.push({
            id: 'batch-operations',
            title: 'Batch Operations',
            description: 'Perform batch operations on prompts'
          });
        }
        
        if (platform.features.systemPromptInjection) {
          tools.push({
            id: 'system-prompt-inject',
            title: 'System Prompt Injector',
            description: 'Inject custom system prompts'
          });
        }
        
        return tools;
      },

      async executeTool(toolId, tab) {
        try {
          switch (toolId) {
            case 'continue-conversation':
              return await this.continueConversation(tab);
            case 'tag-autocomplete':
              return await this.enableTagAutocomplete(tab);
            case 'batch-operations':
              return await this.enableBatchOperations(tab);
            case 'system-prompt-inject':
              return await this.injectSystemPrompt(tab);
            default:
              return false;
          }
        } catch (error) {
          console.error(`❌ Failed to execute tool ${toolId} for ${platform.name}:`, error);
          return false;
        }
      },

      async continueConversation(tab) {
        // Implement conversation continuation logic
        return true;
      },

      async enableTagAutocomplete(tab) {
        // Implement tag autocomplete functionality
        return true;
      },

      async enableBatchOperations(tab) {
        // Implement batch operations functionality
        return true;
      },

      async injectSystemPrompt(tab) {
        // Implement system prompt injection
        return true;
      }
    };
  }

  async detectPlatform(url = null) {
    if (!url) {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      url = activeTab?.url;
    }
    
    if (!url) return null;
    
    for (const [platformId, platform] of this.platforms) {
      if (platform.urlPattern && platform.urlPattern.test(url)) {
        this.currentPlatform = platformId;
        return platform;
      }
    }
    
    // Default to universal
    this.currentPlatform = 'universal';
    return this.platforms.get('universal');
  }

  async getCurrentPlatform() {
    if (!this.currentPlatform) {
      await this.detectPlatform();
    }
    return this.platforms.get(this.currentPlatform);
  }

  async getAdapter(platformId) {
    return this.adapters.get(platformId);
  }

  async getPlatformTools(platformId) {
    const adapter = this.adapters.get(platformId);
    if (adapter) {
      return await adapter.getPlatformTools();
    }
    return [];
  }

  async adaptToPlatform(tab) {
    const platform = await this.detectPlatform(tab.url);
    if (!platform) return false;
    
    const adapter = this.adapters.get(platform.id);
    if (!adapter) return false;
    
    try {
      // Inject platform-specific scripts
      await adapter.inject(tab);
      
      // Apply UI enhancements
      await adapter.enhanceUI(tab);
      
      return true;
    } catch (error) {
      console.error(`❌ Failed to adapt to platform ${platform.name}:`, error);
      return false;
    }
  }

  async autoPasteToPlatform(tab, prompt) {
    const platform = await this.detectPlatform(tab.url);
    if (!platform) return false;
    
    const adapter = this.adapters.get(platform.id);
    if (!adapter) return false;
    
    return await adapter.autoPaste(tab, prompt);
  }

  async executePlatformTool(toolId, tab) {
    const platform = await this.detectPlatform(tab.url);
    if (!platform) return false;
    
    const adapter = this.adapters.get(platform.id);
    if (!adapter) return false;
    
    return await adapter.executeTool(toolId, tab);
  }

  // Platform-specific utilities
  async getPlatformFeatures(platformId) {
    const platform = this.platforms.get(platformId);
    return platform ? platform.features : {};
  }

  async getPlatformSelectors(platformId) {
    const platform = this.platforms.get(platformId);
    return platform ? platform.selectors : {};
  }

  async isPlatformSupported(url) {
    for (const platform of this.platforms.values()) {
      if (platform.urlPattern && platform.urlPattern.test(url)) {
        return true;
      }
    }
    return false;
  }

  async getAllPlatforms() {
    return Array.from(this.platforms.values());
  }

  async addCustomPlatform(platformConfig) {
    const platform = {
      id: platformConfig.id,
      name: platformConfig.name,
      urlPattern: new RegExp(platformConfig.urlPattern),
      features: platformConfig.features || {},
      selectors: platformConfig.selectors || {},
      adaptations: platformConfig.adaptations || {}
    };
    
    this.platforms.set(platformConfig.id, platform);
    
    // Create adapter for the new platform
    const adapter = await this.createAdapter(platform);
    this.adapters.set(platformConfig.id, adapter);
    
    // Save custom platform configuration
    await this.saveCustomPlatform(platformConfig);
    
    return platform;
  }

  async saveCustomPlatform(platformConfig) {
    // In a real implementation, this would save to storage
    console.log('💾 Saving custom platform configuration:', platformConfig);
  }

  async removeCustomPlatform(platformId) {
    this.platforms.delete(platformId);
    this.adapters.delete(platformId);
    
    // Remove from storage
    await this.deleteCustomPlatform(platformId);
  }

  async deleteCustomPlatform(platformId) {
    // In a real implementation, this would remove from storage
    console.log('🗑️ Removing custom platform configuration:', platformId);
  }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PlatformAdapters;
} else if (typeof window !== 'undefined') {
  window.PlatformAdapters = PlatformAdapters;
}