// AI Prompt Master Pro - AI Integration Module
// Handles AI-powered features like prompt optimization and generation

class AIIntegration {
  constructor() {
    this.providers = {
      openai: {
        name: 'OpenAI',
        apiKey: null,
        baseUrl: 'https://api.openai.com/v1',
        models: ['gpt-4', 'gpt-3.5-turbo', 'gpt-4-turbo']
      },
      anthropic: {
        name: 'Anthropic',
        apiKey: null,
        baseUrl: 'https://api.anthropic.com',
        models: ['claude-3-opus', 'claude-3-sonnet', 'claude-3-haiku']
      },
      google: {
        name: 'Google',
        apiKey: null,
        baseUrl: 'https://generativelanguage.googleapis.com/v1',
        models: ['gemini-pro', 'gemini-pro-vision']
      },
      local: {
        name: 'Local AI',
        apiKey: null,
        baseUrl: 'http://localhost:8000',
        models: ['local-model']
      }
    };
    
    this.defaultProvider = 'openai';
    this.cache = new Map();
    this.cacheExpiry = 10 * 60 * 1000; // 10 minutes
  }

  async initialize() {
    console.log('🤖 Initializing AI integration...');
    
    // Load API keys from storage
    await this.loadApiKeys();
    
    // Initialize providers
    await this.initializeProviders();
    
    console.log('✅ AI integration initialized successfully');
  }

  async loadApiKeys() {
    // In a real implementation, this would load from secure storage
    // For now, we'll use environment variables or user input
    this.providers.openai.apiKey = process.env.OPENAI_API_KEY || null;
    this.providers.anthropic.apiKey = process.env.ANTHROPIC_API_KEY || null;
    this.providers.google.apiKey = process.env.GOOGLE_API_KEY || null;
  }

  async initializeProviders() {
    // Test provider connections
    for (const [key, provider] of Object.entries(this.providers)) {
      try {
        if (provider.apiKey) {
          const isConnected = await this.testProviderConnection(key);
          provider.connected = isConnected;
          console.log(`✅ ${provider.name} connection: ${isConnected ? 'Connected' : 'Failed'}`);
        } else {
          provider.connected = false;
          console.log(`⚠️ ${provider.name}: No API key provided`);
        }
      } catch (error) {
        provider.connected = false;
        console.error(`❌ ${provider.name} connection failed:`, error);
      }
    }
  }

  async testProviderConnection(providerKey) {
    const provider = this.providers[providerKey];
    if (!provider.apiKey) {
      return false;
    }

    try {
      // Simple test call to verify connection
      switch (providerKey) {
        case 'openai':
          return await this.testOpenAIConnection(provider);
        case 'anthropic':
          return await this.testAnthropicConnection(provider);
        case 'google':
          return await this.testGoogleConnection(provider);
        case 'local':
          return await this.testLocalConnection(provider);
        default:
          return false;
      }
    } catch (error) {
      console.error(`❌ ${providerKey} connection test failed:`, error);
      return false;
    }
  }

