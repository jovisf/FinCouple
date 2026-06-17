import * as fs from 'fs';
import * as path from 'path';

// Load environmental variables if dotenv exists, otherwise just read process.env
try {
  require('dotenv').config();
} catch (e) {
  // Ignore if dotenv is not installed or available
}

const API_KEY = process.env.GEMINI_API_KEY;

// Helper to delay execution
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Simple rate limiter state to ensure max 2 requests per second (at least 600ms apart)
let lastRequestTime = 0;
async function throttle() {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  const minInterval = 600; // 600ms = ~1.67 requests/sec, well within 2 req/s limit
  if (elapsed < minInterval) {
    const waitTime = minInterval - elapsed;
    await sleep(waitTime);
  }
  lastRequestTime = Date.now();
}

/**
 * Exponential backoff helper for rate limiting errors.
 */
async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 5, initialDelay = 1000): Promise<T> {
  let attempt = 0;
  while (true) {
    try {
      await throttle();
      return await fn();
    } catch (error: any) {
      attempt++;
      const status = error.status || error.statusCode || error.response?.status;
      const isRateLimit = status === 429 || (error.message && error.message.includes('429'));
      
      if (isRateLimit && attempt <= maxRetries) {
        const delay = initialDelay * Math.pow(2, attempt - 1);
        console.warn(`[Rate Limit] Attempt ${attempt} failed with 429. Retrying in ${delay}ms...`);
        await sleep(delay);
        continue;
      }
      throw error;
    }
  }
}

/**
 * Generates solid-colored 1x1 base64 PNG placeholders based on asset categories
 * to ensure client compositor works even if the API Key is not set or rate-limited.
 */
function getPlaceholderImage(category: string, state: string): Buffer {
  // 1x1 pixel PNGs of various colors to distinguish them visually
  const palettes: Record<string, string> = {
    // Red 1x1
    base: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    // Violet 1x1
    outfit: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', // fallback
    // Green 1x1
    companion: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    // Blue 1x1
    environment: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M/wHwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
    // Yellow 1x1
    expression: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  };

  // Fallback to transparent 1x1 PNG if not defined
  const base64Str = palettes[category] || 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
  return Buffer.from(base64Str, 'base64');
}

/**
 * Calls the Google Imagen/Gemini API to generate an image from a prompt.
 * It tries multiple endpoint paths and model families to ensure maximum compatibility.
 */
async function generateImageFromAPI(prompt: string, category: string, state: string): Promise<Buffer> {
  if (!API_KEY || API_KEY === 'mock' || API_KEY.trim() === '') {
    console.log(`[Mock] Generating placeholder for ${category}/${state}`);
    return getPlaceholderImage(category, state);
  }

  // Model variants to try in order of preference
  const models = [
    'imagen-3.0-generate-002',
    'imagen-3.0-generate-002',
    'imagen-4.0-generate-001'
  ];

  let lastError: any = null;

  for (const model of models) {
    try {
      console.log(`[API] Attempting generation for ${category}/${state} with model ${model}...`);
      
      // Try predict endpoint (standard for legacy/Vertex-like calls)
      const predictUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:predict?key=${API_KEY}`;
      const predictPayload = {
        instances: [{ prompt }],
        parameters: {
          sampleCount: 1,
          outputMimeType: 'image/png',
          aspectRatio: '1:1'
        }
      };

      const res = await fetch(predictUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(predictPayload)
      });

      if (res.status === 200) {
        const data: any = await res.json();
        const base64Bytes = data?.predictions?.[0]?.bytesBase64Encoded || data?.predictions?.[0]?.imageBytes;
        if (base64Bytes) {
          return Buffer.from(base64Bytes, 'base64');
        }
      }

      // Try generateImages endpoint
      const genUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateImages?key=${API_KEY}`;
      const genPayload = {
        prompt,
        numberOfImages: 1,
        outputMimeType: 'image/png',
        aspectRatio: '1:1'
      };

      const resGen = await fetch(genUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(genPayload)
      });

      if (resGen.status === 200) {
        const dataGen: any = await resGen.json();
        const base64Bytes = dataGen?.generatedImages?.[0]?.image?.imageBytes;
        if (base64Bytes) {
          return Buffer.from(base64Bytes, 'base64');
        }
      }

      if (res.status !== 200 && resGen.status !== 200) {
        const errText = await res.text();
        throw new Error(`Endpoints returned error statuses. Predict: ${res.status}, Generate: ${resGen.status}. Details: ${errText}`);
      }
    } catch (err: any) {
      lastError = err;
      console.warn(`[API Info] Model ${model} failed: ${err.message || err}`);
      // Continue to next model
    }
  }

  console.warn(`[Warning] All Imagen API attempts failed for prompt: "${prompt}". Falling back to placeholder. Error details: ${lastError?.message || lastError}`);
  return getPlaceholderImage(category, state);
}

interface PromptConfig {
  [category: string]: {
    [state: string]: string;
  };
}

async function main() {
  const rootDir = path.resolve(__dirname, '../../');
  const promptsPath = path.join(__dirname, 'prompts.json');
  const assetsDir = path.join(rootDir, 'assets');

  console.log('----------------------------------------------------');
  console.log('FinCouple Asset Generation Pipeline');
  console.log(`Prompts file: ${promptsPath}`);
  console.log(`Assets output: ${assetsDir}`);
  console.log('----------------------------------------------------');

  if (!fs.existsSync(promptsPath)) {
    console.error(`Error: prompts.json not found at ${promptsPath}`);
    process.exit(1);
  }

  // Load prompts
  const promptsData = fs.readFileSync(promptsPath, 'utf8');
  const promptConfig: PromptConfig = JSON.parse(promptsData);

  // Initialize manifest structure
  const manifest: Record<string, Record<string, string>> = {};

  // Ensure assets directory exists
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  // Iterate over each category and state combination
  for (const category of Object.keys(promptConfig)) {
    const categoryDir = path.join(assetsDir, category);
    if (!fs.existsSync(categoryDir)) {
      fs.mkdirSync(categoryDir, { recursive: true });
    }

    for (const state of Object.keys(promptConfig[category])) {
      const prompt = promptConfig[category][state];
      const filename = `${state}.png`;
      const outputPath = path.join(categoryDir, filename);

      console.log(`[Processing] ${category} -> ${state}`);

      // Initialize state object if it doesn't exist in the manifest
      if (!manifest[state]) {
        manifest[state] = {};
      }

      try {
        const imageBuffer = await callWithRetry(() => generateImageFromAPI(prompt, category, state));
        fs.writeFileSync(outputPath, imageBuffer);
        
        // Map the asset path correctly for the compositor
        manifest[state][category] = `assets/${category}/${filename}`;
        console.log(`[Success] Saved to ${outputPath}`);
      } catch (err: any) {
        console.error(`[Error] Failed to process ${category}/${state}:`, err.message || err);
      }
    }
  }

  // Write the manifest.json
  const manifestPath = path.join(assetsDir, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`[Complete] Generated manifest.json at ${manifestPath}`);
  console.log('----------------------------------------------------');
}

main().catch((err) => {
  console.error('Fatal Pipeline Error:', err);
  process.exit(1);
});
