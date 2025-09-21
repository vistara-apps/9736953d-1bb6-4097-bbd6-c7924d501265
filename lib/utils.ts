export function formatCurrency(amount: number, currency: 'USD' | 'ETH' = 'USD'): string {
  if (currency === 'ETH') {
    return `${amount.toFixed(4)} ETH`;
  }
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatPercentage(value: number): string {
  return `${(value * 100).toFixed(1)}%`;
}

export function calculateRiskScore(
  portfolioValue: number,
  hedgeSize: number,
  marketVolatility: number
): number {
  const exposureRatio = hedgeSize / portfolioValue;
  return Math.min(exposureRatio * marketVolatility * 100, 100);
}

export function generateAIInsight(
  market: any,
  userPortfolio: any
): string {
  const confidence = market.aiConfidence;
  const asset = market.relatedAsset;
  
  if (confidence > 0.8) {
    return `High confidence ${asset} hedge opportunity. Market conditions favor this position.`;
  } else if (confidence > 0.6) {
    return `Moderate confidence for ${asset} hedging. Consider your risk tolerance.`;
  } else {
    return `Low confidence signal. Monitor market developments before hedging.`;
  }
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}
