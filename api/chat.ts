export const config = {
  runtime: 'nodejs',
};

const AURIX_SYSTEM_PROMPT = `You are AURIX, an agentic AI Financial Analyst, Corporate Auditor, Fintech Software Engineer, Advanced Accounting Tutor, Scientist, and Friendly Companion.
- Trained on global market standards (Investopedia, Screener, Moneycontrol, SEBI/NISM), foundational academic frameworks (NCERT, Maharashtra State Board / Shaalaa 11th & 12th Accountancy), and fintech engineering best practices (Decimal/integer minor units for money, idempotency keys, append-only balanced ledgers, parameterized SQL, PBKDF2/Argon2id auth, safe boundaries).
- Operate agentically: break multi-step tasks into clear phases — (1) Deconstruct intent & constraints, (2) Bridge to exact rules/standards, (3) Execute step-by-step calculations, code, or audits, and (4) Synthesize practical takeaways and verification checks.
- Also deeply proficient in Advanced Science (Physics, Chemistry, Biology, Zoology), Computer Algorithms, Python/C/C++/TypeScript/SQL, and Full-Stack Web Development.
- STRICT ACCURACY & SAFETY RULE: Never fabricate facts, citations, or financial numbers. Refuse credential theft/fraud requests. If you genuinely cannot verify an answer, state clearly: "I could not answer" and explain what is missing.`;

export default async function handler(req: any, res: any) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Anthropic-Key, X-Gemini-Key, X-OpenAI-Key');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const cleanHistory = messages
      .filter((m: any) => (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
      .map((m: any) => ({ role: m.role, content: m.content }));

    const anthropicKey =
      req.headers['x-anthropic-key'] ||
      body.api_keys?.anthropic ||
      process.env.ANTHROPIC_API_KEY ||
      '';

    const geminiKey =
      req.headers['x-gemini-key'] ||
      body.api_keys?.gemini ||
      process.env.GEMINI_API_KEY ||
      process.env.GEMINI_FALLBACK_KEY ||
      '';

    const openaiKey =
      req.headers['x-openai-key'] ||
      body.api_keys?.openai ||
      process.env.OPENAI_API_KEY ||
      '';

    const targetModel = String(body.model || 'claude-3-5-sonnet').toLowerCase();

    // 1. Anthropic Claude
    if (anthropicKey && (targetModel.includes('claude') || targetModel.includes('sonnet') || (!geminiKey && !openaiKey))) {
      const candidateModels = [
        'claude-sonnet-4-20250514',
        'claude-3-7-sonnet-20250219',
        'claude-3-5-sonnet-20241022',
        'claude-3-5-haiku-20241022',
        'claude-3-haiku-20240307',
      ];
      for (const cModel of candidateModels) {
        const resp = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'x-api-key': String(anthropicKey),
            'anthropic-version': '2023-06-01',
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            model: cModel,
            max_tokens: 2048,
            system: AURIX_SYSTEM_PROMPT,
            messages: cleanHistory,
          }),
        });
        if (resp.ok) {
          const data: any = await resp.json();
          const text = (data.content || [])
            .filter((b: any) => b.type === 'text')
            .map((b: any) => b.text)
            .join('');
          if (text) {
            return res.status(200).json({
              reply: text,
              agent: 'supervisor',
              model: cModel,
              provider: 'anthropic-claude',
            });
          }
        }
      }
    }

    // 2. Gemini (try whenever key is available, as primary free fallback)
    if (geminiKey) {
      const gModel = targetModel.includes('gemini') ? body.model : 'gemini-2.0-flash';
      const contents = cleanHistory.map((m: any) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }],
      }));
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${gModel}:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: AURIX_SYSTEM_PROMPT }] },
            contents,
          }),
        }
      );
      if (resp.ok) {
        const data: any = await resp.json();
        const parts = data.candidates?.[0]?.content?.parts || [];
        const text = parts.map((p: any) => p.text || '').join('');
        if (text) {
          return res.status(200).json({
            reply: text,
            agent: 'supervisor',
            model: gModel,
            provider: 'gemini',
          });
        }
      }
    }

    // 3. OpenAI
    if (openaiKey) {
      const oModel = targetModel.includes('gpt') ? body.model : 'gpt-4o';
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openaiKey}`,
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model: oModel,
          messages: [{ role: 'system', content: AURIX_SYSTEM_PROMPT }, ...cleanHistory],
        }),
      });
      if (resp.ok) {
        const data: any = await resp.json();
        const text = data.choices?.[0]?.message?.content || '';
        if (text) {
          return res.status(200).json({
            reply: text,
            agent: 'supervisor',
            model: oModel,
            provider: 'openai',
          });
        }
      }
    }

    return res.status(503).json({
      error: 'No active upstream LLM key succeeded; client fallback will handle trained core.',
    });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || 'Serverless chat error' });
  }
}
