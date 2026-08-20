import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Wallet, Coins, Copy, Check, ExternalLink, ShieldCheck, AlertCircle, RefreshCw, LogOut } from 'lucide-react';
import { shortenAddress, shortenHash } from '../lib/wallet';

export const WalletPage: React.FC = () => {
  const { user, usdcBalance, activeNetwork, claimFaucet, logout, transactions } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (user?.walletAddress) {
      navigator.clipboard.writeText(user.walletAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-dark-900 flex items-center gap-2">
          <Wallet className="w-7 h-7 text-brand-600" />
          Base Testnet Wallet
        </h1>
        <p className="text-xs text-gray-600 mt-1">Manage testnet USDC funds and connected account keys.</p>
      </div>

      {/* Main Balance & Network Card */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-400 pb-6">
          <div>
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">USDC Testnet Balance</span>
            <div className="text-3xl sm:text-4xl font-black text-dark-900 font-mono mt-1 flex items-baseline gap-2">
              ${usdcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              <span className="text-xs font-bold text-brand-600 bg-brand-100 px-2 py-0.5 rounded border border-brand-200">
                Testnet USDC
              </span>
            </div>
          </div>

          <button
            onClick={claimFaucet}
            className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-card transition-all flex items-center justify-center gap-2"
          >
            <Coins className="w-4 h-4" />
            <span>Claim Faucet (+1,000 USDC)</span>
          </button>
        </div>

        {/* Account & Network Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-white p-4 rounded-2xl border border-ivory-400 space-y-2">
            <span className="text-gray-500 font-bold block">Connected Address</span>
            <div className="flex items-center justify-between bg-ivory-100 p-2.5 rounded-xl border border-ivory-400 font-mono">
              <span className="font-bold text-dark-900">{shortenAddress(user?.walletAddress || '')}</span>
              <button onClick={handleCopy} className="text-brand-600 hover:text-brand-700 p-1" title="Copy Address">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-ivory-400 space-y-2">
            <span className="text-gray-500 font-bold block">Network Status</span>
            <div className="flex items-center justify-between bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
              <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {activeNetwork.chainName}
              </span>
              <span className="font-mono text-emerald-800 font-bold">{activeNetwork.chainId}</span>
            </div>
          </div>
        </div>

        {/* Disclaimer Banner (Requirement 16 & 27) */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-900 text-xs">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="font-bold block">Base Sepolia Testnet Disclaimer:</strong>
            DreamSave is running on testnet mode. All USDC tokens and ETH balances are strictly simulated testnet funds with zero monetary value.
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ivory-400 pt-4 text-xs">
          <a
            href={`${activeNetwork.blockExplorerUrl}/address/${user?.walletAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-700 hover:underline font-bold flex items-center gap-1"
          >
            View Wallet on Base Explorer
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={logout}
            className="text-red-600 hover:text-red-700 font-bold flex items-center gap-1 hover:underline"
          >
            <LogOut className="w-3.5 h-3.5" />
            Disconnect Wallet
          </button>
        </div>
      </div>
    </div>
  );
};
