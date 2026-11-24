const API_BASE_URL = import.meta.env.VITE_API_URL !== undefined
  ? import.meta.env.VITE_API_URL
  : (import.meta.env.DEV ? 'http://127.0.0.1:8000' : '');

export interface ChatApiPayload {
  mode: string;
  model?: string;
  messages: { role: string; content: string }[];
  attachments?: any[];
  api_keys?: Record<string, string>;
}

export class ApiService {
  /**
   * Sends chat message to backend with saved user provider credentials.
   */
  static async sendChatMessage(payload: ChatApiPayload) {
    try {
      const anthropicKey = localStorage.getItem('anthropic_api_key') || '';
      const geminiKey = localStorage.getItem('gemini_api_key') || '';
      const openaiKey = localStorage.getItem('openai_api_key') || '';

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      if (anthropicKey) headers['X-Anthropic-Key'] = anthropicKey;
      if (geminiKey) headers['X-Gemini-Key'] = geminiKey;
      if (openaiKey) headers['X-OpenAI-Key'] = openaiKey;

      const bodyPayload = {
        ...payload,
        api_keys: {
          ...(anthropicKey ? { anthropic: anthropicKey } : {}),
          ...(geminiKey ? { gemini: geminiKey } : {}),
          ...(openaiKey ? { openai: openaiKey } : {}),
        }
      };

      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers,
        body: JSON.stringify(bodyPayload),
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      return await response.json();
    } catch (err) {
      console.warn("Backend API call notice, falling back to local companion engine.", err);
      return null;
    }
  }

  /**
   * Health check
   */
  static async checkHealth() {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      return await res.json();
    } catch {
      return { status: "OFFLINE" };
    }
  }
}