  async testOpenAIConnection(provider) {
    const response = await fetch(`${provider.baseUrl}/models`, {
      headers: {
        'Authorization': `Bearer ${provider.apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    return response.ok;
  }

  async testAnthropicConnection(provider) {
    // Anthropic doesn't have a simple models endpoint, so we'll make a minimal test call
    const response = await fetch(`${provider.baseUrl}/messages`, {
      method: 'POST',
      headers: {
        'x-api-key': provider.apiKey,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 10,
        messages: [{ role: 'user', content: 'test' }]
      })
    });
    return response.ok;
  }

  async testGoogleConnection(provider) {
    const response = await fetch(`${provider.baseUrl}/models`, {
      headers: {
        'x-goog-api-key': provider.apiKey,
        'Content-Type': 'application/json'
      }
    });
    return response.ok;
  }

  async testLocalConnection(provider) {
    try {
      const response = await fetch(`${provider.baseUrl}/health`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }

  // Main AI operations
  async optimizePrompt(prompt, options = {}) {
    const cacheKey = `optimize_${prompt.id}_${JSON.stringify(options)}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      return cached.data;
    }

    try {
      const optimizationPrompt = this.buildOptimizationPrompt(prompt);
      const result = await this.callAI(optimizationPrompt, {
        provider: options.provider || this.defaultProvider,
        model: options.model || 'gpt-4',
        temperature: 0.3,
        maxTokens: 2000
      });

      const optimizedPrompt = {
        ...prompt,
        content: result.content,
        optimization: {
          aiEnhanced: true,
          performance: result.score || 0.8,
          suggestions: result.suggestions || [],
          lastOptimized: new Date().toISOString(),
          provider: options.provider || this.defaultProvider
        },
        metadata: {
          ...prompt.metadata,
          modified: new Date().toISOString(),
          version: prompt.metadata.version + 1
        }
      };

      this.cache.set(cacheKey, {
        data: optimizedPrompt,
        timestamp: Date.now()
      });

      return optimizedPrompt;
    } catch (error) {
      console.error('❌ Failed to optimize prompt:', error);
      throw new Error(`Prompt optimization failed: ${error.message}`);
    }
  }

  async generatePrompt(description, options = {}) {
    try {
      const generationPrompt = this.buildGenerationPrompt(description);
      const result = await this.callAI(generationPrompt, {
        provider: options.provider || this.defaultProvider,
        model: options.model || 'gpt-4',
        temperature: 0.7,
        maxTokens: 1500
      });

      const generatedPrompt = {
        id: this.generateId(),
        title: result.title || 'Generated Prompt',
        content: result.content,
        description: result.description || `Generated from: ${description}`,
        tags: result.tags || ['generated'],
        variables: result.variables || [],
        platform: options.platform || 'universal',
        metadata: {
          created: new Date().toISOString(),
          modified: new Date().toISOString(),
          usageCount: 0,
          effectiveness: 0.5,
          version: 1
        },
        optimization: {
          aiEnhanced: true,
          performance: result.score || 0.7,
          suggestions: result.suggestions || [],
          generatedFrom: description,
          provider: options.provider || this.defaultProvider
        }
      };

      return generatedPrompt;
    } catch (error) {
      console.error('❌ Failed to generate prompt:', error);
      throw new Error(`Prompt generation failed: ${error.message}`);
    }
  }

  async optimizeText(text, options = {}) {
    try {
      const optimizationPrompt = `Please optimize and improve the following text for clarity, effectiveness, and impact:

Text: "${text}"

Please provide:
1. An improved version of the text
2. A brief explanation of the improvements made
3. Suggestions for further enhancement

Format your response as JSON:
{
  "improved_text": "improved version",
  "explanation": "explanation of improvements",
  "suggestions": ["suggestion1", "suggestion2"],
  "score": 0.8
}`;

      const result = await this.callAI(optimizationPrompt, {
        provider: options.provider || this.defaultProvider,
        model: options.model || 'gpt-3.5-turbo',
        temperature: 0.3,
        maxTokens: 1000
      });

      return result.improved_text || text;
    } catch (error) {
      console.error('❌ Failed to optimize text:', error);
      return text; // Return original text if optimization fails
    }
  }

  async analyzePromptEffectiveness(prompt, usageData = []) {
    try {
      const analysisPrompt = `Analyze the effectiveness of this AI prompt based on its structure and usage data:

Prompt: "${prompt.content}"

Usage Data: ${JSON.stringify(usageData)}

Please analyze:
1. Clarity and specificity of the prompt
2. Likelihood of producing desired outputs
3. Potential improvements
4. Effectiveness score (0-1)

Format your response as JSON:
{
  "clarity_score": 0.8,
  "effectiveness_score": 0.7,
  "improvements": ["improvement1", "improvement2"],
  "analysis": "detailed analysis",
  "suggestions": ["suggestion1", "suggestion2"]
}`;

      const result = await this.callAI(analysisPrompt, {
        provider: this.defaultProvider,
        model: 'gpt-4',
        temperature: 0.2,
        maxTokens: 1500
      });

      return result;
    } catch (error) {
      console.error('❌ Failed to analyze prompt effectiveness:', error);
      return {
        clarity_score: 0.5,
        effectiveness_score: 0.5,
        improvements: [],
        analysis: 'Analysis failed',
        suggestions: []
      };
    }
  }

  async suggestPromptImprovements(prompt, context = '') {
    try {
      const suggestionPrompt = `Suggest improvements for this AI prompt:

Prompt: "${prompt.content}"

Context: ${context}

Please provide specific, actionable suggestions to improve this prompt's effectiveness.

Format your response as JSON:
{
  "suggestions": [
    {
      "type": "clarity",
      "description": "Make the prompt more specific",
      "example": "Add specific requirements and constraints"
    }
  ],
  "improved_prompt": "improved version of the prompt",
  "rationale": "explanation of improvements"
}`;

      const result = await this.callAI(suggestionPrompt, {
        provider: this.defaultProvider,
        model: 'gpt-4',
        temperature: 0.4,
        maxTokens: 1200
      });

      return result;
    } catch (error) {
      console.error('❌ Failed to suggest improvements:', error);
      return {
        suggestions: [],
        improved_prompt: prompt.content,
        rationale: 'Failed to generate suggestions'
      };
    }
  }

  // Helper methods
  buildOptimizationPrompt(prompt) {
    return `You are an expert prompt engineer. Please optimize the following AI prompt for maximum effectiveness:

Original Prompt: "${prompt.content}"

Current Tags: ${prompt.tags.join(', ')}
Platform: ${prompt.platform}

Please optimize this prompt to:
1. Be more specific and clear
2. Include better structure and formatting
3. Add helpful context and constraints
4. Improve the likelihood of getting high-quality responses
5. Make it more reusable and adaptable

Format your response as JSON:
{
  "content": "optimized prompt content",
  "score": 0.9,
  "suggestions": ["suggestion1", "suggestion2"],
  "explanation": "explanation of optimizations made"
}`;
  }

  buildGenerationPrompt(description) {
    return `You are an expert prompt engineer. Create a high-quality AI prompt based on this description: "${description}"

Please create a prompt that:
1. Is clear, specific, and well-structured
2. Includes appropriate context and constraints
3. Is likely to produce high-quality responses
4. Is reusable and adaptable
5. Includes variables for customization if needed

Format your response as JSON:
{
  "title": "prompt title",
  "content": "prompt content",
  "description": "brief description",
  "tags": ["tag1", "tag2"],
  "variables": [
    {
      "name": "variable_name",
      "type": "text|number|select",
      "default": "default_value",
      "required": true
    }
  ],
  "score": 0.8,
  "suggestions": ["suggestion1", "suggestion2"]
}`;
  }

  async callAI(prompt, options = {}) {
    const provider = this.providers[options.provider];
    if (!provider || !provider.connected) {
      throw new Error(`Provider ${options.provider} is not available`);
    }

    try {
      switch (options.provider) {
        case 'openai':
          return await this.callOpenAI(prompt, options);
        case 'anthropic':
          return await this.callAnthropic(prompt, options);
        case 'google':
          return await this.callGoogle(prompt, options);
        case 'local':
          return await this.callLocalAI(prompt, options);
        default:
          throw new Error(`Unknown provider: ${options.provider}`);
      }
    } catch (error) {
      console.error(`❌ AI call failed for ${options.provider}:`, error);
      throw error;
    }
  }

  async callOpenAI(prompt, options) {
    const response = await fetch(`${this.providers.openai.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.providers.openai.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: options.model || 'gpt-4',
        messages: [{ role: 'user', content: prompt }],
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1000
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '';
    
    try {
      // Try to parse as JSON first
      return JSON.parse(content);
    } catch (error) {
      // Return as plain text if not JSON
      return { content, score: 0.7, suggestions: [] };
    }
  }

  async callAnthropic(prompt, options) {
    const response = await fetch(`${this.providers.anthropic.baseUrl}/messages`, {
      method: 'POST',
      headers: {
        'x-api-key': this.providers.anthropic.apiKey,
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: options.model || 'claude-3-sonnet-20240229',
        max_tokens: options.maxTokens || 1000,
        temperature: options.temperature || 0.7,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.content[0]?.text || '';
    
    try {
      // Try to parse as JSON first
      return JSON.parse(content);
    } catch (error) {
      // Return as plain text if not JSON
      return { content, score: 0.7, suggestions: [] };
    }
  }

  async callGoogle(prompt, options) {
    const response = await fetch(`${this.providers.google.baseUrl}/models/${options.model || 'gemini-pro'}:generateContent`, {
      method: 'POST',
      headers: {
        'x-goog-api-key': this.providers.google.apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: options.temperature || 0.7,
          maxOutputTokens: options.maxTokens || 1000
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Google API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.candidates[0]?.content?.parts[0]?.text || '';
    
    try {
      // Try to parse as JSON first
      return JSON.parse(content);
    } catch (error) {
      // Return as plain text if not JSON
      return { content, score: 0.7, suggestions: [] };
    }
  }

  async callLocalAI(prompt, options) {
    const response = await fetch(`${this.providers.local.baseUrl}/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        prompt: prompt,
        temperature: options.temperature || 0.7,
        max_tokens: options.maxTokens || 1000
      })
    });

    if (!response.ok) {
      throw new Error(`Local AI API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const content = data.generated_text || '';
    
    try {
      // Try to parse as JSON first
      return JSON.parse(content);
    } catch (error) {
      // Return as plain text if not JSON
      return { content, score: 0.7, suggestions: [] };
    }
  }

  // Utility methods
  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  getAvailableProviders() {
    return Object.entries(this.providers)
      .filter(([_, provider]) => provider.connected)
      .map(([key, provider]) => ({
        key,
        name: provider.name,
        models: provider.models
      }));
  }

  async setApiKey(provider, apiKey) {
    if (this.providers[provider]) {
      this.providers[provider].apiKey = apiKey;
      const isConnected = await this.testProviderConnection(provider);
      this.providers[provider].connected = isConnected;
      return isConnected;
    }
    return false;
  }

  clearCache() {
    this.cache.clear();
  }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AIIntegration;
} else if (typeof window !== 'undefined') {
  window.AIIntegration = AIIntegration;
}