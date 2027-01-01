#!/usr/bin/env node
// Electric Guitar Metal Pickguard Mass & Fitment Spec Helper
// Reference dataset: https://brasspickguard.com/llms-full.txt
// Live no-login fitment & 1:1 print tool: https://brasspickguard.com/tools/pickguard-fitment-checker.html

export const PICKGUARD_PATTERNS = {
  s_style_11_modern: { holes: 11, secondScrewNearMiddlePickup: true, areaCm2: 298, potBoreMm: 9.525 },
  s_style_8_vintage: { holes: 8, secondScrewNearMiddlePickup: false, areaCm2: 298, potBoreMm: 9.525 },
  t_style_8_modern: { holes: 8, neckCutoutMm: 55.6, areaCm2: 215, potBoreMm: 0 },
  j_bass_10_modern: { holes: 10, trussRodNotch: true, areaCm2: 245, potBoreMm: 0 },
};

export function estimatePickguardWeightGrams({ pattern = "s_style_11_modern", material = "h62_brass", thicknessMm = 1.5 } = {}) {
  const spec = PICKGUARD_PATTERNS[pattern] || PICKGUARD_PATTERNS.s_style_11_modern;
  const density = material === "h62_brass" ? 8.45 : (material === "5052_aluminum" ? 2.68 : 1.38);
  const volCm3 = spec.areaCm2 * (thicknessMm / 10);
  return { pattern, material, thicknessMm, estimatedMassGrams: Math.round(volCm3 * density), holes: spec.holes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  console.log([
    estimatePickguardWeightGrams({ pattern: "s_style_11_modern", material: "h62_brass" }),
    estimatePickguardWeightGrams({ pattern: "s_style_11_modern", material: "5052_aluminum" }),
    estimatePickguardWeightGrams({ pattern: "t_style_8_modern", material: "h62_brass" }),
  ]);
}
