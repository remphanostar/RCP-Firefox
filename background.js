// RCP - Right Click Prompt Firefox Extension
// Converted from Chrome Manifest V3 to Firefox Manifest V2

// Preloaded prompts data
const PRELOADED_PROMPTS = {
  folders: {
    "Writing & Content": {
      name: "Writing & Content",
      description: "Prompts for writing, content creation, and creative tasks",
      prompts: []
    },
    "Coding & Development": {
      name: "Coding & Development", 
      description: "Programming, debugging, and software development prompts",
      prompts: []
    },
    "Analysis & Research": {
      name: "Analysis & Research",
      description: "Data analysis, research, and critical thinking prompts", 
      prompts: []
    },
    "Business & Productivity": {
      name: "Business & Productivity",
      description: "Business, productivity, and professional prompts",
      prompts: []
    },
    "Education & Learning": {
      name: "Education & Learning",
      description: "Educational content and learning-focused prompts",
      prompts: []
    },
    "Creative & Artistic": {
      name: "Creative & Artistic",
      description: "Creative writing, art, and design prompts",
      prompts: []
    },
    "Communication": {
      name: "Communication",
      description: "Emails, messaging, and communication prompts",
      prompts: []
    },
    "Problem Solving": {
      name: "Problem Solving",
      description: "Logical reasoning and problem-solving prompts",
      prompts: []
    }
  },
  prompts: [
    {
      id: "writing_0",
      text: "Write a compelling blog post about the future of artificial intelligence",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "writing_1", 
      text: "Create a short story about a world where humans and AI coexist peacefully",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "writing_2",
      text: "Generate a product description for a new smart home device",
      source: "preloaded", 
      url: "generated"
    },
    {
      id: "writing_3",
      text: "Write a persuasive email to convince investors to fund your startup",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "writing_4",
      text: "Create a social media post announcing a new product launch",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "coding_0",
      text: "Write a Python function to sort a list of dictionaries by a specific key",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "coding_1",
      text: "Debug this JavaScript code and explain the issue: [code]",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "coding_2",
      text: "Create a React component for a responsive navigation menu",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "coding_3",
      text: "Explain the difference between REST and GraphQL APIs",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "coding_4",
      text: "Write a SQL query to find duplicate records in a table",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "analysis_0",
      text: "Analyze the current trends in machine learning and predict future developments",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "analysis_1",
      text: "Research the impact of remote work on employee productivity",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "analysis_2",
      text: "Compare and contrast different programming paradigms",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "business_0",
      text: "Create a business plan for a new tech startup",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "business_1",
      text: "Develop a project management strategy for a remote team",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "business_2",
      text: "Generate a SWOT analysis for a small business",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "education_0",
      text: "Explain quantum computing in simple terms for beginners",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "education_1",
      text: "Create a lesson plan for teaching programming to high school students",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "education_2",
      text: "Design an educational game to teach mathematics",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "creative_0",
      text: "Generate ideas for a science fiction novel",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "creative_1",
      text: "Create a character profile for a fantasy story",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "creative_2",
      text: "Design a logo concept for a creative agency",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "communication_0",
      text: "Write a professional email to apologize for a delay",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "communication_1",
      text: "Create a presentation outline for a team meeting",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "communication_2",
      text: "Draft a response to a customer complaint",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "problem_0",
      text: "Solve this logic puzzle: [puzzle description]",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "problem_1",
      text: "Optimize this algorithm for better performance",
      source: "preloaded",
      url: "generated"
    },
    {
      id: "problem_2",
      text: "Find the best solution for reducing production costs",
      source: "preloaded",
      url: "generated"
    }
  ]
};

