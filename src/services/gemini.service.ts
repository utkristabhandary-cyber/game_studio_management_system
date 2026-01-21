
import { Injectable, signal } from '@angular/core';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

@Injectable({ providedIn: 'root' })
export class GeminiService {
  private ai: GoogleGenAI | null = null;
  public loading = signal<boolean>(false);
  public error = signal<string | null>(null);

  constructor() {
    // Try to get API_KEY from environment or window globals
    const apiKey = this.getApiKey();
    if (!apiKey) {
      console.warn('API_KEY is not available. Gemini features will be disabled.');
      this.error.set('API_KEY is missing. Gemini features are unavailable.');
    } else {
      try {
        this.ai = new GoogleGenAI({ apiKey });
      } catch (e) {
        console.error('Failed to initialize GoogleGenAI:', e);
        this.error.set('Failed to initialize Gemini service.');
      }
    }
  }

  private getApiKey(): string {
    // Try multiple sources for the API key
    if (typeof process !== 'undefined' && process.env?.['API_KEY']) {
      return process.env['API_KEY'];
    }
    // Check window globals (injected by server)
    if (typeof window !== 'undefined' && (window as any).API_KEY) {
      return (window as any).API_KEY;
    }
    return '';
  }

  async summarizeGameDescription(description: string): Promise<string> {
    if (!this.ai) {
      return 'Gemini API is not configured. Summary unavailable.';
    }

    this.loading.set(true);
    this.error.set(null);
    try {
      const prompt = `Summarize the following game description concisely in 2-3 sentences, highlighting the core concept, genre, and key features:\n\n${description}`;
      const response: GenerateContentResponse = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          thinkingConfig: { thinkingBudget: 0 }
        }
      });
      this.loading.set(false);
      return response.text || 'No response generated';
    } catch (e: any) {
      console.error('Error summarizing game description:', e);
      this.loading.set(false);
      this.error.set(`Failed to summarize game description: ${e.message || 'Unknown error'}`);
      return 'Error generating summary.';
    }
  }
}
