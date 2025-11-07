import { config } from '../config/env.js';

/**
 * AI Text Generation Module - Google Gemini API
 * 
 * REQUIRES GOOGLE_API_KEY and GOOGLE_MODEL environment variables.
 * Uses Google Generative Language API (Gemini models).
 * Provides robust error handling with actionable messages.
 * 
 * Supported models:
 * - gemini-1.5-flash (recommended, fast)
 * - gemini-1.5-pro (more capable)
 * - gemini-pro (legacy)
 * 
 * Documentation: https://ai.google.dev/api/rest
 */

// Enforce GOOGLE_API_KEY and GOOGLE_MODEL on module load
if (!config.googleApiKey || config.googleApiKey.trim() === '') {
  console.error('❌ FATAL: GOOGLE_API_KEY is not configured');
  throw new Error(
    'GOOGLE_API_KEY is required. Configure a valid API key to start the server.\n' +
    'Set GOOGLE_API_KEY in your .env file.\n' +
    'Get your API key from: https://makersuite.google.com/app/apikey'
  );
}

if (!config.googleModel || config.googleModel.trim() === '') {
  console.error('❌ FATAL: GOOGLE_MODEL is not configured');
  throw new Error(
    'GOOGLE_MODEL is required. Configure a model name in your .env file.\n' +
    'Example: GOOGLE_MODEL=gemini-1.5-flash'
  );
}

const GOOGLE_API_KEY = config.googleApiKey;
const GOOGLE_MODEL = config.googleModel;

console.log(`✅ AI Module initialized with Google Gemini`);
console.log(`📡 Model: ${GOOGLE_MODEL}`);
console.log(`🔑 API Key: ${GOOGLE_API_KEY.substring(0, 15)}...`);

// Track AI service status
let AI_STATUS = { working: null, lastError: null, lastCheck: null };

/**
 * Generate text using Google Gemini API
 * @param {string} prompt - The prompt for text generation
 * @param {Object} options - Optional parameters
 * @param {number} options.max_new_tokens - Maximum tokens to generate (default: 512)
 * @param {number} options.temperature - Sampling temperature (default: 0.7)
 * @param {number} options.retries - Number of retries for transient errors (default: 1)
 * @returns {Promise<string>} Generated text
 * @throws {Error} Error with code, status, message, and hint properties
 */