// Function to discover new prompts
async function discoverNewPrompts(category) {
  // Sample prompts for different categories
  const promptTemplates = {
    writing: [
      { title: "Blog Post Ideas", text: "Generate 10 engaging blog post ideas about [topic] that will resonate with [target audience]." },
      { title: "Creative Story", text: "Write a short story about [character] who discovers [mysterious object] in [setting]." },
      { title: "Product Description", text: "Create a compelling product description for [product] that highlights [key features] and appeals to [target customers]." },
      { title: "Social Media Content", text: "Write a week's worth of social media posts for [business] focusing on [theme]." },
      { title: "Email Newsletter", text: "Draft an engaging email newsletter for [company] announcing [news/update] with a call to action." }
    ],
    coding: [
      { title: "Function Generator", text: "Write a [language] function that [function description] with proper error handling." },
      { title: "Code Review", text: "Review this [language] code and suggest improvements for [specific aspect like performance/readability]." },
      { title: "Debug Helper", text: "Help debug this [language] code that's supposed to [expected behavior] but instead [current behavior]." },
      { title: "Algorithm Design", text: "Design an efficient algorithm to solve [problem description] and explain its time complexity." },
      { title: "API Integration", text: "Show me how to integrate [API name] into a [framework] application with proper authentication." }
    ],
    analysis: [
      { title: "Data Analysis", text: "Analyze this dataset about [topic] and identify key trends, patterns, and insights." },
      { title: "Market Research", text: "Conduct market research for [industry/product] including competitor analysis and market opportunities." },
      { title: "SWOT Analysis", text: "Perform a comprehensive SWOT analysis for [company/project/idea]." },
      { title: "Risk Assessment", text: "Identify and evaluate potential risks for [project/situation] and suggest mitigation strategies." },
      { title: "Trend Analysis", text: "Analyze current trends in [field/industry] and predict future developments over the next [timeframe]." }
    ],
    business: [
      { title: "Business Plan", text: "Create a comprehensive business plan for [business idea] including market analysis, financial projections, and growth strategy." },
      { title: "Marketing Strategy", text: "Develop a marketing strategy for [product/service] targeting [audience] with specific tactics and KPIs." },
      { title: "Project Proposal", text: "Write a project proposal for [project] outlining objectives, timeline, budget, and expected outcomes." },
      { title: "Process Improvement", text: "Analyze current [business process] and suggest improvements to increase efficiency and reduce costs." },
      { title: "Customer Journey", text: "Map out the customer journey for [product/service] and identify opportunities for enhancement." }
    ],
    education: [
      { title: "Lesson Plan", text: "Create a detailed lesson plan for teaching [subject] to [grade level/age group] with learning objectives and activities." },
      { title: "Study Guide", text: "Develop a comprehensive study guide for [topic] including key concepts, examples, and practice questions." },
      { title: "Educational Content", text: "Write engaging educational content about [topic] for [target audience] with clear explanations." },
      { title: "Assessment Questions", text: "Create a set of assessment questions for [subject] that test [specific skills/knowledge]." },
      { title: "Learning Objectives", text: "Define clear learning objectives for [course/lesson] and suggest appropriate teaching methods." }
    ],
    creative: [
      { title: "Character Development", text: "Develop a detailed character profile for a [type of character] in [genre] including backstory and motivations." },
      { title: "World Building", text: "Create a rich fictional world for [genre] including geography, culture, and rules." },
      { title: "Plot Ideas", text: "Generate 5 plot ideas for [genre] stories with compelling conflicts and character arcs." },
      { title: "Design Concept", text: "Create a design concept for [product/art piece] inspired by [theme/style]." },
      { title: "Creative Prompt", text: "Write a creative writing prompt that combines [element 1] and [element 2] in an unexpected way." }
    ],
    communication: [
      { title: "Professional Email", text: "Write a professional email to [recipient] regarding [subject] with appropriate tone and structure." },
      { title: "Presentation Outline", text: "Create a presentation outline for [topic] with key points, supporting evidence, and visual elements." },
      { title: "Meeting Agenda", text: "Develop a meeting agenda for [meeting type] with time allocations and discussion points." },
      { title: "Press Release", text: "Write a press release announcing [news/event] with quotes and contact information." },
      { title: "Customer Response", text: "Draft a response to a customer [complaint/inquiry] about [product/service] that addresses their concerns." }
    ],
    problems: [
      { title: "Problem Solving", text: "Help solve this problem: [problem description] by breaking it down into steps and proposing solutions." },
      { title: "Decision Making", text: "Analyze this decision situation: [scenario] and evaluate the options with pros and cons." },
      { title: "Optimization", text: "Optimize this [process/system] for better [performance/efficiency/cost-effectiveness]." },
      { title: "Troubleshooting", text: "Troubleshoot this issue: [problem description] by identifying potential causes and solutions." },
      { title: "Strategic Planning", text: "Develop a strategic plan to achieve [goal] given [constraints/resources]." }
    ]
  };

  // Get prompts for the requested category
  let prompts = [];
  
  if (category === 'all') {
    // Return a mix of prompts from all categories
    Object.keys(promptTemplates).forEach(cat => {
      const categoryPrompts = promptTemplates[cat].map(template => ({
        ...template,
        category: cat
      }));
      prompts.push(...categoryPrompts.slice(0, 2)); // Take 2 from each category
    });
  } else if (promptTemplates[category]) {
    // Return prompts for the specific category
    prompts = promptTemplates[category].map(template => ({
      ...template,
      category: category
    }));
  }

  // Add some variation to make prompts more unique
  prompts = prompts.map(prompt => ({
    ...prompt,
    text: prompt.text.replace(/\[([^\]]+)\]/g, (match, placeholder) => {
      // Replace placeholders with category-appropriate suggestions
      const replacements = {
        '[topic]': ['artificial intelligence', 'sustainable living', 'digital marketing', 'personal finance'],
        '[target audience]': ['young professionals', 'small business owners', 'students', 'parents'],
        '[character]': ['a curious scientist', 'a retired detective', 'a young artist', 'an ambitious entrepreneur'],
        '[mysterious object]': ['an ancient artifact', 'a strange device', 'a hidden letter', 'a mysterious key'],
        '[setting]': ['a futuristic city', 'a quiet village', 'a bustling marketplace', 'a remote island'],
        '[product]': ['smart home device', 'mobile app', 'online course', 'consulting service'],
        '[key features]': ['ease of use', 'cost-effectiveness', 'innovative technology', 'environmental benefits'],
        '[business]': ['tech startup', 'local restaurant', 'online retailer', 'consulting firm'],
        '[theme]': ['productivity tips', 'industry insights', 'customer success stories', 'behind-the-scenes'],
        '[company]': ['InnovateCorp', 'GreenSolutions', 'TechForward', 'CreativeMinds'],
        '[news/update]': ['new product launch', 'company expansion', 'partnership announcement', 'award recognition'],
        '[language]': ['Python', 'JavaScript', 'Java', 'C++'],
        '[function description]': ['sort an array of objects', 'validate user input', 'connect to a database', 'process CSV files'],
        '[specific aspect like performance/readability]': ['performance optimization', 'code readability', 'security best practices', 'maintainability'],
        '[expected behavior]': ['return sorted results', 'validate email format', 'save data to database', 'generate PDF report'],
        '[current behavior]': ['returning unsorted data', 'accepting invalid input', 'throwing database errors', 'failing to generate report'],
        '[problem description]': ['finding shortest path in graph', 'sorting large datasets efficiently', 'implementing search functionality', 'managing user authentication'],
        '[framework]': ['React', 'Vue.js', 'Angular', 'Node.js'],
        '[API name]': ['Google Maps API', 'Stripe API', 'Twitter API', 'OpenAI API'],
        '[industry/product]': ['electric vehicles', 'plant-based foods', 'remote work tools', 'sustainable fashion'],
        '[project/situation]': ['software development project', 'market expansion', 'product launch', 'team restructuring'],
        '[field/industry]': ['artificial intelligence', 'renewable energy', 'e-commerce', 'healthcare technology'],
        '[timeframe]': ['next 5 years', 'coming decade', 'next 2 years', 'near future'],
        '[business idea]': ['mobile app for language learning', 'sustainable packaging solution', 'online therapy platform', 'AI-powered content creation tool'],
        '[product/service]': ['project management software', 'online fitness classes', 'meal delivery service', 'virtual event platform'],
        '[audience]': ['millennials', 'small businesses', 'enterprise clients', 'healthcare professionals'],
        '[project]': ['website redesign', 'mobile app development', 'marketing campaign', 'product launch'],
        '[business process]': ['customer onboarding', 'inventory management', 'order processing', 'employee training'],
        '[subject]': ['mathematics', 'history', 'science', 'literature'],
        '[grade level/age group]': ['elementary school students', 'high school students', 'college freshmen', 'adult learners'],
        '[topic]': ['climate change', 'ancient civilizations', 'quantum physics', 'creative writing'],
        '[specific skills/knowledge]': ['algebraic problem-solving', 'historical analysis', 'scientific method', 'literary analysis'],
        '[type of character]': ['hero', 'villain', 'mentor', 'sidekick'],
        '[genre]': ['science fiction', 'fantasy', 'mystery', 'romance'],
        '[element 1]': ['technology', 'nature', 'art', 'music'],
        '[element 2]': ['emotion', 'logic', 'tradition', 'innovation'],
        '[recipient]': ['a potential client', 'your manager', 'a customer', 'a colleague'],
        '[subject]': ['project proposal', 'meeting request', 'follow-up discussion', 'status update'],
        '[meeting type]': ['team standup', 'project kickoff', 'client presentation', 'strategy session'],
        '[news/event]': ['product launch', 'company milestone', 'partnership announcement', 'award recognition'],
        '[complaint/inquiry]': ['delayed delivery', 'product issue', 'service question', 'billing inquiry'],
        '[problem description]': ['declining user engagement', 'increasing operational costs', 'technical system failures', 'market competition challenges'],
        '[scenario]': ['choosing between two job offers', 'deciding whether to expand to a new market', 'selecting a technology stack', 'allocating project resources'],
        '[process/system]': ['customer service workflow', 'data processing pipeline', 'inventory management system', 'communication protocols'],
        '[performance/efficiency/cost-effectiveness]': ['performance', 'efficiency', 'cost-effectiveness'],
        '[goal]': ['increase revenue by 20%', 'reduce customer churn', 'launch product in 6 months', 'improve team productivity'],
        '[constraints/resources]': ['limited budget', 'small team', 'tight deadline', 'existing technology stack']
      };
      
      const options = replacements[placeholder] || ['example', 'sample', 'test'];
      return options[Math.floor(Math.random() * options.length)];
    })
  }));

  // Shuffle prompts for variety
  prompts.sort(() => Math.random() - 0.5);
  
  // Return a subset (3-5 prompts)
  const count = Math.floor(Math.random() * 3) + 3; // 3-5 prompts
  return prompts.slice(0, count);
}
async function loadPreloadedPrompts() {
  try {
    // Check if prompts have already been loaded
    const result = await browser.storage.local.get(['preloadedPromptsLoaded']);
    if (result.preloadedPromptsLoaded) {
      return;
    }

    // Convert preloaded prompts to RCP format
    const folders = [];
    
    // Create folders from preloaded data
    Object.keys(PRELOADED_PROMPTS.folders).forEach(folderKey => {
      const folderData = PRELOADED_PROMPTS.folders[folderKey];
      const promptsInFolder = PRELOADED_PROMPTS.prompts.filter(prompt => 
        prompt.id.startsWith(folderKey.toLowerCase().replace(/\s+/g, '_').replace('&', 'and'))
      );
      
      const folder = {
        id: crypto.randomUUID(),
        name: folderData.name,
        description: folderData.description,
        prompts: promptsInFolder.map(prompt => ({
          id: prompt.id,
          title: prompt.text.length > 50 ? prompt.text.substring(0, 47) + '...' : prompt.text,
          text: prompt.text,
          source: prompt.source,
          url: prompt.url
        })),
        isImported: true
      };
      
      folders.push(folder);
    });

    // Save folders to storage
    await storageManager.saveFolders(folders);
    
    // Mark as loaded
    await browser.storage.local.set({ preloadedPromptsLoaded: true });
    
    console.log('Preloaded prompts loaded successfully');
  } catch (error) {
    console.error('Error loading preloaded prompts:', error);
  }
}

