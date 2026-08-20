import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Wallet, Coins, Copy, Check, ExternalLink, AlertCircle, LogOut, RefreshCw } from 'lucide-react';
import { shortenAddress } from '../lib/wallet';
import { BASE_SEPOLIA_CONFIG, ARC_TESTNET_CONFIG, SUPPORTED_NETWORKS } from '../lib/config';

export const WalletPage: React.FC = () => {
  const { user, usdcBalance, activeNetwork, claimFaucet, logout, transactions } = useApp();
  const [copied, setCopied] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState<'base' | 'arc'>('base');

  const displayNetwork = selectedNetwork === 'base' ? BASE_SEPOLIA_CONFIG : ARC_TESTNET_CONFIG;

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
          Testnet Wallet
        </h1>
        <p className="text-xs text-gray-600 mt-1">Manage testnet USDC funds across Base Sepolia and Arc Testnet.</p>
      </div>

      {/* Network Switcher Tabs */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-2xl p-1.5 flex gap-1.5 text-xs font-bold w-fit">
        <button
          onClick={() => setSelectedNetwork('base')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            selectedNetwork === 'base'
              ? 'bg-white shadow-soft text-dark-900 border border-ivory-400'
              : 'text-gray-500 hover:text-dark-800'
          }`}
        >
          <span className="w-3 h-3 rounded-full bg-[#0052FF]"></span>
          Base Sepolia
        </button>
        <button
          onClick={() => setSelectedNetwork('arc')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
            selectedNetwork === 'arc'
              ? 'bg-white shadow-soft text-dark-900 border border-ivory-400'
              : 'text-gray-500 hover:text-dark-800'
          }`}
        >
          <span className="w-3 h-3 rounded-full bg-[#3E74BB]"></span>
          Arc Testnet
        </button>
      </div>

      {/* Main Balance & Network Card */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-6">
        {/* Network Status Header */}
        <div className="flex items-center justify-between border-b border-ivory-400 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span
              className="w-2.5 h-2.5 rounded-full animate-pulse"
              style={{ backgroundColor: displayNetwork.color }}
            ></span>
            <span className="text-dark-900">{displayNetwork.chainName}</span>
            <span className="text-gray-400 font-mono">Chain {displayNetwork.chainId}</span>
          </div>
          <a
            href={displayNetwork.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-brand-700 hover:underline flex items-center gap-1"
          >
            View Docs <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-400 pb-6">
          <div>
            <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">USDC Testnet Balance</span>
            <div className="text-3xl sm:text-4xl font-black text-dark-900 font-mono mt-1 flex items-baseline gap-2">
              ${usdcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              <span className="text-xs font-bold text-brand-600 bg-brand-100 px-2 py-0.5 rounded border border-brand-200">
                USDC
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            {/* In-app simulated faucet */}
            <button
              onClick={claimFaucet}
              className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-5 py-3 rounded-2xl shadow-card transition-all flex items-center justify-center gap-2"
            >
              <Coins className="w-4 h-4" />
              <span>Claim Simulated (+1,000 USDC)</span>
            </button>

            {/* Real network faucet link */}
            <a
              href={displayNetwork.faucetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-ivory-400 hover:bg-ivory-200 text-dark-900 font-bold text-xs px-5 py-3 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-soft"
            >
              <ExternalLink className="w-4 h-4 text-brand-600" />
              {selectedNetwork === 'arc' ? 'Get USDC on Arc (Circle Faucet)' : 'Get ETH on Base Faucet'}
            </a>
          </div>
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
            <span className="text-gray-500 font-bold block">RPC Endpoint</span>
            <div className="bg-ivory-100 p-2.5 rounded-xl border border-ivory-400 font-mono text-[10px] text-dark-900 break-all">
              {displayNetwork.rpcUrl}
            </div>
          </div>
        </div>

        {/* Arc EVM Warning Banner */}
        {selectedNetwork === 'arc' && (
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-900 text-xs">
            <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold block">Arc Network EVM Notice:</strong>
              Arc Network is EVM-compatible with some unique differences.{' '}
              <a href="https://docs.arc.io/arc/references/evm-differences" target="_blank" rel="noopener noreferrer" className="underline font-bold">
                Review EVM differences
              </a>{' '}
              before building with Arc.
            </div>
          </div>
        )}

        {selectedNetwork === 'base' && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3 text-blue-900 text-xs">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <strong className="font-bold block">Base Sepolia Testnet Disclaimer:</strong>
              All USDC tokens are simulated testnet funds with zero monetary value.{' '}
              <a href="https://docs.base.org/get-started/base" target="_blank" rel="noopener noreferrer" className="underline font-bold">
                Learn more about Base →
              </a>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-ivory-400 pt-4 text-xs">
          <a
            href={`${displayNetwork.blockExplorerUrl}/address/${user?.walletAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-700 hover:underline font-bold flex items-center gap-1"
          >
            View on {selectedNetwork === 'arc' ? 'ArcScan' : 'BaseScan'}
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

      {/* Network Comparison Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SUPPORTED_NETWORKS.map((net) => (
          <div key={net.chainId} className="bg-white border border-ivory-400 rounded-2xl p-5 space-y-3 shadow-soft">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: net.color }}></span>
              <h3 className="font-extrabold text-sm text-dark-900">{net.chainName}</h3>
            </div>
            <div className="space-y-1 text-xs text-gray-600 font-mono">
              <div><span className="text-gray-400">Chain ID:</span> {net.chainId}</div>
              <div className="truncate"><span className="text-gray-400">RPC:</span> {net.rpcUrl}</div>
              <div className="truncate"><span className="text-gray-400">Explorer:</span> {net.blockExplorerUrl}</div>
            </div>
            <div className="pt-1 flex gap-2">
              <a href={net.docsUrl} target="_blank" rel="noopener noreferrer"
                className="text-[11px] font-bold text-brand-700 hover:underline flex items-center gap-1">
                Docs <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-gray-300">|</span>
              <a href={net.faucetUrl} target="_blank" rel="noopener noreferrer"
                className="text-[11px] font-bold text-brand-700 hover:underline flex items-center gap-1">
                Faucet <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
