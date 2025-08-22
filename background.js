// AI Prompt Master Pro - Background Service Worker
// Ultimate Firefox Extension with Advanced Features

// Import libraries
importScripts('lib/storage-manager.js');
importScripts('lib/ai-integration.js');
importScripts('lib/platform-adapters.js');
importScripts('lib/automation-engine.js');

class BackgroundService {
  constructor() {
    this.storage = new StorageManager();
    this.aiIntegration = new AIIntegration();
    this.platformAdapters = new PlatformAdapters();
    this.automationEngine = new AutomationEngine();
    this.contextMenuManager = new ContextMenuManager();
    this.init();
  }

  async init() {
    try {
      console.log('🚀 AI Prompt Master Pro - Background Service Starting...');
      
      // Initialize storage
      await this.storage.initialize();
      
      // Load default data if needed
      await this.loadDefaultData();
      
      // Setup context menus
      await this.setupContextMenus();
      
      // Setup message listeners
      this.setupMessageListeners();
      
      // Setup command listeners
      this.setupCommandListeners();
      
      // Setup platform detection
      await this.setupPlatformDetection();
      
      // Initialize automation engine
      await this.automationEngine.initialize();
      
      // Start periodic tasks
      this.startPeriodicTasks();
      
      console.log('✅ AI Prompt Master Pro - Background Service Ready');
    } catch (error) {
      console.error('❌ Background Service initialization failed:', error);
    }
  }

  async loadDefaultData() {
    try {
      const hasData = await this.storage.hasData();
      if (!hasData) {
        console.log('📦 Loading default prompt library...');
        const defaultData = await this.fetchDefaultData();
        await this.storage.importData(defaultData);
        console.log('✅ Default data loaded successfully');
      }
    } catch (error) {
      console.error('❌ Failed to load default data:', error);
    }
  }

  async fetchDefaultData() {
    // Default comprehensive prompt library
    return {
      folders: [
        {
          id: 'folder_general',
          name: 'General AI',
          description: 'General purpose AI prompts',
          color: '#4A90E2',
          icon: '🤖',
          prompts: [
            {
              id: 'prompt_general_assistant',
              title: 'General AI Assistant',
              content: `You are a helpful AI assistant. Please help me with the following task:

{task}

Please provide a comprehensive, well-structured response that addresses all aspects of the request.`,
              description: 'General purpose assistant prompt',
              tags: ['general', 'assistant', 'help'],
              variables: [
                { name: 'task', type: 'text', default: '', required: true }
              ],
              platform: 'universal',
              metadata: {
                created: new Date().toISOString(),
                usageCount: 0,
                effectiveness: 0.8,
                version: 1
              }
            }
          ],
          metadata: {
            created: new Date().toISOString(),
            promptCount: 1
          }
        },
        {
          id: 'folder_programming',
          name: 'Programming & Development',
          description: 'Programming and development prompts',
          color: '#28A745',
          icon: '💻',
          prompts: [
            {
              id: 'prompt_code_review',
              title: 'Code Review Assistant',
              content: `You are an expert code reviewer. Please review the following code:

\`\`\`{language}
{code}
\`\`\`

Please analyze this code for:
1. Code quality and best practices
2. Potential bugs and security issues
3. Performance optimizations
4. Readability and maintainability
5. Suggest improvements with specific examples`,
              description: 'Professional code review prompt',
              tags: ['programming', 'code-review', 'quality'],
              variables: [
                { name: 'language', type: 'text', default: 'javascript', required: true },
                { name: 'code', type: 'text', default: '', required: true }
              ],
              platform: 'universal',
              metadata: {
                created: new Date().toISOString(),
                usageCount: 0,
                effectiveness: 0.9,
                version: 1
              }
            },
            {
              id: 'prompt_algorithm_design',
              title: 'Algorithm Designer',
              content: `You are an expert algorithm designer. Please help design an algorithm for the following problem:

**Problem Statement:**
{problem}

**Constraints:**
{constraints}

**Requirements:**
{requirements}

Please provide:
1. Problem analysis and approach
2. Algorithm design with time/space complexity
3. Step-by-step implementation
4. Example usage and test cases
5. Alternative approaches and trade-offs`,
              description: 'Advanced algorithm design prompt',
              tags: ['programming', 'algorithms', 'design'],
              variables: [
                { name: 'problem', type: 'text', default: '', required: true },
                { name: 'constraints', type: 'text', default: '', required: false },
                { name: 'requirements', type: 'text', default: '', required: false }
              ],
              platform: 'universal',
              metadata: {
                created: new Date().toISOString(),
                usageCount: 0,
                effectiveness: 0.9,
                version: 1
              }
            }
          ],
          metadata: {
            created: new Date().toISOString(),
            promptCount: 2
          }
        },
        {
          id: 'folder_writing',
          name: 'Writing & Content Creation',
          description: 'Writing and content creation prompts',
          color: '#E91E63',
          icon: '✍️',
          prompts: [
            {
              id: 'prompt_content_writer',
              title: 'Professional Content Writer',
              content: `You are a professional content writer specializing in {content_type}. Please create content about:

**Topic:** {topic}
**Target Audience:** {audience}
**Tone:** {tone}
**Length:** {length} words
**Key Points:** {key_points}

Please create engaging, well-structured content that:
1. Grabs attention with a strong opening
2. Provides valuable information and insights
3. Maintains consistent tone and style
4. Includes a clear call-to-action if appropriate
5. Is optimized for the target audience`,
              description: 'Professional content writing prompt',
              tags: ['writing', 'content', 'creation'],
              variables: [
                { name: 'content_type', type: 'select', default: 'blog posts', options: ['blog posts', 'articles', 'social media', 'marketing copy', 'technical documentation'], required: true },
                { name: 'topic', type: 'text', default: '', required: true },
                { name: 'audience', type: 'text', default: 'general audience', required: false },
                { name: 'tone', type: 'select', default: 'professional', options: ['professional', 'casual', 'formal', 'friendly', 'humorous'], required: false },
                { name: 'length', type: 'number', default: 500, required: false },
                { name: 'key_points', type: 'text', default: '', required: false }
              ],
              platform: 'universal',
              metadata: {
                created: new Date().toISOString(),
                usageCount: 0,
                effectiveness: 0.85,
                version: 1
              }
            }
          ],
          metadata: {
            created: new Date().toISOString(),
            promptCount: 1
          }
        }
      ],
      settings: {
        theme: 'dark',
        autoSave: true,
        autoPaste: true,
        floatingIcon: true,
        notifications: true,
        analytics: false,
        cloudSync: false,
        platformOptimizations: true,
        aiOptimization: true,
        language: 'en'
      },
      version: '2.0.0'
    };
  }