// Context menu IDs
const CONTEXT_MENU_IDS = {
  parent: 'rightClickPrompt',
  folder: (folderId) => `folder_${folderId}`,
  prompt: (promptId) => `prompt_${promptId}`
};

// Toast messages for clipboard operations
const toastMessages = [
  "Prompt copied to clipboard. Ready to paste!",
  "Prompt copied. Your clipboard is ready for use.",
  "Copied! Use this prompt where you need it.",
  "Your prompt is copied to clipboard.",
  "Prompt copied to clipboard.",
  "Prompt copied: Ready to use.",
  "Success! Prompt copied to clipboard.",
  "Clipboard updated with your prompt.",
  "Prompt copied and ready to use.",
  "Prompt copied to clipboard.",
  "Prompt copied successfully.",
  "Your prompt is now on your clipboard.",
  "Prompt copied to clipboard.",
  "Prompt copied. Ready to use.",
  "Prompt now in your clipboard.",
  "Prompt copied to clipboard.",
  "Prompt copied successfully.",
  "Prompt ready to paste.",
  "Prompt copied to clipboard.",
  "Clipboard updated with prompt.",
  "Prompt copied to clipboard.",
  "Prompt copied and ready to use.",
  "Prompt copied to clipboard."
];

function getRandomToastMessage() {
  return toastMessages[Math.floor(Math.random() * toastMessages.length)];
}

