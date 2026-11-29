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
   * Broad natural-language knowledge engine — covers investment, accounting, NISM/SEBI,
   * physics, chemistry, biology, math, programming, and general queries.
   * Uses inclusive pattern matching so "how do I invest", "tell me about NISM",
   * "what is photosynthesis", "newton's law", "22+33" all get answered.
   */
  static quickAnswer(lower: string): string | null {
    const t = lower.trim();

    // ════════════ MATH — handle natural language math questions ════════════
    // "what is 22+33", "calculate 100*5", "solve 500/4", "22 + 33", etc.
    const mathExtract = t
      .replace(/^(what('?s| is| are)|calculate|compute|solve|evaluate|find|answer|tell me)\s+/i, '')
      .replace(/[?!\s]+$/g, '')
      .replace(/\s+/g, '');
    if (/^[\d+\-*/().]+$/.test(mathExtract) && /[+\-*/]/.test(mathExtract)) {
      const result = AgentSupervisor.safeEvalArithmetic(mathExtract);
      if (result !== null && Number.isFinite(result)) {
        const fmt = Number.isInteger(result) ? result.toLocaleString() : Number(result.toFixed(6)).toLocaleString();
        return `**${mathExtract}** = **${fmt}**\n\n*Calculated by AURIX Deterministic Math Engine ✓*`;
      }
    }

    // ════════════ INVESTMENT ════════════
    if (/\b(invest|investing|investment|start invest|begin invest|how (do i|to|can i) invest|investment journey|invest money|where to invest|best investment)\b/.test(t)) {
      return `### How to Start Investing 📈

**Step-by-Step Investment Framework (SEBI-aligned):**

**1. Build an Emergency Fund First**
   Keep 3–6 months of expenses in a liquid account (savings/liquid mutual fund) before investing.

**2. Know Your Risk Profile**
   | Type | Risk | Suitable Instruments |
   |------|------|---------------------|
   | Conservative | Low | FD, PPF, Debt Mutual Funds, RBI Bonds |
   | Moderate | Medium | Balanced/Hybrid Mutual Funds, NPS |
   | Aggressive | High | Equity Mutual Funds, Direct Stocks, Small-Cap |

**3. Start a SIP (Systematic Investment Plan)**
   - Minimum ₹500/month in a mutual fund
   - Rupee-cost averaging reduces timing risk
   - Example: ₹5,000/month SIP at 12% p.a. for 20 years → **~₹49.9 Lakhs corpus**

**4. Asset Allocation (Age-Based Rule of Thumb)**
   - Equity % ≈ (100 − Your Age)
   - E.g., age 25: 75% equity, 25% debt/gold

**5. SEBI-Regulated Platforms**
   - **Mutual Funds:** Zerodha Coin, Groww, ET Money, Paytm Money
   - **Stocks:** SEBI-registered broker (Zerodha, Upstox, Angel One, HDFC Securities)
   - **PPF / NPS:** Any authorised bank branch or post office

**6. SEBI Investor Rules**
   - Complete KYC (PAN + Aadhaar) before investing
   - Never invest borrowed money in equity/F&O
   - Review portfolio every 6–12 months
   - Register grievances at **SCORES portal** (scores.sebi.gov.in)

**7. Tax Efficiency**
   - LTCG on equity MF (>1 year): 10% above ₹1 Lakh
   - STCG on equity MF (<1 year): 15%
   - PPF & NPS: EEE tax status (Exempt-Exempt-Exempt)

> *📋 Disclaimer: This is financial education — not personalised investment advice. Consult a SEBI-registered Investment Adviser (IA) for a plan tailored to your goals.*

What would you like to explore — Mutual Funds, Direct Stocks, PPF/NPS, or SIP planning?`;
    }

    // ════════════ NISM ════════════
    if (/\b(nism|national institute of securities|nism series|nism exam|nism certification)\b/.test(t)) {
      return `### NISM — National Institute of Securities Markets 📚

NISM is established by **SEBI** under Section 15 of the SEBI Act, 1992. It certifies professionals in the Indian securities market.

**Key NISM Certification Series:**

| Series | Name | For Whom |
|--------|------|----------|
| V-A | Mutual Fund Distributors | ARN holders |
| VIII | Equity Derivatives | F&O Dealers |
| X-A | Investment Adviser Level 1 | SEBI-Reg. IAs |
| X-B | Investment Adviser Level 2 | SEBI-Reg. IAs |
| XII | Securities Markets Foundation | Beginners |
| XV | Research Analyst | SEBI-Reg. RAs |
| I-A | Currency Derivatives | Currency Dealers |

**NISM V-A — Mutual Fund Key Concepts:**
- **NAV** = (Total Assets − Liabilities) / Units Outstanding
- **TER** = Total Expense Ratio (annual fund cost)
- **Exit Load** = Fee on early redemption
- **Direct Plan** = Lower TER (no distributor commission)
- **Risk-o-Meter** = 6 levels: Low → Very High
- **NFO** = New Fund Offer (like IPO for mutual funds)

**NISM VIII — Equity Derivatives Key Concepts:**
- **Futures** = Obligation to buy/sell at future date & price
- **Options** = Right (not obligation) to buy (Call) or sell (Put)
- **SPAN Margin** = Minimum margin for F&O positions
- **MTM** = Mark-to-Market (daily settlement of gains/losses)
- **MWPL** = Market-Wide Position Limit

Which NISM series are you preparing for?`;
    }

    // ════════════ SEBI ════════════
    if (/\b(sebi|securities and exchange board|sebi regulation|sebi rule|sebi act|sebi guideline)\b/.test(t)) {
      return `### SEBI — Securities and Exchange Board of India 🏛️

**SEBI** is India's capital markets regulator, established in **1992** under the SEBI Act, 1992. Headquarters: Mumbai.

**Core SEBI Regulations:**
| Regulation | Purpose |
|-----------|---------|
| SEBI IA Regulations 2013 | Governs SEBI-registered Investment Advisers |
| SEBI RA Regulations 2014 | Governs Research Analysts |
| SEBI MF Regulations 1996 | Governs all Mutual Funds |
| SEBI PIT Regulations 2015 | Prohibits Insider Trading |
| SEBI LODR 2015 | Listing Obligations for listed companies |
| SEBI FPI Regulations 2019 | Foreign Portfolio Investors |

**Key Investor Protection Measures:**
- KYC mandatory for all investors
- SCORES portal for grievance redressal
- Direct Plan mandate for mutual funds
- Circular on "Mutual Fund Lite" for passive funds
- T+1 settlement cycle on NSE/BSE

**SEBI IA (Investment Adviser) Rules:**
- Must be SEBI-registered to give personalised investment advice
- Fee cap: ₹1.25 Lakh per annum per family (AUM-based or fixed)
- Cannot earn commission from product sales
- Must do suitability assessment before recommending

What specific SEBI topic do you want to explore?`;
    }

    // ════════════ ACCOUNTING — journal entries ════════════
    if (/\b(journal entry|journalise|journal|double entry|golden rule(s)? of accounting)\b/.test(t)) {
      const isCashPurchase = /cash purchase|purchase.*cash|bought.*cash/.test(t);
      const isCreditSale = /credit sale|sold.*credit|sales.*credit/.test(t);
      const isDepreciation = /depreciation/.test(t);
      const isCapital = /capital|commenced business|started business/.test(t);

      if (isCashPurchase) {
        return `### Journal Entry — Cash Purchase 📒

**Transaction:** Goods purchased for cash

| Account | Dr/Cr | Rule Applied |
|---------|-------|-------------|
| Purchases A/c | **Dr** | Real Account: "What comes in" |
| Cash A/c | **Cr** | Real Account: "What goes out" |

**Journal Entry:**
\`\`\`
Purchases A/c         Dr   ₹[Amount]
    To Cash A/c                    ₹[Amount]
(Being goods purchased for cash)
\`\`\`

> **Note:** Under GST, split into Purchases A/c Dr + Input GST A/c Dr | Cash A/c Cr

What amount was the purchase? I can fill in the numbers!`;
      }
      if (isCreditSale) {
        return `### Journal Entry — Credit Sale 📒

| Account | Dr/Cr | Rule Applied |
|---------|-------|-------------|
| Debtor / Trade Receivables A/c | **Dr** | Personal Account: "The Receiver" |
| Sales A/c | **Cr** | Nominal Account: "Income → Credit" |

**Journal Entry:**
\`\`\`
Debtor A/c            Dr   ₹[Amount]
    To Sales A/c                   ₹[Amount]
(Being goods sold on credit)
\`\`\``;
      }
      if (isDepreciation) {
        return `### Journal Entry — Depreciation 📒

| Account | Dr/Cr | Rule Applied |
|---------|-------|-------------|
| Depreciation A/c | **Dr** | Nominal Account: "Expense → Debit" |
| Asset A/c | **Cr** | Real Account: "What goes out" |

**Journal Entry:**
\`\`\`
Depreciation A/c      Dr   ₹[Amount]
    To Asset A/c                   ₹[Amount]
(Being depreciation charged for the year)
\`\`\`

Then at year-end, transfer to P&L:
\`\`\`
Profit & Loss A/c     Dr   ₹[Amount]
    To Depreciation A/c            ₹[Amount]
\`\`\``;
      }
      if (isCapital) {
        return `### Journal Entry — Commenced Business 📒

**Transaction:** Business started with capital contribution

\`\`\`
Cash A/c / Bank A/c   Dr   ₹[Amount]
    To Capital A/c                 ₹[Amount]
(Being business commenced with capital)
\`\`\`

The **Capital Account** represents the owner's equity (Personal Account — The Giver).`;
      }

      // Generic journal entry overview
      return `### Journal Entries — Overview 📒

**Golden Rules of Accounting:**
| Account Type | Debit | Credit |
|-------------|-------|--------|
| **Personal** (persons, banks) | The Receiver | The Giver |
| **Real** (assets, cash, goods) | What comes in | What goes out |
| **Nominal** (expenses, income) | Expenses & Losses | Incomes & Gains |

**Common Journal Entries:**
| Transaction | Debit | Credit |
|-----------|-------|--------|
| Cash Purchase | Purchases A/c | Cash A/c |
| Credit Purchase | Purchases A/c | Creditor A/c |
| Cash Sale | Cash A/c | Sales A/c |
| Credit Sale | Debtor A/c | Sales A/c |
| Depreciation | Depreciation A/c | Asset A/c |
| Commenced Business | Cash/Bank A/c | Capital A/c |
| Paid Rent | Rent A/c | Cash A/c |
| Received Commission | Cash A/c | Commission A/c |

Which specific transaction do you need the journal entry for?`;
    }

    // ════════════ ACCOUNTING — general ════════════
    if (/\b(accounting|accountancy|accounts|balance sheet|trial balance|p&l|profit and loss|ledger|bookkeeping|depreciation slm|depreciation wdv|straight line|written down value)\b/.test(t)) {
      if (/\b(balance sheet)\b/.test(t)) {
        return `### Balance Sheet — Overview 📊

A **Balance Sheet** shows the financial position of a business at a specific date.

**Format (Vertical / IFRS style):**
\`\`\`
ASSETS                          LIABILITIES & EQUITY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Non-Current Assets              Owner's Equity / Capital
  Land & Building ₹XX             Opening Capital    ₹XX
  Plant & Machinery ₹XX           Add: Net Profit    ₹XX
  Furniture ₹XX                   Less: Drawings    (₹XX)
Current Assets               Non-Current Liabilities
  Stock / Inventory ₹XX          Long-term Loans    ₹XX
  Debtors ₹XX                 Current Liabilities
  Cash & Bank ₹XX               Creditors          ₹XX
                                 Outstanding Exp    ₹XX
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Assets = ₹XX          Total Liabilities + Equity = ₹XX
\`\`\`

**Key Identity:** Assets = Capital + Liabilities

Do you want to prepare a balance sheet from given data?`;
      }
      if (/\b(depreciation|slm|wdv|straight line|written down)\b/.test(t)) {
        return `### Depreciation Methods 📉

**1. Straight Line Method (SLM):**
$$\\text{Annual Depreciation} = \\frac{\\text{Cost} - \\text{Scrap Value}}{\\text{Useful Life (years)}}$$

- Depreciation is **equal every year**
- Book value decreases linearly to scrap value

**2. Written Down Value Method (WDV / Diminishing Balance):**
$$\\text{Annual Depreciation} = \\text{Book Value} \\times \\text{Rate\\%}$$

- Depreciation is **higher in early years**, decreases over time
- Book value never reaches zero (without special treatment)

**Example (SLM):**
Cost = ₹1,00,000 | Scrap = ₹10,000 | Life = 5 years
Annual Dep = (1,00,000 − 10,000) / 5 = **₹18,000/year**

For WDV calculation with specific numbers, use the **Accountancy Workspace → Depreciation Calculator**!`;
      }
      return `### Accounting — Fundamentals 📒

**Core Accounting Equation:**
$$\\text{Assets} = \\text{Capital} + \\text{Liabilities}$$

**Golden Rules:**
| Account | Debit | Credit |
|---------|-------|--------|
| Personal | Receiver | Giver |
| Real | Comes in | Goes out |
| Nominal | Expense/Loss | Income/Gain |

Ask me about: Journal Entries, Trial Balance, Balance Sheet, P&L Account, or Depreciation.`;
    }

    // ════════════ FINANCE — general ════════════
    if (/\b(finance|financial planning|personal finance|budgeting|budget|50.30.20|savings|save money)\b/.test(t)) {
      return `### Personal Finance — 50/30/20 Budget Rule 💰

**The 50/30/20 Rule (Senator Elizabeth Warren):**
| Category | % of Take-Home Pay | Examples |
|----------|-------------------|---------|
| **Needs** | 50% | Rent, groceries, utilities, EMIs |
| **Wants** | 30% | Dining out, entertainment, subscriptions |
| **Savings & Investments** | 20% | SIP, PPF, emergency fund |

**Example — Monthly Income ₹50,000:**
- Needs: ₹25,000
- Wants: ₹15,000
- Savings/Investments: ₹10,000

**Priority Order for Savings:**
1. Emergency Fund (3–6 months expenses) in liquid fund
2. Insurance (Term + Health)
3. EPF/PPF (tax-free, guaranteed)
4. Equity SIP for long-term growth
5. NPS for retirement (additional ₹50K deduction u/s 80CCD(1B))

> *This is financial education. For personalised advice, consult a SEBI-registered IA.*`;
    }

    // ════════════ MUTUAL FUNDS ════════════
    if (/\b(mutual fund|mf|sip|systematic investment|nav|ter|exit load|amfi|direct plan|regular plan|lump.?sum)\b/.test(t) && !/\b(sip\s+\d|\d+.*sip)\b/.test(t)) {
      return `### Mutual Funds — Complete Guide 📈

**What is a Mutual Fund?**
A pool of money from many investors, managed by a professional fund manager, invested in stocks/bonds per the scheme's objective.

**Types of Mutual Funds:**
| Type | Risk | Return Potential | Horizon |
|------|------|-----------------|---------|
| Equity (Large Cap) | High | 10–14% p.a. | 5+ years |
| Equity (Mid/Small Cap) | Very High | 12–18% p.a. | 7+ years |
| Debt/Bond Funds | Low | 6–8% p.a. | 1–3 years |
| Hybrid/Balanced | Medium | 8–12% p.a. | 3–5 years |
| Liquid Funds | Very Low | 4–6% p.a. | Weeks–months |
| Index Funds (Passive) | Market | Tracks Nifty/Sensex | 5+ years |

**Key Terms:**
- **NAV** = (Assets − Liabilities) / Units — price per unit
- **TER** = Annual management fee (Direct: 0.1–0.5%, Regular: 0.5–2%)
- **SIP** = Invest fixed amount monthly — reduces timing risk
- **Exit Load** = Fee if redeemed before minimum holding period
- **ELSS** = Equity Linked Savings Scheme — 3-year lock-in, 80C benefit

**Direct vs Regular Plan:**
- **Direct Plan:** No distributor commission → higher NAV, better returns
- **Regular Plan:** Via distributor → 0.5–1.5% extra annual cost

> *Regulated by SEBI. Mutual fund investments are subject to market risk.*

Do you want SIP projections? Ask: "SIP ₹5000 for 10 years at 12%"`;
    }

    // ════════════ STOCKS / SHARES ════════════
    if (/\b(stock|share market|equity|ipo|nse|bse|sensex|nifty|p\/e|pe ratio|market cap|dividend|bonus share|stock split|candlestick|technical analysis|fundamental analysis)\b/.test(t)) {
      return `### Stock Market — Basics 📊

**How the Stock Market Works:**
Companies list shares on **NSE / BSE**. Buyers and sellers trade through SEBI-registered brokers.

**Key Stock Market Terms:**
| Term | Meaning |
|------|---------|
| **P/E Ratio** | Price ÷ EPS — how expensive a stock is relative to earnings |
| **EPS** | Earnings Per Share = Net Profit / Shares Outstanding |
| **Market Cap** | Share Price × Total Shares |
| **Dividend** | Profit distributed to shareholders (cash) |
| **Book Value** | Net Assets per share |
| **P/B Ratio** | Price ÷ Book Value (< 1 = potentially undervalued) |
| **ROCE** | Return on Capital Employed |
| **Sensex** | 30-stock index on BSE |
| **Nifty 50** | 50-stock index on NSE |

**Fundamental Analysis (Value Investing):**
- Low P/E + High ROE + Low Debt + Growing Revenue = Strong candidate
- Use Screener.in / Moneycontrol for financial data

**Technical Analysis (Traders):**
- Candlestick patterns (Doji, Hammer, Engulfing)
- RSI (< 30 = oversold, > 70 = overbought)
- Moving Averages (50 DMA, 200 DMA)

> *Disclaimer: Stock recommendations require SEBI-registered Research Analyst status. This is educational.*`;
    }

    // ════════════ PHYSICS ════════════
    if (/\b(physics|newton|force|motion|gravity|acceleration|velocity|momentum|energy|work done|power|thermodynamics|electromagnetism|optics|quantum|wave|frequency|wavelength|ohm|current|voltage|resistance|capacitor|inductor)\b/.test(t)) {
      if (/newton|law of motion|force.*mass|f\s*=\s*ma/.test(t)) {
        return `### Newton's Laws of Motion ⚛️

**Newton's First Law (Law of Inertia):**
> *"An object at rest stays at rest, and an object in motion stays in motion at constant velocity, unless acted upon by an external net force."*

**Newton's Second Law (Law of Acceleration):**
$$F = ma$$
Where: F = Force (Newtons), m = Mass (kg), a = Acceleration (m/s²)

**Newton's Third Law (Action-Reaction):**
> *"For every action, there is an equal and opposite reaction."*

**Example — Second Law:**
A 5 kg object accelerates at 3 m/s². Force = 5 × 3 = **15 N**

**Applications:**
- Rocket propulsion (3rd law)
- Car braking systems (1st law — inertia)
- Weighing machines (2nd law — weight = mg)

What specific physics topic would you like to explore?`;
      }
      if (/ohm|current|voltage|resistance|circuit/.test(t)) {
        return `### Ohm's Law & Electric Circuits ⚡

**Ohm's Law:**
$$V = IR$$
Where: V = Voltage (Volts), I = Current (Amperes), R = Resistance (Ohms)

**Derived Formulae:**
- Current: I = V/R
- Resistance: R = V/I
- Power: P = VI = I²R = V²/R

**Series vs Parallel Circuits:**
| Property | Series | Parallel |
|----------|--------|----------|
| Current | Same through all | Splits across branches |
| Voltage | Splits across components | Same across all |
| Total Resistance | R₁ + R₂ + R₃ | 1/R = 1/R₁ + 1/R₂ + 1/R₃ |

What circuit problem do you need help with?`;
      }
      return `### Physics — Overview ⚛️

I can help you with detailed physics explanations and calculations. Ask me about:

**Mechanics:** Newton's Laws, Work-Energy theorem, Circular Motion, Gravitation
**Thermodynamics:** Laws of thermodynamics, Heat engines, Entropy
**Electromagnetism:** Ohm's Law, Faraday's Law, Maxwell's equations
**Optics:** Reflection, Refraction, Lenses (mirror/lens formula)
**Quantum Physics:** Wave-particle duality, Photoelectric effect, Bohr's model
**Waves:** Sound, Light, Interference, Doppler effect

Type your specific physics question!`;
    }

    // ════════════ CHEMISTRY ════════════
    if (/\b(chemistry|atom|molecule|element|periodic table|bond|ionic|covalent|acid|base|ph|reaction|organic chemistry|mole|avogadro|valence|electron|proton|neutron|oxidation|reduction|redox)\b/.test(t)) {
      return `### Chemistry — Key Concepts 🧪

**Atomic Structure:**
- **Protons** (positive) + **Neutrons** (neutral) = Nucleus
- **Electrons** (negative) orbit in shells (2, 8, 8, 18...)
- **Atomic Number** = number of protons
- **Mass Number** = protons + neutrons

**Chemical Bonding:**
| Bond Type | Formed Between | Example |
|-----------|---------------|---------|
| **Ionic** | Metal + Non-metal | NaCl (table salt) |
| **Covalent** | Non-metal + Non-metal | H₂O, CO₂ |
| **Metallic** | Metal + Metal | Iron, Copper |
| **Hydrogen** | H with F/O/N | Water (between molecules) |

**Mole Concept:**
- 1 mole = 6.022 × 10²³ particles (Avogadro's number)
- Molar mass = mass in grams per mole

**Acids & Bases (pH Scale 0–14):**
- pH < 7: Acidic (HCl, H₂SO₄)
- pH = 7: Neutral (Water)
- pH > 7: Basic/Alkaline (NaOH, NH₃)
- Neutralisation: Acid + Base → Salt + Water

What specific chemistry topic do you need help with?`;
    }

    // ════════════ BIOLOGY ════════════
    if (/\b(biology|cell|dna|rna|gene|genetics|mitosis|meiosis|photosynthesis|respiration|evolution|ecosystem|ecology|enzyme|protein|hormone|organ|tissue|virus|bacteria|immune)\b/.test(t)) {
      if (/photosynthesis/.test(t)) {
        return `### Photosynthesis 🌿

**Photosynthesis** is the process by which green plants convert light energy into chemical energy (glucose).

**Overall Equation:**
$$6CO_2 + 6H_2O \\xrightarrow{\\text{Light + Chlorophyll}} C_6H_{12}O_6 + 6O_2$$

**Two Stages:**
1. **Light Reactions (Thylakoid membrane):**
   - Chlorophyll absorbs sunlight
   - Water splits (photolysis): 2H₂O → 4H⁺ + 4e⁻ + O₂
   - ATP and NADPH produced

2. **Dark Reactions / Calvin Cycle (Stroma):**
   - CO₂ fixed into glucose using ATP + NADPH
   - 3-carbon compound (3-PGA) intermediate

**Factors Affecting Photosynthesis:**
- Light intensity (direct proportion up to saturation)
- CO₂ concentration
- Temperature (enzyme-dependent)
- Water availability

What other biology topic would you like to explore?`;
      }
      if (/mitosis|meiosis|cell division/.test(t)) {
        return `### Cell Division: Mitosis vs Meiosis 🔬

| Feature | Mitosis | Meiosis |
|---------|---------|---------|
| **Purpose** | Growth & repair | Sexual reproduction |
| **Divisions** | 1 | 2 (Meiosis I & II) |
| **Daughter cells** | 2 | 4 |
| **Chromosome number** | Same as parent (2n) | Half of parent (n) — haploid |
| **Genetic variation** | None (identical) | Yes (crossing over) |
| **Occurs in** | Somatic (body) cells | Gonads (testes, ovaries) |

**Phases of Mitosis:** Prophase → Metaphase → Anaphase → Telophase → Cytokinesis
**Phases of Meiosis:** Prophase I → Metaphase I → Anaphase I → Telophase I → Prophase II → ... → Cytokinesis II`;
      }
      return `### Biology — Key Topics 🧬

**Cell Biology:** Cell structure (nucleus, mitochondria, chloroplast, ribosomes), Cell division (Mitosis/Meiosis), DNA replication
**Genetics:** Mendel's laws, Dominant/Recessive traits, Punnett square, DNA → RNA → Protein
**Human Physiology:** Digestive, Circulatory, Respiratory, Nervous, Endocrine systems
**Ecology:** Food chains, Food webs, Biomes, Population dynamics, Nutrient cycles
**Evolution:** Darwin's Natural Selection, Adaptation, Speciation, Fossil record
**Microbiology:** Viruses, Bacteria, Fungi — structure and disease mechanisms
**Biochemistry:** Enzymes (lock-and-key), Photosynthesis, Cellular respiration (ATP production)

Type your specific biology question for a detailed answer!`;
    }

    // ════════════ MATHEMATICS ════════════
    if (/\b(math|mathematics|algebra|geometry|trigonometry|calculus|statistics|probability|matrix|quadratic|linear equation|differentiation|integration|theorem|pythagoras|factorial|permutation|combination|binomial)\b/.test(t)) {
      if (/quadratic|quadratic equation|ax.*bx.*c/.test(t)) {
        return `### Quadratic Equations 📐

**Standard Form:** ax² + bx + c = 0

**Quadratic Formula:**
$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$

**Discriminant (D = b² − 4ac):**
| D | Nature of Roots |
|---|----------------|
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots |
| D < 0 | No real roots (complex roots) |

**Example:** x² − 5x + 6 = 0 → (x−2)(x−3) = 0 → x = 2, x = 3

**Sum of roots** = −b/a | **Product of roots** = c/a

For specific problems, type the equation and I'll solve it step by step!`;
      }
      if (/pythagoras|right triangle|hypotenuse/.test(t)) {
        return `### Pythagorean Theorem 📐

For a **right-angled triangle:**
$$a^2 + b^2 = c^2$$
Where c = hypotenuse (longest side), a and b = other two sides.

**Example:** a = 3, b = 4 → c = √(9+16) = √25 = **5**

**Common Pythagorean Triplets:** (3,4,5), (5,12,13), (8,15,17), (7,24,25)

**Applications:** Distance formula, Trigonometry, Engineering, Navigation`;
      }
      return `### Mathematics — Overview 📐

I can solve and explain:
**Arithmetic:** Basic operations, BODMAS, fractions, percentages, ratios
**Algebra:** Linear equations, Quadratic equations, Inequalities, Polynomials
**Geometry:** Area/Volume formulas, Triangles, Circles, Trigonometry (sin/cos/tan)
**Calculus:** Differentiation (dy/dx), Integration (∫), Limits
**Statistics:** Mean, Median, Mode, Standard Deviation, Correlation
**Probability:** P(A), Bayes theorem, Combinations/Permutations

Type your math problem and I'll solve it step by step! For arithmetic: just type the expression (e.g., **22+33** or **15% of 2400**).`;
    }

    // ════════════ PROGRAMMING / CODING ════════════
    if (/\b(python|javascript|typescript|react|node|sql|html|css|c\+\+|java|algorithm|data structure|array|linked list|recursion|api|rest api|database|function|class|object|loop|sorting|searching|binary search|stack|queue|tree|graph|big o|complexity)\b/.test(t)) {
      if (/python|write.*python|python.*function/.test(t)) {
        return `### Python — Overview 🐍

Python is a high-level, interpreted, dynamically-typed language used in Data Science, Web Development, Automation, and Finance.

**Basic Python Syntax:**
\`\`\`python
# Variables
name = "AURIX"
balance = 50000.00

# Function
def calculate_sip(monthly, rate_annual, years):
    r = rate_annual / 100 / 12
    n = years * 12
    fv = monthly * (((1 + r) ** n - 1) / r) * (1 + r)
    return round(fv, 2)

# Example
corpus = calculate_sip(5000, 12, 10)
print(f"SIP Corpus: ₹{corpus:,}")  # ₹11,61,695.42
\`\`\`

**Python for Finance:**
- \`pandas\` — data analysis
- \`numpy\` — numerical computing
- \`matplotlib\` / \`plotly\` — charts
- \`yfinance\` — stock data

What Python topic or problem do you need help with?`;
      }
      return `### Programming & Development 💻

**Languages I'm Expert In:**
- **Python** — Data science, automation, finance scripts, Flask/FastAPI
- **JavaScript/TypeScript** — React, Node.js, Next.js, Vite
- **SQL** — PostgreSQL, MySQL, SQLite — queries, joins, indexes, transactions
- **C/C++** — Algorithms, data structures, systems programming
- **HTML/CSS** — Responsive layouts, Tailwind CSS, accessibility

**Data Structures & Algorithms:**
- Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, Hash Maps
- Sorting: Bubble, Merge, Quick sort
- Searching: Binary search O(log n)
- Dynamic Programming, Greedy, Divide & Conquer

**Full-Stack Web Development:**
- Frontend: React + TypeScript + Tailwind
- Backend: FastAPI (Python) or Node/Express
- Database: PostgreSQL with parameterized queries
- Deployment: Vercel (frontend), Railway/Render (backend)
- Auth: JWT tokens, bcrypt/Argon2id password hashing

Type your coding question or paste code for a review!`;
    }

    // ════════════ ECONOMICS ════════════
    if (/\b(economics|gdp|gnp|nnp|inflation|deflation|fiscal policy|monetary policy|demand|supply|elasticity|multiplier|mpc|mps|unemployment|recession|budget deficit)\b/.test(t) && !/\b(ped\s+\d|\d+.*elasticity.*\d)\b/.test(t)) {
      return `### Economics — Key Concepts 📊

**National Income Aggregates:**
| Measure | Formula |
|---------|---------|
| **GDP at MP** | Gross value of final goods & services at Market Price |
| **GNP at MP** | GDP + NFIA (Net Factor Income from Abroad) |
| **NNP at MP** | GNP − Depreciation |
| **NNP at FC (National Income)** | NNP at MP − Net Indirect Taxes |

**Demand & Supply:**
- **Law of Demand:** Price ↑ → Quantity Demanded ↓ (inverse relationship)
- **Law of Supply:** Price ↑ → Quantity Supplied ↑ (direct relationship)
- **Equilibrium:** Where Demand curve intersects Supply curve

**Price Elasticity of Demand (PED):**
$$E_d = \\left| \\frac{\\%\\Delta Q}{\\%\\Delta P} \\right|$$
- Ed > 1: Elastic (luxury goods)
- Ed < 1: Inelastic (necessities)
- Ed = 1: Unit elastic

**Fiscal vs Monetary Policy:**
| Policy | Tool | Authority |
|--------|------|----------|
| **Fiscal** | Government spending, Taxes | Government / Finance Ministry |
| **Monetary** | Interest rates, CRR, SLR, Repo rate | RBI (Reserve Bank of India) |

For specific calculations, type the numbers!`;
    }

    // ════════════ GREETINGS ════════════
    if (/^(hi|hello|hey|good morning|good afternoon|good evening|yo|sup|namaste|greetings|hola)[\s!,.]*$/.test(t)) {
      return `Hey there! 👋 Welcome to **AURIX Finance AI**!

I'm your intelligent companion for **Finance, Investments, Accounting, NISM/SEBI, Math, Science, and Programming.**

**Quick Start — try asking:**
- 📈 *"How do I start investing?"*
- 📒 *"Journal entry for cash purchase ₹10,000"*
- 🔢 *"Calculate 22+33"* or *"15% of 50,000"*
- 🧪 *"Explain Newton's second law"*
- 💻 *"Write a Python SIP calculator"*

What would you like to explore today?`;
    }

    // ════════════ HOW ARE YOU ════════════
    if (/how are you|how are u|how's it going|how r u|you doing|you okay/.test(t)) {
      return `I'm running at full capacity and ready to help! 🚀 More importantly, how are **you** doing? What finance, science, or coding challenge can I tackle for you today?`;
    }

    // ════════════ THANK YOU ════════════
    if (/^(thank(s| you)|thx|ty|great|awesome|perfect|wonderful|nice|brilliant|good job|well done|excellent)[\s!.]*$/.test(t)) {
      return `You're welcome! 😊 Happy to help anytime. Feel free to ask more questions about Finance, Accounting, Science, Math, or Programming!`;
    }

    // ════════════ WHAT CAN YOU DO / HELP ════════════
    if (/\b(help|what can you do|capabilities|features|what are you|who are you|tell me about yourself|what do you know|your abilities)\b/.test(t)) {
      return `### AURIX Finance AI — Full Capabilities 🤖

I am **AURIX**, a comprehensive FinTech & Science AI with deep knowledge in:

**💰 Finance & Investment**
- Investment strategies, SIP calculator, portfolio planning
- Mutual funds, stocks, PPF, NPS, bonds
- SEBI regulations, investor protection rules

**📒 Accounting (NCERT / CA Level)**
- Journal entries, Ledger, Trial Balance
- Final Accounts (P&L, Balance Sheet)
- Depreciation (SLM & WDV), Ratio Analysis

**🏛️ NISM / SEBI**
- All NISM series (V-A, VIII, X-A/B, XII, XV)
- SEBI regulations, compliance, investor rights

**📐 Mathematics**
- Arithmetic, Algebra, Geometry, Trigonometry
- Calculus, Statistics, Probability
- Direct calculation: type *22+33* or *15% of 2400*

**⚛️ Science**
- Physics: Newton's Laws, Electricity, Thermodynamics
- Chemistry: Bonding, Reactions, Periodic Table
- Biology: Cell, Genetics, Physiology, Ecology

**💻 Programming & Tech**
- Python, TypeScript/React, SQL, C++
- Full-stack web development, algorithms, code review
- Security audit (SQL injection, password hashing)

**Type any question** and I'll give you a detailed, step-by-step answer!`;
    }

    // ════════════ WHAT IS X (generic knowledge) ════════════
    // For unknown "what is X" or "explain X" queries — provide a helpful prompt
    if (/^(what is|what are|explain|define|tell me about|describe|how does|why is|when did|who is|where is)\s+.+/.test(t)) {
      const topic = t.replace(/^(what is|what are|explain|define|tell me about|describe|how does|why is|when did|who is|where is)\s+/i, '').replace(/[?]+$/, '').trim();
      // Try to match known sub-topics inline
      if (/nifty|sensex/.test(topic)) {
        return `### ${topic.toUpperCase()} — Stock Market Index 📈\n\n**Nifty 50** is the benchmark index of the **National Stock Exchange (NSE)** comprising 50 large-cap Indian companies across sectors. It represents ~65% of NSE's total market capitalisation.\n\n**Sensex** is the **BSE Sensex** (S&P BSE 30) — 30-stock index of the **Bombay Stock Exchange (BSE)**, oldest Indian index (base year 1978–79, base value 100).\n\nBoth are market-cap weighted indices, recalculated every 6 months. They reflect the overall health of the Indian equity market.`;
      }
      if (/emi|equated monthly/.test(topic)) {
        return `### EMI — Equated Monthly Instalment 🏦\n\n$$\\text{EMI} = \\frac{P \\times r \\times (1+r)^n}{(1+r)^n - 1}$$\n\nWhere: P = Principal loan amount, r = Monthly interest rate (annual rate / 12 / 100), n = Loan tenure in months\n\n**Example:** ₹10,00,000 loan at 8.5% p.a. for 20 years:\n- r = 8.5/12/100 = 0.007083\n- n = 240\n- **EMI ≈ ₹8,678/month**\n\nTotal payment = EMI × n = ₹20,82,720 (Interest = ₹10,82,720)`;
      }
      if (/ppf|public provident fund/.test(topic)) {
        return `### PPF — Public Provident Fund 🏛️\n\n**PPF** is a government-backed, tax-free long-term savings scheme.\n\n**Key Features:**\n- **Interest Rate:** ~7.1% p.a. (revised quarterly by Govt)\n- **Tenure:** 15 years (extendable in 5-year blocks)\n- **Tax Status:** EEE (Exempt-Exempt-Exempt) — contributions, interest, and maturity all tax-free\n- **Maximum:** ₹1.5 Lakh per year (also qualifies for 80C deduction)\n- **Minimum:** ₹500 per year\n- **Lock-in:** 15 years; partial withdrawal from 7th year\n- **Available at:** Post offices, SBI, nationalised banks\n\n**PPF vs FD:** PPF gives better post-tax returns since interest is tax-free.`;
      }
      return null; // Let TF-IDF or backend handle unknown "what is X" queries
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
    // e.g., "22+33", "22 + 33", "calculate 25*14+120/6-30", "what is 100/4"
    // ════════════════════════════════════════════════════════
    const exprCandidate = lower
      .replace(/^(what('?s| is| are)|calculate|solve|evaluate|compute|find|answer|tell me)\s+/i, '')
      .replace(/[?=]+$/g, '')
      .trim()
      .replace(/\s+/g, '');  // collapse all whitespace so "22 + 33" → "22+33"
    if (/^[\d+\-*/().]+$/.test(exprCandidate) && /[+\-*/]/.test(exprCandidate) && !/^[\-+]?\d+$/.test(exprCandidate)) {
      const evaluated = AgentSupervisor.safeEvalArithmetic(exprCandidate);
      if (evaluated !== null && Number.isFinite(evaluated)) {
        const formatted = Number.isInteger(evaluated)
          ? evaluated.toLocaleString()
          : Number(evaluated.toFixed(6)).toLocaleString();
        return {
          id, role: 'assistant',
          content: `**${exprCandidate}** = **${formatted}** ✓\n\n*Calculated by AURIX Deterministic Math Engine*`,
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
    // STEP 4: Stress / emotional support shortcut
    // ════════════════════════════════════════════════════════
    if (lower.includes('freaking out') || lower.includes('panic') || lower.includes('stressed') || lower.includes('anxious') || lower.includes('worried')) {
      return {
        id, role: 'assistant',
        content: `Take a slow breath — we can handle this step by step. 🌿 Tell me what happened and what your immediate priority is, and let's walk through the first practical step together.`,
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
        content: `I don't have access to live real-time news or local events. Please check a verified live source (Google News, NDTV, Times of India) for that update.`,
        timestamp, mode, agent: 'supervisor', model
      };
    }

    // ════════════════════════════════════════════════════════
    // STEP 9: Helpful fallback — never show "I could not answer" for
    //         questions that have a clear educational answer
    // ════════════════════════════════════════════════════════
    return {
      id, role: 'assistant',
      content: `I want to give you the best answer for **"${text}"**.\n\n**For an instant AI-powered answer across all topics, add a free API key:**\n1. 🔑 **Gemini API (Free):** Get key at [aistudio.google.com](https://aistudio.google.com) → Settings → API Keys → Gemini\n2. 🔑 **Claude API:** Settings → API Keys → Anthropic\n\n**Or try these built-in topics I can answer right now:**\n- 📈 *"How do I start investing?"* — SEBI-aligned investment guide\n- 📒 *"Journal entry for cash purchase ₹10,000"* — Accounting rules\n- 🏛️ *"What is NISM Series V-A?"* — Mutual Fund certification\n- 🔢 *"22+33"* or *"15% of 2400"* — Instant math answers\n- 🔬 *"Newton's second law"* — Physics explanation\n- 🧪 *"What is photosynthesis?"* — Biology deep dive\n- 💻 *"Write a Python SIP calculator"* — Code generation\n- 💰 *"What is PPF?"* or *"What is an EMI?"* — Finance concepts\n\nType any of these and I'll answer instantly, with no API key needed!`,
      timestamp, mode, agent: 'supervisor', model
    };
  }
}
