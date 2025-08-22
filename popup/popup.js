// AI Prompt Master Pro - Popup JavaScript
// Comprehensive popup functionality with modern features

class PopupApp {
  constructor() {
    this.storage = null;
    this.aiIntegration = null;
    this.platformAdapters = null;
    this.automationEngine = null;
    this.currentView = 'welcome';
    this.currentFolder = null;
    this.currentPrompt = null;
    this.searchTerm = '';
    this.selectedPlatform = '';
    this.selectedTag = '';
    this.viewMode = 'card';
    this.isInitialized = false;
    
    // Cache DOM elements
    this.elements = {};
    this.initializeElements();
    
    // Initialize event listeners
    this.setupEventListeners();
  }

  async initialize() {
    try {
      console.log('🚀 Initializing AI Prompt Master Pro Popup...');
      
      // Show loading state
      this.showLoading();
      
      // Initialize modules
      await this.initializeModules();
      
      // Load initial data
      await this.loadInitialData();
      
      // Setup UI
      this.setupUI();
      
      // Show welcome screen
      this.showWelcomeScreen();
      
      this.isInitialized = true;
      console.log('✅ AI Prompt Master Pro Popup initialized successfully');
      
      // Hide loading state
      this.hideLoading();
    } catch (error) {
      console.error('❌ Failed to initialize popup:', error);
      this.showError('Failed to initialize extension. Please reload.');
      this.hideLoading();
    }
  }

  async initializeModules() {
    // Initialize storage manager
    this.storage = new StorageManager();
    await this.storage.initialize();
    
    // Initialize AI integration
    this.aiIntegration = new AIIntegration();
    await this.aiIntegration.initialize();
    
    // Initialize platform adapters
    this.platformAdapters = new PlatformAdapters();
    await this.platformAdapters.initialize();
    
    // Initialize automation engine
    this.automationEngine = new AutomationEngine();
    await this.automationEngine.initialize();
  }

  async loadInitialData() {
    // Load folders
    this.folders = await this.storage.getFolders();
    
    // Load settings
    this.settings = await this.storage.getSettings();
    
    // Load current platform
    this.currentPlatform = await this.platformAdapters.getCurrentPlatform();
    
    // Load drafts
    this.drafts = await this.automationEngine.getDrafts();
    
    // Update UI with loaded data
    this.updateStats();
    this.updatePlatformInfo();
    this.loadFolderTree();
    this.loadTagFilter();
  }

  initializeElements() {
    // Main containers
    this.elements.appContainer = document.querySelector('.app-container');
    this.elements.mainContent = document.querySelector('.main-content');
    this.elements.contentArea = document.querySelector('.content-area');
    
    // Views
    this.elements.welcomeScreen = document.getElementById('welcome-screen');
    this.elements.folderView = document.getElementById('folder-view');
    this.elements.promptEditor = document.getElementById('prompt-editor');
    this.elements.settingsPanel = document.getElementById('settings-panel');
    
    // Header elements
    this.elements.settingsBtn = document.getElementById('settings-btn');
    this.elements.minimizeBtn = document.getElementById('minimize-btn');
    
    // Stats bar
    this.elements.folderCount = document.getElementById('folder-count');
    this.elements.promptCount = document.getElementById('prompt-count');
    this.elements.platformInfo = document.getElementById('platform-info');
    
    // View controls
    this.elements.compactViewBtn = document.getElementById('compact-view-btn');
    this.elements.cardViewBtn = document.getElementById('card-view-btn');
    this.elements.listViewBtn = document.getElementById('list-view-btn');
    
    // Search and filter
    this.elements.searchInput = document.getElementById('search-input');
    this.elements.searchBtn = document.getElementById('search-btn');
    this.elements.platformFilter = document.getElementById('platform-filter');
    this.elements.tagFilter = document.getElementById('tag-filter');
    this.elements.advancedFilterBtn = document.getElementById('advanced-filter-btn');
    
    // Action buttons
    this.elements.createFolderBtn = document.getElementById('create-folder-btn');
    this.elements.createPromptBtn = document.getElementById('create-prompt-btn');
    this.elements.importBtn = document.getElementById('import-btn');
    this.elements.exportBtn = document.getElementById('export-btn');
    this.elements.aiOptimizeBtn = document.getElementById('ai-optimize-btn');
    this.elements.generatePromptBtn = document.getElementById('generate-prompt-btn');
    this.elements.quickPasteBtn = document.getElementById('quick-paste-btn');
    
    // Sidebar
    this.elements.folderTree = document.getElementById('folder-tree');
    this.elements.refreshFoldersBtn = document.getElementById('refresh-folders-btn');
    this.elements.collapseAllBtn = document.getElementById('collapse-all-btn');
    this.elements.expandAllBtn = document.getElementById('expand-all-btn');
    
    // Folder view
    this.elements.currentFolderName = document.getElementById('current-folder-name');
    this.elements.currentFolderDescription = document.getElementById('current-folder-description');
    this.elements.folderSettingsBtn = document.getElementById('folder-settings-btn');
    this.elements.folderEditBtn = document.getElementById('folder-edit-btn');
    this.elements.promptsContainer = document.getElementById('prompts-container');
    
    // Prompt editor
    this.elements.editorTitle = document.getElementById('editor-title');
    this.elements.editorSubtitle = document.getElementById('editor-subtitle');
    this.elements.editorPreviewBtn = document.getElementById('editor-preview-btn');
    this.elements.editorVariablesBtn = document.getElementById('editor-variables-btn');
    this.elements.editorSettingsBtn = document.getElementById('editor-settings-btn');
    this.elements.promptTitle = document.getElementById('prompt-title');
    this.elements.promptDescription = document.getElementById('prompt-description');
    this.elements.promptFolder = document.getElementById('prompt-folder');
    this.elements.promptPlatform = document.getElementById('prompt-platform');
    this.elements.promptTags = document.getElementById('prompt-tags');
    this.elements.promptContent = document.getElementById('prompt-content');
    this.elements.promptVariables = document.getElementById('prompt-variables');
    this.elements.editorPreview = document.getElementById('editor-preview');
    this.elements.previewContent = document.getElementById('preview-content');
    this.elements.editorStatus = document.getElementById('editor-status');
    this.elements.editorCancelBtn = document.getElementById('editor-cancel-btn');
    this.elements.editorDraftBtn = document.getElementById('editor-draft-btn');
    this.elements.editorSaveBtn = document.getElementById('editor-save-btn');
    
    // Settings panel
    this.elements.closeSettingsBtn = document.getElementById('close-settings-btn');
    this.elements.themeSelect = document.getElementById('theme-select');
    this.elements.languageSelect = document.getElementById('language-select');
    this.elements.autoSaveCheckbox = document.getElementById('auto-save-checkbox');
    this.elements.autoPasteCheckbox = document.getElementById('auto-paste-checkbox');
    this.elements.floatingIconCheckbox = document.getElementById('floating-icon-checkbox');
    this.elements.aiProviderSelect = document.getElementById('ai-provider-select');
    this.elements.aiApiKey = document.getElementById('ai-api-key');
    this.elements.exportDataBtn = document.getElementById('export-data-btn');
    this.elements.importDataBtn = document.getElementById('import-data-btn');
    this.elements.clearDataBtn = document.getElementById('clear-data-btn');
    
    // Welcome screen
    this.elements.getStartedBtn = document.getElementById('get-started-btn');
    this.elements.tourBtn = document.getElementById('tour-btn');
    this.elements.importSampleBtn = document.getElementById('import-sample-btn');
    
    // Status bar
    this.elements.statusText = document.getElementById('status-text');
    this.elements.helpBtn = document.getElementById('help-btn');
    this.elements.feedbackBtn = document.getElementById('feedback-btn');
    this.elements.aboutBtn = document.getElementById('about-btn');
    
    // Hidden inputs
    this.elements.importFileInput = document.getElementById('import-file-input');
    this.elements.importDataInput = document.getElementById('import-data-input');
    
    // Modal
    this.elements.modalOverlay = document.getElementById('modal-overlay');
    this.elements.modalContainer = document.getElementById('modal-container');
    
    console.log('📋 DOM elements initialized');
  }