// Storage Manager
const storageManager = {
  getFolders: async function() {
    return new Promise((resolve) => {
      browser.storage.local.get(['folders'], (result) => {
        const folders = result.folders || [];
        // Ensure default folder exists
        if (folders.length === 0) {
          const defaultFolder = {
            id: crypto.randomUUID(),
            name: "Default",
            prompts: [],
            isImported: false
          };
          folders.push(defaultFolder);
          this.saveFolders(folders).then(() => resolve(folders));
        } else {
          resolve(folders);
        }
      });
    });
  },

  saveFolders: async function(folders) {
    return new Promise((resolve) => {
      browser.storage.local.set({ folders: folders }, () => {
        resolve();
      });
    });
  }
};

// Show toast notification on active tab
async function showToastOnActiveTab(message) {
  try {
    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) {
      console.log("No active tab found for toast notification");
      return;
    }

    // Check if the URL is restricted
    if (tab.url && (
      tab.url.startsWith('chrome://') ||
      tab.url.startsWith('chrome-extension://') ||
      tab.url.startsWith('devtools://') ||
      tab.url.startsWith('edge://') ||
      tab.url.startsWith('about:')
    )) {
      // Use badge notification for restricted URLs
      console.log("Using badge notification for restricted URL:", tab.url);
      browser.browserAction.setBadgeText({ text: "✓" });
      browser.browserAction.setBadgeBackgroundColor({ color: "#EF4444" });
      setTimeout(() => {
        browser.browserAction.setBadgeText({ text: "" });
      }, 2000);
      return;
    }

    // Check if we have scripting permission
    const hasScripting = await browser.permissions.contains({
      permissions: ['scripting']
    });

    if (hasScripting) {
      try {
        await browser.scripting.executeScript({
          target: { tabId: tab.id },
          func: (msg) => {
            // Clean up existing toasts
            const existingToasts = document.querySelectorAll('.rcp-toast');
            existingToasts.forEach(toast => {
              if (toast.parentNode) {
                try {
                  document.body.removeChild(toast);
                } catch (e) {
                  console.error('Error removing toast:', e);
                }
              }
            });

            // Create new toast
            const toast = document.createElement('div');
            toast.className = 'rcp-toast';
            toast.innerHTML = `
              <span class="rcp-toast-icon">📋</span>
              <span class="rcp-toast-text">${msg}</span>
            `;
            
            Object.assign(toast.style, {
              position: 'fixed',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#2D2D2D',
              color: '#FFFFFF',
              padding: '10px 16px',
              borderRadius: '8px',
              zIndex: '2147483647',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
              fontWeight: '500',
              fontSize: '14px',
              borderLeft: '4px solid #EF4444',
              opacity: '0',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              transition: 'opacity 200ms ease-out, transform 200ms ease-out'
            });

            document.body.appendChild(toast);
            
            // Force layout reflow
            void toast.offsetWidth;
            
            // Show toast
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%)';
            
            // Remove after 2 seconds
            setTimeout(() => {
              toast.style.opacity = '0';
              toast.style.transform = 'translateX(-50%) translateY(-10px)';
              setTimeout(() => {
                if (toast.parentNode) {
                  document.body.removeChild(toast);
                }
              }, 250);
            }, 2000);
            
            return toast;
          },
          args: [message]
        });
      } catch (e) {
        console.log("Toast script execution failed, using badge fallback:", e);
        // Fallback to badge notification
        browser.browserAction.setBadgeText({ text: "✓" });
        browser.browserAction.setBadgeBackgroundColor({ color: "#EF4444" });
        setTimeout(() => {
          browser.browserAction.setBadgeText({ text: "" });
        }, 2000);
      }
    } else {
      // Fallback: show badge notification
      browser.browserAction.setBadgeText({ text: "✓" });
      browser.browserAction.setBadgeBackgroundColor({ color: "#EF4444" });
      setTimeout(() => {
        browser.browserAction.setBadgeText({ text: "" });
      }, 2000);
    }
  } catch (error) {
    console.error('Error showing toast:', error);
    // Final fallback: ensure badge notification
    try {
      browser.browserAction.setBadgeText({ text: "✓" });
      browser.browserAction.setBadgeBackgroundColor({ color: "#EF4444" });
      setTimeout(() => {
        browser.browserAction.setBadgeText({ text: "" });
      }, 2000);
    } catch (e) {
      console.error('Even badge fallback failed:', e);
    }
  }
}

