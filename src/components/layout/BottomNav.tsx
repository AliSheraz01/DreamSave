import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Plus, Target, Wallet } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-ivory-100 border-t border-ivory-400 px-3 py-2 flex items-center justify-around z-50 shadow-lg">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-brand-600 font-bold' : 'text-gray-500 hover:text-dark-900'
          }`
        }
      >
        <LayoutDashboard className="w-5 h-5" />
        <span>Home</span>
      </NavLink>

      <NavLink
        to="/circles"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-brand-600 font-bold' : 'text-gray-500 hover:text-dark-900'
          }`
        }
      >
        <Users className="w-5 h-5" />
        <span>Circles</span>
      </NavLink>

      {/* Center + Action Button */}
      <button
        onClick={() => navigate('/create-circle')}
        className="bg-brand-600 text-white p-3 rounded-full shadow-card hover:bg-brand-700 active:scale-95 transition-all -mt-5 border-4 border-ivory-100"
        title="Create Circle"
      >
        <Plus className="w-6 h-6 stroke-[2.5]" />
      </button>

      <NavLink
        to="/dreams"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-brand-600 font-bold' : 'text-gray-500 hover:text-dark-900'
          }`
        }
      >
        <Target className="w-5 h-5" />
        <span>Dreams</span>
      </NavLink>

      <NavLink
        to="/wallet"
        className={({ isActive }) =>
          `flex flex-col items-center gap-1 text-[11px] font-medium transition-colors ${
            isActive ? 'text-brand-600 font-bold' : 'text-gray-500 hover:text-dark-900'
          }`
        }
      >
        <Wallet className="w-5 h-5" />
        <span>Wallet</span>
      </NavLink>
    </div>
  );
};
