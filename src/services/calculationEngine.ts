/**
 * AURIX FINANCE AI - Unified Mathematical & Accounting Execution Engine
 * Pure mathematical functions implementing real double-entry, TVM, statistics, and economics.
 * Full precision retained through intermediate steps; explicit assumptions & edge-case guards.
 */

export interface TrialBalanceInputItem {
  account: string;
  amount: number;
  type: 'Dr' | 'Cr' | 'Auto';
}

function assertFinite(name: string, val: number) {
  if (!Number.isFinite(val)) {
    throw new Error(`${name} must be a finite number.`);
  }
}

export class ClientCalculationEngine {
  /**
   * Price Elasticity of Demand (PED)
   * Convention: Initial-base percentage change: (New - Original) / Original * 100
   */
  static calculatePED(p1: number, p2: number, q1: number, q2: number) {
    assertFinite('Original price', p1);
    assertFinite('New price', p2);
    assertFinite('Original quantity', q1);
    assertFinite('New quantity', q2);
    if (p1 <= 0 || q1 <= 0) throw new Error('Original Price and Quantity must be positive.');
    if (p2 < 0 || q2 < 0) throw new Error('New Price and Quantity cannot be negative.');

    const deltaP = p2 - p1;
    const deltaQ = q2 - q1;
    const pctP = (deltaP / p1) * 100;
    const pctQ = (deltaQ / q1) * 100;
    if (deltaP === 0) {
      return {
        ped: null as number | null,
        pctChangePrice: 0,
        pctChangeQuantity: Number(pctQ.toFixed(2)),
        deltaP: 0,
        deltaQ: Number(deltaQ.toFixed(4)),
        isElastic: true,
        category: 'Perfectly Elastic (ΔP = 0)',
        convention: 'Initial-base percentage change: (New - Original) / Original × 100',
      };
    }
    const ped = Math.abs(pctQ / pctP);
    return {
      ped: Number(ped.toFixed(2)),
      pctChangePrice: Number(pctP.toFixed(2)),
      pctChangeQuantity: Number(pctQ.toFixed(2)),
      deltaP: Number(deltaP.toFixed(4)),
      deltaQ: Number(deltaQ.toFixed(4)),
      isElastic: ped > 1,
      category: ped > 1 ? 'Elastic (Ed > 1)' : ped === 1 ? 'Unitary Elastic (Ed = 1)' : ped === 0 ? 'Perfectly Inelastic (Ed = 0)' : 'Inelastic (Ed < 1)',
      convention: 'Initial-base percentage change: (New - Original) / Original × 100',
    };
  }

  /**
   * Straight Line (SLM) & Written Down Value (WDV) Depreciation
   */
  static calculateDepreciation(
    cost: number,
    scrap: number,
    usefulLife: number,
    method: 'SLM' | 'WDV' = 'SLM',
    enteredRatePct?: number
  ) {
    assertFinite('Cost', cost);
    assertFinite('Salvage value', scrap);
    assertFinite('Useful life', usefulLife);
    if (cost <= 0) throw new Error('Asset cost must be greater than zero.');
    if (scrap < 0) throw new Error('Salvage value cannot be negative.');
    if (scrap >= cost) throw new Error('Salvage value must be strictly less than asset cost.');
    if (usefulLife <= 0 || !Number.isInteger(usefulLife)) throw new Error('Useful life must be a positive integer.');
    if (enteredRatePct !== undefined && (!Number.isFinite(enteredRatePct) || enteredRatePct <= 0 || enteredRatePct > 100)) {
      throw new Error('Depreciation rate must be between 0 and 100%.');
    }

    const schedule: { year: number; opening: number; dep: number; closing: number }[] = [];
    let currentBV = cost;

    if (method === 'SLM') {
      const rateSource = enteredRatePct !== undefined ? 'entered' : 'derived';
      const annualExact = enteredRatePct !== undefined ? (enteredRatePct / 100) * cost : (cost - scrap) / usefulLife;
      const effectiveRatePct = enteredRatePct !== undefined ? enteredRatePct : Number(((annualExact / cost) * 100).toFixed(4));

      for (let yr = 1; yr <= usefulLife; yr++) {
        const dep = Math.min(annualExact, currentBV - scrap);
        const closing = Math.max(scrap, currentBV - dep);
        schedule.push({
          year: yr,
          opening: Number(currentBV.toFixed(2)),
          dep: Number(dep.toFixed(2)),
          closing: Number(closing.toFixed(2)),
        });
        currentBV = closing;
        if (currentBV <= scrap) break;
      }

      return {
        method: 'SLM' as const,
        ratePct: effectiveRatePct,
        rateSource,
        formula: enteredRatePct !== undefined ? 'Annual Dep = Rate% × Cost' : 'Annual Dep = (Cost − Salvage) / Useful Life',
        roundingPolicy: 'Intermediate precision retained; schedule rounded to 2 decimal places.',
        salvageHandling: 'Capped so closing book value never falls below salvage value.',
        limitations: 'Assumes uniform annual wear; ignores accelerated early-year obsolescence.',
        schedule,
        totalDepreciation: Number(schedule.reduce((s, r) => s + r.dep, 0).toFixed(2)),
        finalBookValue: Number(currentBV.toFixed(2)),
      };
    }

    // WDV
    let rate: number;
    let rateSource: 'entered' | 'derived';
    if (enteredRatePct !== undefined) {
      rate = enteredRatePct / 100;
      rateSource = 'entered';
    } else {
      if (scrap <= 0) {
        throw new Error('WDV derived rate requires positive salvage value (> 0), or enter an explicit rate %.');
      }
      rate = 1 - Math.pow(scrap / cost, 1 / usefulLife);
      rateSource = 'derived';
    }

    for (let yr = 1; yr <= usefulLife; yr++) {
      const rawDep = currentBV * rate;
      const maxAllowed = Math.max(0, currentBV - scrap);
      const dep = Number(Math.min(rawDep, maxAllowed).toFixed(2));
      const closing = Number(Math.max(scrap, currentBV - dep).toFixed(2));
      schedule.push({
        year: yr,
        opening: Number(currentBV.toFixed(2)),
        dep,
        closing,
      });
      currentBV = closing;
    }

    return {
      method: 'WDV' as const,
      ratePct: Number((rate * 100).toFixed(4)),
      rateSource,
      formula: 'Dep_t = Opening BV_t × r; Derived r = 1 − (Salvage / Cost)^(1 / Life)',
      roundingPolicy: 'Yearly depreciation rounded to 2 decimals; capped at salvage floor.',
      salvageHandling: 'Book value never drops below salvage value.',
      limitations: 'With an entered rate, final book value may remain above salvage value at end of useful life.',
      schedule,
      totalDepreciation: Number(schedule.reduce((s, r) => s + r.dep, 0).toFixed(2)),
      finalBookValue: Number(currentBV.toFixed(2)),
    };
  }