// Function to copy text to clipboard
async function copyToClipboard(text) {
  try {
    // Try using the Clipboard API directly
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (e) {
        console.log("Direct clipboard API failed, trying fallback methods", e);
      }
    }
    
    // Check if we're in a restricted URL
    const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
    
    if (activeTab?.url && (
        activeTab.url.startsWith('chrome://') || 
        activeTab.url.startsWith('chrome-extension://') ||
        activeTab.url.startsWith('devtools://') ||
        activeTab.url.startsWith('edge://') ||
        activeTab.url.startsWith('about:')
      )) {
      // Use background script clipboard API as fallback for restricted URLs
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(text);
          return true;
        }
      } catch (e) {
        console.error("Unable to copy in restricted URL context:", e);
        return false;
      }
    }
    
    // For regular URLs, try using executeScript
    if (activeTab?.id) {
      const hasPermission = await browser.permissions.contains({
        permissions: ['scripting', 'activeTab']
      });
      
      if (hasPermission) {
        try {
          const result = await browser.scripting.executeScript({
            target: { tabId: activeTab.id },
            func: (textToCopy) => {
              try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  navigator.clipboard.writeText(textToCopy);
                  return true;
                }
                
                // Fallback to execCommand
                const textarea = document.createElement('textarea');
                textarea.value = textToCopy;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                const success = document.execCommand('copy');
                document.body.removeChild(textarea);
                return success;
              } catch (e) {
                console.error("In-page clipboard operation failed:", e);
                return false;
              }
            },
            args: [text]
          });
          
          return result && result[0] && result[0].result === true;
        } catch (e) {
          console.error("Script execution for clipboard failed:", e);
        }
      }
    }
    
    return false;
  } catch (error) {
    console.error('Error copying to clipboard:', error);
    return false;
  }
}

