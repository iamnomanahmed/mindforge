import { GoogleGenAI } from "@google/genai";

let client: GoogleGenAI | null = null;
let attempted = false;

/**
 * Returns a memoized Gemini client, or null if GEMINI_API_KEY isn't set.
 * Callers must handle the null case — the AI mentor is optional, not a
 * hard dependency, so the app still works (with canned prompts) without a key.
 */
export function getGemini(): GoogleGenAI | null {
  if (attempted) return client;
  attempted = true;

  if (!process.env.GEMINI_API_KEY) return null;
  client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  return client;
}
