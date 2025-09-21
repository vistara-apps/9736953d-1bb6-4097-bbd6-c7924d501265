'use client';

import { X, Info, AlertTriangle } from 'lucide-react';

interface AlertBannerProps {
  message: string;
  variant: 'info' | 'warning';
  onDismiss: () => void;
}

export function AlertBanner({ message, variant, onDismiss }: AlertBannerProps) {
  const isWarning = variant === 'warning';
  
  return (
    <div className={`flex items-center gap-3 p-3 rounded-lg ${
      isWarning 
        ? 'bg-yellow-500/10 border border-yellow-500/20' 
        : 'bg-accent/10 border border-accent/20'
    } animate-slide-up`}>
      {isWarning ? (
        <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
      ) : (
        <Info className="w-5 h-5 text-accent flex-shrink-0" />
      )}
      
      <p className={`text-sm flex-1 ${
        isWarning ? 'text-yellow-200' : 'text-white'
      }`}>
        {message}
      </p>
      
      <button
        onClick={onDismiss}
        className="text-gray-400 hover:text-white transition-colors duration-200"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
