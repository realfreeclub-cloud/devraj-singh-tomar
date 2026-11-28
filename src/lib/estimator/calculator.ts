import {
  CmsEstimatorConfig,
  EstimatorCalculationRequest,
  EstimatorCalculationResult,
  EstimatorCategoryRule,
  EstimatorFeatureOption,
} from "@/lib/cms/types";

/**
 * Format currency numbers cleanly for display.
 */
export function formatCurrency(amount: number, currency: "INR" | "USD"): string {
  if (currency === "INR") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Deterministically compute scope, cost estimates, and deliverables.
 */
export function calculateProjectEstimate(
  request: EstimatorCalculationRequest,
  config: CmsEstimatorConfig
): EstimatorCalculationResult {
  const { categoryId, featureIds, complexity, timeline, currency } = request;

  // 1. Locate Category
  const category: EstimatorCategoryRule =
    config.categories.find((c) => c.id === categoryId || c.slug === categoryId) ||
    config.categories[0];

  // 2. Locate Selected Features
  const selectedFeatures: EstimatorFeatureOption[] = config.features.filter((f) =>
    featureIds.includes(f.id)
  );

  // 3. Resolve Multipliers
  const complexityConfig = config.complexityMultipliers[complexity] || {
    label: "Production Standard",
    multiplier: 1.35,
    desc: "Fully hardened architecture",
  };

  const timelineConfig = config.timelineMultipliers[timeline] || {
    label: "Standard Agile Sprints",
    multiplier: 1.0,
    desc: "Standard 2-week agile sprint delivery",
  };

  // 4. Sum Feature Add-ons
  const totalFeatureCost = selectedFeatures.reduce((acc, f) => {
    return acc + (currency === "INR" ? f.costInr : f.costUsd);
  }, 0);

  // 5. Compute Base Range
  const baseMin = currency === "INR" ? category.basePriceInrMin : category.basePriceUsdMin;
  const baseMax = currency === "INR" ? category.basePriceInrMax : category.basePriceUsdMax;

  // 6. Apply Multipliers
  const combinedMultiplier = complexityConfig.multiplier * timelineConfig.multiplier;

  // Rounding helper (Round to nearest ₹500 or $50)
  const roundTo = currency === "INR" ? 500 : 50;
  const rawMin = (baseMin + totalFeatureCost) * combinedMultiplier;
  const rawMax = (baseMax + totalFeatureCost * 1.25) * combinedMultiplier;

  const minPrice = Math.round(rawMin / roundTo) * roundTo;
  const maxPrice = Math.max(minPrice + (currency === "INR" ? 15000 : 250), Math.round(rawMax / roundTo) * roundTo);

  // 7. Timeline Calculation in Weeks
  let timelineWeeksFactor = 1.0;
  if (timeline === "rush") timelineWeeksFactor = 0.75; // Shorter weeks, higher intensity
  if (timeline === "relaxed") timelineWeeksFactor = 1.3; // Extended weeks, lower intensity

  const featureExtraWeeks = Math.floor(selectedFeatures.length / 3);
  const minWeeks = Math.max(1, Math.round(category.baseWeeksMin * timelineWeeksFactor));
  const maxWeeks = Math.max(
    minWeeks + 1,
    Math.round((category.baseWeeksMax + featureExtraWeeks) * timelineWeeksFactor)
  );

  // 8. Compile Deliverables
  const deliverables = [
    ...category.deliverables,
    ...selectedFeatures.map((f) => `${f.name} Integration`),
  ];

  // 9. Recommend Architecture
  const recommendedArchitecture = {
    frontend: "Next.js 16 (App Router, React 19, Server Components, Tailwind CSS)",
    backend:
      complexity === "enterprise"
        ? "Distributed Node.js Microservices / Next.js Route Handlers with Redis Caching"
        : "Next.js 16 Server Route Handlers with High-Performance REST/RPC APIs",
    database:
      selectedFeatures.some((f) => f.id === "encryption" || f.id === "auth-rbac")
        ? "MongoDB Atlas (Replica Set) with Field-Level Encryption & Automated Backups"
        : "MongoDB Atlas / Cloud Document Store with Automated Failover",
    hosting:
      complexity === "enterprise"
        ? "Dual-Node Dedicated Linux Cloud VPS with Nginx Reverse Proxy & PM2 Clustering"
        : "Hostinger Business Web Hosting / Container MicroVM with Automated SSL & CI/CD",
  };

  return {
    category,
    selectedFeatures,
    complexity: {
      key: complexity,
      label: complexityConfig.label,
      multiplier: complexityConfig.multiplier,
    },
    timeline: {
      key: timeline,
      label: timelineConfig.label,
      multiplier: timelineConfig.multiplier,
      weeksRange: [minWeeks, maxWeeks],
    },
    priceRange: {
      min: minPrice,
      max: maxPrice,
      formattedMin: formatCurrency(minPrice, currency),
      formattedMax: formatCurrency(maxPrice, currency),
      currency,
    },
    estimatedWeeks: [minWeeks, maxWeeks],
    deliverables,
    recommendedArchitecture,
  };
}
