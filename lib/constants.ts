export const SUPPORTED_CHAINS = {
  BASE: {
    id: 8453,
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    blockExplorer: 'https://basescan.org',
  },
} as const;

export const SUPPORTED_ASSETS = {
  ETH: {
    symbol: 'ETH',
    name: 'Ethereum',
    decimals: 18,
    icon: '⟠',
  },
  USDC: {
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    icon: '$',
  },
} as const;

export const PREDICTION_MARKETS = {
  POLYMARKET: {
    name: 'Polymarket',
    url: 'https://polymarket.com',
    apiUrl: 'https://gamma-api.polymarket.com',
  },
  UMA: {
    name: 'UMA',
    url: 'https://uma.xyz',
    apiUrl: 'https://api.uma.xyz',
  },
} as const;

export const RISK_LEVELS = {
  LOW: {
    label: 'Conservative',
    maxExposure: 0.05, // 5% of portfolio
    color: 'green',
  },
  MEDIUM: {
    label: 'Moderate',
    maxExposure: 0.15, // 15% of portfolio
    color: 'yellow',
  },
  HIGH: {
    label: 'Aggressive',
    maxExposure: 0.30, // 30% of portfolio
    color: 'red',
  },
} as const;

export const AI_CONFIDENCE_THRESHOLDS = {
  HIGH: 0.8,
  MEDIUM: 0.6,
  LOW: 0.4,
} as const;

export const NOTIFICATION_TYPES = {
  HEDGE_OPPORTUNITY: 'hedge_opportunity',
  RISK_ALERT: 'risk_alert',
  MARKET_UPDATE: 'market_update',
  PORTFOLIO_SYNC: 'portfolio_sync',
} as const;
