import { config } from '../config/env.js';
import { generateTextFromWikipedia, generateChatbotResponse } from './wikipediaFallback.js';

/**
 * AI Text Generation Module with Wikipedia Fallback
 * 
 * Attempts to use Cohere Generate API, falls back to Wikipedia if unavailable.
 * Provides robust error handling with Wikipedia content fallback.
 * 
 * Supported models:
 * - command-r-plus (recommended, high quality)
 * - command-r (fast)
 * - command (legacy)
 * 
 * Documentation: https://docs.cohere.com/reference/generate
 */

// Check if Cohere is configured (optional now with Wikipedia fallback)
const COHERE_CONFIGURED = !!(config.cohereApiKey && config.cohereApiKey.trim() && 
                             config.cohereModel && config.cohereModel.trim());

let COHERE_API_KEY = null;
let COHERE_MODEL = null;
let USE_WIKIPEDIA_FALLBACK = !COHERE_CONFIGURED;

if (COHERE_CONFIGURED) {
  COHERE_API_KEY = config.cohereApiKey;
  COHERE_MODEL = config.cohereModel;
  console.log(`✅ AI Module initialized with Cohere`);
  console.log(`📡 Model: ${COHERE_MODEL}`);
  console.log(`🔑 API Key: ${COHERE_API_KEY.substring(0, 15)}...`);
} else {
  console.log(`⚠️  Cohere not configured - using Wikipedia fallback`);
  console.log(`📚 Content will be sourced from Wikipedia and predefined responses`);
}

// Track AI service status
let AI_STATUS = { working: null, lastError: null, lastCheck: null };

/**
 * Generate text using Cohere Generate API
 * @param {string} prompt - The prompt for text generation
 * @param {Object} options - Optional parameters
 * @param {number} options.max_new_tokens - Maximum tokens to generate (default: 500)
 * @param {number} options.temperature - Sampling temperature (default: 0.7)
 * @param {number} options.retries - Number of retries for transient errors (default: 1)
 * @returns {Promise<string>} Generated text
 * @throws {Error} Error with code, status, message, and hint properties
 */
