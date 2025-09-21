'use client';

import { Brain, TrendingUp, Shield, Target } from 'lucide-react';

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

interface AIInsightsProps {
  markets: Market[];
}

export function AIInsights({ markets }: AIInsightsProps) {
  const highConfidenceMarkets = markets.filter(m => m.aiConfidence > 0.8);
  const avgConfidence = markets.reduce((acc, m) => acc + m.aiConfidence, 0) / markets.length;
  
  return (
    <div className="space-y-4">
      {/* Main AI Insight Card */}
      <div className="card bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-white font-medium">AI Market Analysis</p>
            <p className="text-gray-400 text-sm">Real-time insights</p>
          </div>
        </div>
        
        <p className="text-gray-300 text-sm mb-4">
          Based on current market conditions and your portfolio exposure, we recommend hedging 
          {highConfidenceMarkets.length > 0 ? ` ${highConfidenceMarkets.length} high-confidence opportunities` : ' your ETH position'}.
        </p>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Target className="w-4 h-4 text-accent" />
            </div>
            <p className="text-white text-sm font-medium">{Math.round(avgConfidence * 100)}%</p>
            <p className="text-gray-400 text-xs">Avg Confidence</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <Shield className="w-4 h-4 text-primary" />
            </div>
            <p className="text-white text-sm font-medium">{markets.length}</p>
            <p className="text-gray-400 text-xs">Markets Found</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center mb-1">
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <p className="text-white text-sm font-medium">Low</p>
            <p className="text-gray-400 text-xs">Risk Level</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card bg-dark-surface">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">📊</span>
            </div>
            <p className="text-white text-sm font-medium">UMA</p>
          </div>
          <p className="text-gray-400 text-xs">Decentralized oracle</p>
        </div>
        
        <div className="card bg-dark-surface">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🎯</span>
            </div>
            <p className="text-white text-sm font-medium">Risk/Reward</p>
          </div>
          <p className="text-gray-400 text-xs">Optimal sizing</p>
        </div>
      </div>
    </div>
  );
}