// Function to rebuild context menu
async function rebuildContextMenu() {
  // Remove existing menu items
  await browser.contextMenus.removeAll();

  // Create parent menu
  browser.contextMenus.create({
    id: CONTEXT_MENU_IDS.parent,
    title: "Right Click Prompt",
    contexts: ["all"]
  });

  // Get folders from storage
  const folders = await storageManager.getFolders();

  // Separate regular and imported folders
  const regularFolders = folders.filter(f => !f.isImported);
  const importedFolders = folders.filter(f => f.isImported);

  // Create menu items for regular folders
  if (regularFolders.length > 0) {
    browser.contextMenus.create({
      id: 'regular_prompts_header',
      parentId: CONTEXT_MENU_IDS.parent,
      title: 'My Prompts',
      type: 'normal',
      enabled: false,
      contexts: ["all"]
    });

    regularFolders.forEach(folder => {
      // Create folder submenu
      browser.contextMenus.create({
        id: CONTEXT_MENU_IDS.folder(folder.id),
        parentId: CONTEXT_MENU_IDS.parent,
        title: folder.name,
        contexts: ["all"]
      });

      // Create menu items for each prompt in the folder
      folder.prompts.forEach(prompt => {
        browser.contextMenus.create({
          id: CONTEXT_MENU_IDS.prompt(prompt.id),
          parentId: CONTEXT_MENU_IDS.folder(folder.id),
          title: prompt.title,
          contexts: ["all"]
        });
      });
    });
  }

  // Create menu items for imported folders
  if (importedFolders.length > 0) {
    // Add separator
    browser.contextMenus.create({
      id: 'separator',
      type: 'separator',
      parentId: CONTEXT_MENU_IDS.parent,
      contexts: ["all"]
    });

    // Add imported prompts header
    browser.contextMenus.create({
      id: 'imported_prompts_header',
      parentId: CONTEXT_MENU_IDS.parent,
      title: 'Imported Prompts',
      type: 'normal',
      enabled: false,
      contexts: ["all"]
    });

    importedFolders.forEach(folder => {
      // Create folder submenu
      browser.contextMenus.create({
        id: CONTEXT_MENU_IDS.folder(folder.id),
        parentId: CONTEXT_MENU_IDS.parent,
        title: folder.name,
        contexts: ["all"]
      });

      // Create menu items for each prompt in the folder
      folder.prompts.forEach(prompt => {
        browser.contextMenus.create({
          id: CONTEXT_MENU_IDS.prompt(prompt.id),
          parentId: CONTEXT_MENU_IDS.folder(folder.id),
          title: prompt.title,
          contexts: ["all"]
        });
      });
    });
  }
}

// Initialize extension on install or update
browser.runtime.onInstalled.addListener(async (details) => {
  await rebuildContextMenu();
  
  // Load preloaded prompts on new install
  if (details.reason === 'install') {
    await loadPreloadedPrompts();
  }
  
  // Show a usage tip notification for new installs
  if (details.reason === 'install') {
    const result = await browser.storage.local.get(['hasSeenRightClickTip']);
    if (!result.hasSeenRightClickTip) {
      // Create a notification
      browser.browserAction.setBadgeText({ text: "TIP" });
      browser.browserAction.setBadgeBackgroundColor({ color: "#4f46e5" });
      
      // Show a toast on the first active tab if we have permission
      try {
        const hasPermission = await browser.permissions.contains({
          permissions: ['scripting', 'activeTab']
        });
        
        if (hasPermission) {
          const tabs = await browser.tabs.query({ active: true, currentWindow: true });
          if (tabs && tabs.length > 0 && tabs[0]?.id) {
            const tabId = tabs[0].id;
            const url = tabs[0].url || '';
            
            // Skip restricted URLs
            if (!url.startsWith('chrome://') && 
                !url.startsWith('chrome-extension://') && 
                !url.startsWith('devtools://') && 
                !url.startsWith('edge://') && 
                !url.startsWith('about:')) {
              
              try {
                await browser.scripting.executeScript({
                  target: { tabId },
                  func: () => {
                    const toast = document.createElement('div');
                    toast.style.position = 'fixed';
                    toast.style.bottom = '20px';
                    toast.style.right = '20px';
                    toast.style.backgroundColor = '#4f46e5';
                    toast.style.color = 'white';
                    toast.style.padding = '12px 16px';
                    toast.style.borderRadius = '6px';
                    toast.style.zIndex = '9999';
                    toast.style.fontSize = '14px';
                    toast.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
                    toast.style.maxWidth = '300px';
                    toast.innerHTML = '<b>RCP Tip:</b> Right-click anywhere to access your saved prompts!';
                    
                    document.body.appendChild(toast);
                    
                    setTimeout(() => {
                      if (document.body.contains(toast)) {
                        document.body.removeChild(toast);
                      }
                    }, 8000);
                  }
                });
              } catch (scriptError) {
                console.error('Error executing script in tab:', scriptError);
              }
            }
          }
        }
      } catch (e) {
        console.error('Error showing tip:', e);
      }
      
      // Mark as seen
      await browser.storage.local.set({ hasSeenRightClickTip: true });
      
      // Clear badge after 5 seconds
      setTimeout(() => {
        browser.browserAction.setBadgeText({ text: "" });
      }, 5000);
    }
  }
});

// Listen for storage changes to update context menu
browser.storage.onChanged.addListener((changes) => {
  if (changes.folders) {
    rebuildContextMenu();
  }
});