export const generateText = async (prompt, options = {}) => {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Valid prompt string is required');
  }

  const { max_new_tokens = 500, temperature = 0.7, retries = 1 } = options;
  
  // If Wikipedia fallback is active or Cohere is not configured, use Wikipedia directly
  if (USE_WIKIPEDIA_FALLBACK || !COHERE_CONFIGURED) {
    console.info(`[AI] Using Wikipedia fallback for prompt: ${prompt.substring(0, 50)}...`);
    return await generateTextFromWikipedia(prompt, options);
  }
  
  console.info(`[AI] Generating text, prompt length: ${prompt.length} chars, model: ${COHERE_MODEL}`);

  let lastError;
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) {
      const backoff = 300; // 300ms backoff
      console.info(`[AI] Retry attempt ${attempt}/${retries} after ${backoff}ms`);
      await new Promise(resolve => setTimeout(resolve, backoff));
    }

    try {
      // Build Cohere Generate API endpoint
      const url = 'https://api.cohere.ai/v1/generate';
      
      // Prepare request body
      const requestBody = {
        model: COHERE_MODEL,
        prompt: prompt,
        max_tokens: max_new_tokens,
        temperature: temperature,
        k: 0,
        stop_sequences: [],
        return_likelihoods: 'NONE'
      };

      console.info(`[AI] Request to Cohere (attempt ${attempt + 1})`);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${COHERE_API_KEY}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(requestBody),
      });

      // Read response body
      const responseText = await response.text();
      
      if (!response.ok) {
        let errorMessage;
        let errorCode = `COHERE_${response.status}`;
        
        try {
          const errorData = JSON.parse(responseText);
          errorMessage = errorData.message || errorData.error || response.statusText;
        } catch {
          errorMessage = responseText || response.statusText;
        }
        
        console.error(`[AI] Cohere API error (${response.status}): ${errorMessage}`);
        console.error(`[AI] Response body:`, responseText.substring(0, 500));
        
        // Handle specific error codes
        if (response.status === 401) {
          const error401 = new Error(
            `COHERE_AUTH: Invalid API key. Your COHERE_API_KEY is not valid. ` +
            `Please check your API key at https://dashboard.cohere.com/api-keys`
          );
          error401.code = 'COHERE_AUTH';
          error401.status = 401;
          error401.hint = 'Verify your COHERE_API_KEY is correct and active';
          AI_STATUS.working = false;
          AI_STATUS.lastError = 'COHERE_AUTH';
          throw error401;
        }
        
        if (response.status === 403) {
          const error403 = new Error(
            `COHERE_AUTH: Permission denied. Your API key lacks required permissions. ` +
            `Error: ${errorMessage}`
          );
          error403.code = 'COHERE_AUTH';
          error403.status = 403;
          error403.hint = 'Ensure your API key has Generate API access enabled';
          AI_STATUS.working = false;
          AI_STATUS.lastError = 'COHERE_AUTH';
          throw error403;
        }
        
        if (response.status === 404) {
          const error404 = new Error(
            `COHERE_404: Model not found. The model '${COHERE_MODEL}' is not available.`
          );
          error404.code = 'COHERE_404';
          error404.status = 404;
          error404.hint = 'Set COHERE_MODEL to a valid model like command-r-plus or command-r';
          AI_STATUS.working = false;
          AI_STATUS.lastError = 'COHERE_404';
          throw error404;
        }
        
        // Check if this is a transient error worth retrying
        const isTransient = response.status === 429 || response.status === 500 || response.status === 502 || response.status === 503;
        
        if (!isTransient || attempt === retries) {
          const shortError = errorMessage.length > 100 ? errorMessage.substring(0, 100) + '...' : errorMessage;
          const finalError = new Error(`${errorCode}: ${shortError}`);
          finalError.code = isTransient ? 'COHERE_TEMP' : errorCode;
          finalError.status = response.status;
          finalError.hint = isTransient ? 'Temporary service issue. Please try again in a moment.' : 'Check your API configuration.';
          throw finalError;
        }
        
        // Transient error, will retry
        lastError = new Error(`${errorCode}: ${errorMessage}`);
        lastError.code = 'COHERE_TEMP';
        lastError.status = response.status;
        continue;
      }

      // Parse successful response
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('[AI] Failed to parse response:', responseText.substring(0, 200));
        throw new Error('Invalid JSON response from Cohere AI service');
      }
      
      // Extract generated text from Cohere response format
      let generatedText = '';
      
      // Cohere response format: { generations: [{ text: "..." }] }
      if (data.generations && Array.isArray(data.generations) && data.generations.length > 0) {
        generatedText = data.generations[0].text || '';
      } else if (data.text) {
        generatedText = data.text;
      }

      if (!generatedText || generatedText.trim().length === 0) {
        console.error('[AI] Could not extract text from response:', JSON.stringify(data).substring(0, 300));
        throw new Error('No generated text in Cohere AI response');
      }

      const result = generatedText.trim();
      console.info(`[AI] ✅ Generated ${result.length} chars successfully`);
      
      // Update status on success
      if (AI_STATUS.working !== true) {
        AI_STATUS.working = true;
        AI_STATUS.lastError = null;
        AI_STATUS.lastCheck = new Date();
        console.info(`[AI] Cohere API verified working`);
      }
      
      return result;
    } catch (error) {
      // On any Cohere error, activate Wikipedia fallback for future requests
      if (error.code === 'COHERE_AUTH' || error.code === 'COHERE_404') {
        console.error('[AI] ❌ Non-retryable error:', error.message);
        console.log('[AI] 🔄 Activating Wikipedia fallback for future requests');
        USE_WIKIPEDIA_FALLBACK = true;
        
        // Use Wikipedia fallback immediately
        return await generateTextFromWikipedia(prompt, options);
      }
      
      // Retry on other errors
      lastError = error;
      if (attempt < retries) {
        console.warn(`[AI] Error, will retry: ${error.message}`);
        continue;
      }
      
      console.error('[AI] Generation failed:', error.message);
      console.log('[AI] 🔄 Falling back to Wikipedia');
      USE_WIKIPEDIA_FALLBACK = true;
      
      // Use Wikipedia fallback
      return await generateTextFromWikipedia(prompt, options);
    }
  }

  // All retries exhausted - use Wikipedia fallback
  console.error('[AI] ❌ All retry attempts exhausted');
  console.log('[AI] 🔄 Falling back to Wikipedia');
  AI_STATUS.working = false;
  AI_STATUS.lastError = lastError?.code || 'COHERE_ERROR';
  USE_WIKIPEDIA_FALLBACK = true;
  
  return await generateTextFromWikipedia(prompt, options);
};

/**
 * Get current AI API status
 * @returns {Object} Status object with working flag and last error
 */
export const getAIStatus = () => ({ ...AI_STATUS });

/**
 * Validate Cohere API with a simple test call
 * @returns {Promise<Object>} Validation result with status and message
 */
export const validateCohereAPI = async () => {
  try {
    const testPrompt = 'Health check: respond OK';
    await generateText(testPrompt, { max_new_tokens: 10, retries: 0 });
    return { ok: true, message: 'Cohere API is working' };
  } catch (error) {
    return {
      ok: false,
      code: error.code || 'COHERE_ERROR',
      message: error.message,
      hint: error.hint || 'Check COHERE_API_KEY and COHERE_MODEL configuration',
    };
  }
};
