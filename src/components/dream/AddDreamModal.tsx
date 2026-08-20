import React, { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AddDreamModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddDreamModal: React.FC<AddDreamModalProps> = ({ isOpen, onClose }) => {
  const { createDream } = useApp();
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('1000');
  const [currentAmount, setCurrentAmount] = useState('0');
  const [targetDate, setTargetDate] = useState('2026-12-31');
  const [category, setCategory] = useState<'Tech' | 'Travel' | 'Emergency' | 'Education' | 'Other'>('Tech');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetAmount) return;

    createDream({
      name,
      targetAmount: parseFloat(targetAmount),
      currentAmount: parseFloat(currentAmount) || 0,
      targetDate,
      category,
      icon: category === 'Tech' ? 'Laptop' : category === 'Travel' ? 'Plane' : 'Target'
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-md w-full p-6 shadow-modal relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 p-1.5 rounded-full hover:bg-ivory-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Personal Savings Goal</span>
        </div>
        <h3 className="text-xl font-extrabold text-dark-900 mb-4">Create New Dream Goal</h3>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-dark-900 block mb-1">Goal Name</label>
            <input
              type="text"
              required
              placeholder="e.g. New Laptop, Vacation Fund..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-dark-900 block mb-1">Target Amount ($)</label>
              <input
                type="number"
                required
                min="10"
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-mono"
              />
            </div>
            <div>
              <label className="font-bold text-dark-900 block mb-1">Initial Saved ($)</label>
              <input
                type="number"
                min="0"
                value={currentAmount}
                onChange={(e) => setCurrentAmount(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-dark-900 block mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600"
              >
                <option value="Tech">Tech</option>
                <option value="Travel">Travel</option>
                <option value="Emergency">Emergency</option>
                <option value="Education">Education</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="font-bold text-dark-900 block mb-1">Target Date</label>
              <input
                type="date"
                required
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600"
              />
            </div>
          </div>

          <div className="pt-3 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 text-dark-900 font-bold py-2.5 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 rounded-xl transition-colors shadow-card"
            >
              Save Goal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
