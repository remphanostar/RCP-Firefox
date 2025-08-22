// AI Prompt Master Pro - Automation Engine Module
// Handles automation features like auto-save, variable processing, and batch operations

class AutomationEngine {
  constructor() {
    this.drafts = new Map();
    this.variables = new Map();
    this.scheduledTasks = new Map();
    this.isInitialized = false;
  }

  async initialize() {
    console.log('⚙️ Initializing automation engine...');
    
    // Load saved drafts
    await this.loadDrafts();
    
    // Load variable definitions
    await this.loadVariables();
    
    // Load scheduled tasks
    await this.loadScheduledTasks();
    
    // Setup event listeners
    this.setupEventListeners();
    
    this.isInitialized = true;
    console.log('✅ Automation engine initialized successfully');
  }

  async loadDrafts() {
    try {
      // In a real implementation, this would load from storage
      const savedDrafts = localStorage.getItem('aiPromptMasterDrafts');
      if (savedDrafts) {
        const drafts = JSON.parse(savedDrafts);
        this.drafts = new Map(Object.entries(drafts));
      }
    } catch (error) {
      console.error('❌ Failed to load drafts:', error);
    }
  }

  async loadVariables() {
    try {
      // Load global variable definitions
      const savedVariables = localStorage.getItem('aiPromptMasterVariables');
      if (savedVariables) {
        const variables = JSON.parse(savedVariables);
        this.variables = new Map(Object.entries(variables));
      }
    } catch (error) {
      console.error('❌ Failed to load variables:', error);
    }
  }

  async loadScheduledTasks() {
    try {
      const savedTasks = localStorage.getItem('aiPromptMasterScheduledTasks');
      if (savedTasks) {
        const tasks = JSON.parse(savedTasks);
        this.scheduledTasks = new Map(Object.entries(tasks));
      }
    } catch (error) {
      console.error('❌ Failed to load scheduled tasks:', error);
    }
  }