  setupEventListeners() {
    console.log('🔧 Setting up event listeners...');
    
    // Header actions
    this.elements.settingsBtn.addEventListener('click', () => this.showSettingsPanel());
    this.elements.minimizeBtn.addEventListener('click', () => this.minimizeWindow());
    
    // View controls
    this.elements.compactViewBtn.addEventListener('click', () => this.setViewMode('compact'));
    this.elements.cardViewBtn.addEventListener('click', () => this.setViewMode('card'));
    this.elements.listViewBtn.addEventListener('click', () => this.setViewMode('list'));
    
    // Search and filter
    this.elements.searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
    this.elements.searchBtn.addEventListener('click', () => this.handleSearch(this.elements.searchInput.value));
    this.elements.platformFilter.addEventListener('change', (e) => this.handlePlatformFilter(e.target.value));
    this.elements.tagFilter.addEventListener('change', (e) => this.handleTagFilter(e.target.value));
    this.elements.advancedFilterBtn.addEventListener('click', () => this.showAdvancedFilter());
    
    // Action buttons
    this.elements.createFolderBtn.addEventListener('click', () => this.showCreateFolderDialog());
    this.elements.createPromptBtn.addEventListener('click', () => this.showCreatePromptDialog());
    this.elements.importBtn.addEventListener('click', () => this.handleImport());
    this.elements.exportBtn.addEventListener('click', () => this.handleExport());
    this.elements.aiOptimizeBtn.addEventListener('click', () => this.showAIOptimizeDialog());
    this.elements.generatePromptBtn.addEventListener('click', () => this.showGeneratePromptDialog());
    this.elements.quickPasteBtn.addEventListener('click', () => this.handleQuickPaste());
    
    // Sidebar actions
    this.elements.refreshFoldersBtn.addEventListener('click', () => this.refreshFolders());
    this.elements.collapseAllBtn.addEventListener('click', () => this.collapseAllFolders());
    this.elements.expandAllBtn.addEventListener('click', () => this.expandAllFolders());
    
    // Folder view actions
    this.elements.folderSettingsBtn.addEventListener('click', () => this.showFolderSettings());
    this.elements.folderEditBtn.addEventListener('click', () => this.editCurrentFolder());
    
    // Prompt editor actions
    this.elements.editorPreviewBtn.addEventListener('click', () => this.toggleEditorPreview());
    this.elements.editorVariablesBtn.addEventListener('click', () => this.showVariablesDialog());
    this.elements.editorSettingsBtn.addEventListener('click', () => this.showEditorSettings());
    this.elements.editorCancelBtn.addEventListener('click', () => this.cancelPromptEdit());
    this.elements.editorDraftBtn.addEventListener('click', () => this.savePromptDraft());
    this.elements.editorSaveBtn.addEventListener('click', () => this.savePrompt());
    
    // Prompt editor form inputs
    this.elements.promptTitle.addEventListener('input', () => this.updatePromptPreview());
    this.elements.promptDescription.addEventListener('input', () => this.updatePromptPreview());
    this.elements.promptContent.addEventListener('input', () => this.updatePromptPreview());
    this.elements.promptVariables.addEventListener('input', () => this.updatePromptPreview());
    
    // Settings panel
    this.elements.closeSettingsBtn.addEventListener('click', () => this.hideSettingsPanel());
    this.elements.themeSelect.addEventListener('change', (e) => this.changeTheme(e.target.value));
    this.elements.languageSelect.addEventListener('change', (e) => this.changeLanguage(e.target.value));
    this.elements.autoSaveCheckbox.addEventListener('change', (e) => this.toggleAutoSave(e.target.checked));
    this.elements.autoPasteCheckbox.addEventListener('change', (e) => this.toggleAutoPaste(e.target.checked));
    this.elements.floatingIconCheckbox.addEventListener('change', (e) => this.toggleFloatingIcon(e.target.checked));
    this.elements.aiProviderSelect.addEventListener('change', (e) => this.changeAIProvider(e.target.value));
    this.elements.aiApiKey.addEventListener('input', (e) => this.updateAIApiKey(e.target.value));
    this.elements.exportDataBtn.addEventListener('click', () => this.exportAllData());
    this.elements.importDataBtn.addEventListener('click', () => this.importAllData());
    this.elements.clearDataBtn.addEventListener('click', () => this.clearAllData());
    
    // Welcome screen
    this.elements.getStartedBtn.addEventListener('click', () => this.showFolderView());
    this.elements.tourBtn.addEventListener('click', () => this.startTour());
    this.elements.importSampleBtn.addEventListener('click', () => this.importSampleData());
    
    // Status bar
    this.elements.helpBtn.addEventListener('click', () => this.showHelp());
    this.elements.feedbackBtn.addEventListener('click', () => this.showFeedback());
    this.elements.aboutBtn.addEventListener('click', () => this.showAbout());
    
    // Hidden inputs
    this.elements.importFileInput.addEventListener('change', (e) => this.handleFileImport(e.target.files));
    this.elements.importDataInput.addEventListener('change', (e) => this.handleDataImport(e.target.files));
    
    // Modal overlay
    this.elements.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.elements.modalOverlay) {
        this.hideModal();
      }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboardShortcut(e));
    
    // Window events
    window.addEventListener('beforeunload', (e) => this.handleBeforeUnload(e));
    
    console.log('✅ Event listeners setup complete');
  }

  setupUI() {
    // Apply theme
    this.applyTheme(this.settings.theme || 'dark');
    
    // Apply language
    this.applyLanguage(this.settings.language || 'en');
    
    // Apply settings
    this.applySettings();
    
    // Setup view mode
    this.setViewMode(this.settings.viewMode || 'card');
  }

  // View Management
  showWelcomeScreen() {
    this.hideAllViews();
    this.elements.welcomeScreen.style.display = 'flex';
    this.currentView = 'welcome';
    this.updateStatus('Welcome to AI Prompt Master Pro');
  }

  showFolderView(folderId = null) {
    this.hideAllViews();
    this.elements.folderView.style.display = 'flex';
    this.currentView = 'folder';
    
    if (folderId) {
      this.currentFolder = this.folders.find(f => f.id === folderId);
    } else {
      this.currentFolder = null;
    }
    
    this.updateFolderView();
    this.loadPrompts();
  }

  showPromptEditor(promptId = null) {
    this.hideAllViews();
    this.elements.promptEditor.style.display = 'flex';
    this.currentView = 'editor';
    
    if (promptId) {
      this.loadPromptForEdit(promptId);
    } else {
      this.createNewPrompt();
    }
  }

  showSettingsPanel() {
    this.hideAllViews();
    this.elements.settingsPanel.style.display = 'flex';
    this.currentView = 'settings';
    this.loadSettings();
  }

  hideAllViews() {
    this.elements.welcomeScreen.style.display = 'none';
    this.elements.folderView.style.display = 'none';
    this.elements.promptEditor.style.display = 'none';
    this.elements.settingsPanel.style.display = 'none';
  }

  // Data Loading and Updates
  async loadFolderTree() {
    const folderTree = this.elements.folderTree;
    folderTree.innerHTML = '';
    
    // Add "All Prompts" root item
    const allPromptsItem = this.createFolderTreeItem({
      id: null,
      name: 'All Prompts',
      description: 'View all prompts',
      icon: '📚',
      promptCount: this.getTotalPromptCount()
    });
    folderTree.appendChild(allPromptsItem);
    
    // Add folders
    const folderItems = this.folders.map(folder => 
      this.createFolderTreeItem(folder)
    );
    folderItems.forEach(item => folderTree.appendChild(item));
  }

  createFolderTreeItem(folder) {
    const item = document.createElement('div');
    item.className = 'folder-item';
    
    const header = document.createElement('div');
    header.className = 'folder-header';
    header.dataset.folderId = folder.id;
    
    const toggle = document.createElement('span');
    toggle.className = 'folder-toggle';
    toggle.textContent = '▶';
    
    const icon = document.createElement('span');
    icon.className = 'folder-icon';
    icon.textContent = folder.icon || '📁';
    
    const name = document.createElement('span');
    name.className = 'folder-name';
    name.textContent = folder.name;
    
    const count = document.createElement('span');
    count.className = 'folder-count';
    count.textContent = folder.metadata?.promptCount || 0;
    
    const actions = document.createElement('div');
    actions.className = 'folder-actions';
    
    const editBtn = document.createElement('button');
    editBtn.className = 'icon-btn';
    editBtn.textContent = '✏️';
    editBtn.title = 'Edit Folder';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.editFolder(folder.id);
    });
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'icon-btn';
    deleteBtn.textContent = '🗑️';
    deleteBtn.title = 'Delete Folder';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.deleteFolder(folder.id);
    });
    
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    
    header.appendChild(toggle);
    header.appendChild(icon);
    header.appendChild(name);
    header.appendChild(count);
    header.appendChild(actions);
    
    header.addEventListener('click', () => {
      this.showFolderView(folder.id);
    });
    
    item.appendChild(header);
    
    return item;
  }

  async loadPrompts() {
    const container = this.elements.promptsContainer;
    container.innerHTML = '';
    
    let prompts = [];
    
    if (this.currentFolder) {
      prompts = await this.storage.getPrompts(this.currentFolder.id);
    } else {
      // Load all prompts
      for (const folder of this.folders) {
        const folderPrompts = await this.storage.getPrompts(folder.id);
        prompts.push(...folderPrompts.map(p => ({ ...p, folder })));
      }
    }
    
    // Apply filters
    prompts = this.applyFilters(prompts);
    
    if (prompts.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <h3>No prompts found</h3>
          <p>Create your first prompt to get started!</p>
          <button class="btn primary" onclick="app.showCreatePromptDialog()">
            ✨ Create Prompt
          </button>
        </div>
      `;
      return;
    }
    
    // Render prompts based on view mode
    if (this.viewMode === 'card') {
      this.renderPromptsAsCards(prompts, container);
    } else if (this.viewMode === 'list') {
      this.renderPromptsAsList(prompts, container);
    } else if (this.viewMode === 'compact') {
      this.renderPromptsAsCompact(prompts, container);
    }
  }

  renderPromptsAsCards(prompts, container) {
    const grid = document.createElement('div');
    grid.className = 'prompts-grid';
    
    prompts.forEach(prompt => {
      const card = this.createPromptCard(prompt);
      grid.appendChild(card);
    });
    
    container.appendChild(grid);
  }

  createPromptCard(prompt) {
    const card = document.createElement('div');
    card.className = 'prompt-card';
    
    const header = document.createElement('div');
    header.className = 'prompt-card-header';
    
    const title = document.createElement('h3');
    title.className = 'prompt-title';
    title.textContent = prompt.title;
    
    const platform = document.createElement('span');
    platform.className = 'prompt-platform';
    platform.textContent = prompt.platform;
    
    header.appendChild(title);
    header.appendChild(platform);
    
    const description = document.createElement('p');
    description.className = 'prompt-description';
    description.textContent = prompt.description || 'No description';
    
    const content = document.createElement('div');
    content.className = 'prompt-content';
    content.textContent = prompt.content.substring(0, 150) + (prompt.content.length > 150 ? '...' : '');
    
    const tags = document.createElement('div');
    tags.className = 'prompt-tags';
    
    if (prompt.tags && prompt.tags.length > 0) {
      prompt.tags.forEach(tag => {
        const tagSpan = document.createElement('span');
        tagSpan.className = 'prompt-tag';
        tagSpan.textContent = tag;
        tags.appendChild(tagSpan);
      });
    }
    
    const actions = document.createElement('div');
    actions.className = 'prompt-actions';
    
    const copyBtn = document.createElement('button');
    copyBtn.className = 'prompt-action-btn copy';
    copyBtn.textContent = '📋 Copy';
    copyBtn.addEventListener('click', () => this.copyPrompt(prompt));
    
    const editBtn = document.createElement('button');
    editBtn.className = 'prompt-action-btn edit';
    editBtn.textContent = '✏️ Edit';
    editBtn.addEventListener('click', () => this.showPromptEditor(prompt.id));
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'prompt-action-btn delete';
    deleteBtn.textContent = '🗑️ Delete';
    deleteBtn.addEventListener('click', () => this.deletePrompt(prompt.id));
    
    actions.appendChild(copyBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    
    card.appendChild(header);
    card.appendChild(description);
    card.appendChild(content);
    card.appendChild(tags);
    card.appendChild(actions);
    
    return card;
  }

  renderPromptsAsList(prompts, container) {
    const list = document.createElement('div');
    list.className = 'prompts-list';
    
    prompts.forEach(prompt => {
      const item = this.createPromptListItem(prompt);
      list.appendChild(item);
    });
    
    container.appendChild(list);
  }

  createPromptListItem(prompt) {
    const item = document.createElement('div');
    item.className = 'prompt-list-item';
    
    const title = document.createElement('h3');
    title.className = 'prompt-title';
    title.textContent = prompt.title;
    
    const meta = document.createElement('div');
    meta.className = 'prompt-meta';
    meta.innerHTML = `
      <span class="prompt-platform">${prompt.platform}</span>
      <span class="prompt-date">${new Date(prompt.metadata.created).toLocaleDateString()}</span>
    `;
    
    const description = document.createElement('p');
    description.className = 'prompt-description';
    description.textContent = prompt.description || 'No description';
    
    const actions = document.createElement('div');
    actions.className = 'prompt-actions';
    
    const copyBtn = document.createElement('button');
    copyBtn.className = 'prompt-action-btn copy';
    copyBtn.textContent = '📋 Copy';
    copyBtn.addEventListener('click', () => this.copyPrompt(prompt));
    
    const editBtn = document.createElement('button');
    editBtn.className = 'prompt-action-btn edit';
    editBtn.textContent = '✏️ Edit';
    editBtn.addEventListener('click', () => this.showPromptEditor(prompt.id));
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'prompt-action-btn delete';
    deleteBtn.textContent = '🗑️ Delete';
    deleteBtn.addEventListener('click', () => this.deletePrompt(prompt.id));
    
    actions.appendChild(copyBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    
    item.appendChild(title);
    item.appendChild(meta);
    item.appendChild(description);
    item.appendChild(actions);
    
    return item;
  }

  renderPromptsAsCompact(prompts, container) {
    const list = document.createElement('div');
    list.className = 'prompts-compact';
    
    prompts.forEach(prompt => {
      const item = this.createPromptCompactItem(prompt);
      list.appendChild(item);
    });
    
    container.appendChild(list);
  }

  createPromptCompactItem(prompt) {
    const item = document.createElement('div');
    item.className = 'prompt-compact-item';
    
    const title = document.createElement('span');
    title.className = 'prompt-title';
    title.textContent = prompt.title;
    
    const platform = document.createElement('span');
    platform.className = 'prompt-platform';
    platform.textContent = prompt.platform;
    
    const actions = document.createElement('div');
    actions.className = 'prompt-actions';
    
    const copyBtn = document.createElement('button');
    copyBtn.className = 'prompt-action-btn copy';
    copyBtn.textContent = '📋';
    copyBtn.title = 'Copy';
    copyBtn.addEventListener('click', () => this.copyPrompt(prompt));
    
    const editBtn = document.createElement('button');
    editBtn.className = 'prompt-action-btn edit';
    editBtn.textContent = '✏️';
    editBtn.title = 'Edit';
    editBtn.addEventListener('click', () => this.showPromptEditor(prompt.id));
    
    actions.appendChild(copyBtn);
    actions.appendChild(editBtn);
    
    item.appendChild(title);
    item.appendChild(platform);
    item.appendChild(actions);
    
    return item;
  }

  // Prompt Operations
  async copyPrompt(prompt) {
    try {
      // Process variables in prompt
      const processedPrompt = await this.automationEngine.processVariables(prompt);
      
      // Copy to clipboard
      await navigator.clipboard.writeText(processedPrompt);
      
      // Show success notification
      this.showNotification(`"${prompt.title}" copied to clipboard!`, 'success');
      
      // Update usage stats
      await this.storage.updatePromptUsage(prompt.id);
      
      // Update UI
      this.updateStats();
    } catch (error) {
      console.error('❌ Failed to copy prompt:', error);
      this.showNotification('Failed to copy prompt', 'error');
    }
  }

  async deletePrompt(promptId) {
    if (confirm('Are you sure you want to delete this prompt?')) {
      try {
        await this.storage.deletePrompt(promptId);
        this.showNotification('Prompt deleted successfully', 'success');
        this.loadPrompts();
        this.updateStats();
        this.loadFolderTree();
      } catch (error) {
        console.error('❌ Failed to delete prompt:', error);
        this.showNotification('Failed to delete prompt', 'error');
      }
    }
  }

  createNewPrompt() {
    this.currentPrompt = null;
    this.elements.editorTitle.textContent = 'New Prompt';
    this.elements.editorSubtitle.textContent = 'Create a new prompt';
    
    // Clear form
    this.elements.promptTitle.value = '';
    this.elements.promptDescription.value = '';
    this.elements.promptFolder.value = '';
    this.elements.promptPlatform.value = 'universal';
    this.elements.promptTags.value = '';
    this.elements.promptContent.value = '';
    this.elements.promptVariables.value = '';
    
    // Load folder options
    this.loadFolderOptions();
    
    // Update preview
    this.updatePromptPreview();
    
    this.updateStatus('Creating new prompt');
  }

  async loadPromptForEdit(promptId) {
    try {
      const prompt = await this.storage.getPromptById(promptId);
      if (!prompt) {
        this.showNotification('Prompt not found', 'error');
        return;
      }
      
      this.currentPrompt = prompt;
      this.elements.editorTitle.textContent = 'Edit Prompt';
      this.elements.editorSubtitle.textContent = `Editing: ${prompt.title}`;
      
      // Load form data
      this.elements.promptTitle.value = prompt.title;
      this.elements.promptDescription.value = prompt.description || '';
      this.elements.promptPlatform.value = prompt.platform;
      this.elements.promptTags.value = prompt.tags.join(', ');
      this.elements.promptContent.value = prompt.content;
      this.elements.promptVariables.value = JSON.stringify(prompt.variables || [], null, 2);
      
      // Load folder options
      this.loadFolderOptions(prompt.folderId);
      
      // Update preview
      this.updatePromptPreview();
      
      this.updateStatus(`Editing prompt: ${prompt.title}`);
    } catch (error) {
      console.error('❌ Failed to load prompt for edit:', error);
      this.showNotification('Failed to load prompt', 'error');
    }
  }

  loadFolderOptions(selectedFolderId = null) {
    const select = this.elements.promptFolder;
    select.innerHTML = '<option value="">Select folder...</option>';
    
    this.folders.forEach(folder => {
      const option = document.createElement('option');
      option.value = folder.id;
      option.textContent = folder.name;
      option.selected = folder.id === selectedFolderId;
      select.appendChild(option);
    });
  }

  updatePromptPreview() {
    const title = this.elements.promptTitle.value || 'Untitled Prompt';
    const content = this.elements.promptContent.value || '';
    const variables = this.elements.promptVariables.value;
    
    this.elements.previewContent.textContent = content;
    
    // Try to parse variables
    try {
      const parsedVariables = JSON.parse(variables);
      // Process variables in preview
      this.processPreviewVariables(parsedVariables);
    } catch (error) {
      // Invalid JSON, ignore
    }
  }

  processPreviewVariables(variables) {
    let content = this.elements.previewContent.textContent;
    
    variables.forEach(variable => {
      const pattern = new RegExp(`{{${variable.name}}}`, 'g');
      const value = variable.default || `[${variable.name}]`;
      content = content.replace(pattern, value);
    });
    
    this.elements.previewContent.textContent = content;
  }

  async savePrompt() {
    try {
      const title = this.elements.promptTitle.value.trim();
      const description = this.elements.promptDescription.value.trim();
      const folderId = this.elements.promptFolder.value;
      const platform = this.elements.promptPlatform.value;
      const tags = this.elements.promptTags.value.split(',').map(tag => tag.trim()).filter(tag => tag);
      const content = this.elements.promptContent.value.trim();
      const variablesText = this.elements.promptVariables.value.trim();
      
      // Validation
      if (!title) {
        this.showNotification('Title is required', 'error');
        return;
      }
      
      if (!content) {
        this.showNotification('Content is required', 'error');
        return;
      }
      
      // Parse variables
      let variables = [];
      if (variablesText) {
        try {
          variables = JSON.parse(variablesText);
        } catch (error) {
          this.showNotification('Invalid JSON in variables field', 'error');
          return;
        }
      }
      
      const promptData = {
        title,
        description,
        folderId,
        platform,
        tags,
        content,
        variables
      };
      
      if (this.currentPrompt) {
        // Update existing prompt
        await this.storage.updatePrompt({ id: this.currentPrompt.id, ...promptData });
        this.showNotification('Prompt updated successfully', 'success');
      } else {
        // Create new prompt
        await this.storage.createPrompt(promptData);
        this.showNotification('Prompt created successfully', 'success');
      }
      
      // Refresh UI
      this.loadPrompts();
      this.updateStats();
      this.loadFolderTree();
      
      // Return to folder view
      this.showFolderView(folderId);
      
    } catch (error) {
      console.error('❌ Failed to save prompt:', error);
      this.showNotification('Failed to save prompt', 'error');
    }
  }

  async savePromptDraft() {
    try {
      const title = this.elements.promptTitle.value.trim() || 'Untitled Draft';
      const content = this.elements.promptContent.value.trim();
      
      if (!content) {
        this.showNotification('Cannot save empty draft', 'error');
        return;
      }
      
      const draft = {
        title,
        content,
        timestamp: Date.now()
      };
      
      await this.automationEngine.saveDraft(draft);
      this.showNotification('Draft saved successfully', 'success');
      this.updateStatus('Draft saved');
      
    } catch (error) {
      console.error('❌ Failed to save draft:', error);
      this.showNotification('Failed to save draft', 'error');
    }
  }

  cancelPromptEdit() {
    this.showFolderView(this.currentFolder?.id);
  }

  // Folder Operations
  async createFolder(folderData) {
    try {
      const folder = await this.storage.createFolder(folderData);
      this.showNotification('Folder created successfully', 'success');
      this.loadFolderTree();
      this.updateStats();
      return folder;
    } catch (error) {
      console.error('❌ Failed to create folder:', error);
      this.showNotification('Failed to create folder', 'error');
      throw error;
    }
  }

  async editFolder(folderId) {
    const folder = this.folders.find(f => f.id === folderId);
    if (!folder) {
      this.showNotification('Folder not found', 'error');
      return;
    }
    
    const newName = prompt('Enter new folder name:', folder.name);
    if (newName && newName.trim() && newName.trim() !== folder.name) {
      try {
        await this.storage.updateFolder({ id: folderId, name: newName.trim() });
        this.showNotification('Folder updated successfully', 'success');
        this.loadFolderTree();
      } catch (error) {
        console.error('❌ Failed to update folder:', error);
        this.showNotification('Failed to update folder', 'error');
      }
    }
  }

  async deleteFolder(folderId) {
    const folder = this.folders.find(f => f.id === folderId);
    if (!folder) {
      this.showNotification('Folder not found', 'error');
      return;
    }
    
    if (confirm(`Are you sure you want to delete the folder "${folder.name}" and all its prompts?`)) {
      try {
        await this.storage.deleteFolder(folderId);
        this.showNotification('Folder deleted successfully', 'success');
        this.loadFolderTree();
        this.updateStats();
        
        // Return to all prompts view if we were in the deleted folder
        if (this.currentFolder && this.currentFolder.id === folderId) {
          this.showFolderView();
        }
      } catch (error) {
        console.error('❌ Failed to delete folder:', error);
        this.showNotification('Failed to delete folder', 'error');
      }
    }
  }

  showCreateFolderDialog() {
    const name = prompt('Enter folder name:');
    if (name && name.trim()) {
      this.createFolder({
        name: name.trim(),
        description: '',
        color: '#4A90E2',
        icon: '📁'
      });
    }
  }

  // Search and Filter
  handleSearch(term) {
    this.searchTerm = term.toLowerCase();
    this.loadPrompts();
  }

  handlePlatformFilter(platform) {
    this.selectedPlatform = platform;
    this.loadPrompts();
  }

  handleTagFilter(tag) {
    this.selectedTag = tag;
    this.loadPrompts();
  }

  applyFilters(prompts) {
    let filtered = prompts;
    
    // Search filter
    if (this.searchTerm) {
      filtered = filtered.filter(prompt => 
        prompt.title.toLowerCase().includes(this.searchTerm) ||
        prompt.description.toLowerCase().includes(this.searchTerm) ||
        prompt.content.toLowerCase().includes(this.searchTerm) ||
        prompt.tags.some(tag => tag.toLowerCase().includes(this.searchTerm))
      );
    }
    
    // Platform filter
    if (this.selectedPlatform) {
      filtered = filtered.filter(prompt => prompt.platform === this.selectedPlatform);
    }
    
    // Tag filter
    if (this.selectedTag) {
      filtered = filtered.filter(prompt => prompt.tags.includes(this.selectedTag));
    }
    
    return filtered;
  }

  // UI Updates
  updateStats() {
    const folderCount = this.folders.length;
    const promptCount = this.getTotalPromptCount();
    
    this.elements.folderCount.textContent = `${folderCount} folders`;
    this.elements.promptCount.textContent = `${promptCount} prompts`;
  }

  updatePlatformInfo() {
    const platformName = this.currentPlatform?.name || 'Universal';
    this.elements.platformInfo.textContent = platformName;
  }

  updateFolderView() {
    if (this.currentFolder) {
      this.elements.currentFolderName.textContent = this.currentFolder.name;
      this.elements.currentFolderDescription.textContent = this.currentFolder.description || 'Folder prompts';
    } else {
      this.elements.currentFolderName.textContent = 'All Prompts';
      this.elements.currentFolderDescription.textContent = 'All prompts in your library';
    }
  }

  loadTagFilter() {
    const select = this.elements.tagFilter;
    select.innerHTML = '<option value="">All Tags</option>';
    
    // Get all unique tags
    const allTags = new Set();
    this.folders.forEach(folder => {
      folder.prompts?.forEach(prompt => {
        prompt.tags?.forEach(tag => allTags.add(tag));
      });
    });
    
    // Add tag options
    Array.from(allTags).sort().forEach(tag => {
      const option = document.createElement('option');
      option.value = tag;
      option.textContent = tag;
      select.appendChild(option);
    });
  }

  getTotalPromptCount() {
    return this.folders.reduce((total, folder) => 
      total + (folder.metadata?.promptCount || 0), 0
    );
  }

  // View Mode Management
  setViewMode(mode) {
    this.viewMode = mode;
    
    // Update button states
    this.elements.compactViewBtn.classList.toggle('active', mode === 'compact');
    this.elements.cardViewBtn.classList.toggle('active', mode === 'card');
    this.elements.listViewBtn.classList.toggle('active', mode === 'list');
    
    // Reload prompts with new view mode
    if (this.currentView === 'folder') {
      this.loadPrompts();
    }
    
    // Save setting
    this.settings.viewMode = mode;
    this.storage.updateSettings(this.settings);
  }

  // Settings Management
  async loadSettings() {
    this.elements.themeSelect.value = this.settings.theme || 'dark';
    this.elements.languageSelect.value = this.settings.language || 'en';
    this.elements.autoSaveCheckbox.checked = this.settings.autoSave !== false;
    this.elements.autoPasteCheckbox.checked = this.settings.autoPaste !== false;
    this.elements.floatingIconCheckbox.checked = this.settings.floatingIcon !== false;
    this.elements.aiProviderSelect.value = this.settings.aiProvider || 'openai';
    this.elements.aiApiKey.value = this.settings.aiApiKey || '';
  }

  async changeTheme(theme) {
    this.settings.theme = theme;
    this.applyTheme(theme);
    await this.storage.updateSettings(this.settings);
  }

  applyTheme(theme) {
    const themeCss = document.getElementById('theme-css');
    if (theme === 'light') {
      themeCss.href = 'themes/light.css';
    } else if (theme === 'auto') {
      // Auto theme based on system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      themeCss.href = prefersDark ? 'themes/dark.css' : 'themes/light.css';
    } else {
      themeCss.href = 'themes/dark.css';
    }
  }

  async changeLanguage(language) {
    this.settings.language = language;
    this.applyLanguage(language);
    await this.storage.updateSettings(this.settings);
  }

  applyLanguage(language) {
    // In a real implementation, this would load translations
    console.log(`Language changed to: ${language}`);
  }

  async toggleAutoSave(enabled) {
    this.settings.autoSave = enabled;
    await this.storage.updateSettings(this.settings);
  }

  async toggleAutoPaste(enabled) {
    this.settings.autoPaste = enabled;
    await this.storage.updateSettings(this.settings);
  }

  async toggleFloatingIcon(enabled) {
    this.settings.floatingIcon = enabled;
    await this.storage.updateSettings(this.settings);
  }

  async changeAIProvider(provider) {
    this.settings.aiProvider = provider;
    await this.storage.updateSettings(this.settings);
  }

  async updateAIApiKey(apiKey) {
    this.settings.aiApiKey = apiKey;
    await this.storage.updateSettings(this.settings);
    
    // Test API key
    if (apiKey) {
      const isConnected = await this.aiIntegration.setApiKey(this.settings.aiProvider, apiKey);
      if (isConnected) {
        this.showNotification('API key connected successfully', 'success');
      } else {
        this.showNotification('Failed to connect with API key', 'error');
      }
    }
  }

  applySettings() {
    // Apply all settings to UI
    this.applyTheme(this.settings.theme || 'dark');
    this.applyLanguage(this.settings.language || 'en');
  }

  // Import/Export Operations
  handleImport() {
    this.elements.importFileInput.click();
  }

  async handleFileImport(files) {
    if (!files || files.length === 0) return;
    
    try {
      const file = files[0];
      const text = await file.text();
      
      if (file.name.endsWith('.json')) {
        const data = JSON.parse(text);
        await this.importPromptsFromJSON(data);
      } else if (file.name.endsWith('.csv')) {
        await this.importPromptsFromCSV(text);
      } else if (file.name.endsWith('.md')) {
        await this.importPromptsFromMarkdown(text);
      } else {
        this.showNotification('Unsupported file format', 'error');
      }
    } catch (error) {
      console.error('❌ Failed to import file:', error);
      this.showNotification('Failed to import file', 'error');
    }
  }

  async importPromptsFromJSON(data) {
    try {
      if (data.folders) {
        for (const folder of data.folders) {
          await this.storage.createFolder(folder);
        }
      }
      
      if (data.prompts) {
        for (const prompt of data.prompts) {
          await this.storage.createPrompt(prompt);
        }
      }
      
      this.showNotification('Data imported successfully', 'success');
      this.loadInitialData();
      this.showFolderView();
    } catch (error) {
      console.error('❌ Failed to import JSON data:', error);
      this.showNotification('Failed to import JSON data', 'error');
    }
  }

  async importPromptsFromCSV(csvText) {
    try {
      const lines = csvText.split('\n');
      const headers = lines[0].split(',').map(h => h.trim());
      
      const prompts = [];
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim());
        const prompt = {};
        
        headers.forEach((header, index) => {
          prompt[header.toLowerCase()] = values[index];
        });
        
        prompts.push(prompt);
      }
      
      for (const prompt of prompts) {
        await this.storage.createPrompt(prompt);
      }
      
      this.showNotification('CSV imported successfully', 'success');
      this.loadInitialData();
      this.showFolderView();
    } catch (error) {
      console.error('❌ Failed to import CSV data:', error);
      this.showNotification('Failed to import CSV data', 'error');
    }
  }

  async importPromptsFromMarkdown(markdownText) {
    try {
      // Simple markdown parser - in a real implementation, use a proper parser
      const prompts = [];
      const sections = markdownText.split('## ').filter(s => s.trim());
      
      for (const section of sections) {
        const lines = section.split('\n');
        const title = lines[0].trim();
        const content = lines.slice(1).join('\n').replace(/^#+\s*/gm, '').trim();
        
        if (title && content) {
          prompts.push({
            title,
            content,
            description: `Imported from markdown`,
            tags: ['imported'],
            platform: 'universal'
          });
        }
      }
      
      for (const prompt of prompts) {
        await this.storage.createPrompt(prompt);
      }
      
      this.showNotification('Markdown imported successfully', 'success');
      this.loadInitialData();
      this.showFolderView();
    } catch (error) {
      console.error('❌ Failed to import markdown data:', error);
      this.showNotification('Failed to import markdown data', 'error');
    }
  }

  async handleExport() {
    try {
      const data = await this.storage.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-prompt-master-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      
      URL.revokeObjectURL(url);
      this.showNotification('Data exported successfully', 'success');
    } catch (error) {
      console.error('❌ Failed to export data:', error);
      this.showNotification('Failed to export data', 'error');
    }
  }

  // AI Operations
  showAIOptimizeDialog() {
    const promptText = prompt('Enter prompt text to optimize:');
    if (promptText && promptText.trim()) {
      this.optimizePromptWithAI(promptText.trim());
    }
  }

  async optimizePromptWithAI(promptText) {
    try {
      this.showLoading('Optimizing prompt...');
      
      const optimizedPrompt = await this.aiIntegration.optimizeText(promptText);
      
      // Copy to clipboard
      await navigator.clipboard.writeText(optimizedPrompt);
      
      this.hideLoading();
      this.showNotification('Prompt optimized and copied to clipboard!', 'success');
    } catch (error) {
      console.error('❌ Failed to optimize prompt:', error);
      this.hideLoading();
      this.showNotification('Failed to optimize prompt', 'error');
    }
  }

  showGeneratePromptDialog() {
    const description = prompt('Describe the prompt you want to generate:');
    if (description && description.trim()) {
      this.generatePromptWithAI(description.trim());
    }
  }

  async generatePromptWithAI(description) {
    try {
      this.showLoading('Generating prompt...');
      
      const generatedPrompt = await this.aiIntegration.generatePrompt(description);
      
      // Create the prompt
      await this.storage.createPrompt(generatedPrompt);
      
      this.hideLoading();
      this.showNotification('Prompt generated successfully!', 'success');
      
      // Refresh UI
      this.loadInitialData();
      this.showFolderView();
    } catch (error) {
      console.error('❌ Failed to generate prompt:', error);
      this.hideLoading();
      this.showNotification('Failed to generate prompt', 'error');
    }
  }

  async handleQuickPaste() {
    try {
      const lastUsedPrompt = await this.storage.getLastUsedPrompt();
      if (lastUsedPrompt) {
        await this.copyPrompt(lastUsedPrompt);
      } else {
        this.showNotification('No recently used prompt found', 'info');
      }
    } catch (error) {
      console.error('❌ Failed to quick paste:', error);
      this.showNotification('Failed to quick paste', 'error');
    }
  }

  // Utility Methods
  showLoading(message = 'Loading...') {
    this.updateStatus(message);
    // Could show a loading overlay here
  }

  hideLoading() {
    this.updateStatus('Ready');
    // Could hide loading overlay here
  }

  updateStatus(message) {
    this.elements.statusText.textContent = message;
  }

  showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after delay
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }

  showError(message) {
    this.showNotification(message, 'error');
  }

  showModal(content) {
    this.elements.modalContainer.innerHTML = content;
    this.elements.modalOverlay.style.display = 'flex';
  }

  hideModal() {
    this.elements.modalOverlay.style.display = 'none';
    this.elements.modalContainer.innerHTML = '';
  }

  minimizeWindow() {
    window.minimize();
  }

  // Keyboard Shortcuts
  handleKeyboardShortcut(e) {
    // Ctrl/Cmd + K: Focus search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      this.elements.searchInput.focus();
    }
    
    // Ctrl/Cmd + N: New prompt
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
      e.preventDefault();
      this.showCreatePromptDialog();
    }
    
    // Ctrl/Cmd + S: Save (in editor)
    if ((e.ctrlKey || e.metaKey) && e.key === 's' && this.currentView === 'editor') {
      e.preventDefault();
      this.savePrompt();
    }
    
    // Escape: Close modal or cancel
    if (e.key === 'Escape') {
      if (this.elements.modalOverlay.style.display !== 'none') {
        this.hideModal();
      } else if (this.currentView === 'editor') {
        this.cancelPromptEdit();
      } else if (this.currentView === 'settings') {
        this.hideSettingsPanel();
      }
    }
  }

  // Window Events
  handleBeforeUnload(e) {
    // Save any unsaved drafts
    if (this.currentView === 'editor') {
      const content = this.elements.promptContent.value.trim();
      if (content) {
        this.savePromptDraft();
      }
    }
  }

  // Tour and Help
  startTour() {
    this.showNotification('Tour feature coming soon!', 'info');
  }

  showHelp() {
    const helpContent = `
      <div class="help-content">
        <h2>Keyboard Shortcuts</h2>
        <ul>
          <li><strong>Ctrl/Cmd + K</strong> - Focus search</li>
          <li><strong>Ctrl/Cmd + N</strong> - New prompt</li>
          <li><strong>Ctrl/Cmd + S</strong> - Save prompt</li>
          <li><strong>Escape</strong> - Close modal/cancel</li>
        </ul>
        
        <h2>Features</h2>
        <ul>
          <li>📁 Organize prompts in folders</li>
          <li>🏷️ Tag and categorize prompts</li>
          <li>🔍 Search and filter prompts</li>
          <li>🤖 AI-powered optimization</li>
          <li>📋 Quick copy to clipboard</li>
          <li>🌐 Multi-platform support</li>
          <li>⚙️ Customizable settings</li>
        </ul>
        
        <div class="modal-actions">
          <button class="btn primary" onclick="app.hideModal()">Close</button>
        </div>
      </div>
    `;
    this.showModal(helpContent);
  }

  showFeedback() {
    const feedbackContent = `
      <div class="feedback-content">
        <h2>Send Feedback</h2>
        <p>We'd love to hear your thoughts and suggestions!</p>
        
        <div class="form-group">
          <label>Your Email</label>
          <input type="email" class="form-input" placeholder="your@email.com">
        </div>
        
        <div class="form-group">
          <label>Feedback Type</label>
          <select class="form-select">
            <option value="bug">Bug Report</option>
            <option value="feature">Feature Request</option>
            <option value="general">General Feedback</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>Message</label>
          <textarea class="form-textarea" rows="5" placeholder="Your feedback..."></textarea>
        </div>
        
        <div class="modal-actions">
          <button class="btn secondary" onclick="app.hideModal()">Cancel</button>
          <button class="btn primary" onclick="app.submitFeedback()">Send Feedback</button>
        </div>
      </div>
    `;
    this.showModal(feedbackContent);
  }

  submitFeedback() {
    this.showNotification('Thank you for your feedback!', 'success');
    this.hideModal();
  }

  showAbout() {
    const aboutContent = `
      <div class="about-content">
        <h2>AI Prompt Master Pro</h2>
        <p>Version 2.0.0</p>
        <p>The ultimate AI prompt management solution with multi-platform support, advanced automation, and AI-powered optimization.</p>
        
        <h3>Features</h3>
        <ul>
          <li>🤖 Multi-platform AI support</li>
          <li>📁 Advanced folder organization</li>
          <li>🧠 AI-powered prompt optimization</li>
          <li>⚡ Automation and batch operations</li>
          <li>🌐 Cloud synchronization</li>
          <li>🎨 Beautiful, responsive interface</li>
        </ul>
        
        <h3>Created with ❤️ by</h3>
        <p>AI Prompt Master Team</p>
        
        <div class="modal-actions">
          <button class="btn primary" onclick="app.hideModal()">Close</button>
        </div>
      </div>
    `;
    this.showModal(aboutContent);
  }

  // Data Management
  async exportAllData() {
    try {
      const data = await this.storage.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `ai-prompt-master-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      
      URL.revokeObjectURL(url);
      this.showNotification('All data exported successfully', 'success');
    } catch (error) {
      console.error('❌ Failed to export data:', error);
      this.showNotification('Failed to export data', 'error');
    }
  }

  async importAllData() {
    this.elements.importDataInput.click();
  }

  async handleDataImport(files) {
    if (!files || files.length === 0) return;
    
    try {
      const file = files[0];
      const text = await file.text();
      const data = JSON.parse(text);
      
      await this.storage.importData(data);
      
      this.showNotification('All data imported successfully', 'success');
      this.loadInitialData();
      this.showFolderView();
    } catch (error) {
      console.error('❌ Failed to import data:', error);
      this.showNotification('Failed to import data', 'error');
    }
  }

  async clearAllData() {
    if (confirm('Are you sure you want to clear ALL data? This action cannot be undone!')) {
      try {
        await this.storage.clearAllData();
        this.showNotification('All data cleared successfully', 'success');
        this.loadInitialData();
        this.showWelcomeScreen();
      } catch (error) {
        console.error('❌ Failed to clear data:', error);
        this.showNotification('Failed to clear data', 'error');
      }
    }
  }

  async importSampleData() {
    try {
      const sampleData = {
        folders: [
          {
            id: 'sample_folder',
            name: 'Sample Prompts',
            description: 'Example prompts to get you started',
            color: '#4A90E2',
            icon: '📝',
            prompts: [],
            metadata: {
              created: new Date().toISOString(),
              modified: new Date().toISOString(),
              promptCount: 3
            }
          }
        ],
        prompts: [
          {
            id: 'sample_prompt_1',
            title: 'Creative Writing Assistant',
            content: `You are a creative writing assistant. Please help me with the following writing task:

{task}

Please provide:
1. A creative and engaging response
2. Well-structured content with proper flow
3. Appropriate tone and style for the target audience
4. Suggestions for improvement if needed`,
            description: 'Help with creative writing tasks',
            tags: ['writing', 'creative', 'assistant'],
            folderId: 'sample_folder',
            variables: [
              { name: 'task', type: 'text', default: '', required: true }
            ],
            platform: 'universal',
            metadata: {
              created: new Date().toISOString(),
              modified: new Date().toISOString(),
              usageCount: 0,
              effectiveness: 0.8,
              version: 1
            }
          },
          {
            id: 'sample_prompt_2',
            title: 'Code Review Expert',
            content: `You are an expert code reviewer. Please review the following {language} code:

\`\`\`{language}
{code}
\`\`\`

Please analyze this code for:
1. Code quality and best practices
2. Potential bugs and security issues
3. Performance optimizations
4. Readability and maintainability
5. Suggest improvements with specific examples`,
            description: 'Professional code review assistance',
            tags: ['programming', 'code-review', 'development'],
            folderId: 'sample_folder',
            variables: [
              { name: 'language', type: 'text', default: 'javascript', required: true },
              { name: 'code', type: 'text', default: '', required: true }
            ],
            platform: 'universal',
            metadata: {
              created: new Date().toISOString(),
              modified: new Date().toISOString(),
              usageCount: 0,
              effectiveness: 0.9,
              version: 1
            }
          },
          {
            id: 'sample_prompt_3',
            title: 'Research Assistant',
            content: `You are a research assistant with expertise in {field}. Please help me research the following topic:

{topic}

Please provide:
1. Comprehensive overview of the topic
2. Key concepts and terminology
3. Current state of research
4. Important sources and references
5. Areas for further investigation`,
            description: 'Academic and professional research assistance',
            tags: ['research', 'academic', 'analysis'],
            folderId: 'sample_folder',
            variables: [
              { name: 'field', type: 'text', default: '', required: true },
              { name: 'topic', type: 'text', default: '', required: true }
            ],
            platform: 'universal',
            metadata: {
              created: new Date().toISOString(),
              modified: new Date().toISOString(),
              usageCount: 0,
              effectiveness: 0.85,
              version: 1
            }
          }
        ]
      };
      
      await this.storage.importData(sampleData);
      this.showNotification('Sample data imported successfully', 'success');
      this.loadInitialData();
      this.showFolderView();
    } catch (error) {
      console.error('❌ Failed to import sample data:', error);
      this.showNotification('Failed to import sample data', 'error');
    }
  }

  // Refresh and Reload
  async refreshFolders() {
    try {
      this.folders = await this.storage.getFolders();
      this.loadFolderTree();
      this.updateStats();
      this.showNotification('Folders refreshed', 'success');
    } catch (error) {
      console.error('❌ Failed to refresh folders:', error);
      this.showNotification('Failed to refresh folders', 'error');
    }
  }

  collapseAllFolders() {
    const toggles = document.querySelectorAll('.folder-toggle');
    toggles.forEach(toggle => {
      toggle.classList.remove('expanded');
      toggle.textContent = '▶';
    });
  }

  expandAllFolders() {
    const toggles = document.querySelectorAll('.folder-toggle');
    toggles.forEach(toggle => {
      toggle.classList.add('expanded');
      toggle.textContent = '▼';
    });
  }

  // Editor Features
  toggleEditorPreview() {
    const preview = this.elements.editorPreview;
    const isVisible = preview.style.display !== 'none';
    preview.style.display = isVisible ? 'none' : 'block';
    
    this.elements.editorPreviewBtn.textContent = isVisible ? '👁️ Preview' : '👁️ Hide Preview';
  }

  showVariablesDialog() {
    const variablesContent = `
      <div class="variables-content">
        <h2>Variables Guide</h2>
        <p>Variables allow you to create dynamic prompts with placeholders that can be filled in when used.</p>
        
        <h3>Syntax</h3>
        <pre><code>{{variable_name}}</code></pre>
        
        <h3>Example Variables</h3>
        <div class="variables-examples">
          <div class="variable-example">
            <code>{{topic}}</code>
            <p>Topic to write about</p>
          </div>
          <div class="variable-example">
            <code>{{language}}</code>
            <p>Programming language</p>
          </div>
          <div class="variable-example">
            <code>{{audience}}</code>
            <p>Target audience</p>
          </div>
        </div>
        
        <h3>Variable Configuration</h3>
        <p>Configure variables in the JSON format:</p>
        <pre><code>[
  {
    "name": "topic",
    "type": "text",
    "default": "",
    "required": true
  }
]</code></pre>
        
        <div class="modal-actions">
          <button class="btn primary" onclick="app.hideModal()">Got it!</button>
        </div>
      </div>
    `;
    this.showModal(variablesContent);
  }

  showEditorSettings() {
    this.showNotification('Editor settings coming soon!', 'info');
  }

  showAdvancedFilter() {
    this.showNotification('Advanced filters coming soon!', 'info');
  }

  showFolderSettings() {
    this.showNotification('Folder settings coming soon!', 'info');
  }

  editCurrentFolder() {
    if (this.currentFolder) {
      this.editFolder(this.currentFolder.id);
    }
  }

  // Initialize the app
  async init() {
    await this.initialize();
  }
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.app = new PopupApp();
  window.app.init();
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PopupApp;
}