// Handle context menu clicks
browser.contextMenus.onClicked.addListener(async (info) => {
  console.log('Context menu clicked:', info.menuItemId);
  
  // Handle prompt selection
  if (typeof info.menuItemId === 'string') {
    // Check if the menuItemId matches the prompt pattern
    const match = info.menuItemId.match(/^prompt_(.+)$/);
    if (match) {
      const promptId = match[1];
      const folders = await storageManager.getFolders();
      
      // Find the prompt in all folders
      let foundPrompt = null;
      for (const folder of folders) {
        const prompt = folder.prompts.find(p => p.id === promptId);
        if (prompt) {
          foundPrompt = prompt;
          break;
        }
      }
      
      if (foundPrompt) {
        try {
          // Get autoPaste setting
          const result = await browser.storage.local.get(['autoPaste']);
          const isAutoPasteEnabled = result.autoPaste ?? false;
          
          // Copy to clipboard (always do this as a fallback)
          const copied = await copyToClipboard(foundPrompt.text);
          
          // If autoPaste is enabled, try to paste the text directly
          if (isAutoPasteEnabled) {
            try {
              const hasScripting = await browser.permissions.contains({
                permissions: ['scripting', 'activeTab']
              });
              
              if (hasScripting) {
                const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
                
                if (tab?.id) {
                  // Skip restricted URLs
                  if (tab.url && (
                    tab.url.startsWith('chrome://') ||
                    tab.url.startsWith('chrome-extension://') ||
                    tab.url.startsWith('devtools://') ||
                    tab.url.startsWith('edge://') ||
                    tab.url.startsWith('about:')
                  )) {
                    showToastOnActiveTab(getRandomToastMessage());
                    return;
                  }

                  // Execute script to paste text
                  const results = await browser.scripting.executeScript({
                    target: { tabId: tab.id },
                    func: (text) => {
                      const activeElement = document.activeElement;
                      
                      if (activeElement && 
                          (activeElement.isContentEditable || 
                           activeElement.tagName === 'TEXTAREA' || 
                           (activeElement.tagName === 'INPUT' && 
                            ['text', 'search', 'url', 'tel', 'password'].includes(activeElement.getAttribute('type') || '')))) {
                        
                        if (activeElement.isContentEditable) {
                          return document.execCommand('insertText', false, text);
                        } else if (activeElement.tagName === 'TEXTAREA' || activeElement.tagName === 'INPUT') {
                          const inputElement = activeElement;
                          const start = inputElement.selectionStart || 0;
                          const end = inputElement.selectionEnd || 0;
                          const value = inputElement.value;
                          
                          inputElement.value = value.substring(0, start) + text + value.substring(end);
                          inputElement.selectionStart = inputElement.selectionEnd = start + text.length;
                          
                          const inputEvent = new Event('input', { bubbles: true });
                          const changeEvent = new Event('change', { bubbles: true });
                          inputElement.dispatchEvent(inputEvent);
                          inputElement.dispatchEvent(changeEvent);
                          
                          return true;
                        }
                      }
                      
                      // Try handling common editors
                      if (window.monaco && window.monaco.editor) {
                        const editors = window.monaco.editor.getEditors();
                        if (editors && editors.length > 0) {
                          editors[0].trigger('keyboard', 'type', { text });
                          return true;
                        }
                      }
                      
                      if (window.CodeMirror) {
                        let cmInstance = null;
                        if (activeElement && activeElement.CodeMirror) {
                          cmInstance = activeElement.CodeMirror;
                        } else {
                          const cmElements = document.querySelectorAll('.CodeMirror');
                          if (cmElements.length > 0) {
                            cmInstance = cmElements[0].CodeMirror;
                          }
                        }
                        
                        if (cmInstance) {
                          const doc = cmInstance.getDoc();
                          const cursor = doc.getCursor();
                          doc.replaceRange(text, cursor);
                          return true;
                        }
                      }
                      
                      return false;
                    },
                    args: [foundPrompt.text]
                  });

                  const pasteSuccess = results && results[0] && results[0].result === true;
                  
                  if (!pasteSuccess) {
                    showToastOnActiveTab(getRandomToastMessage());
                  }
                } else {
                  showToastOnActiveTab(getRandomToastMessage());
                }
              } else {
                showToastOnActiveTab(getRandomToastMessage());
              }
            } catch (error) {
              console.error("Error in auto-paste:", error);
              showToastOnActiveTab(getRandomToastMessage());
            }
          } else {
            // AutoPaste is disabled, show clipboard notification
            if (copied) {
              showToastOnActiveTab(getRandomToastMessage());
            } else {
              showToastOnActiveTab("Failed to copy to clipboard. Check permissions.");
            }
          }
        } catch (error) {
          console.error("Error handling prompt selection:", error);
          showToastOnActiveTab("Something went wrong. Please try again.");
        }
      }
    }
  }
});

