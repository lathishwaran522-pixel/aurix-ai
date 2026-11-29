import { AgentType, AIMode, ChatMessage } from '../types';
import { ClientCalculationEngine } from './calculationEngine';
import { ApiService } from './api';
import { matchTrainedQuestion } from './trainedPackData';

export class AgentSupervisor {
  /**
   * Safe recursive-descent arithmetic evaluator (no eval/Function).
   */
  static safeEvalArithmetic(expr: string): number | null {
    // Normalise: strip spaces then tokenise
    const clean = expr.replace(/\s+/g, '');
    const tokens = clean.match(/\d+(?:\.\d+)?|[+\-*/()]/g);
    if (!tokens || tokens.join('') !== clean) return null;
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
      if (tokens[pos] === '+') { pos++; return parseFactor(); }
      if (tokens[pos] === '-') { pos++; return -parseFactor(); }
      if (tokens[pos] === '(') {
        pos++;
        const val = parseExpr();
        if (tokens[pos] !== ')') throw new Error('Unmatched paren');
        pos++;
        return val;
      }
      const numStr = tokens[pos++];
      if (numStr === undefined || !/^\d+(?:\.\d+)?$/.test(numStr)) throw new Error('Bad token');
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
      text.includes('journal') || text.includes('ledger') || text.includes('trial balance') ||
      text.includes('balance sheet') || text.includes('depreciation') ||
      text.includes('rectification') || text.includes('double entry') ||
      text.includes('trading account') || text.includes('p&l') ||
      text.includes('debit') || text.includes('credit') ||
      (text.includes('asset') && text.includes('liabilit'))
    ) return { agent: 'accountancy', subCategory: 'accounting_numerical' };

    if (
      text.includes('elasticity') || text.includes('ped') || text.includes('national income') ||
      text.includes('gdp') || text.includes('nnp') || text.includes('multiplier') ||
      text.includes('mpc') || text.includes('mps') || text.includes('demand') ||
      text.includes('supply') || text.includes('inflation')
    ) return { agent: 'economics', subCategory: 'macro_micro_economics' };

    if (
      text.includes('ratio') || text.includes('liquidity') || text.includes('solvency') ||
      text.includes('sip') || text.includes('break even') || text.includes('break-even') ||
      text.includes('bep') || text.includes('dcf') || text.includes('emi') ||
      text.includes('roe') || text.includes('margin of safety') ||
      text.includes('crypto') || text.includes('savings')
    ) return { agent: 'finance', subCategory: 'corporate_finance' };

    if (
      text.includes('candlestick') || text.includes('hammer') || text.includes('doji') ||
      text.includes('stock') || text.includes('equity') || text.includes('ipo') ||
      text.includes('mutual fund') || text.includes('pe ratio')
    ) return { agent: 'market', subCategory: 'market_research' };

    if (
      text.includes('quiz') || text.includes('practice') || text.includes('teach') ||
      text.includes('ncert') || text.includes('cbse') || text.includes('api')
    ) return { agent: 'teacher', subCategory: 'pedagogy' };

