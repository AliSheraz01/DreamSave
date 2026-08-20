import React from 'react';
import { DreamGoal } from '../../lib/types';
import { Laptop, Plane, Shield, GraduationCap, Target, Calendar } from 'lucide-react';

interface DreamCardProps {
  dream: DreamGoal;
}

export const DreamCard: React.FC<DreamCardProps> = ({ dream }) => {
  const percent = Math.min(100, Math.round((dream.currentAmount / dream.targetAmount) * 100));

  const getIcon = () => {
    switch (dream.category) {
      case 'Tech': return <Laptop className="w-5 h-5 text-brand-600" />;
      case 'Travel': return <Plane className="w-5 h-5 text-blue-600" />;
      case 'Emergency': return <Shield className="w-5 h-5 text-emerald-600" />;
      case 'Education': return <GraduationCap className="w-5 h-5 text-purple-600" />;
      default: return <Target className="w-5 h-5 text-brand-600" />;
    }
  };

  return (
    <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card hover:shadow-lg transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-ivory-100 rounded-2xl border border-ivory-400">
            {getIcon()}
          </div>
          <div>
            <h4 className="font-extrabold text-dark-900 text-base">{dream.name}</h4>
            <span className="text-[11px] text-gray-500 font-medium bg-ivory-100 px-2 py-0.5 rounded border border-ivory-400">
              {dream.category}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-baseline">
          <span className="text-2xl font-black text-dark-900 font-mono">
            ${dream.currentAmount.toLocaleString()}
          </span>
          <span className="text-xs font-semibold text-gray-500">
            Goal: ${dream.targetAmount.toLocaleString()}
          </span>
        </div>

        <div className="w-full bg-ivory-400 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-brand-600 h-full rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>{percent}% Completed</span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            Target: {dream.targetDate}
          </span>
        </div>
      </div>
    </div>
  );
};
