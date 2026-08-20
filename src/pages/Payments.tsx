import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { History, ExternalLink, ArrowUpRight, ArrowDownLeft, Coins, PlusCircle, CheckCircle2, Clock } from 'lucide-react';
import { shortenHash } from '../lib/wallet';

export const PaymentsPage: React.FC = () => {
  const { transactions } = useApp();
  const [filterType, setFilterType] = useState<string>('all');

  const filteredTxs = transactions.filter(t => {
    if (filterType === 'all') return true;
    return t.type === filterType;
  });

  const getTxBadge = (type: string) => {
    switch (type) {
      case 'contribution':
        return (
          <span className="p-2 bg-amber-100 text-amber-800 rounded-xl flex items-center justify-center">
            <ArrowUpRight className="w-4 h-4 text-amber-600" />
          </span>
        );
      case 'payout':
        return (
          <span className="p-2 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center">
            <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
          </span>
        );
      case 'faucet':
        return (
          <span className="p-2 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center">
            <Coins className="w-4 h-4 text-brand-600" />
          </span>
        );
      default:
        return (
          <span className="p-2 bg-blue-100 text-blue-800 rounded-xl flex items-center justify-center">
            <PlusCircle className="w-4 h-4 text-blue-600" />
          </span>
        );
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-dark-900 flex items-center gap-2">
            <History className="w-7 h-7 text-brand-600" />
            Payments & Activity Log
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Complete transparent transaction ledger recorded on Base Sepolia.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-ivory-200 border border-ivory-400 p-1.5 rounded-2xl overflow-x-auto">
          {(['all', 'contribution', 'payout', 'faucet'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilterType(f)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize whitespace-nowrap transition-colors ${
                filterType === f ? 'bg-ivory-100 text-brand-600 shadow-soft border border-ivory-400' : 'text-gray-600 hover:text-dark-900'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-ivory-400 text-gray-500 font-bold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-3">Type</th>
                <th className="py-3 px-3">Circle / Details</th>
                <th className="py-3 px-3">Amount</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Blockchain Tx</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-400/70">
              {filteredTxs.map(tx => (
                <tr key={tx.id} className="hover:bg-ivory-300/50 transition-colors">
                  <td className="py-3.5 px-3">
                    <div className="flex items-center gap-2.5">
                      {getTxBadge(tx.type)}
                      <span className="font-bold text-dark-900 capitalize">{tx.type.replace('_', ' ')}</span>
                    </div>
                  </td>

                  <td className="py-3.5 px-3 font-medium text-dark-900">
                    {tx.circleName ? (
                      <div>
                        <span>{tx.circleName}</span>
                        {tx.round && <span className="text-[10px] text-gray-500 block">Round {tx.round}</span>}
                      </div>
                    ) : (
                      <span>Base Sepolia Faucet</span>
                    )}
                  </td>

                  <td className="py-3.5 px-3 font-mono font-black text-sm text-dark-900">
                    {tx.type === 'payout' || tx.type === 'faucet' ? '+' : '-'}${tx.amount.toLocaleString()} USDC
                  </td>

                  <td className="py-3.5 px-3 text-gray-600 font-medium">
                    {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </td>

                  <td className="py-3.5 px-3">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Confirmed
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-right">
                    <a
                      href={tx.explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-brand-700 hover:underline hover:text-brand-800"
                    >
                      {shortenHash(tx.txHash)}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