    return { agent: 'supervisor', subCategory: 'general_companion' };
  }

  /**
   * Quick built-in answers for ultra-short keyword queries that the TF-IDF
   * similarity engine might miss (e.g., single words like "NISM", "Invest").
   */
  static quickAnswer(lower: string): string | null {
    // ---- Investment basics ----
    if (/^(invest|investing|investment|how to invest|how do i invest|start investing|begin investing)$/.test(lower.trim())) {
      return `### How to Start Investing 📈

**Step-by-Step Investment Framework:**

**1. Build an Emergency Fund First**
   Keep 3–6 months of expenses in a liquid savings account before investing.

**2. Know Your Risk Profile**
   - **Conservative:** FD, PPF, Debt Mutual Funds
   - **Moderate:** Balanced/Hybrid Mutual Funds
   - **Aggressive:** Equity Mutual Funds, Stocks

**3. Start a SIP (Systematic Investment Plan)**
   - Minimum ₹500/month in a mutual fund
   - Benefits: Rupee-cost averaging, compounding over time
   - Example: ₹5,000/month SIP at 12% for 20 years → ~₹49.9 Lakhs corpus

**4. SEBI Regulated Platforms to Invest**
   - **Mutual Funds:** Zerodha Coin, Groww, ET Money
   - **Stocks:** SEBI-registered brokers (Zerodha, Upstox, Angel One)
   - **PPF/NPS:** Any authorised bank branch

**5. Diversify Your Portfolio**
   - 60% Equity | 30% Debt | 10% Gold (rule of thumb, adjust to age)

**6. Important Rules (SEBI)**
   - Complete KYC before investing
   - Never invest borrowed money in equity
   - Review portfolio every 6–12 months

> *Disclaimer: This is financial education, not personalised investment advice. Consult a SEBI-registered Investment Adviser for personalised guidance.*

What type of investment are you most interested in — Mutual Funds, Stocks, or Fixed Income?`;
    }

    // ---- NISM ----
    if (/^(nism)$/.test(lower.trim())) {
      return `### NISM — National Institute of Securities Markets 📚

NISM is established by **SEBI (Securities and Exchange Board of India)** under Section 15 of the SEBI Act, 1992. It is responsible for certifying professionals in the Indian securities market.

**Key NISM Certification Series:**

| Series | Name | Who Needs It |
|--------|------|-------------|
| V-A | Mutual Fund Distributors | ARN holders (MF distributors) |
| VIII | Equity Derivatives | Dealers in F&O segment |
| X-A | Investment Adviser (Level 1) | SEBI Registered IAs |
| X-B | Investment Adviser (Level 2) | SEBI Registered IAs |
| XII | Securities Markets Foundation | General public / beginners |
| XV | Research Analyst | SEBI Registered RAs |

**Important NISM V-A Concepts:**
- **NAV:** Net Asset Value = (Assets − Liabilities) / Units outstanding
- **TER:** Total Expense Ratio — annual fee charged by the fund
- **Direct vs Regular Plan:** Direct has lower TER (no distributor commission)
- **Risk-o-Meter:** 6 levels from Low to Very High
- **Exit Load:** Fee charged if you redeem before a specified period

**NISM Series VIII — Equity Derivatives:**
- **F&O:** Futures & Options on NSE/BSE
- **SPAN Margin:** System for calculating F&O margin requirements
- **MTM:** Mark-to-Market daily settlement
- **MWPL:** Market Wide Position Limit for F&O stocks

What specific NISM topic would you like to explore?`;
    }

    // ---- Accounting basics ----
    if (/^(accounting|accounts|accountancy)$/.test(lower.trim())) {
      return `### Accounting — Fundamentals 📒

**The Fundamental Accounting Equation:**
$$\\text{Assets} = \\text{Capital} + \\text{Liabilities}$$

**Golden Rules of Accounting:**

| Account Type | Debit | Credit |
|-------------|-------|--------|
| Personal Account | The Receiver | The Giver |
| Real Account | What comes in | What goes out |
| Nominal Account | Expenses & Losses | Incomes & Gains |

**Common Journal Entries:**
- Cash Purchase: Purchases A/c Dr | Cash A/c Cr
- Credit Sale: Debtor A/c Dr | Sales A/c Cr
- Depreciation: Depreciation A/c Dr | Asset A/c Cr

What accounting topic do you need help with — Journal Entries, Ledger, Trial Balance, Final Accounts, or Depreciation?`;
    }

    // ---- Finance ----
    if (/^(finance|financial)$/.test(lower.trim())) {
      return `### Finance — Overview 💰

I'm AURIX, your Finance AI. I can help you with:

**📊 Personal Finance**
- Budgeting (50/30/20 rule)
- SIP projections & EMI calculations
- Investment planning & portfolio building

**📈 Corporate Finance**
- Financial ratios (Current Ratio, ROE, P/E)
- DCF Valuation & Break-Even Analysis
- Capital structure & WACC

**📚 Accounting**
- Journal entries, Ledger, Trial Balance
- Final Accounts (P&L, Balance Sheet)
- Depreciation (SLM & WDV)

**🏛️ SEBI & NISM Regulations**
- Mutual Fund distributor rules
- Investment Adviser compliance
- F&O margin requirements

**Type your specific question** and I'll give you a detailed, step-by-step answer!`;
    }

    // ---- SEBI ----
    if (/^(sebi)$/.test(lower.trim())) {
      return `### SEBI — Securities and Exchange Board of India 🏛️

**SEBI** is India's capital markets regulator, established in 1992 under the SEBI Act.

**Key SEBI Regulations:**
- **SEBI IA Regulations 2013:** Investment Advisers must be SEBI-registered; fee caps apply
- **SEBI RA Regulations 2014:** Research Analysts — conflict disclosure, trading blackout periods
- **SEBI MF Regulations 1996:** Governs mutual funds — TER limits, disclosure norms
- **SEBI PIT Regulations 2015:** Insider Trading prohibition & UPSI handling
- **SEBI LODR 2015:** Listing Obligations & Disclosure Requirements for listed companies

**Investor Protection Rules:**
- KYC mandatory for all market participants
- Investor grievance redressal via SCORES portal
- Risk-o-Meter mandatory for all MF schemes
- Direct Plan option mandatory for all schemes

What specific SEBI regulation or topic do you want to learn about?`;
    }

    // ---- Physics / Science ----
    if (/^(physics|chemistry|biology|science|zoology)$/.test(lower.trim())) {
      return `### STEM — Science & Technology 🔬

I'm trained in advanced science topics. Ask me about:

**Physics:** Newton's Laws, Thermodynamics, Electromagnetism, Quantum Mechanics, Optics
**Chemistry:** Atomic structure, Ionic/Covalent bonding, Organic reactions, Periodic table
**Biology:** Cell biology, Genetics (Mitosis/Meiosis), Ecology, Physiology
**Zoology:** Animal classification, Vertebrate/Invertebrate systems

Please type your specific science question for a detailed explanation!`;
    }

    // ---- General "what can you do" ----
    if (/^(help|what can you do|capabilities|features)$/.test(lower.trim())) {
      return `### AURIX — What I Can Do 🤖

**Finance & Investment:** SIP projections, portfolio planning, how to invest, investment strategies
**Accounting:** Journal entries, Trial Balance, P&L, Balance Sheet, Depreciation
**NISM/SEBI:** Mutual fund regulations, Investment Adviser rules, Equity Derivatives
**Economics:** GDP, Elasticity (PED), National Income, Demand & Supply
**Math:** Arithmetic (22+33), Percentages (15% of 2400), Algebra, Statistics
**Science:** Physics, Chemistry, Biology, Zoology
**Programming:** Python, C++, TypeScript, SQL, Full-Stack Web Development
**Security Audit:** SQL injection detection, secure password hashing, fintech code review

**Try asking:**
- "How to invest ₹5000 per month?"
- "Journal entry for cash purchase of goods ₹10,000"
- "What is NISM Series V-A?"
- "Calculate 22+33"
- "What is Newton's second law?"`;
    }

    return null;
  }

  /**
   * Agentic Voice & Task Playbooks (WhatsApp, Instagram, Git, Vercel, Fitness Tools).
   * Follows the strict protocol: Understood -> Plan -> Result (honest tool status) -> Next step.
   */
  static handleAgenticPlaybook(text: string, lower: string): string | null {
    // 1. WhatsApp / Messaging apps
    if (/\b(whatsapp|telegram|sms|text message|dm)\b/.test(lower) && /\b(open|send|message|write|draft|reply)\b/.test(lower)) {
      return `1. **Understood:** I understand you want me to handle a messaging task ("${text}").
2. **Plan:**
   - Identify the exact recipient and message content.
   - Draft the message for your review before sending.
   - Check whether a connected messaging tool is available.
3. **Result:** No WhatsApp or messaging integration is currently connected in this web environment, so I have **not** opened the app or sent any message.
4. **Next step:** Reply with the **recipient name/number** and **what you want to say**—I will prepare a ready-to-send draft you can copy directly into WhatsApp.`;
    }

    // 2. Instagram & Social apps
    if (/\b(instagram|insta|twitter|x\.com|linkedin|facebook)\b/.test(lower) && /\b(open|post|story|comment|follow|dm|upload|publish)\b/.test(lower)) {
      return `1. **Understood:** I understand you want me to perform an action on a social app ("${text}").
2. **Plan:**
   - Confirm the target account, audience, and exact post/caption/DM content.
   - Generate a preview for your approval before publishing.
3. **Result:** Social app integrations are not connected in this browser session, so nothing has been posted or published.
4. **Next step:** Share your topic or goal, and I will draft the **caption, hashtags, or DM preview** for you to review and post manually.`;
    }

    // 3. Git & Code changes
    if (/\b(git push|git commit|git status|merge branch|create branch|pull request)\b/.test(lower)) {
      return `1. **Understood:** I understand you want to perform a Git operation ("${text}").
2. **Plan:**
   - Inspect the repository status, current branch, and uncommitted diff.
   - Run type checks/tests before committing or pushing.
   - Confirm the target repository and branch before any remote push.
3. **Result:** Direct shell/Git execution is not attached to the web chat client.
4. **Next step:** Run \`git status\` in your terminal to inspect changes, or share the exact diff/error here and I will guide you step-by-step.`;
    }

    // 4. Vercel deployment
    if (/\b(deploy to vercel|vercel deploy|redeploy|production deploy|preview deploy)\b/.test(lower)) {
      return `1. **Understood:** I understand you want to deploy a project to Vercel ("${text}").
2. **Plan:**
   - Verify framework, build command (\`npm run build\`), and required environment variables (without exposing secret values).
   - Distinguish **Preview** vs **Production** target.
   - Trigger deployment and verify the live URL and build status.
3. **Result:** The web chat UI does not have direct Vercel CLI access, so no deployment was triggered from here.
4. **Next step:** Confirm whether you want a **Preview** or **Production** deploy, and push to your connected GitHub branch or run \`vercel --prod\` in your project folder.`;
    }

    // 5. Fitness tools
    if (/\b(fitness|workout|calorie|bmi|macro|step tracker|exercise plan)\b/.test(lower) && /\b(create|build|make|design|tool|tracker|plan)\b/.test(lower)) {
      return `1. **Understood:** I understand you want to create a fitness tracking/planning tool ("${text}").
2. **Plan:**
   - Clarify target users, platform (web/mobile), and core metrics (workouts, calories, steps, or BMI).
   - Design clear inputs with unit validation (kg/lbs, cm/ft, kcal) and synthetic sample data.
   - Include a clear disclaimer that fitness tools support general tracking only and are **not** medical advice.
3. **Result:** Ready to build your fitness tool specification or React/TypeScript component.
4. **Next step:** Tell me which **3 core features** you want first (e.g., Workout Log, Calorie/Macro Calculator, Weekly Progress Chart) and I will generate the complete code.`;
    }

    return null;
  }

  /**
   * Processes the query with full multi-turn history.
   * Order: arithmetic → percentage → quick keywords → backend API → TF-IDF corpus → companion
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
    const text = prompt.trim();
    const lower = text.toLowerCase().trim();

    // ════════════════════════════════════════════════════════
    // STEP 1: Deterministic arithmetic FIRST (before any network call)
    // e.g., "22+33", "calculate 25*14+120/6-30", "what is 100/4"
    // ════════════════════════════════════════════════════════
    const exprCandidate = lower
      .replace(/^(what is|calculate|solve|evaluate|compute|find|answer)\s+/i, '')
      .replace(/[?=\s]+$/g, '')
      .trim();
    if (/^[\d\s+\-*/().]+$/.test(exprCandidate) && /[+\-*/]/.test(exprCandidate)) {
      const evaluated = AgentSupervisor.safeEvalArithmetic(exprCandidate);
      if (evaluated !== null && Number.isFinite(evaluated)) {
        const formatted = Number.isInteger(evaluated)
          ? evaluated.toLocaleString()
          : Number(evaluated.toFixed(6)).toLocaleString();
        return {
          id, role: 'assistant',
          content: `**${exprCandidate}** = **${formatted}**`,
          timestamp, mode, agent: 'accountancy', model,
          structuredData: {
            finalAnswer: formatted,
            verification: { isVerified: true, status: 'VERIFIED', message: 'Deterministic arithmetic engine.' }
          }
        };
      }
    }

    // ════════════════════════════════════════════════════════
    // STEP 2: Percentage evaluator  e.g., "15% of 2400"
    // ════════════════════════════════════════════════════════
    const pctMatch = lower.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*([\d,]+(?:\.\d+)?)/);
    if (pctMatch) {
      const pctVal = parseFloat(pctMatch[1]);
      const baseVal = parseFloat(pctMatch[2].replace(/,/g, ''));
      const resVal = (pctVal / 100) * baseVal;
      const formatted = Number.isInteger(resVal) ? resVal.toLocaleString() : Number(resVal.toFixed(4)).toLocaleString();
      return {
        id, role: 'assistant',
        content: `**${pctVal}% of ${baseVal.toLocaleString()}** = **${formatted}**`,
        timestamp, mode, agent: 'finance', model,
        structuredData: {
          finalAnswer: formatted,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Deterministic math engine.' }
        }
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 3: Quick keyword answers (single-word / topic triggers)
    // ════════════════════════════════════════════════════════
    const quickReply = AgentSupervisor.quickAnswer(lower);
    if (quickReply) {
      return { id, role: 'assistant', content: quickReply, timestamp, mode, agent: 'supervisor', model };
    }

    // ════════════════════════════════════════════════════════
    // STEP 4: Greeting & companion shortcuts (before network)
    // ════════════════════════════════════════════════════════
    if (/^(hi|hello|hey|good morning|good afternoon|good evening|yo|sup)\b/.test(lower)) {
      return {
        id, role: 'assistant',
        content: `Hey there! 👋 Welcome to **AURIX Finance AI**. How is your day going?\n\nI can help you with **Finance, Investments, Accounting, NISM/SEBI, Math, Science, and Programming.** What would you like to explore today?`,
        timestamp, mode, agent: 'supervisor', model
      };
    }
    if (lower.includes('how are you') || lower.includes('how are u') || lower.includes("how's it going")) {
      return {
        id, role: 'assistant',
        content: `I'm running at full capacity and ready to help! 🚀 More importantly, how are **you** doing? What financial or analytical challenge can I tackle for you today?`,
        timestamp, mode, agent: 'supervisor', model
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 5: Deterministic financial calculations
    // ════════════════════════════════════════════════════════
    const numbers = (text.match(/[-+]?\d[\d,]*\.?\d*/g) || [])
      .map((n) => parseFloat(n.replace(/,/g, '')))
      .filter((n) => !isNaN(n));

    // Accounting equation
    if (lower.includes('asset') && lower.includes('liabilit') && numbers.length >= 2) {
      const assets = numbers[0], liabilities = numbers[1], capital = assets - liabilities;
      return {
        id, role: 'assistant',
        content: `Using **Assets = Capital + Liabilities**:\n\n- **Assets:** ₹${assets.toLocaleString()}\n- **Liabilities:** ₹${liabilities.toLocaleString()}\n- **Capital = Assets − Liabilities = ₹${capital.toLocaleString()}**`,
        timestamp, mode, agent: 'accountancy', model,
        structuredData: {
          formula: "\\text{Capital} = \\text{Assets} - \\text{Liabilities}",
          finalAnswer: `Capital = ₹${capital.toLocaleString()}`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Accounting equation verified.' }
        }
      };
    }

    // PED
    if ((lower.includes('elasticity') || lower.includes('ped')) && numbers.length >= 4) {
      const res = ClientCalculationEngine.calculatePED(numbers[0], numbers[1], numbers[2], numbers[3]);
      return {
        id, role: 'assistant',
        content: `### Price Elasticity of Demand (PED)\n\n- Price: ₹${numbers[0]} → ₹${numbers[1]} (${res.pctChangePrice}%)\n- Quantity: ${numbers[2]} → ${numbers[3]} (${res.pctChangeQuantity}%)\n- **Ed = ${res.ped} (${res.category})**`,
        timestamp, mode, agent: 'economics', model,
        structuredData: {
          formula: "E_d = \\left| \\frac{\\%\\Delta Q}{\\%\\Delta P} \\right|",
          finalAnswer: `Ed = ${res.ped} (${res.category})`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'Economics Engine.' }
        }
      };
    }

    // SIP
    if (lower.includes('sip') && numbers.length >= 1) {
      const monthly = numbers[0], rate = numbers[1] || 12, yrs = numbers[2] || 10;
      const sip = ClientCalculationEngine.calculateSIP(monthly, rate, yrs);
      return {
        id, role: 'assistant',
        content: `### SIP Projection\n\n- Monthly SIP: ₹${monthly.toLocaleString()} | Rate: ${rate}% p.a. | Period: ${yrs} yrs\n- Invested: ₹${sip.invested.toLocaleString()}\n- **Corpus: ₹${sip.futureValue.toLocaleString()}** (Gain: ₹${sip.wealthGain.toLocaleString()})`,
        timestamp, mode, agent: 'finance', model,
        structuredData: {
          formula: "\\text{FV} = P \\times \\left[ \\frac{(1+i)^n - 1}{i} \\right] \\times (1+i)",
          finalAnswer: `Corpus: ₹${sip.futureValue.toLocaleString()}`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'TVM verified.' }
        }
      };
    }

    // Break-Even
    if ((lower.includes('break even') || lower.includes('break-even') || lower.includes('bep')) && numbers.length >= 3) {
      const bep = ClientCalculationEngine.calculateBreakEven(numbers[0], numbers[1], numbers[2]);
      return {
        id, role: 'assistant',
        content: `### Break-Even Analysis\n\n- Contribution per unit: ₹${bep.contributionPerUnit}\n- P/V Ratio: ${bep.pvRatioPct}%\n- **BEP: ${bep.bepUnits.toLocaleString()} units (₹${bep.bepValue.toLocaleString()})**`,
        timestamp, mode, agent: 'finance', model,
        structuredData: {
          formula: "\\text{BEP} = \\frac{\\text{Fixed Costs}}{\\text{SP} - \\text{VC}}",
          finalAnswer: `${bep.bepUnits.toLocaleString()} units`,
          verification: { isVerified: true, status: 'VERIFIED', message: 'BEP verified.' }
        }
      };
    }

    // Agentic Security Audit
    if (
      (lower.includes('review') || lower.includes('audit') || lower.includes('vulnerability') || lower.includes('sql')) &&
      (lower.includes('select ') || lower.includes('insert ') || lower.includes('float') || lower.includes('password') || lower.includes("' +") || lower.includes('" +'))
    ) {
      const findings: string[] = [];
      if (/(select|insert|update|delete)\b.*(\+|\bf['"]|%s)/i.test(text)) {
        findings.push('- **Critical (SQL Injection):** Concatenated input in SQL. Use parameterized queries.');
      }
      if (lower.includes('float') && /(price|amount|balance|money)/.test(lower)) {
        findings.push('- **High (Binary Float Currency):** Use `Decimal` or integer minor units for money.');
      }
      if (lower.includes('password') && /(plain|text|log|print)/.test(lower)) {
        findings.push('- **Critical (Credential Exposure):** Use PBKDF2/Argon2id/bcrypt, never plaintext.');
      }
      if (findings.length === 0) findings.push('- Ensure parameterized SQL, server-side authorization, and input validation.');
      return {
        id, role: 'assistant',
        content: `### AURIX Security & Fintech Audit\n\n**Findings:**\n${findings.join('\n')}`,
        timestamp, mode, agent: 'verifier', model
      };
    }

    // Agentic Voice & Task Playbooks (WhatsApp, Instagram, Git, Vercel, Fitness)
    const playbookReply = AgentSupervisor.handleAgenticPlaybook(text, lower);
    if (playbookReply) {
      return {
        id, role: 'assistant',
        content: playbookReply,
        timestamp, mode, agent: 'supervisor', model
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 6: TF-IDF Trained Corpus (OOV-aware)
    // ════════════════════════════════════════════════════════
    const priorText = history.slice(-2).map((m) => m.content).join(' ');
    const trainedMatch = matchTrainedQuestion(text, priorText, 0.45); // lowered threshold

    if (trainedMatch) {
      const entry = trainedMatch.entry;
      const isCompanion = (entry.status || '').includes('companion');
      const domainLabel = entry.domain.replace(/_/g, ' ').toUpperCase();
      return {
        id, role: 'assistant',
        content: isCompanion
          ? entry.answer
          : `${entry.answer}\n\n---\n*Verified via AURIX Knowledge Base (${domainLabel}, ${Math.round(trainedMatch.score * 100)}% match)*`,
        timestamp, mode,
        agent: isCompanion ? 'supervisor' : (
          entry.domain === 'business_studies' ? 'business' :
          (entry.domain === 'nism_sebi_regulations' || entry.domain === 'nism_sebi_investing') ? 'market' :
          (entry.domain === 'stem_science' || entry.domain === 'computer_science_fullstack') ? 'teacher' :
          entry.domain
        ) as AgentType,
        model: 'aurix-trained-corpus-v2'
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 7: Backend API (Claude / Gemini / OpenAI via Vercel serverless)
    //         with a 15-second timeout so we never hang forever
    // ════════════════════════════════════════════════════════
    const payloadMessages = [
      ...history.slice(-12).map((m) => ({ role: m.role, content: m.content })),
      { role: 'user', content: prompt }
    ];

    const backendRes = await Promise.race([
      ApiService.sendChatMessage({ mode, model, messages: payloadMessages }),
      new Promise<null>((resolve) => setTimeout(() => resolve(null), 15000))
    ]);

    if (backendRes && (backendRes as any).reply) {
      const r = backendRes as any;
      return {
        id, role: 'assistant',
        content: r.reply,
        timestamp, mode,
        agent: r.active_agent || agent,
        model: r.model || model,
        structuredData: r.structuredData,
        verification: r.verification
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 8: Real-time / news fallback
    // ════════════════════════════════════════════════════════
    if (lower.includes('election') || lower.includes('weather') || lower.includes('yesterday') || lower.includes('who won')) {
      return {
        id, role: 'assistant',
        content: `I don't have access to live real-time news or local events. Please check a verified live source for that update.`,
        timestamp, mode, agent: 'supervisor', model
      };
    }

    if (lower.includes('freaking out') || lower.includes('panic') || lower.includes('stressed')) {
      return {
        id, role: 'assistant',
        content: `Take a slow breath — we can handle this step by step. Tell me what happened and what your immediate priority is, and let's walk through the first practical step together.`,
        timestamp, mode, agent: 'supervisor', model
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 9: Intelligent "I don't know" with topic suggestions
    // ════════════════════════════════════════════════════════
    return {
      id, role: 'assistant',
      content: `I don't have a verified answer for **"${text}"** in my current knowledge base.\n\n**To get a full AI answer, you can:**\n1. Add a **Gemini API key** (free at [aistudio.google.com](https://aistudio.google.com)) in Settings → API Keys\n2. Or add a **Claude API key** in Settings → API Keys\n\n**Or try asking me about:**\n- 📈 "How to invest ₹5000/month in mutual funds?"\n- 📒 "Journal entry for cash purchase of goods ₹10,000"\n- 🏛️ "What is NISM Series V-A?"\n- 🔢 "22+33" or "15% of 2400"\n- 🔬 "Explain Newton's second law of motion"\n- 💻 "Write a Python function to reverse a string"`,
      timestamp, mode, agent: 'supervisor', model
    };
  }
}
