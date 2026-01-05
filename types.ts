export enum BillingCycle {
  MONTHLY = "monthly",
  YEARLY = "yearly",
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  recommended?: boolean;
  color: string;
  icon: string;
}

export interface AIAdvice {
  recommendedTierId: string;
  strategy: string;
  complexityRating: number;
  estimatedHours: string;
}
