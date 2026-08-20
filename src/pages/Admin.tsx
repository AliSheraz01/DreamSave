import React from 'react';
import { useApp } from '../context/AppContext';
import { Terminal, Shield, Code, Cpu, ExternalLink, RefreshCw } from 'lucide-react';
import { CONTRACT_ADDRESSES, BASE_SEPOLIA_CONFIG } from '../lib/config';
import { shortenHash } from '../lib/wallet';

export const AdminPage: React.FC = () => {
  const { circles, transactions, refreshData } = useApp();

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 font-mono text-xs animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-dark-900 flex items-center gap-2 font-sans">
            <Terminal className="w-6 h-6 text-brand-600" />
            Developer & Admin State Inspector
          </h1>
          <p className="text-xs text-gray-600 font-sans mt-0.5">
            Internal inspection view for smart contract deployment addresses, raw circle state, and transaction event logs.
          </p>
        </div>

        <button
          onClick={refreshData}
          className="bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 text-dark-900 font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 self-start sm:self-auto font-sans"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh State</span>
        </button>
      </div>

      {/* Contract & Environment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-dark-900 text-emerald-400 p-4 rounded-2xl border border-dark-800 space-y-2">
          <div className="text-gray-400 font-bold border-b border-dark-800 pb-1">CONTRACT REGISTRY (BASE SEPOLIA)</div>
          <div>
            <span className="text-gray-400">SavingsCircle.sol:</span> {CONTRACT_ADDRESSES.SAVINGS_CIRCLE}
          </div>
          <div>
            <span className="text-gray-400">MockUSDC.sol:</span> {CONTRACT_ADDRESSES.USDC}
          </div>
          <div>
            <span className="text-gray-400">RPC Endpoint:</span> {BASE_SEPOLIA_CONFIG.rpcUrl}
          </div>
          <div>
            <span className="text-gray-400">Chain ID:</span> {BASE_SEPOLIA_CONFIG.chainId} (0x14a34)
          </div>
        </div>

        <div className="bg-dark-900 text-purple-300 p-4 rounded-2xl border border-dark-800 space-y-2">
          <div className="text-gray-400 font-bold border-b border-dark-800 pb-1">APP STATE STATS</div>
          <div>
            <span className="text-gray-400">Total Circles:</span> {circles.length}
          </div>
          <div>
            <span className="text-gray-400">Active Circles:</span> {circles.filter(c => c.status === 'active').length}
          </div>
          <div>
            <span className="text-gray-400">Completed Circles:</span> {circles.filter(c => c.status === 'completed').length}
          </div>
          <div>
            <span className="text-gray-400">Recorded Transactions:</span> {transactions.length}
          </div>
        </div>
      </div>

      {/* Raw Circle State Inspector */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card space-y-4">
        <h3 className="font-extrabold font-sans text-sm text-dark-900">Circle Inspector</h3>

        <div className="space-y-4">
          {circles.map(c => (
            <div key={c.id} className="bg-white border border-ivory-400 rounded-2xl p-4 space-y-2">
              <div className="flex justify-between items-center border-b border-ivory-400 pb-2">
                <span className="font-bold text-dark-900">{c.name} (ID: {c.id})</span>
                <span className="bg-brand-100 text-brand-700 px-2 py-0.5 rounded text-[10px] font-bold">
                  Status: {c.status}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] text-gray-700">
                <div>Current Round: <strong className="text-dark-900">{c.currentRound}/{c.totalRounds}</strong></div>
                <div>Contribution: <strong className="text-dark-900">{c.contributionAmount} USDC</strong></div>
                <div>Members Count: <strong className="text-dark-900">{c.members.length}/{c.maxMembers}</strong></div>
                <div>Payout Mode: <strong className="text-dark-900">{c.payoutMode}</strong></div>
              </div>

              <div className="bg-ivory-100 p-2.5 rounded-xl border border-ivory-400 text-[10px] space-y-1">
                <div className="font-bold text-gray-600">Locked Payout Order Addresses:</div>
                <div className="truncate text-brand-800">{JSON.stringify(c.payoutOrder)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contract Events & Tx Log Inspector */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card space-y-3">
        <h3 className="font-extrabold font-sans text-sm text-dark-900">Contract Event Log</h3>

        <div className="bg-dark-900 text-gray-300 p-4 rounded-2xl space-y-2 max-h-64 overflow-y-auto text-[11px]">
          {transactions.map(t => (
            <div key={t.id} className="flex justify-between border-b border-dark-800 pb-1">
              <span>[{t.date.slice(11, 19)}] Event: <strong className="text-emerald-400">{t.type}</strong> ({t.amount} USDC)</span>
              <a href={t.explorerUrl} target="_blank" rel="noopener noreferrer" className="text-brand-300 hover:underline">
                {shortenHash(t.txHash)}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
