'use client';

import { TrendingUp, Users, Brain, ArrowRight } from 'lucide-react';

interface Market {
  id: string;
  title: string;
  description: string;
  relatedAsset: 'ETH' | 'USDC';
  outcomes: string[];
  currentOdds: number[];
  liquidity: number;
  aiConfidence: number;
  suggestedHedgeSize: number;
}

interface MarketCardProps {
  market: Market;
  variant?: 'default' | 'highlighted';
  onHedge: () => void;
}

export function MarketCard({ market, variant = 'default', onHedge }: MarketCardProps) {
  const isHighlighted = variant === 'highlighted';
  
  return (
    <div className={`card ${isHighlighted ? 'ring-2 ring-accent' : ''} space-y-3`}>
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
            market.relatedAsset === 'ETH' ? 'bg-orange-500' : 'bg-blue-500'
          }`}>
            <span className="text-white text-sm font-bold">
              {market.relatedAsset === 'ETH' ? 'Ξ' : '$'}
            </span>
          </div>
          <div>
            <p className="text-white font-medium text-sm">{market.title}</p>
            <p className="text-gray-400 text-xs">Polymarket</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-accent">
          <Brain className="w-4 h-4" />
          <span className="text-sm">{Math.round(market.aiConfidence * 100)}% conf.</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-gray-400">Yes</p>
            <p className="text-white font-medium">{Math.round(market.currentOdds[0] * 100)}%</p>
          </div>
          <div>
            <p className="text-gray-400">No</p>
            <p className="text-white font-medium">{Math.round(market.currentOdds[1] * 100)}%</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-400">
          <Users className="w-3 h-3" />
          <span className="text-xs">${(market.liquidity / 1000).toFixed(0)}k</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-700">
        <div>
          <p className="text-gray-400 text-xs">Suggested Hedge</p>
          <p className="text-white text-sm font-medium">
            {market.relatedAsset === 'ETH' 
              ? `${market.suggestedHedgeSize} ETH` 
              : `$${market.suggestedHedgeSize}`
            }
          </p>
        </div>
        <button
          onClick={onHedge}
          className="flex items-center gap-1 text-accent hover:text-accent/80 transition-colors duration-200"
        >
          <span className="text-sm">View</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
