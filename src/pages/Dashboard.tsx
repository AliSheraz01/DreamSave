import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CircleCard } from '../components/circle/CircleCard';
import { DreamCard } from '../components/dream/DreamCard';
import { Plus, Users, Target, Coins, Calendar, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, circles, dreams, usdcBalance, claimFaucet } = useApp();

  const activeCircles = circles.filter(c => c.status === 'active' || c.status === 'pending');
  const completedCircles = circles.filter(c => c.status === 'completed');

  // Calculate upcoming contribution
  const nextCircleWithDue = activeCircles.find(c => {
    const round = c.currentRound;
    const userPaid = c.contributionsByRound[round]?.[user?.walletAddress || ''];
    return !userPaid;
  });

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-dark-900 tracking-tight">
            Good morning, {user?.name.split(' ')[0] || 'Friend'} 👋
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Track your savings circles, personal goals, and upcoming payouts on Base Sepolia.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/create-circle')}
            className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-card hover:shadow-lg transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Create Circle</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Savings */}
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card space-y-2">
          <span className="text-xs text-gray-500 font-medium block">Total Savings</span>
          <div className="text-2xl font-black text-dark-900 font-mono">
            ${(user?.totalSaved || 2400).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          <span className="text-[11px] text-gray-500 block">Contributed across circles</span>
        </div>

        {/* Upcoming Contribution */}
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card space-y-2">
          <span className="text-xs text-gray-500 font-medium block">Upcoming Contribution</span>
          {nextCircleWithDue ? (
            <div>
              <div className="text-2xl font-black text-brand-600 font-mono">
                ${nextCircleWithDue.contributionAmount} USDC
              </div>
              <div className="text-[11px] text-gray-600 font-medium flex items-center gap-1 mt-1">
                <Calendar className="w-3 h-3 text-brand-600" />
                Due in {nextCircleWithDue.name}
              </div>
            </div>
          ) : (
            <div>
              <div className="text-xl font-bold text-emerald-600 font-mono">All Paid!</div>
              <span className="text-[11px] text-gray-500 block">No contributions due today</span>
            </div>
          )}
        </div>

        {/* Active Circles */}
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card space-y-2">
          <span className="text-xs text-gray-500 font-medium block">Active Circles</span>
          <div className="text-2xl font-black text-dark-900 font-mono">
            {activeCircles.length}
          </div>
          <span className="text-[11px] text-gray-500 block">Circles currently running</span>
        </div>

        {/* Completed Circles */}
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card space-y-2">
          <span className="text-xs text-gray-500 font-medium block">Completed Circles</span>
          <div className="text-2xl font-black text-dark-900 font-mono">
            {completedCircles.length}
          </div>
          <span className="text-[11px] text-gray-500 block">Fully paid out circles</span>
        </div>
      </div>

      {/* Your Savings Circles Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-dark-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-brand-600" />
            Your Savings Circles
          </h2>
          <button
            onClick={() => navigate('/circles')}
            className="text-xs font-bold text-brand-700 hover:underline flex items-center gap-1"
          >
            View All Circles ({circles.length})
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {circles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {circles.map(circle => (
              <CircleCard key={circle.id} circle={circle} />
            ))}
          </div>
        ) : (
          /* Empty State (Requirement 25) */
          <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-10 text-center space-y-3">
            <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-base font-extrabold text-dark-900">No savings circles yet</h3>
            <p className="text-xs text-gray-600 max-w-sm mx-auto">
              “Start saving with people you trust.” Create a new circle or join a friend’s invite code.
            </p>
            <button
              onClick={() => navigate('/create-circle')}
              className="bg-brand-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-card hover:bg-brand-700 transition-all inline-flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Create Your First Circle
            </button>
          </div>
        )}
      </section>

      {/* Personal Dreams Preview Section */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-dark-900 flex items-center gap-2">
            <Target className="w-5 h-5 text-brand-600" />
            My Dreams
          </h2>
          <button
            onClick={() => navigate('/dreams')}
            className="text-xs font-bold text-brand-700 hover:underline flex items-center gap-1"
          >
            Manage Goals
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {dreams.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {dreams.map(dream => (
              <DreamCard key={dream.id} dream={dream} />
            ))}
          </div>
        ) : (
          <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-8 text-center space-y-2">
            <h3 className="text-sm font-extrabold text-dark-900">No dreams yet</h3>
            <p className="text-xs text-gray-600">“Give your next goal a place to grow.”</p>
          </div>
        )}
      </section>
    </div>
  );
};
