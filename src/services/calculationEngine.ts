/**
 * AURIX FINANCE AI - Unified Mathematical & Accounting Execution Engine
 * Pure mathematical functions implementing real double-entry, TVM, statistics, and economics.
 * Zero fabricated numbers.
 */

export interface TrialBalanceInputItem {
  account: string;
  amount: number;
  type: 'Dr' | 'Cr' | 'Auto';
}

export class ClientCalculationEngine {
  /**
   * Price Elasticity of Demand (PED)
   * Formula: Ed = |(%ΔQ) / (%ΔP)| = |(ΔQ/ΔP) * (P1/Q1)|
   */
  static calculatePED(p1: number, p2: number, q1: number, q2: number) {
    if (p1 <= 0 || q1 <= 0) throw new Error("Original Price and Quantity must be positive.");
    const deltaP = p2 - p1;
    const deltaQ = q2 - q1;
    const pctP = (deltaP / p1) * 100;
    const pctQ = (deltaQ / q1) * 100;
    const ped = pctP !== 0 ? Math.abs(pctQ / pctP) : Infinity;
    return {
      ped: Number(ped.toFixed(2)),
      pctChangePrice: Number(pctP.toFixed(2)),
      pctChangeQuantity: Number(pctQ.toFixed(2)),
      isElastic: ped > 1,
      category: ped > 1 ? "Elastic (Ed > 1)" : ped === 1 ? "Unitary Elastic (Ed = 1)" : "Inelastic (Ed < 1)"
    };
  }

  /**
   * Straight Line Method (SLM) Depreciation
   */
  static calculateDepreciationSLM(cost: number, scrap: number, usefulLife: number) {
    if (cost <= 0 || usefulLife <= 0) throw new Error("Cost and life must be positive.");
    const annualDep = Number(((cost - scrap) / usefulLife).toFixed(2));
    const schedule = [];
    let currentBV = cost;
    for (let yr = 1; yr <= usefulLife; yr++) {
      const dep = Math.min(annualDep, currentBV - scrap);
      const closing = Math.max(scrap, currentBV - dep);
      schedule.push({ year: yr, opening: Number(currentBV.toFixed(2)), dep: Number(dep.toFixed(2)), closing: Number(closing.toFixed(2)) });
      currentBV = closing;
    }
    return { annualDepreciation: annualDep, schedule, totalDepreciation: cost - scrap };
  }

  /**
   * SIP Wealth Future Value Projection
   * Formula: FV = P * [ ((1+i)^n - 1) / i ] * (1+i)
   */
  static calculateSIP(monthly: number, annualReturnPct: number, years: number) {
    const i = annualReturnPct / 100 / 12;
    const n = Math.round(years * 12);
    const invested = monthly * n;
    const fv = i > 0 ? monthly * (((Math.pow(1 + i, n) - 1) / i) * (1 + i)) : invested;
    return {
      invested: Math.round(invested),
      futureValue: Math.round(fv),
      wealthGain: Math.round(fv - invested),
      gainPercentage: Number(((fv - invested) / invested * 100).toFixed(2))
    };
  }

  /**
   * Break-Even Point Analysis
   * Contribution = SP - VC
   * BEP (Units) = Fixed Costs / Contribution
   */
  static calculateBreakEven(fixedCosts: number, sellingPrice: number, variableCost: number) {
    const contribution = sellingPrice - variableCost;
    if (contribution <= 0) throw new Error("Selling price must exceed variable cost.");
    const bepUnits = Math.round(fixedCosts / contribution);
    const bepValue = Math.round(bepUnits * sellingPrice);
    const pvRatio = Number(((contribution / sellingPrice) * 100).toFixed(2));
    return {
      contributionPerUnit: contribution,
      pvRatioPct: pvRatio,
      bepUnits,
      bepValue
    };
  }

  /**
   * National Income Aggregates:
   * NNP_fc = GDP_mp - Depreciation - NIT + NFIA
   */
  static calculateNationalIncome(gdpMp: number, dep: number, nit: number, nfia: number) {
    const ndpMp = gdpMp - dep;
    const ndpFc = ndpMp - nit; // Domestic Income
    const gnpMp = gdpMp + nfia;
    const nnpMp = gnpMp - dep;
    const nnpFc = nnpMp - nit; // National Income
    return {
      gdpMp,
      ndpMp,
      ndpFcDomesticIncome: ndpFc,
      gnpMp,
      nnpMp,
      nnpFcNationalIncome: nnpFc
    };
  }
}
