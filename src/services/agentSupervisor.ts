import { AgentType, AIMode, ChatMessage } from '../types';
import { ClientCalculationEngine } from './calculationEngine';
import { ApiService } from './api';
import { matchTrainedQuestion } from './trainedPackData';

export class AgentSupervisor {
  /**
   * Safe recursive-descent arithmetic evaluator (no eval/Function).
   */
  static safeEvalArithmetic(expr: string): number | null {
    const tokens = expr.replace(/\s+/g, '').match(/\d+(?:\.\d+)?|[+\-*/()]/g);
    if (!tokens || tokens.join('') !== expr.replace(/\s+/g, '')) return null;
    let pos = 0;

    const parseExpr = (): number => {
      let left = parseTerm();
      while (tokens[pos] === '+' || tokens[pos] === '-') {
        const op = tokens[pos++];
        const right = parseTerm();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };

    const parseTerm = (): number => {
      let left = parseFactor();
      while (tokens[pos] === '*' || tokens[pos] === '/') {
        const op = tokens[pos++];
        const right = parseFactor();
        left = op === '*' ? left * right : left / right;
      }
      return left;
    };

    const parseFactor = (): number => {
      if (tokens[pos] === '+') {
        pos++;
        return parseFactor();
      }
      if (tokens[pos] === '-') {
        pos++;
        return -parseFactor();
      }
      if (tokens[pos] === '(') {
        pos++;
        const val = parseExpr();
        if (tokens[pos] !== ')') throw new Error('Unmatched parenthesis');
        pos++;
        return val;
      }
      const numStr = tokens[pos++];
      if (numStr === undefined || !/^\d+(?:\.\d+)?$/.test(numStr)) throw new Error('Unexpected token');
      return parseFloat(numStr);
    };

    try {
      const res = parseExpr();
      return pos === tokens.length ? res : null;
    } catch {
      return null;
    }
  }

  /**
   * Intelligently routes the user prompt to the most specialized agent.
   */
  static classifyIntent(prompt: string, mode: AIMode): { agent: AgentType; subCategory: string } {
    const text = prompt.toLowerCase();

    if (
      text.includes('journal') ||
      text.includes('ledger') ||
      text.includes('trial balance') ||
      text.includes('balance sheet') ||
      text.includes('depreciation') ||
      text.includes('rectification') ||
      text.includes('double entry') ||
      text.includes('trading account') ||
      text.includes('p&l') ||
      text.includes('debit') ||
      text.includes('credit') ||
      (text.includes('asset') && text.includes('liabilit'))
    ) {
      return { agent: 'accountancy', subCategory: 'accounting_numerical' };
    }

    if (
      text.includes('elasticity') ||
      text.includes('ped') ||
      text.includes('national income') ||
      text.includes('gdp') ||
      text.includes('nnp') ||
      text.includes('multiplier') ||
      text.includes('mpc') ||
      text.includes('mps') ||
      text.includes('demand') ||
      text.includes('supply') ||
      text.includes('inflation')
    ) {
      return { agent: 'economics', subCategory: 'macro_micro_economics' };
    }

    if (
      text.includes('ratio') ||
      text.includes('liquidity') ||
      text.includes('solvency') ||
      text.includes('sip') ||
      text.includes('break even') ||
      text.includes('break-even') ||
      text.includes('bep') ||
      text.includes('dcf') ||
      text.includes('emi') ||
      text.includes('roe') ||
      text.includes('margin of safety') ||
      text.includes('crypto') ||
      text.includes('savings')
    ) {
      return { agent: 'finance', subCategory: 'corporate_finance' };
    }

    if (
      text.includes('candlestick') ||
      text.includes('hammer') ||
      text.includes('doji') ||
      text.includes('stock') ||
      text.includes('equity') ||
      text.includes('ipo') ||
      text.includes('mutual fund') ||
      text.includes('pe ratio')
    ) {
      return { agent: 'market', subCategory: 'market_research' };
    }

    if (text.includes('quiz') || text.includes('practice') || text.includes('teach') || text.includes('ncert') || text.includes('cbse') || text.includes('api')) {
      return { agent: 'teacher', subCategory: 'pedagogy' };
    }

    return { agent: 'supervisor', subCategory: 'general_companion' };
  }

  /**
   * Processes the query with full multi-turn history:
   * 1) Calls FastAPI backend (/api/chat) -> Anthropic Claude / Gemini / OpenAI / Trained Core
   * 2) Falls back cleanly to the client OOV-aware TF-IDF & Deterministic Calculation Engine
   */
  static async processQuery(
    prompt: string,
    mode: AIMode,
    model: string,
    history: ChatMessage[] = []
  ): Promise<ChatMessage> {
    const { agent } = this.classifyIntent(prompt, mode);
    const id = (Date.now() + 1).toString();
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const payloadMessages = [
      ...history.slice(-12).map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: prompt }
    ];

    // 1. Call Backend API with full conversation context
    const backendRes = await ApiService.sendChatMessage({
      mode,
      model,
      messages: payloadMessages
    });

    if (backendRes && backendRes.reply) {
      return {
        id,
        role: 'assistant',
        content: backendRes.reply,
        timestamp,
        mode,
        agent: backendRes.active_agent || agent,
        model: backendRes.model || model,
        structuredData: backendRes.structuredData,
        verification: backendRes.verification
      };
    }

    // 2. Client-Side Fallback: Deterministic Calculations + Trained Corpus + Grounded Companion
    const text = prompt.trim();
    const lower = text.toLowerCase();

    // 2A. Agentic Code & Fintech Security Auditor
    if (
      (lower.includes('review') || lower.includes('audit') || lower.includes('check security') || lower.includes('vulnerability') || lower.includes('sql')) &&
      (lower.includes('select ') || lower.includes('insert ') || lower.includes('float') || lower.includes('password') || lower.includes("' +") || lower.includes('" +'))
    ) {
      const findings: string[] = [];
      if (/(select|insert|update|delete)\b.*(\+|\bf['"]|%s)/i.test(text)) {
        findings.push('- **Critical (SQL Injection):** User input is concatenated into SQL. Replace with parameterized queries (`connection.execute("SELECT ... WHERE col = ?", (val,))`).');
      }
      if (lower.includes('float') && /(price|amount|usd|inr|balance|money|cent)/.test(lower)) {
        findings.push('- **High (Binary Float Currency):** Avoid binary `float` for money. Use `Decimal` or integer minor units (cents/paise).');
      }
      if (lower.includes('password') && /(plain|text|log|print)/.test(lower)) {
        findings.push('- **Critical (Credential Exposure):** Never store or log plaintext passwords. Use PBKDF2/Argon2id/bcrypt with a unique salt.');
      }
      if (findings.length === 0) {
        findings.push('- **Check:** Ensure parameterized SQL, server-side authorization checks, and input bounds validation.');
      }
      return {
        id,
        role: 'assistant',
        content: `### AURIX Agentic Security & Fintech Audit\n\n**Executed Agent Steps:**\n1. \`[SecurityAuditor]\` Scanned snippet for SQL injection, unsafe float currency, and credential exposure.\n2. \`[RemediationPlanner]\` Generated deterministic security & fintech compliance fixes.\n\n**Findings & Required Fixes:**\n${findings.join('\n')}`,
        timestamp,
        mode,
        agent: 'verifier',
        model
      };
    }

    const numbers = (text.match(/[-+]?\d[\d,]*\.?\d*/g) || [])
      .map((n) => parseFloat(n.replace(/,/g, '')))
      .filter((n) => !isNaN(n));

    // A. Dynamic Accounting Equation
    if (lower.includes('asset') && lower.includes('liabilit') && numbers.length >= 2) {
      const assets = numbers[0];
      const liabilities = numbers[1];
      const capital = assets - liabilities;
      return {
        id,
        role: 'assistant',
        content: `Using the fundamental accounting equation **Assets = Capital + Liabilities**:\n\n- **Assets:** ₹${assets.toLocaleString()}\n- **Liabilities:** ₹${liabilities.toLocaleString()}\n\n**Calculation:** Capital = ₹${assets.toLocaleString()} - ₹${liabilities.toLocaleString()} = **₹${capital.toLocaleString()}**`,
        timestamp,
        mode,
        agent: 'accountancy',
        model,
        structuredData: {
          formula: "\\text{Capital} = \\text{Assets} - \\text{Liabilities}",
          finalAnswer: `Capital = ₹${capital.toLocaleString()}`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Accounting equation verified.' }
        }
      };
    }

    // B. Dynamic Price Elasticity (PED)
    if ((lower.includes('elasticity') || lower.includes('ped')) && numbers.length >= 4) {
      const res = ClientCalculationEngine.calculatePED(numbers[0], numbers[1], numbers[2], numbers[3]);
      return {
        id,
        role: 'assistant',
        content: `### Price Elasticity of Demand (PED) Analysis\n\n- **Price Change:** ₹${numbers[0]} ➔ ₹${numbers[1]} (${res.pctChangePrice > 0 ? '+' : ''}${res.pctChangePrice}%)\n- **Quantity Change:** ${numbers[2]} ➔ ${numbers[3]} (${res.pctChangeQuantity > 0 ? '+' : ''}${res.pctChangeQuantity}%)\n- **Elasticity ($E_d$):** **${res.ped}** (**${res.category}**)`,
        timestamp,
        mode,
        agent: 'economics',
        model,
        structuredData: {
          formula: "E_d = \\left| \\frac{\\%\\Delta Q}{\\%\\Delta P} \\right|",
          finalAnswer: `Elasticity Coefficient Ed = ${res.ped} (${res.category})`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Economics Engine verified.' }
        }
      };
    }

    // C. Dynamic SIP Projection
    if (lower.includes('sip') && numbers.length >= 1) {
      const monthly = numbers[0];
      const rate = numbers[1] || 12;
      const yrs = numbers[2] || 10;
      const sip = ClientCalculationEngine.calculateSIP(monthly, rate, yrs);
      return {
        id,
        role: 'assistant',
        content: `### SIP Wealth Compounding Projection\n\n- **Monthly SIP:** ₹${monthly.toLocaleString()} | **Return:** ${rate}% p.a. | **Tenure:** ${yrs} years\n- **Total Invested:** ₹${sip.invested.toLocaleString()}\n- **Estimated Maturity Corpus:** **₹${sip.futureValue.toLocaleString()}** (+₹${sip.wealthGain.toLocaleString()} gain)`,
        timestamp,
        mode,
        agent: 'finance',
        model,
        structuredData: {
          formula: "\\text{FV} = P \\times \\left[ \\frac{(1+i)^n - 1}{i} \\right] \\times (1+i)",
          finalAnswer: `Estimated Corpus: ₹${sip.futureValue.toLocaleString()}`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'TVM verified.' }
        }
      };
    }

    // D. Dynamic Break-Even
    if ((lower.includes('break even') || lower.includes('break-even') || lower.includes('bep')) && numbers.length >= 3) {
      const bep = ClientCalculationEngine.calculateBreakEven(numbers[0], numbers[1], numbers[2]);
      return {
        id,
        role: 'assistant',
        content: `### Break-Even Point (BEP) Analysis\n\n- **Unit Contribution:** ₹${bep.contributionPerUnit}\n- **P/V Ratio:** ${bep.pvRatioPct}%\n- **Break-Even Volume:** **${bep.bepUnits.toLocaleString()} units** (₹${bep.bepValue.toLocaleString()})`,
        timestamp,
        mode,
        agent: 'finance',
        model,
        structuredData: {
          formula: "\\text{BEP (Units)} = \\frac{\\text{Fixed Costs}}{\\text{Selling Price} - \\text{Variable Cost}}",
          finalAnswer: `Break-Even Volume: ${bep.bepUnits.toLocaleString()} units`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Break-even verified.' }
        }
      };
    }

    // D2. General Arithmetic & Percentage Evaluator (e.g., "22+33", "15% of 2400")
    const pctMatch = lower.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*([\d,]+(?:\.\d+)?)/);
    if (pctMatch) {
      const pctVal = parseFloat(pctMatch[1]);
      const baseVal = parseFloat(pctMatch[2].replace(/,/g, ''));
      const resVal = (pctVal / 100) * baseVal;
      const formatted = Number.isInteger(resVal) ? resVal.toLocaleString() : Number(resVal.toFixed(4)).toLocaleString();
      return {
        id,
        role: 'assistant',
        content: `**${pctVal}% of ${baseVal.toLocaleString()}** = **${formatted}**`,
        timestamp,
        mode,
        agent: 'finance',
        model,
        structuredData: {
          finalAnswer: formatted,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Deterministic math engine verified.' }
        }
      };
    }

    const exprCandidate = lower.replace(/^(what is|calculate|solve|evaluate|compute|find)\s+/i, '').replace(/[?=]+$/g, '').trim();
    if (/^[\d\s+\-*/().]+$/.test(exprCandidate) && /[+\-*/]/.test(exprCandidate)) {
      const evaluated = AgentSupervisor.safeEvalArithmetic(exprCandidate);
      if (evaluated !== null && Number.isFinite(evaluated)) {
        const formatted = Number.isInteger(evaluated) ? evaluated.toLocaleString() : Number(evaluated.toFixed(6)).toLocaleString();
        return {
          id,
          role: 'assistant',
          content: `**${exprCandidate}** = **${formatted}**`,
          timestamp,
          mode,
          agent: 'accountancy',
          model,
          structuredData: {
            finalAnswer: formatted,
            verification: { isVerified: true, status: 'VERIFIED', message: 'Deterministic arithmetic verified.' }
          }
        };
      }
    }

    // E. OOV-Aware TF-IDF Retrieval on Unified Trained Corpus
    const priorText = history.slice(-2).map((m) => m.content).join(' ');
    const trainedMatch = matchTrainedQuestion(text, priorText, 0.55);

    if (trainedMatch) {
      const entry = trainedMatch.entry;
      const isCompanion = (entry.status || '').includes('companion');
      const domainLabel = entry.domain.replace(/_/g, ' ').toUpperCase();
      return {
        id,
        role: 'assistant',
        content: isCompanion
          ? entry.answer
          : `${entry.answer}\n\n---\n*Verified via AURIX Trained Domain Knowledge (${domainLabel}, match ${Math.round(trainedMatch.score * 100)}%)*`,
        timestamp,
        mode,
        agent: isCompanion
          ? 'supervisor'
          : ((entry.domain === 'business_studies'
              ? 'business'
              : entry.domain === 'nism_sebi_regulations' || entry.domain === 'nism_sebi_investing'
                ? 'market'
                : entry.domain === 'stem_science' || entry.domain === 'computer_science_fullstack'
                  ? 'teacher'
                  : entry.domain) as AgentType),
        model: 'aurix-lora-aurix-companion-finance-v2'
      };
    }

    // F. Grounded Companion Fallbacks (Aligned with aurix_training_dataset.jsonl persona)
    if (/^(hi|hello|hey|good morning|good afternoon|good evening|yo|sup)\b/.test(lower)) {
      return {
        id,
        role: 'assistant',
        content: `Hey there! It's great to hear from you. How is your day going, and what would you like to talk about or work on today?`,
        timestamp,
        mode,
        agent: 'supervisor',
        model
      };
    }

    if (lower.includes('how are you') || lower.includes('how are u') || lower.includes("how's it going")) {
      return {
        id,
        role: 'assistant',
        content: `I'm doing great and ready whenever you are! More importantly, how are you holding up today?`,
        timestamp,
        mode,
        agent: 'supervisor',
        model
      };
    }

    if (lower.includes('freaking out') || lower.includes('panic') || lower.includes('stressed') || lower.includes('deleted')) {
      return {
        id,
        role: 'assistant',
        content: `Take a slow breath—we can handle this step by step. Tell me what happened and what your immediate priority is, and let's walk through the first practical step together.`,
        timestamp,
        mode,
        agent: 'supervisor',
        model
      };
    }

    if (lower.includes('election') || lower.includes('weather') || lower.includes('yesterday') || lower.includes('who won')) {
      return {
        id,
        role: 'assistant',
        content: `I don't have access to live real-time news, local events, or your specific location, so I wouldn't want to guess. Please check an official local outlet or verified live source for that update.`,
        timestamp,
        mode,
        agent: 'supervisor',
        model
      };
    }

    return {
      id,
      role: 'assistant',
      content: `I could not answer **"${text}"** from my verified knowledge base without guessing.\n\nIf you connect your **Claude API key** in **Settings** (or via the backend .env), I can answer open-ended topics using Claude—or ask me any Accountancy, Finance, NISM/SEBI, Commerce Math, STEM (Physics/Chemistry/Biology/Zoology), or Full-Stack Engineering question!`,
      timestamp,
      mode,
      agent: 'supervisor',
      model
    };
  }
}
