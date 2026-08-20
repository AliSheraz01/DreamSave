import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Settings, ShieldCheck, Link2, User, Globe, Check } from 'lucide-react';
import { shortenAddress } from '../lib/wallet';

export const SettingsPage: React.FC = () => {
  const { user, connectWallet, activeNetwork } = useApp();
  const [username, setUsername] = useState(user?.username || '@ahmed');
  const [name, setName] = useState(user?.name || 'Ahmed Hassan');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-dark-900 flex items-center gap-2">
          <Settings className="w-7 h-7 text-brand-600" />
          Settings & Account
        </h1>
        <p className="text-xs text-gray-600 mt-1">Manage profile information, linked Web3 wallets, and app preferences.</p>
      </div>

      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-6">
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <h3 className="font-extrabold text-sm text-dark-900 border-b border-ivory-400 pb-2">Profile Details</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="font-bold text-dark-900 block mb-1">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-medium"
              />
            </div>
            <div>
              <label className="font-bold text-dark-900 block mb-1">DreamSave Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-mono font-bold"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-card transition-colors flex items-center gap-1.5"
            >
              {saved ? <Check className="w-4 h-4" /> : null}
              <span>{saved ? 'Saved Changes' : 'Save Profile'}</span>
            </button>
          </div>
        </form>

        {/* Linked Wallet Accounts */}
        <div className="space-y-3 border-t border-ivory-400 pt-5">
          <h3 className="font-extrabold text-sm text-dark-900">Linked Accounts</h3>

          <div className="bg-white border border-ivory-400 rounded-2xl p-4 space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <div>
                <span className="font-bold text-dark-900 block">Primary Embedded Wallet</span>
                <span className="text-[10px] text-gray-500 font-mono">{user?.walletAddress}</span>
              </div>
              <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded">Active</span>
            </div>

            <div className="flex justify-between items-center border-t border-ivory-400 pt-3">
              <div>
                <span className="font-bold text-dark-900 block">External Web3 Wallet</span>
                <span className="text-[10px] text-gray-500 font-mono">
                  {user?.linkedWallet ? user.linkedWallet : 'No external wallet linked'}
                </span>
              </div>
              {!user?.linkedWallet ? (
                <button
                  onClick={connectWallet}
                  className="bg-brand-50 text-brand-700 font-bold px-3 py-1.5 rounded-xl border border-brand-200 hover:bg-brand-100 transition-colors"
                >
                  Link MetaMask
                </button>
              ) : (
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded">Linked</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