export const generateText = async (prompt, options = {}) => {
  if (!prompt || typeof prompt !== 'string') {
    throw new Error('Valid prompt string is required');
  }

  const { max_new_tokens = 512, temperature = 0.7, retries = 1 } = options;
  
  console.info(`[AI] Generating text, prompt length: ${prompt.length} chars, model: ${GOOGLE_MODEL}`);

  let lastError;
  
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) {
      const backoff = Math.min(300 * Math.pow(2, attempt - 1), 1000); // 300ms → 600ms → 1000ms
      console.info(`[AI] Retry attempt ${attempt}/${retries} after ${backoff}ms`);
      await new Promise(resolve => setTimeout(resolve, backoff));
    }

    try {
      // Build Google Generative Language API endpoint
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GOOGLE_MODEL}:generateContent?key=${GOOGLE_API_KEY}`;
      
      // Prepare request body
      const requestBody = {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: temperature,
          maxOutputTokens: max_new_tokens,
          topP: 0.95,
          topK: 40,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_NONE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_NONE"
          }
        ]
      };

      console.info(`[AI] Request to Google Gemini (attempt ${attempt + 1})`);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      // Read response body
      const responseText = await response.text();
      
      if (!response.ok) {
        let errorMessage;
        let errorCode = `GOOGLE_${response.status}`;
        
        try {
          const errorData = JSON.parse(responseText);
          errorMessage = errorData.error?.message || errorData.message || response.statusText;
        } catch {
          errorMessage = responseText || response.statusText;
        }
        
        console.error(`[AI] Google API error (${response.status}): ${errorMessage}`);
        console.error(`[AI] Response body:`, responseText.substring(0, 500));
        
        // Handle specific error codes
        if (response.status === 401) {
          const error401 = new Error(
            `GOOGLE_401: Invalid API key. Your GOOGLE_API_KEY is not valid. ` +
            `Please check your API key at https://makersuite.google.com/app/apikey`
          );
          error401.code = 'GOOGLE_401';
          error401.status = 401;
          error401.hint = 'Verify your GOOGLE_API_KEY is correct and has the required permissions';
          AI_STATUS.working = false;
          AI_STATUS.lastError = 'GOOGLE_401';
          throw error401;
        }
        
        if (response.status === 403) {
          const error403 = new Error(
            `GOOGLE_403: Permission denied. Your API key lacks required permissions. ` +
            `Error: ${errorMessage}`
          );
          error403.code = 'GOOGLE_403';
          error403.status = 403;
          error403.hint = 'Ensure your API key has Generative Language API enabled at https://console.cloud.google.com/apis/';
          AI_STATUS.working = false;
          AI_STATUS.lastError = 'GOOGLE_403';
          throw error403;
        }
        
        if (response.status === 404) {
          const error404 = new Error(
            `GOOGLE_404: Model not found. The model '${GOOGLE_MODEL}' is not available.`
          );
          error404.code = 'GOOGLE_404';
          error404.status = 404;
          error404.hint = 'Set GOOGLE_MODEL to a valid model like gemini-1.5-flash or gemini-1.5-pro';
          AI_STATUS.working = false;
          AI_STATUS.lastError = 'GOOGLE_404';
          throw error404;
        }
        
        // Check if this is a transient error worth retrying
        const isTransient = response.status === 429 || response.status === 500 || response.status === 502 || response.status === 503;
        
        if (!isTransient || attempt === retries) {
          const shortError = errorMessage.length > 100 ? errorMessage.substring(0, 100) + '...' : errorMessage;
          const finalError = new Error(`GOOGLE_${response.status}: ${shortError}`);
          finalError.code = errorCode;
          finalError.status = response.status;
          finalError.hint = isTransient ? 'Temporary service issue. Please try again in a moment.' : 'Check your API configuration.';
          throw finalError;
        }
        
        // Transient error, will retry
        lastError = new Error(`GOOGLE_${response.status}: ${errorMessage}`);
        lastError.code = errorCode;
        lastError.status = response.status;
        continue;
      }

      // Parse successful response
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error('[AI] Failed to parse response:', responseText.substring(0, 200));
        throw new Error('Invalid JSON response from Google AI service');
      }
      
      // Extract generated text from Gemini response format
      let generatedText = '';
      
      // Try multiple response formats
      if (data.candidates && Array.isArray(data.candidates) && data.candidates.length > 0) {
        const candidate = data.candidates[0];
        if (candidate.content && candidate.content.parts && Array.isArray(candidate.content.parts)) {
          generatedText = candidate.content.parts.map(part => part.text || '').join('');
        } else if (candidate.text) {
          generatedText = candidate.text;
        }
      } else if (data.text) {
        generatedText = data.text;
      } else if (data.output) {
        generatedText = data.output;
      }

      if (!generatedText || generatedText.trim().length === 0) {
        console.error('[AI] Could not extract text from response:', JSON.stringify(data).substring(0, 300));
        throw new Error('No generated text in Google AI response');
      }

      const result = generatedText.trim();
      console.info(`[AI] ✅ Generated ${result.length} chars successfully`);
      
      // Update status on success
      if (AI_STATUS.working !== true) {
        AI_STATUS.working = true;
        AI_STATUS.lastError = null;
        AI_STATUS.lastCheck = new Date();
        console.info(`[AI] Google Gemini API verified working`);
      }
      
      return result;
    } catch (error) {
      // Don't retry on auth/permission errors
      if (error.code === 'GOOGLE_403' || error.code === 'GOOGLE_401' || error.code === 'GOOGLE_404') {
        console.error('[AI] ❌ Non-retryable error:', error.message);
        throw error;
      }
      
      // Retry on other errors
      lastError = error;
      if (attempt < retries) {
        console.warn(`[AI] Error, will retry: ${error.message}`);
        continue;
      }
      
      console.error('[AI] Generation failed:', error.message);
      throw error;
    }
  }

  // All retries exhausted
  console.error('[AI] ❌ All retry attempts exhausted');
  AI_STATUS.working = false;
  AI_STATUS.lastError = lastError?.code || 'GOOGLE_ERROR';
  throw lastError || new Error('GOOGLE_ERROR: AI generation failed after all retries');
};

/**
 * Get current AI API status
 * @returns {Object} Status object with working flag and last error
 */
export const getAIStatus = () => ({ ...AI_STATUS });

/**
 * Validate Google Gemini API with a simple test call
 * @returns {Promise<Object>} Validation result with status and message
 */
export const validateGeminiAPI = async () => {
  try {
    const testPrompt = 'Test: respond with OK';
    await generateText(testPrompt, { max_new_tokens: 10, retries: 0 });
    return { ok: true, message: 'Google Gemini API is working' };
  } catch (error) {
    return {
      ok: false,
      code: error.code || 'GOOGLE_ERROR',
      message: error.message,
      hint: error.hint || 'Check GOOGLE_API_KEY and GOOGLE_MODEL configuration',
    };
  }
};
