import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DreamCard } from '../components/dream/DreamCard';
import { AddDreamModal } from '../components/dream/AddDreamModal';
import { Plus, Target, Sparkles } from 'lucide-react';

export const DreamsPage: React.FC = () => {
  const { dreams } = useApp();
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-dark-900 flex items-center gap-2">
            <Target className="w-7 h-7 text-brand-600" />
            My Dreams
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Personal savings goals powered by community circle payouts.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-card flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add Dream Goal</span>
        </button>
      </div>

      {dreams.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dreams.map(dream => (
            <DreamCard key={dream.id} dream={dream} />
          ))}
        </div>
      ) : (
        /* Empty State (Requirement 25) */
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-12 text-center space-y-3">
          <div className="w-14 h-14 bg-brand-100 text-brand-600 rounded-2xl flex items-center justify-center mx-auto">
            <Sparkles className="w-7 h-7" />
          </div>
          <h3 className="text-base font-extrabold text-dark-900">No dreams yet</h3>
          <p className="text-xs text-gray-600 max-w-sm mx-auto">
            “Give your next goal a place to grow.” Set a savings target for tech, travel, or an emergency fund.
          </p>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-brand-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-card hover:bg-brand-700 transition-all inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Create First Dream Goal
          </button>
        </div>
      )}

      <AddDreamModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  );
};
