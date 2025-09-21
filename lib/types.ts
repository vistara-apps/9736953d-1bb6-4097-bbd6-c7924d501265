export interface User {
  id: string;
  walletAddress: string;
  portfolioSnapshot: {
    ethBalance: number;
    usdcBalance: number;
  };
  riskToleranceSetting: 'low' | 'medium' | 'high';
  notificationPrefs: {
    alerts: boolean;
    recommendations: boolean;
    marketUpdates: boolean;
  };
}

export interface Market {
  id: string;
  title: string;
  description: string;
  relatedExposureAsset: 'ETH' | 'USDC';
  outcomes: string[];
  currentOdds: number[];
  liquidity: number;
  platform: 'Polymarket' | 'UMA' | 'Augur';
  expirationDate: string;
}

export interface HedgeSuggestion {
  id: string;
  userId: string;
  marketId: string;
  suggestedHedgeSize: number;
  suggestedOutcome: string;
  aiConfidenceScore: number;
  timestamp: string;
  reasoning: string;
}

export interface Portfolio {
  ethBalance: number;
  usdcBalance: number;
  totalValue: number;
  lastUpdated: string;
}

export interface AIInsight {
  marketId: string;
  prediction: string;
  confidence: number;
  factors: string[];
  recommendation: 'hedge' | 'hold' | 'avoid';
}
