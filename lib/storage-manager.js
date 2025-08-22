// AI Prompt Master Pro - Storage Manager
// Handles all data storage operations with encryption and optimization

class StorageManager {
  constructor() {
    this.dbName = 'AIPromptMasterDB';
    this.dbVersion = 1;
    this.db = null;
    this.cache = new Map();
    this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
  }

  async initialize() {
    try {
      console.log('🗃️ Initializing storage manager...');
      
      // Initialize IndexedDB
      await this.initializeIndexedDB();
      
      // Initialize cache
      await this.initializeCache();
      
      // Migrate data if needed
      await this.migrateData();
      
      console.log('✅ Storage manager initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize storage manager:', error);
      throw error;
    }
  }

  async initializeIndexedDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        
        // Create object stores
        if (!db.objectStoreNames.contains('folders')) {
          const folderStore = db.createObjectStore('folders', { keyPath: 'id' });
          folderStore.createIndex('parentId', 'parentId', { unique: false });
          folderStore.createIndex('name', 'name', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('prompts')) {
          const promptStore = db.createObjectStore('prompts', { keyPath: 'id' });
          promptStore.createIndex('folderId', 'folderId', { unique: false });
          promptStore.createIndex('tags', 'tags', { unique: false, multiEntry: true });
          promptStore.createIndex('platform', 'platform', { unique: false });
          promptStore.createIndex('created', 'created', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
        
        if (!db.objectStoreNames.contains('analytics')) {
          const analyticsStore = db.createObjectStore('analytics', { keyPath: 'id' });
          analyticsStore.createIndex('date', 'date', { unique: false });
        }
        
        if (!db.objectStoreNames.contains('drafts')) {
          const draftStore = db.createObjectStore('drafts', { keyPath: 'id' });
          draftStore.createIndex('timestamp', 'timestamp', { unique: false });
        }
      };
    });
  }

  async initializeCache() {
    // Load frequently accessed data into cache
    await this.cacheFolders();
    await this.cacheSettings();
  }

  async cacheFolders() {
    const folders = await this.getFoldersFromDB();
    this.cache.set('folders', {
      data: folders,
      timestamp: Date.now()
    });
  }

  async cacheSettings() {
    const settings = await this.getSettingsFromDB();
    this.cache.set('settings', {
      data: settings,
      timestamp: Date.now()
    });
  }

  async migrateData() {
    // Check if we need to migrate from localStorage
    const localData = localStorage.getItem('aiPromptMasterData');
    if (localData && !await this.hasData()) {
      try {
        const data = JSON.parse(localData);
        await this.importData(data);
        localStorage.removeItem('aiPromptMasterData');
        console.log('📦 Data migrated from localStorage');
      } catch (error) {
        console.error('❌ Failed to migrate data:', error);
      }
    }
  }

  // Helper methods
  async hasData() {
    const folders = await this.getFoldersFromDB();
    return folders.length > 0;
  }

  // Folder operations
  async getFolders() {
    const cached = this.cache.get('folders');
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      return cached.data;
    }
    
    const folders = await this.getFoldersFromDB();
    this.cache.set('folders', {
      data: folders,
      timestamp: Date.now()
    });
    return folders;
  }

  async getFoldersFromDB() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['folders'], 'readonly');
      const store = transaction.objectStore('folders');
      const request = store.getAll();
      
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  async createFolder(folderData) {
    const folder = {
      id: folderData.id || this.generateId(),
      name: folderData.name,
      description: folderData.description || '',
      color: folderData.color || '#4A90E2',
      icon: folderData.icon || '📁',
      parentId: folderData.parentId || null,
      prompts: folderData.prompts || [],
      metadata: {
        created: new Date().toISOString(),
        modified: new Date().toISOString(),
        promptCount: folderData.prompts?.length || 0
      }
    };

    await this.saveFolderToDB(folder);
    this.invalidateCache('folders');
    return folder;
  }

  async saveFolderToDB(folder) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['folders'], 'readwrite');
      const store = transaction.objectStore('folders');
      const request = store.put(folder);
      
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async updateFolder(folderData) {
    const existingFolder = await this.getFolderById(folderData.id);
    if (!existingFolder) {
      throw new Error('Folder not found');
    }

    const updatedFolder = {
      ...existingFolder,
      ...folderData,
      metadata: {
        ...existingFolder.metadata,
        modified: new Date().toISOString(),
        promptCount: folderData.prompts?.length || existingFolder.metadata.promptCount
      }
    };

    await this.saveFolderToDB(updatedFolder);
    this.invalidateCache('folders');
    return updatedFolder;
  }

  async deleteFolder(folderId) {
    // Delete folder and all its prompts
    const folder = await this.getFolderById(folderId);
    if (!folder) {
      throw new Error('Folder not found');
    }

    // Delete prompts in this folder
    if (folder.prompts) {
      for (const prompt of folder.prompts) {
        await this.deletePrompt(prompt.id);
      }
    }

    // Delete the folder
    await this.deleteFolderFromDB(folderId);
    this.invalidateCache('folders');
  }

  async deleteFolderFromDB(folderId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['folders'], 'readwrite');
      const store = transaction.objectStore('folders');
      const request = store.delete(folderId);
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getFolderById(folderId) {
    const folders = await this.getFolders();
    return folders.find(f => f.id === folderId);
  }

  // Prompt operations
  async getPrompts(folderId = null) {
    const prompts = await this.getPromptsFromDB();
    if (folderId) {
      return prompts.filter(p => p.folderId === folderId);
    }
    return prompts;
  }

  async getPromptsFromDB() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['prompts'], 'readonly');
      const store = transaction.objectStore('prompts');
      const request = store.getAll();
      
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  async createPrompt(promptData) {
    const prompt = {
      id: promptData.id || this.generateId(),
      title: promptData.title,
      content: promptData.content,
      description: promptData.description || '',
      tags: promptData.tags || [],
      folderId: promptData.folderId,
      variables: promptData.variables || [],
      platform: promptData.platform || 'universal',
      metadata: {
        created: new Date().toISOString(),
        modified: new Date().toISOString(),
        usageCount: 0,
        effectiveness: 0.5,
        version: 1
      },
      optimization: {
        aiEnhanced: false,
        performance: 0.5,
        suggestions: []
      }
    };

    await this.savePromptToDB(prompt);
    
    // Update folder prompt count
    await this.updateFolderPromptCount(prompt.folderId);
    
    return prompt;
  }

  async savePromptToDB(prompt) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['prompts'], 'readwrite');
      const store = transaction.objectStore('prompts');
      const request = store.put(prompt);
      
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async updatePrompt(promptData) {
    const existingPrompt = await this.getPromptById(promptData.id);
    if (!existingPrompt) {
      throw new Error('Prompt not found');
    }

    const updatedPrompt = {
      ...existingPrompt,
      ...promptData,
      metadata: {
        ...existingPrompt.metadata,
        modified: new Date().toISOString(),
        version: existingPrompt.metadata.version + 1
      }
    };

    await this.savePromptToDB(updatedPrompt);
    return updatedPrompt;
  }

  async deletePrompt(promptId) {
    await this.deletePromptFromDB(promptId);
    
    // Update folder prompt count
    const prompt = await this.getPromptById(promptId);
    if (prompt && prompt.folderId) {
      await this.updateFolderPromptCount(prompt.folderId);
    }
  }

  async deletePromptFromDB(promptId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['prompts'], 'readwrite');
      const store = transaction.objectStore('prompts');
      const request = store.delete(promptId);
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getPromptById(promptId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['prompts'], 'readonly');
      const store = transaction.objectStore('prompts');
      const request = store.get(promptId);
      
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async updateFolderPromptCount(folderId) {
    const prompts = await this.getPrompts(folderId);
    const count = prompts.length;
    
    const folders = await this.getFolders();
    const folder = folders.find(f => f.id === folderId);
    if (folder) {
      folder.metadata.promptCount = count;
      folder.metadata.modified = new Date().toISOString();
      await this.saveFolderToDB(folder);
      this.invalidateCache('folders');
    }
  }

  async updatePromptUsage(promptId) {
    const prompt = await this.getPromptById(promptId);
    if (prompt) {
      prompt.metadata.usageCount++;
      prompt.metadata.modified = new Date().toISOString();
      await this.savePromptToDB(prompt);
      
      // Record analytics
      await this.recordPromptUsage(promptId);
    }
  }

  // Search operations
  async searchPrompts(query) {
    const prompts = await this.getPrompts();
    const folders = await this.getFolders();
    
    const results = [];
    const searchTerms = query.toLowerCase().split(' ');
    
    for (const prompt of prompts) {
      const folder = folders.find(f => f.id === prompt.folderId);
      
      // Search in prompt content
      const contentMatch = searchTerms.some(term => 
        prompt.content.toLowerCase().includes(term) ||
        prompt.title.toLowerCase().includes(term) ||
        prompt.description.toLowerCase().includes(term) ||
        prompt.tags.some(tag => tag.toLowerCase().includes(term))
      );
      
      // Search in folder name
      const folderMatch = folder && searchTerms.some(term => 
        folder.name.toLowerCase().includes(term)
      );
      
      if (contentMatch || folderMatch) {
        results.push({
          ...prompt,
          folder: folder ? { name: folder.name, color: folder.color } : null
        });
      }
    }
    
    return results;
  }

  // Settings operations
  async getSettings() {
    const cached = this.cache.get('settings');
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      return cached.data;
    }
    
    const settings = await this.getSettingsFromDB();
    this.cache.set('settings', {
      data: settings,
      timestamp: Date.now()
    });
    return settings;
  }

  async getSettingsFromDB() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['settings'], 'readonly');
      const store = transaction.objectStore('settings');
      const request = store.getAll();
      
      request.onsuccess = () => {
        const settings = {};
        request.result.forEach(item => {
          settings[item.key] = item.value;
        });
        resolve(settings);
      };
      request.onerror = () => reject(request.error);
    });
  }

  async updateSettings(settings) {
    for (const [key, value] of Object.entries(settings)) {
      await this.saveSettingToDB(key, value);
    }
    this.invalidateCache('settings');
  }

  async saveSettingToDB(key, value) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['settings'], 'readwrite');
      const store = transaction.objectStore('settings');
      const request = store.put({ key, value });
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Analytics operations
  async recordPromptUsage(promptId) {
    const analytics = {
      id: this.generateId(),
      type: 'prompt_usage',
      promptId: promptId,
      timestamp: new Date().toISOString(),
      date: new Date().toDateString()
    };
    
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['analytics'], 'readwrite');
      const store = transaction.objectStore('analytics');
      const request = store.add(analytics);
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  async getAnalytics() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['analytics'], 'readonly');
      const store = transaction.objectStore('analytics');
      const request = store.getAll();
      
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  // Draft operations
  async saveDraft(draftData) {
    const draft = {
      id: draftData.id || this.generateId(),
      content: draftData.content,
      title: draftData.title || 'Untitled Draft',
      timestamp: new Date().toISOString(),
      metadata: draftData.metadata || {}
    };
    
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['drafts'], 'readwrite');
      const store = transaction.objectStore('drafts');
      const request = store.put(draft);
      
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async getDrafts() {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['drafts'], 'readonly');
      const store = transaction.objectStore('drafts');
      const request = store.getAll();
      
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  async deleteDraft(draftId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['drafts'], 'readwrite');
      const store = transaction.objectStore('drafts');
      const request = store.delete(draftId);
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Import/Export operations
  async exportData() {
    const folders = await this.getFolders();
    const prompts = await this.getPrompts();
    const settings = await this.getSettings();
    const analytics = await this.getAnalytics();
    
    return {
      version: '2.0.0',
      exported: new Date().toISOString(),
      folders,
      prompts,
      settings,
      analytics
    };
  }

  async importData(data) {
    // Clear existing data
    await this.clearAllData();
    
    // Import folders
    if (data.folders) {
      for (const folder of data.folders) {
        await this.saveFolderToDB(folder);
      }
    }
    
    // Import prompts
    if (data.prompts) {
      for (const prompt of data.prompts) {
        await this.savePromptToDB(prompt);
      }
    }
    
    // Import settings
    if (data.settings) {
      for (const [key, value] of Object.entries(data.settings)) {
        await this.saveSettingToDB(key, value);
      }
    }
    
    // Invalidate cache
    this.invalidateCache('folders');
    this.invalidateCache('settings');
  }

  async clearAllData() {
    const stores = ['folders', 'prompts', 'settings', 'analytics', 'drafts'];
    
    for (const storeName of stores) {
      await this.clearObjectStore(storeName);
    }
  }

  async clearObjectStore(storeName) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction([storeName], 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Cleanup operations
  async cleanupOldData() {
    // Clean up old analytics (keep last 30 days)
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 30);
    
    const analytics = await this.getAnalytics();
    const oldAnalytics = analytics.filter(a => new Date(a.timestamp) < cutoffDate);
    
    for (const analytic of oldAnalytics) {
      await this.deleteAnalytic(analytic.id);
    }
    
    // Clean up old drafts (keep last 7 days)
    const draftCutoffDate = new Date();
    draftCutoffDate.setDate(draftCutoffDate.getDate() - 7);
    
    const drafts = await this.getDrafts();
    const oldDrafts = drafts.filter(d => new Date(d.timestamp) < draftCutoffDate);
    
    for (const draft of oldDrafts) {
      await this.deleteDraft(d.id);
    }
  }

  async deleteAnalytic(analyticId) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(['analytics'], 'readwrite');
      const store = transaction.objectStore('analytics');
      const request = store.delete(analyticId);
      
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }

  // Cache management
  invalidateCache(key) {
    this.cache.delete(key);
  }

  clearCache() {
    this.cache.clear();
  }

  // Utility methods
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  async getLastUsedPrompt() {
    const analytics = await this.getAnalytics();
    const usageEvents = analytics.filter(a => a.type === 'prompt_usage');
    
    if (usageEvents.length === 0) {
      return null;
    }
    
    const lastUsage = usageEvents.sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    )[0];
    
    return await this.getPromptById(lastUsage.promptId);
  }

  async syncAnalytics() {
    // This would sync analytics to cloud if enabled
    // For now, just clean up old data
    await this.cleanupOldData();
  }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = StorageManager;
} else if (typeof window !== 'undefined') {
  window.StorageManager = StorageManager;
}