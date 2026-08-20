import React from 'react';
import { AlertCircle, ExternalLink, Coins } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const TestnetBanner: React.FC = () => {
  const { activeNetwork, claimFaucet } = useApp();

  return (
    <div className="bg-brand-900 text-white text-xs py-2 px-4 flex flex-wrap items-center justify-between gap-2 border-b border-brand-800">
      <div className="flex items-center gap-2">
        <span className="bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase flex items-center gap-1 border border-amber-500/30">
          <AlertCircle className="w-3 h-3" />
          TESTNET MODE
        </span>
        <span className="text-gray-300 hidden sm:inline">
          Connected to <strong className="text-white">{activeNetwork.chainName}</strong> (Chain ID {activeNetwork.chainId}). Test funds have zero monetary value.
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={claimFaucet}
          className="bg-brand-600 hover:bg-brand-500 text-white px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
        >
          <Coins className="w-3.5 h-3.5" />
          Get Test USDC (+1,000)
        </button>
        <a
          href={activeNetwork.faucetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-white flex items-center gap-1 hover:underline transition-colors"
        >
          Base Faucet
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