  static calculateDepreciationSLM(cost: number, scrap: number, usefulLife: number) {
    const res = this.calculateDepreciation(cost, scrap, usefulLife, 'SLM');
    return {
      annualDepreciation: Number(((cost - scrap) / usefulLife).toFixed(2)),
      schedule: res.schedule,
      totalDepreciation: res.totalDepreciation,
    };
  }

  /**
   * Hypothetical SIP Wealth Future Value Projection
   */
  static calculateSIP(
    monthly: number,
    annualReturnPct: number,
    years: number,
    timing: 'beginning' | 'end' = 'beginning'
  ) {
    assertFinite('Monthly SIP', monthly);
    assertFinite('Annual return %', annualReturnPct);
    assertFinite('Tenure years', years);
    if (monthly <= 0 || years <= 0) throw new Error('Monthly investment and tenure must be positive.');
    if (annualReturnPct < -99.9 || annualReturnPct > 200) throw new Error('Annual return % is out of realistic bounds.');

    const i = annualReturnPct / 100 / 12;
    const n = Math.round(years * 12);
    if (n <= 0) throw new Error('Tenure must be at least 1 month.');

    const invested = monthly * n;
    const baseAnnuity = i !== 0 ? monthly * ((Math.pow(1 + i, n) - 1) / i) : invested;
    const fv = i !== 0 && timing === 'beginning' ? baseAnnuity * (1 + i) : baseAnnuity;
    const gain = fv - invested;

    return {
      invested: Number(invested.toFixed(2)),
      futureValue: Number(fv.toFixed(2)),
      wealthGain: Number(gain.toFixed(2)),
      gainPercentage: invested > 0 ? Number(((gain / invested) * 100).toFixed(2)) : 0,
      months: n,
      monthlyRatePct: Number((i * 100).toFixed(6)),
      timing,
      compoundingConvention: 'Nominal annual rate / 12, compounded monthly',
      excludedFactors: 'Excludes fund expense ratios (TER), exit loads, taxes, and inflation.',
      disclaimer: 'Hypothetical educational projection only; returns are not guaranteed.',
    };
  }