// Listen for messages from popup and content scripts
browser.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background script received message:', message);
  
  if (message.action === 'getFolders') {
    storageManager.getFolders().then(folders => {
      const simpleFolders = folders.map(folder => ({
        id: folder.id,
        name: folder.name
      }));
      sendResponse({ folders: simpleFolders });
    });
    return true; // Indicates async response
  }
  
  if (message.action === 'getTheme') {
    browser.storage.local.get(['theme'], (result) => {
      const theme = result.theme || { isDark: true };
      sendResponse({ isDarkMode: theme.isDark });
    });
    return true;
  }
  
  if (message.action === 'createFolder') {
    const folderName = message.name;
    
    if (!folderName) {
      sendResponse({ success: false, error: 'Folder name is required' });
      return true;
    }
    
    storageManager.getFolders().then(folders => {
      const newFolder = {
        id: crypto.randomUUID(),
        name: folderName,
        prompts: [],
        isImported: false
      };
      
      folders.push(newFolder);
      
      storageManager.saveFolders(folders).then(() => {
        rebuildContextMenu();
        
        // Notify all tabs about the folder update
        browser.tabs.query({}, tabs => {
          tabs.forEach(tab => {
            if (tab.id) {
              browser.tabs.sendMessage(tab.id, { action: 'foldersUpdated' });
            }
          });
        });
        
        sendResponse({ success: true, folderId: newFolder.id });
      });
    });
    
    return true;
  }
  
  if (message.action === 'savePrompt') {
    (async () => {
      const { title, text, folderId } = message;
      
      if (!text || !folderId) {
        sendResponse({ success: false, error: 'Text and folder ID are required' });
        return;
      }
      
      try {
        const folders = await storageManager.getFolders();
        
        const folderIndex = folders.findIndex(folder => folder.id === folderId);
        
        if (folderIndex === -1) {
          sendResponse({ success: false, error: 'Folder not found' });
          return;
        }
        
        const newPrompt = {
          id: crypto.randomUUID(),
          title: title || 'Untitled Prompt',
          text: text,
          timestamp: new Date().toISOString()
        };
        
        folders[folderIndex].prompts.push(newPrompt);
        
        await storageManager.saveFolders(folders);
        
        try {
          await rebuildContextMenu();
        } catch (error) {
          console.error('Error rebuilding context menu:', error);
        }
        
        const activeTab = sender.tab;
        if (activeTab?.id) {
          showToastOnActiveTab('Prompt saved successfully!');
        }
        
        sendResponse({ success: true });
      } catch (error) {
        console.error('Error saving prompt:', error);
        sendResponse({ success: false, error: 'Failed to save prompt' });
      }
    })();
    
    return true;
  }
  
  if (message.action === 'enableAutoPaste') {
    browser.storage.local.set({ autoPaste: true });
    console.log('Auto-paste enabled');
    sendResponse({ success: true });
  } else if (message.action === 'disableAutoPaste') {
    browser.storage.local.set({ autoPaste: false });
    console.log('Auto-paste disabled');
    sendResponse({ success: true });
  } else if (message.action === 'getTextToPromptEnabled') {
    browser.storage.local.get(['textToPromptEnabled'], (result) => {
      const isEnabled = result.textToPromptEnabled !== undefined ? result.textToPromptEnabled : true;
      sendResponse({ enabled: isEnabled });
    });
    return true;
  } else if (message.action === 'discoverPrompts') {
    (async () => {
      try {
        const category = message.category;
        const discoveredPrompts = await discoverNewPrompts(category);
        
        if (discoveredPrompts.length > 0) {
          // Get existing folders
          const folders = await storageManager.getFolders();
          
          // Find or create appropriate folder
          let targetFolder = folders.find(f => f.name.toLowerCase().includes(category.toLowerCase()) || 
                                                 f.name.toLowerCase().includes(category === 'all' ? 'discovered' : ''));
          
          if (!targetFolder && category !== 'all') {
            // Create a new folder for this category
            targetFolder = {
              id: crypto.randomUUID(),
              name: `Discovered ${category.charAt(0).toUpperCase() + category.slice(1)} Prompts`,
              prompts: [],
              isImported: true
            };
            folders.push(targetFolder);
          } else if (!targetFolder && category === 'all') {
            // Create a general discovered prompts folder
            targetFolder = {
              id: crypto.randomUUID(),
              name: 'Discovered Prompts',
              prompts: [],
              isImported: true
            };
            folders.push(targetFolder);
          }
          
          // Add discovered prompts to the folder
          discoveredPrompts.forEach(prompt => {
            const newPrompt = {
              id: crypto.randomUUID(),
              title: prompt.title,
              text: prompt.text,
              timestamp: new Date().toISOString(),
              source: prompt.source || 'discovered',
              url: prompt.url || 'generated'
            };
            targetFolder.prompts.push(newPrompt);
          });
          
          // Save updated folders
          await storageManager.saveFolders(folders);
          await rebuildContextMenu();
          
          sendResponse({ 
            success: true, 
            count: discoveredPrompts.length,
            message: `Discovered ${discoveredPrompts.length} new ${category} prompts`
          });
        } else {
          sendResponse({ 
            success: false, 
            error: 'No new prompts found for this category' 
          });
        }
      } catch (error) {
        console.error('Error discovering prompts:', error);
        sendResponse({ 
          success: false, 
          error: 'Failed to discover prompts: ' + error.message 
        });
      }
    })();
    
    return true;
  }
  
  return true;
});

// Listen for theme changes
browser.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.theme) {
    const newTheme = changes.theme.newValue;
    
    browser.tabs.query({}, (tabs) => {
      tabs.forEach(tab => {
        if (tab.id) {
          browser.tabs.sendMessage(tab.id, { 
            action: 'themeChanged', 
            isDarkMode: newTheme.isDark 
          }).catch(() => {
            // Ignore errors for inactive tabs
          });
        }
      });
    });
  }
});