  setupEventListeners() {
    // Listen for tab updates to auto-save drafts
    chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
      if (changeInfo.status === 'complete' && tab.url) {
        this.handleTabUpdate(tabId, tab);
      }
    });

    // Listen for tab removal to clean up drafts
    chrome.tabs.onRemoved.addListener((tabId) => {
      this.cleanupTabDrafts(tabId);
    });
  }

  async handleTabUpdate(tabId, tab) {
    try {
      // Check if this is a supported platform
      const platform = await this.detectPlatform(tab.url);
      if (platform && platform.features.autoPaste) {
        // Initialize auto-save for this tab
        await this.initializeTabAutoSave(tabId, tab);
      }
    } catch (error) {
      console.error('❌ Failed to handle tab update:', error);
    }
  }

  async detectPlatform(url) {
    // Simple platform detection - in a real implementation, this would use the platform adapters
    const platforms = {
      'chat.openai.com': 'chatgpt',
      'claude.ai': 'claude',
      'gemini.google.com': 'gemini',
      'chat.deepseek.com': 'deepseek',
      'civitai.com': 'civitai',
      'novelai.net': 'novelai',
      'pixai.art': 'pixai'
    };

    for (const [domain, platformId] of Object.entries(platforms)) {
      if (url.includes(domain)) {
        return { id: platformId, features: { autoPaste: true } };
      }
    }
    
    return null;
  }

  async initializeTabAutoSave(tabId, tab) {
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tabId },
        func: () => {
          // Auto-save functionality for text areas
          const textareas = document.querySelectorAll('textarea');
          const inputs = document.querySelectorAll('input[type="text"]');
          const contentEditables = document.querySelectorAll('[contenteditable="true"]');
          
          const allFields = [...textareas, ...inputs, ...contentEditables];
          
          allFields.forEach(field => {
            const fieldId = field.id || field.name || field.className || 'unknown';
            const storageKey = `autosave_${window.location.hostname}_${fieldId}`;
            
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
              
              // Send message to background script
              chrome.runtime.sendMessage({
                action: 'autosave',
                tabId: tabId,
                fieldId: fieldId,
                content: content,
                timestamp: Date.now()
              });
            });
          });
        }
      });
    } catch (error) {
      console.error('❌ Failed to initialize tab auto-save:', error);
    }
  }

  async cleanupTabDrafts(tabId) {
    // Clean up drafts associated with this tab
    for (const [draftId, draft] of this.drafts.entries()) {
      if (draft.tabId === tabId) {
        this.drafts.delete(draftId);
      }
    }
    await this.saveDrafts();
  }

  // Draft management
  async saveDraft(draftData) {
    const draft = {
      id: draftData.id || this.generateId(),
      title: draftData.title || 'Untitled Draft',
      content: draftData.content || '',
      tabId: draftData.tabId,
      url: draftData.url,
      timestamp: Date.now(),
      metadata: draftData.metadata || {}
    };

    this.drafts.set(draft.id, draft);
    await this.saveDrafts();
    
    return draft;
  }

  async getDrafts() {
    return Array.from(this.drafts.values());
  }

  async getDraft(draftId) {
    return this.drafts.get(draftId);
  }

  async deleteDraft(draftId) {
    this.drafts.delete(draftId);
    await this.saveDrafts();
  }

  async saveDrafts() {
    try {
      const draftsObject = Object.fromEntries(this.drafts);
      localStorage.setItem('aiPromptMasterDrafts', JSON.stringify(draftsObject));
    } catch (error) {
      console.error('❌ Failed to save drafts:', error);
    }
  }

  // Variable processing
  async processVariables(prompt, context = {}) {
    let processedContent = prompt.content;
    
    // Process built-in variables
    processedContent = await this.processBuiltInVariables(processedContent, context);
    
    // Process user-defined variables
    processedContent = await this.processUserVariables(processedContent, prompt.variables, context);
    
    // Process conditional variables
    processedContent = await this.processConditionalVariables(processedContent, context);
    
    return processedContent;
  }

  async processBuiltInVariables(content, context) {
    const variables = {
      '{{date}}': new Date().toLocaleDateString(),
      '{{time}}': new Date().toLocaleTimeString(),
      '{{datetime}}': new Date().toLocaleString(),
      '{{timestamp}}': Date.now().toString(),
      '{{random}}': Math.random().toString(36).substr(2, 9),
      '{{uuid}}': this.generateUUID(),
      '{{url}}': context.url || window.location.href,
      '{{title}}': context.title || document.title,
      '{{selection}}': context.selection || '',
      '{{clipboard}}': context.clipboard || ''
    };

    let processedContent = content;
    
    for (const [variable, value] of Object.entries(variables)) {
      processedContent = processedContent.replace(new RegExp(variable, 'g'), value);
    }
    
    return processedContent;
  }

  async processUserVariables(content, promptVariables, context) {
    if (!promptVariables) return content;
    
    let processedContent = content;
    
    for (const variable of promptVariables) {
      const variablePattern = `{{${variable.name}}}`;
      let value = variable.default || '';
      
      // Try to get value from context
      if (context[variable.name] !== undefined) {
        value = context[variable.name];
      }
      
      // If variable is required and no value found, prompt user
      if (variable.required && !value) {
        value = await this.promptUserForVariable(variable);
      }
      
      processedContent = processedContent.replace(new RegExp(variablePattern, 'g'), value);
    }
    
    return processedContent;
  }

  async processConditionalVariables(content, context) {
    // Process conditional blocks like {{#if condition}}...{{/if}}
    const conditionalRegex = /\{\{#if\s+([^}]+)\}\}([\s\S]*?)\{\{\/if\}\}/g;
    
    let processedContent = content;
    let match;
    
    while ((match = conditionalRegex.exec(content)) !== null) {
      const [fullMatch, condition, innerContent] = match;
      const conditionResult = this.evaluateCondition(condition, context);
      
      if (conditionResult) {
        processedContent = processedContent.replace(fullMatch, innerContent);
      } else {
        processedContent = processedContent.replace(fullMatch, '');
      }
    }
    
    return processedContent;
  }

  evaluateCondition(condition, context) {
    try {
      // Simple condition evaluation
      const parts = condition.split(' ');
      const variable = parts[0];
      const operator = parts[1];
      const value = parts[2];
      
      const contextValue = context[variable];
      
      switch (operator) {
        case '==':
          return contextValue == value;
        case '!=':
          return contextValue != value;
        case '>':
          return contextValue > value;
        case '<':
          return contextValue < value;
        case '>=':
          return contextValue >= value;
        case '<=':
          return contextValue <= value;
        case 'exists':
          return contextValue !== undefined;
        default:
          return false;
      }
    } catch (error) {
      console.error('❌ Failed to evaluate condition:', error);
      return false;
    }
  }

  async promptUserForVariable(variable) {
    // In a real implementation, this would show a modal or popup
    return prompt(`Enter value for ${variable.name}:`, variable.default || '');
  }

  // Batch operations
  async executeBatchOperation(operation) {
    switch (operation.type) {
      case 'create_prompts':
        return await this.batchCreatePrompts(operation.data);
      case 'update_prompts':
        return await this.batchUpdatePrompts(operation.data);
      case 'delete_prompts':
        return await this.batchDeletePrompts(operation.data);
      case 'export_prompts':
        return await this.batchExportPrompts(operation.data);
      case 'import_prompts':
        return await this.batchImportPrompts(operation.data);
      default:
        throw new Error(`Unknown batch operation: ${operation.type}`);
    }
  }

  async batchCreatePrompts(data) {
    const results = [];
    
    for (const promptData of data.prompts) {
      try {
        const prompt = await this.createPrompt(promptData);
        results.push({ success: true, prompt });
      } catch (error) {
        results.push({ success: false, error: error.message });
      }
    }
    
    return results;
  }

  async batchUpdatePrompts(data) {
    const results = [];
    
    for (const updateData of data.updates) {
      try {
        const prompt = await this.updatePrompt(updateData.id, updateData.changes);
        results.push({ success: true, prompt });
      } catch (error) {
        results.push({ success: false, error: error.message });
      }
    }
    
    return results;
  }

  async batchDeletePrompts(data) {
    const results = [];
    
    for (const promptId of data.promptIds) {
      try {
        await this.deletePrompt(promptId);
        results.push({ success: true, promptId });
      } catch (error) {
        results.push({ success: false, error: error.message, promptId });
      }
    }
    
    return results;
  }

  async batchExportPrompts(data) {
    // Export prompts to various formats
    const prompts = await this.getPrompts(data.folderId);
    
    switch (data.format) {
      case 'json':
        return JSON.stringify(prompts, null, 2);
      case 'csv':
        return this.convertToCSV(prompts);
      case 'markdown':
        return this.convertToMarkdown(prompts);
      default:
        throw new Error(`Unsupported export format: ${data.format}`);
    }
  }

  async batchImportPrompts(data) {
    const results = [];
    
    switch (data.format) {
      case 'json':
        const jsonData = JSON.parse(data.content);
        for (const promptData of jsonData) {
          try {
            const prompt = await this.createPrompt(promptData);
            results.push({ success: true, prompt });
          } catch (error) {
            results.push({ success: false, error: error.message });
          }
        }
        break;
        
      case 'csv':
        const csvData = this.parseCSV(data.content);
        for (const rowData of csvData) {
          try {
            const prompt = await this.createPrompt(rowData);
            results.push({ success: true, prompt });
          } catch (error) {
            results.push({ success: false, error: error.message });
          }
        }
        break;
        
      default:
        throw new Error(`Unsupported import format: ${data.format}`);
    }
    
    return results;
  }

  // Scheduled tasks
  async scheduleTask(task) {
    const taskId = this.generateId();
    const scheduledTask = {
      id: taskId,
      type: task.type,
      data: task.data,
      scheduledTime: task.scheduledTime,
      recurring: task.recurring || false,
      interval: task.interval || null,
      status: 'scheduled',
      createdAt: Date.now()
    };
    
    this.scheduledTasks.set(taskId, scheduledTask);
    await this.saveScheduledTasks();
    
    // Schedule the task
    this.scheduleTaskExecution(scheduledTask);
    
    return taskId;
  }

  async scheduleTaskExecution(task) {
    const delay = task.scheduledTime - Date.now();
    
    if (delay > 0) {
      setTimeout(() => {
        this.executeScheduledTask(task);
      }, delay);
    } else {
      // Execute immediately if scheduled time is in the past
      this.executeScheduledTask(task);
    }
  }

  async executeScheduledTask(task) {
    try {
      switch (task.type) {
        case 'auto_save':
          await this.autoSaveDrafts();
          break;
        case 'cleanup':
          await this.cleanupOldData();
          break;
        case 'backup':
          await this.createBackup();
          break;
        case 'sync':
          await this.syncData();
          break;
        default:
          console.warn(`❓ Unknown task type: ${task.type}`);
      }
      
      task.status = 'completed';
      task.completedAt = Date.now();
      
      // Reschedule if recurring
      if (task.recurring && task.interval) {
        task.scheduledTime = Date.now() + task.interval;
        task.status = 'scheduled';
        this.scheduleTaskExecution(task);
      }
      
      await this.saveScheduledTasks();
    } catch (error) {
      console.error(`❌ Failed to execute scheduled task ${task.id}:`, error);
      task.status = 'failed';
      task.error = error.message;
      await this.saveScheduledTasks();
    }
  }

  async autoSaveDrafts() {
    // Auto-save all current drafts
    const drafts = await this.getDrafts();
    for (const draft of drafts) {
      if (draft.content) {
        await this.saveDraft(draft);
      }
    }
  }

  async cleanupOldData() {
    // Clean up old drafts and completed tasks
    const cutoffTime = Date.now() - (7 * 24 * 60 * 60 * 1000); // 7 days ago
    
    for (const [draftId, draft] of this.drafts.entries()) {
      if (draft.timestamp < cutoffTime) {
        this.drafts.delete(draftId);
      }
    }
    
    for (const [taskId, task] of this.scheduledTasks.entries()) {
      if (task.status === 'completed' && task.completedAt < cutoffTime) {
        this.scheduledTasks.delete(taskId);
      }
    }
    
    await this.saveDrafts();
    await this.saveScheduledTasks();
  }

  async createBackup() {
    // Create backup of all data
    const backup = {
      drafts: Object.fromEntries(this.drafts),
      variables: Object.fromEntries(this.variables),
      tasks: Object.fromEntries(this.scheduledTasks),
      timestamp: Date.now()
    };
    
    const backupData = JSON.stringify(backup);
    const blob = new Blob([backupData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Download backup file
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-prompt-master-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
  }

  async syncData() {
    // Sync data with cloud storage (if configured)
    console.log('🔄 Syncing data with cloud...');
    // Implementation would depend on cloud service
  }

  async saveScheduledTasks() {
    try {
      const tasksObject = Object.fromEntries(this.scheduledTasks);
      localStorage.setItem('aiPromptMasterScheduledTasks', JSON.stringify(tasksObject));
    } catch (error) {
      console.error('❌ Failed to save scheduled tasks:', error);
    }
  }

  // Utility methods
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
  }

  generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c == 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  convertToCSV(prompts) {
    const headers = ['ID', 'Title', 'Content', 'Tags', 'Platform', 'Created'];
    const rows = prompts.map(prompt => [
      prompt.id,
      prompt.title,
      prompt.content.replace(/"/g, '""'),
      prompt.tags.join(';'),
      prompt.platform,
      prompt.metadata.created
    ]);
    
    return [headers, ...rows]
      .map(row => row.map(cell => `"${cell}"`).join(','))
      .join('\n');
  }

  convertToMarkdown(prompts) {
    let markdown = '# AI Prompts Export\n\n';
    
    for (const prompt of prompts) {
      markdown += `## ${prompt.title}\n\n`;
      markdown += `**ID:** ${prompt.id}\n\n`;
      markdown += `**Platform:** ${prompt.platform}\n\n`;
      markdown += `**Tags:** ${prompt.tags.join(', ')}\n\n`;
      markdown += `**Created:** ${prompt.metadata.created}\n\n`;
      markdown += `### Content\n\n`;
      markdown += `\`\`\`\n${prompt.content}\n\`\`\`\n\n`;
      markdown += '---\n\n';
    }
    
    return markdown;
  }

  parseCSV(csvContent) {
    const lines = csvContent.split('\n');
    const headers = lines[0].split(',').map(h => h.replace(/"/g, ''));
    const rows = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.replace(/"/g, ''));
      const row = {};
      headers.forEach((header, index) => {
        row[header.toLowerCase()] = values[index];
      });
      return row;
    });
    
    return rows;
  }

  // Placeholder methods for integration with other modules
  async createPrompt(promptData) {
    // This would integrate with the storage manager
    console.log('Creating prompt:', promptData);
    return promptData;
  }

  async updatePrompt(promptId, changes) {
    // This would integrate with the storage manager
    console.log('Updating prompt:', promptId, changes);
    return { id: promptId, ...changes };
  }

  async deletePrompt(promptId) {
    // This would integrate with the storage manager
    console.log('Deleting prompt:', promptId);
  }

  async getPrompts(folderId = null) {
    // This would integrate with the storage manager
    console.log('Getting prompts for folder:', folderId);
    return [];
  }

  // Public API methods
  async execute(task) {
    try {
      switch (task.type) {
        case 'batch_operation':
          return await this.executeBatchOperation(task.data);
        case 'schedule_task':
          return await this.scheduleTask(task.data);
        case 'process_variables':
          return await this.processVariables(task.data.prompt, task.data.context);
        case 'save_draft':
          return await this.saveDraft(task.data);
        case 'get_drafts':
          return await this.getDrafts();
        default:
          throw new Error(`Unknown task type: ${task.type}`);
      }
    } catch (error) {
      console.error('❌ Failed to execute task:', error);
      throw error;
    }
  }

  async executePlatformTool(toolId, tab) {
    // Execute platform-specific tools
    console.log('Executing platform tool:', toolId, 'on tab:', tab.id);
    return true;
  }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AutomationEngine;
} else if (typeof window !== 'undefined') {
  window.AutomationEngine = AutomationEngine;
}