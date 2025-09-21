'use client';

import { useState } from 'react';
import { Wallet, Loader2 } from 'lucide-react';

interface WalletConnectButtonProps {
  onConnect: () => void;
}

export function WalletConnectButton({ onConnect }: WalletConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    
    // Simulate connection delay
    setTimeout(() => {
      onConnect();
      setIsConnecting(false);
    }, 1000);
  };

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className="flex items-center gap-3 bg-gradient-to-r from-accent to-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity duration-200 disabled:opacity-50"
    >
      {isConnecting ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <Wallet className="w-5 h-5" />
      )}
      {isConnecting ? 'Connecting...' : 'Connect Wallet'}
    </button>
  );
}