  async setupContextMenus() {
    try {
      // Clear existing menus
      await chrome.contextMenus.removeAll();

      // Get folders and prompts
      const folders = await this.storage.getFolders();
      
      // Create main menu
      chrome.contextMenus.create({
        id: 'ai-prompt-master-main',
        title: '🤖 AI Prompt Master Pro',
        contexts: ['selection', 'editable']
      });

      // Add folder submenus
      for (const folder of folders) {
        const folderId = `folder-${folder.id}`;
        chrome.contextMenus.create({
          id: folderId,
          title: `${folder.icon} ${folder.name}`,
          parentId: 'ai-prompt-master-main',
          contexts: ['selection', 'editable']
        });

        // Add prompts to folder
        for (const prompt of folder.prompts) {
          chrome.contextMenus.create({
            id: `prompt-${prompt.id}`,
            title: prompt.title,
            parentId: folderId,
            contexts: ['selection', 'editable']
          });
        }
      }

      // Add separator
      chrome.contextMenus.create({
        id: 'separator-1',
        type: 'separator',
        parentId: 'ai-prompt-master-main',
        contexts: ['selection', 'editable']
      });

      // Add utility actions
      chrome.contextMenus.create({
        id: 'save-selection',
        title: '💾 Save Selection as Prompt...',
        parentId: 'ai-prompt-master-main',
        contexts: ['selection']
      });

      chrome.contextMenus.create({
        id: 'optimize-selection',
        title: '🧠 Optimize Selection with AI',
        parentId: 'ai-prompt-master-main',
        contexts: ['selection']
      });

      chrome.contextMenus.create({
        id: 'quick-paste',
        title: '📋 Quick Paste Last Used',
        parentId: 'ai-prompt-master-main',
        contexts: ['editable']
      });

      // Add platform-specific menu
      const currentPlatform = await this.platformAdapters.detectPlatform();
      if (currentPlatform) {
        chrome.contextMenus.create({
          id: 'separator-2',
          type: 'separator',
          parentId: 'ai-prompt-master-main',
          contexts: ['selection', 'editable']
        });

        chrome.contextMenus.create({
          id: 'platform-tools',
          title: `🔧 ${currentPlatform.name} Tools`,
          parentId: 'ai-prompt-master-main',
          contexts: ['selection', 'editable']
        });

        // Add platform-specific tools
        const platformTools = await this.platformAdapters.getPlatformTools(currentPlatform.id);
        for (const tool of platformTools) {
          chrome.contextMenus.create({
            id: `tool-${tool.id}`,
            title: tool.title,
            parentId: 'platform-tools',
            contexts: ['selection', 'editable']
          });
        }
      }

      console.log('✅ Context menus setup complete');
    } catch (error) {
      console.error('❌ Failed to setup context menus:', error);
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
      console.log('📨 Received message:', message.action);

      switch (message.action) {
        case 'ping':
          sendResponse({ success: true, message: 'pong', timestamp: Date.now() });
          break;

        case 'getFolders':
          const folders = await this.storage.getFolders();
          sendResponse({ success: true, folders });
          break;

        case 'createFolder':
          const newFolder = await this.storage.createFolder(message.data);
          await this.setupContextMenus();
          sendResponse({ success: true, folder: newFolder });
          break;

        case 'updateFolder':
          const updatedFolder = await this.storage.updateFolder(message.data);
          await this.setupContextMenus();
          sendResponse({ success: true, folder: updatedFolder });
          break;

        case 'deleteFolder':
          await this.storage.deleteFolder(message.id);
          await this.setupContextMenus();
          sendResponse({ success: true });
          break;

        case 'createPrompt':
          const newPrompt = await this.storage.createPrompt(message.data);
          await this.setupContextMenus();
          sendResponse({ success: true, prompt: newPrompt });
          break;

        case 'updatePrompt':
          const updatedPrompt = await this.storage.updatePrompt(message.data);
          await this.setupContextMenus();
          sendResponse({ success: true, prompt: updatedPrompt });
          break;

        case 'deletePrompt':
          await this.storage.deletePrompt(message.id);
          await this.setupContextMenus();
          sendResponse({ success: true });
          break;

        case 'searchPrompts':
          const searchResults = await this.storage.searchPrompts(message.query);
          sendResponse({ success: true, results: searchResults });
          break;

        case 'optimizePrompt':
          const optimizedPrompt = await this.aiIntegration.optimizePrompt(message.prompt);
          sendResponse({ success: true, prompt: optimizedPrompt });
          break;

        case 'generatePrompt':
          const generatedPrompt = await this.aiIntegration.generatePrompt(message.description);
          sendResponse({ success: true, prompt: generatedPrompt });
          break;

        case 'getSettings':
          const settings = await this.storage.getSettings();
          sendResponse({ success: true, settings });
          break;

        case 'updateSettings':
          await this.storage.updateSettings(message.settings);
          sendResponse({ success: true });
          break;

        case 'exportData':
          const exportData = await this.storage.exportData();
          sendResponse({ success: true, data: exportData });
          break;

        case 'importData':
          await this.storage.importData(message.data);
          await this.setupContextMenus();
          sendResponse({ success: true });
          break;

        case 'getPlatformInfo':
          const platformInfo = await this.platformAdapters.detectPlatform();
          sendResponse({ success: true, platform: platformInfo });
          break;

        case 'executeAutomation':
          const automationResult = await this.automationEngine.execute(message.task);
          sendResponse({ success: true, result: automationResult });
          break;

        case 'getAnalytics':
          const analytics = await this.storage.getAnalytics();
          sendResponse({ success: true, analytics });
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

  setupCommandListeners() {
    chrome.commands.onCommand.addListener(async (command) => {
      try {
        console.log('⌨️ Command executed:', command);

        switch (command) {
          case 'open-popup':
            await chrome.action.openPopup();
            break;

          case 'quick-paste':
            await this.handleQuickPaste();
            break;

          case 'save-prompt':
            await this.handleSavePrompt();
            break;
        }
      } catch (error) {
        console.error('❌ Error handling command:', error);
      }
    });
  }

  async handleQuickPaste() {
    try {
      const lastUsedPrompt = await this.storage.getLastUsedPrompt();
      if (lastUsedPrompt) {
        const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
        if (activeTab) {
          await chrome.scripting.executeScript({
            target: { tabId: activeTab.id },
            func: (promptText) => {
              const activeElement = document.activeElement;
              if (activeElement && (activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA' || activeElement.isContentEditable)) {
                const start = activeElement.selectionStart;
                const end = activeElement.selectionEnd;
                const text = activeElement.value;
                activeElement.value = text.substring(0, start) + promptText + text.substring(end);
                activeElement.selectionStart = activeElement.selectionEnd = start + promptText.length;
                activeElement.focus();
                
                // Trigger input event
                const event = new Event('input', { bubbles: true });
                activeElement.dispatchEvent(event);
              }
            },
            args: [lastUsedPrompt.content]
          });
          
          this.showNotification('Prompt pasted successfully!', 'success');
        }
      } else {
        this.showNotification('No recently used prompt found', 'info');
      }
    } catch (error) {
      console.error('❌ Error in quick paste:', error);
      this.showNotification('Failed to paste prompt', 'error');
    }
  }

  async handleSavePrompt() {
    try {
      const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (activeTab) {
        const results = await chrome.scripting.executeScript({
          target: { tabId: activeTab.id },
          func: () => {
            const selection = window.getSelection();
            return selection ? selection.toString().trim() : '';
          }
        });

        const selectedText = results && results[0] ? results[0].result : '';
        if (selectedText) {
          await chrome.storage.local.set({
            pendingPromptText: selectedText,
            pendingPromptSource: 'command'
          });
          
          await chrome.action.openPopup();
          this.showNotification('Selection saved! Choose a folder to save as prompt.', 'success');
        } else {
          this.showNotification('No text selected. Please select text first.', 'info');
        }
      }
    } catch (error) {
      console.error('❌ Error in save prompt:', error);
      this.showNotification('Failed to save selection', 'error');
    }
  }

  async setupPlatformDetection() {
    try {
      await this.platformAdapters.initialize();
      console.log('✅ Platform detection initialized');
    } catch (error) {
      console.error('❌ Failed to setup platform detection:', error);
    }
  }

  startPeriodicTasks() {
    // Auto-save drafts every 30 seconds
    setInterval(async () => {
      try {
        await this.automationEngine.autoSaveDrafts();
      } catch (error) {
        console.error('❌ Error in auto-save:', error);
      }
    }, 30000);

    // Cleanup old data every hour
    setInterval(async () => {
      try {
        await this.storage.cleanupOldData();
      } catch (error) {
        console.error('❌ Error in cleanup:', error);
      }
    }, 3600000);

    // Sync analytics every 6 hours
    setInterval(async () => {
      try {
        await this.storage.syncAnalytics();
      } catch (error) {
        console.error('❌ Error in analytics sync:', error);
      }
    }, 21600000);
  }

  showNotification(message, type = 'info') {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: '/assets/icons/icon48.png',
      title: 'AI Prompt Master Pro',
      message: message
    });
  }
}

// Context Menu Manager
class ContextMenuManager {
  async rebuild() {
    // This will be called when folders or prompts change
    // The main service will handle the actual rebuilding
  }
}

// Initialize the background service
const backgroundService = new BackgroundService();

// Handle installation
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log('🔧 AI Prompt Master Pro - Extension installed/updated');
  
  if (details.reason === 'install') {
    // Show welcome page
    chrome.tabs.create({
      url: chrome.runtime.getURL('popup/welcome.html')
    });
  }
  
  // Rebuild context menus
  await backgroundService.setupContextMenus();
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  try {
    const menuItemId = info.menuItemId;
    
    if (menuItemId === 'save-selection') {
      // Handle save selection
      const selectedText = info.selectionText;
      if (selectedText) {
        await chrome.storage.local.set({
          pendingPromptText: selectedText,
          pendingPromptSource: 'context-menu'
        });
        await chrome.action.openPopup();
      }
    } else if (menuItemId === 'optimize-selection') {
      // Handle AI optimization
      const selectedText = info.selectionText;
      if (selectedText) {
        const optimized = await backgroundService.aiIntegration.optimizeText(selectedText);
        // Copy to clipboard
        await navigator.clipboard.writeText(optimized);
        backgroundService.showNotification('Text optimized and copied to clipboard!', 'success');
      }
    } else if (menuItemId === 'quick-paste') {
      // Handle quick paste
      await backgroundService.handleQuickPaste();
    } else if (menuItemId.startsWith('prompt-')) {
      // Handle prompt click
      const promptId = menuItemId.replace('prompt-', '');
      const prompt = await backgroundService.storage.getPrompt(promptId);
      if (prompt) {
        // Process variables and copy to clipboard
        const processedPrompt = await backgroundService.automationEngine.processVariables(prompt);
        await navigator.clipboard.writeText(processedPrompt);
        backgroundService.showNotification(`"${prompt.title}" copied to clipboard!`, 'success');
        
        // Update usage stats
        await backgroundService.storage.updatePromptUsage(promptId);
      }
    } else if (menuItemId.startsWith('tool-')) {
      // Handle platform tool click
      const toolId = menuItemId.replace('tool-', '');
      await backgroundService.automationEngine.executePlatformTool(toolId, tab);
    }
  } catch (error) {
    console.error('❌ Error handling context menu click:', error);
    backgroundService.showNotification('An error occurred', 'error');
  }
});

console.log('🚀 AI Prompt Master Pro - Background Service Loaded');