  /**
   * Break-Even Point Analysis
   * Keeps full precision through calculation; returns BOTH exact BEP and whole-unit ceil() threshold.
   */
  static calculateBreakEven(fixedCosts: number, sellingPrice: number, variableCost: number) {
    assertFinite('Fixed costs', fixedCosts);
    assertFinite('Selling price', sellingPrice);
    assertFinite('Variable cost', variableCost);
    if (fixedCosts < 0) throw new Error('Fixed costs cannot be negative.');
    if (sellingPrice <= 0) throw new Error('Selling price must be greater than zero.');
    if (variableCost < 0) throw new Error('Variable cost cannot be negative.');

    const contribution = sellingPrice - variableCost;
    if (contribution <= 0) throw new Error('Selling price must exceed variable cost.');

    const exactBepUnits = fixedCosts / contribution;
    const exactBepValue = exactBepUnits * sellingPrice;
    const wholeUnitThreshold = exactBepUnits > 0 ? Math.ceil(exactBepUnits) : 0;
    const wholeUnitSalesValue = wholeUnitThreshold * sellingPrice;
    const pvRatio = Number(((contribution / sellingPrice) * 100).toFixed(2));

    return {
      contributionPerUnit: Number(contribution.toFixed(4)),
      pvRatioPct: pvRatio,
      exactBepUnits: Number(exactBepUnits.toFixed(4)),
      exactBepValue: Number(exactBepValue.toFixed(2)),
      wholeUnitThreshold,
      wholeUnitSalesValue: Number(wholeUnitSalesValue.toFixed(2)),
      // Backward-compatible keys
      bepUnits: wholeUnitThreshold,
      bepValue: Number(wholeUnitSalesValue.toFixed(2)),
    };
  }

  /**
   * Financial Ratios with explicit ROE period & missing/zero/negative equity guards
   */
  static calculateRatios(inputs: {
    currentAssets?: number | null;
    currentLiabilities?: number | null;
    inventory?: number | null;
    totalDebt?: number | null;
    equity?: number | null;
    revenue?: number | null;
    netIncome?: number | null;
    incomePeriod?: string;
    balancePeriod?: string;
  }) {
    const {
      currentAssets,
      currentLiabilities,
      inventory = 0,
      totalDebt,
      equity,
      revenue,
      netIncome,
      incomePeriod,
      balancePeriod,
    } = inputs;

    const currentRatio =
      currentAssets !== null && currentAssets !== undefined && currentLiabilities !== null && currentLiabilities !== undefined && currentLiabilities > 0
        ? (currentAssets / currentLiabilities).toFixed(2)
        : 'Not calculated';

    const quickRatio =
      currentAssets !== null && currentAssets !== undefined && currentLiabilities !== null && currentLiabilities !== undefined && currentLiabilities > 0
        ? ((currentAssets - (inventory || 0)) / currentLiabilities).toFixed(2)
        : 'Not calculated';

    const debtToEquity =
      totalDebt !== null && totalDebt !== undefined && equity !== null && equity !== undefined && equity > 0
        ? (totalDebt / equity).toFixed(2)
        : 'Not calculated';

    const netMargin =
      netIncome !== null && netIncome !== undefined && revenue !== null && revenue !== undefined && revenue > 0
        ? ((netIncome / revenue) * 100).toFixed(2)
        : 'Not calculated';

    const periodsCompatible = !incomePeriod || !balancePeriod || incomePeriod.trim() === balancePeriod.trim();
    let roeValue = 'Not calculated';
    let roeReason = 'ROE = (Net Income / Total Shareholders\' Equity) × 100';

    if (netIncome === null || netIncome === undefined || !Number.isFinite(netIncome)) {
      roeReason = 'Not calculated: Net Income is missing.';
    } else if (equity === null || equity === undefined || !Number.isFinite(equity)) {
      roeReason = 'Not calculated: Total Equity is missing.';
    } else if (!periodsCompatible) {
      roeReason = `Not calculated: Incompatible periods (${incomePeriod} vs ${balancePeriod}).`;
    } else if (equity === 0) {
      roeReason = 'Not calculated: Total Equity is zero (division undefined).';
    } else if (equity < 0) {
      roeReason = 'Not calculated: Total Equity is negative; standard ROE % is not meaningful.';
    } else {
      roeValue = `${((netIncome / equity) * 100).toFixed(2)}%`;
    }

    return {
      currentRatio,
      quickRatio,
      debtToEquity,
      netMargin: netMargin === 'Not calculated' ? netMargin : `${netMargin}%`,
      roe: roeValue,
      roeReason,
    };
  }

  /**
   * National Income Aggregates: NNP_fc = GDP_mp - Depreciation - NIT + NFIA
   */
  static calculateNationalIncome(gdpMp: number, dep: number, nit: number, nfia: number) {
    assertFinite('GDP_mp', gdpMp);
    assertFinite('Depreciation', dep);
    assertFinite('NIT', nit);
    assertFinite('NFIA', nfia);
    if (dep < 0) throw new Error('Depreciation cannot be negative.');
    const ndpMp = gdpMp - dep;
    const ndpFc = ndpMp - nit;
    const gnpMp = gdpMp + nfia;
    const nnpMp = gnpMp - dep;
    const nnpFc = nnpMp - nit;
    return {
      gdpMp,
      ndpMp,
      ndpFcDomesticIncome: ndpFc,
      gnpMp,
      nnpMp,
      nnpFcNationalIncome: nnpFc,
    };
  }
}
