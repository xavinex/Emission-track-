
import { ActivityData, EmissionFactor, CalculationResult, Pollutant } from '../types';
import { POLLUTANTS } from '../constants';

export const calculateEmissions = (
  activities: ActivityData[],
  efs: EmissionFactor[]
): CalculationResult[] => {
  return activities.map(act => {
    const ef = efs.find(e => e.taxonomyCode === act.taxonomyCode && e.pollutantId === act.pollutantId);
    const pollutant = POLLUTANTS.find(p => p.id === act.pollutantId);
    
    if (!ef || !pollutant) return null;

    const emissions = (act.value * ef.value) / 1000; // Assuming unit conversion logic handled
    const co2e = pollutant.isGHG ? emissions * pollutant.gwp : 0;
    
    // Tier 1 Uncertainty Propagation (Multiplication)
    // u_total = sqrt(u_act^2 + u_ef^2)
    const uncertainty = Math.sqrt(Math.pow(act.uncertaintyPercent, 2) + Math.pow(ef.uncertaintyPercent, 2));

    return {
      districtId: act.districtId,
      pollutantId: act.pollutantId,
      category: act.taxonomyCode,
      emissions,
      co2e,
      uncertainty
    };
  }).filter(Boolean) as CalculationResult[];
};

export const performKCA = (results: CalculationResult[]) => {
  // Key Category Analysis based on total CO2e
  const totalCo2e = results.reduce((sum, r) => sum + r.co2e, 0);
  const aggregated = results.reduce((acc: any, curr) => {
    const key = `${curr.category}-${curr.pollutantId}`;
    if (!acc[key]) acc[key] = { category: curr.category, pollutant: curr.pollutantId, total: 0 };
    acc[key].total += curr.co2e;
    return acc;
  }, {});

  const sorted = Object.values(aggregated)
    .sort((a: any, b: any) => b.total - a.total);

  let cumulative = 0;
  return sorted.map((item: any) => {
    cumulative += item.total;
    const share = (item.total / totalCo2e) * 100;
    const cumulativeShare = (cumulative / totalCo2e) * 100;
    return {
      ...item,
      share,
      cumulativeShare,
      isKey: cumulativeShare <= 95 || sorted.indexOf(item) === 0
    };
  });
};
