'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { WalletConnectButton } from '../components/WalletConnectButton';
import { PortfolioCard } from '../components/PortfolioCard';
import { MarketCard } from '../components/MarketCard';
import { AlertBanner } from '../components/AlertBanner';
import { AIInsights } from '../components/AIInsights';
import { ArrowLeft, Settings, Bell } from 'lucide-react';

interface Portfolio {
  ethBalance: number;
  usdcBalance: number;
  totalValue: number;
}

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

export default function HomePage() {
  const { user, client } = useMiniKit();
  const [isConnected, setIsConnected] = useState(false);
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [markets, setMarkets] = useState<Market[]>([]);
  const [loading, setLoading] = useState(false);
  const [alerts, setAlerts] = useState<string[]>([]);

  // Mock data for demonstration
  const mockPortfolio: Portfolio = {
    ethBalance: 2.45,
    usdcBalance: 1250.00,
    totalValue: 6890.50
  };

  const mockMarkets: Market[] = [
    {
      id: '1',
      title: 'ETH > $4000 by Dec 2024',
      description: 'Will Ethereum price exceed $4000 by December 31, 2024?',
      relatedAsset: 'ETH',
      outcomes: ['Yes', 'No'],
      currentOdds: [0.65, 0.35],
      liquidity: 125000,
      aiConfidence: 0.78,
      suggestedHedgeSize: 0.5
    },
    {
      id: '2',
      title: 'USDC Depegs > 1 Week',
      description: 'Will USDC trade below $0.98 for more than 7 consecutive days?',
      relatedAsset: 'USDC',
      outcomes: ['Yes', 'No'],
      currentOdds: [0.15, 0.85],
      liquidity: 89000,
      aiConfidence: 0.92,
      suggestedHedgeSize: 200
    },
    {
      id: '3',
      title: 'ETH Staking Rewards > 5%',
      description: 'Will ETH staking rewards exceed 5% APY in Q1 2025?',
      relatedAsset: 'ETH',
      outcomes: ['Yes', 'No'],
      currentOdds: [0.42, 0.58],
      liquidity: 67000,
      aiConfidence: 0.65,
      suggestedHedgeSize: 0.3
    }
  ];

  useEffect(() => {
    // Simulate wallet connection and data loading
    if (user) {
      setIsConnected(true);
      setLoading(true);
      
      setTimeout(() => {
        setPortfolio(mockPortfolio);
        setMarkets(mockMarkets);
        setAlerts(['New hedging opportunity detected for ETH exposure']);
        setLoading(false);
      }, 1500);
    }
  }, [user]);

  const handleConnectWallet = () => {
    setIsConnected(true);
    setLoading(true);
    
    setTimeout(() => {
      setPortfolio(mockPortfolio);
      setMarkets(mockMarkets);
      setAlerts(['Portfolio synced successfully']);
      setLoading(false);
    }, 1500);
  };

  const handleHedgeAction = (marketId: string) => {
    setAlerts([`Hedge suggestion for market ${marketId} saved to watchlist`]);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-dark-bg flex flex-col">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <ArrowLeft className="w-6 h-6 text-gray-400" />
            <div>
              <h1 className="text-xl font-semibold text-white">HedgeHound AI</h1>
              <p className="text-sm text-gray-400">Prediction Market Hedge AI App</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-gray-400" />
            <Settings className="w-5 h-5 text-gray-400" />
          </div>
        </header>

        {/* Onboarding Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-accent to-primary rounded-full flex items-center justify-center mb-6">
            <span className="text-2xl font-bold text-white">🐕</span>
          </div>
          
          <h2 className="text-2xl font-bold text-white mb-4">
            Welcome to HedgeHound AI
          </h2>
          
          <p className="text-gray-400 mb-8 max-w-sm">
            Connect your wallet to start automating your prediction market hedges with AI-powered insights.
          </p>
          
          <WalletConnectButton onConnect={handleConnectWallet} />
          
          <div className="mt-8 space-y-4 max-w-sm">
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Analyze your ETH & USDC exposure</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span>Get AI-powered hedge recommendations</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-300">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Receive real-time risk alerts</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <ArrowLeft className="w-6 h-6 text-gray-400" />
          <div>
            <h1 className="text-xl font-semibold text-white">HedgeHound AI</h1>
            <p className="text-sm text-gray-400">Cryptocurrency Hedging</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-gray-400" />
          <Settings className="w-5 h-5 text-gray-400" />
        </div>
      </header>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="p-4">
          {alerts.map((alert, index) => (
            <AlertBanner
              key={index}
              message={alert}
              variant="info"
              onDismiss={() => setAlerts(alerts.filter((_, i) => i !== index))}
            />
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="p-4 space-y-6">
        {/* Portfolio Section */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Connected</h2>
          {loading ? (
            <div className="card animate-pulse">
              <div className="h-20 bg-gray-700 rounded"></div>
            </div>
          ) : (
            portfolio && <PortfolioCard portfolio={portfolio} />
          )}
        </section>

        {/* Available Markets */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Available in Prediction</h2>
          {loading ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="card animate-pulse">
                  <div className="h-16 bg-gray-700 rounded"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {markets.slice(0, 2).map((market) => (
                <MarketCard
                  key={market.id}
                  market={market}
                  variant={market.aiConfidence > 0.8 ? 'highlighted' : 'default'}
                  onHedge={() => handleHedgeAction(market.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* AI Insights */}
        <section>
          <h2 className="text-lg font-semibold text-white mb-4">Extend from "Buying"</h2>
          {loading ? (
            <div className="card animate-pulse">
              <div className="h-24 bg-gray-700 rounded"></div>
            </div>
          ) : (
            <AIInsights markets={markets} />
          )}
        </section>

        {/* Additional Markets */}
        <section>
          <div className="space-y-4">
            {markets.slice(2).map((market) => (
              <MarketCard
                key={market.id}
                market={market}
                variant="default"
                onHedge={() => handleHedgeAction(market.id)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
