import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  History, 
  Wallet, 
  UserCheck, 
  Settings, 
  PlusCircle,
  Terminal,
  LogOut,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { shortenAddress } from '../../lib/wallet';

export const Sidebar: React.FC = () => {
  const { user, usdcBalance, logout } = useApp();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Circles', path: '/circles', icon: Users },
    { label: 'My Dreams', path: '/dreams', icon: Target },
    { label: 'Payments & Activity', path: '/payments', icon: History },
    { label: 'Wallet', path: '/wallet', icon: Wallet },
    { label: 'Friends', path: '/friends', icon: UserCheck },
    { label: 'Settings', path: '/settings', icon: Settings },
    { label: 'Admin / Dev', path: '/admin', icon: Terminal },
  ];

  return (
    <aside className="w-64 bg-ivory-200 border-r border-ivory-400 flex flex-col justify-between h-[calc(100vh-37px)] sticky top-[37px] hidden md:flex">
      <div className="p-5 flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <img src="/logo.svg" alt="DreamSave Logo" className="h-8 w-auto" />
          </div>
          <span className="bg-brand-100 text-brand-700 text-[10px] font-bold px-2 py-0.5 rounded border border-brand-200">
            V1
          </span>
        </div>

        {/* Primary Action Button */}
        <button
          onClick={() => navigate('/create-circle')}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 shadow-card hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Create Circle</span>
        </button>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-colors ${
                    isActive
                      ? 'bg-ivory-100 text-brand-600 shadow-soft font-semibold border border-ivory-400/60'
                      : 'text-dark-700 hover:text-dark-900 hover:bg-ivory-300/50'
                  }`
                }
              >
                <Icon className="w-4 h-4 text-brand-600" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* User Footer Profile */}
      <div className="p-4 border-t border-ivory-400 bg-ivory-100/50">
        {user ? (
          <div className="flex flex-col gap-3">
            {/* Balance Card */}
            <div className="bg-ivory-100 p-3 rounded-xl border border-ivory-400 flex items-center justify-between">
              <div>
                <div className="text-[11px] text-gray-500 font-medium">USDC Balance</div>
                <div className="text-base font-bold text-dark-900 flex items-center gap-1">
                  ${usdcBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  <span className="text-[10px] text-brand-600 bg-brand-50 px-1 rounded">USDC</span>
                </div>
              </div>
              <Sparkles className="w-4 h-4 text-brand-600" />
            </div>

            {/* Profile Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full border border-brand-300 object-cover"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-dark-900 truncate flex items-center gap-1">
                    {user.name}
                    {user.authProvider === 'google' && (
                      <span title="Google Authenticated" className="text-[9px] bg-blue-50 text-blue-600 font-semibold px-1 rounded">G</span>
                    )}
                  </div>
                  <div className="text-[10px] text-gray-500 truncate font-mono">
                    {shortenAddress(user.walletAddress)}
                  </div>
                </div>
              </div>

              <button
                onClick={logout}
                title="Disconnect / Logout"
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-dark-900 text-white font-semibold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Sign In / Connect
          </button>
        )}
      </div>
    </aside>
  );
};
