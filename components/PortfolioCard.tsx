'use client';

import { TrendingUp, DollarSign } from 'lucide-react';

interface Portfolio {
  ethBalance: number;
  usdcBalance: number;
  totalValue: number;
}

interface PortfolioCardProps {
  portfolio: Portfolio;
}

export function PortfolioCard({ portfolio }: PortfolioCardProps) {
  return (
    <div className="card space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">Ξ</span>
          </div>
          <div>
            <p className="text-white font-medium">ETH + USDC</p>
            <p className="text-gray-400 text-sm">Multi-Asset Basket</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
            <DollarSign className="w-3 h-3 text-white" />
          </div>
          <span className="text-gray-400 text-sm">USDC</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-dark-surface rounded-lg p-3">
          <p className="text-gray-400 text-sm">ETH Balance</p>
          <p className="text-white font-semibold">{portfolio.ethBalance.toFixed(3)} ETH</p>
        </div>
        <div className="bg-dark-surface rounded-lg p-3">
          <p className="text-gray-400 text-sm">USDC Balance</p>
          <p className="text-white font-semibold">${portfolio.usdcBalance.toLocaleString()}</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-gray-700">
        <div>
          <p className="text-gray-400 text-sm">Total Portfolio Value</p>
          <p className="text-white text-lg font-semibold">${portfolio.totalValue.toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-1 text-green-400">
          <TrendingUp className="w-4 h-4" />
          <span className="text-sm">+2.4%</span>
        </div>
      </div>
    </div>
  );
}
