import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bell, Wallet, ShieldCheck, CheckCircle2, ChevronDown, ExternalLink } from 'lucide-react';
import { shortenAddress } from '../../lib/wallet';
import { useNavigate } from 'react-router-dom';

export const Header: React.FC = () => {
  const { user, usdcBalance, notifications, activeNetwork, loginWithGoogle, connectWallet, markNotificationRead } = useApp();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showWalletMenu, setShowWalletMenu] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="bg-ivory-100 border-b border-ivory-400 py-3.5 px-4 md:px-8 flex items-center justify-between sticky top-[37px] z-30 shadow-soft">
      {/* Mobile Logo Branding */}
      <div className="md:hidden flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
        <img src="/logo.svg" alt="DreamSave Logo" className="h-7 w-auto" />
      </div>

      {/* Network Badge */}
      <div className="hidden md:flex items-center gap-2 bg-ivory-200 border border-ivory-400 px-3 py-1.5 rounded-full text-xs text-dark-800 font-medium">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>Base Testnet</span>
        <span className="text-gray-400">|</span>
        <span className="font-mono text-[11px] text-gray-600">84532</span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Faucet Quick Button */}
        <button
          onClick={() => navigate('/wallet')}
          className="hidden sm:flex items-center gap-1.5 bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 text-dark-900 text-xs px-3 py-1.5 rounded-xl font-medium transition-colors"
        >
          <span className="text-brand-600 font-bold">${usdcBalance.toLocaleString()}</span>
          <span className="text-gray-500">USDC</span>
        </button>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="p-2 text-dark-700 hover:text-dark-900 hover:bg-ivory-200 rounded-xl transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-600 rounded-full ring-2 ring-ivory-100 animate-pulse"></span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 bg-ivory-100 border border-ivory-400 rounded-2xl shadow-modal p-4 z-50">
              <div className="flex items-center justify-between border-b border-ivory-400 pb-2 mb-3">
                <h4 className="font-bold text-sm text-dark-900">Notifications</h4>
                <span className="text-xs text-gray-500">{notifications.length} total</span>
              </div>
              <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      markNotificationRead(n.id);
                      if (n.link) navigate(n.link);
                      setShowNotifs(false);
                    }}
                    className={`p-2.5 rounded-xl text-xs cursor-pointer border transition-colors ${
                      n.read ? 'bg-ivory-200/50 border-ivory-300 text-gray-600' : 'bg-brand-50/50 border-brand-200 text-dark-900 font-medium'
                    }`}
                  >
                    <div className="font-bold flex items-center justify-between mb-0.5">
                      <span>{n.title}</span>
                      {!n.read && <span className="w-1.5 h-1.5 bg-brand-600 rounded-full"></span>}
                    </div>
                    <p className="text-gray-600 leading-snug">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Account / Auth Button */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setShowWalletMenu(!showWalletMenu)}
              className="flex items-center gap-2 bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 px-3 py-1.5 rounded-xl text-xs transition-colors"
            >
              <img src={user.avatar} alt={user.name} className="w-5 h-5 rounded-full object-cover" />
              <span className="font-semibold text-dark-900 hidden sm:inline">{user.name}</span>
              <span className="font-mono text-[10px] text-gray-500 bg-ivory-100 px-1.5 py-0.5 rounded border border-ivory-400">
                {shortenAddress(user.walletAddress)}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </button>

            {/* Wallet Quick Info Dropdown */}
            {showWalletMenu && (
              <div className="absolute right-0 mt-2 w-72 bg-ivory-100 border border-ivory-400 rounded-2xl shadow-modal p-4 z-50">
                <div className="flex items-center justify-between border-b border-ivory-400 pb-3 mb-3">
                  <div>
                    <div className="text-xs text-gray-500 font-medium">Logged in via</div>
                    <div className="text-sm font-bold text-dark-900 capitalize flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-brand-600" />
                      {user.authProvider} Account
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-xs">
                  <div className="flex justify-between items-center bg-ivory-200 p-2.5 rounded-xl">
                    <span className="text-gray-600">Wallet</span>
                    <span className="font-mono font-bold text-dark-900">{shortenAddress(user.walletAddress)}</span>
                  </div>
                  {user.linkedWallet && (
                    <div className="flex justify-between items-center bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                      <span className="text-emerald-800 font-medium">Linked Web3</span>
                      <span className="font-mono font-bold text-emerald-900">{shortenAddress(user.linkedWallet)}</span>
                    </div>
                  )}

                  <a
                    href={`${activeNetwork.blockExplorerUrl}/address/${user.walletAddress}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 text-brand-600 hover:underline text-xs pt-1"
                  >
                    View on Base Explorer
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={loginWithGoogle}
              className="bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 text-dark-900 font-semibold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors"
            >
              Google Login
            </button>
            <button
              onClick={connectWallet}
              className="bg-brand-600 hover:bg-brand-700 text-white font-semibold px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <Wallet className="w-3.5 h-3.5" />
              Connect Wallet
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
