import React from 'react';
import { ArrowUp, ArrowDown, Lock, ShieldAlert, Sparkles, Check } from 'lucide-react';
import { PayoutMode } from '../../lib/types';

interface MemberItem {
  address: string;
  name: string;
  username: string;
  avatar: string;
}

interface DragDropOrderProps {
  payoutMode: PayoutMode;
  setPayoutMode: (mode: PayoutMode) => void;
  members: MemberItem[];
  setMembers: React.Dispatch<React.SetStateAction<MemberItem[]>>;
}

export const DragDropOrder: React.FC<DragDropOrderProps> = ({
  payoutMode,
  setPayoutMode,
  members,
  setMembers
}) => {
  const moveUp = (index: number) => {
    if (index === 0) return;
    const newMembers = [...members];
    const temp = newMembers[index - 1];
    newMembers[index - 1] = newMembers[index];
    newMembers[index] = temp;
    setMembers(newMembers);
  };

  const moveDown = (index: number) => {
    if (index === members.length - 1) return;
    const newMembers = [...members];
    const temp = newMembers[index + 1];
    newMembers[index + 1] = newMembers[index];
    newMembers[index] = temp;
    setMembers(newMembers);
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-ivory-400 pb-3">
        <h4 className="font-extrabold text-base text-dark-900 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-600" />
          Choose Payout Order
        </h4>
        <p className="text-xs text-gray-600 mt-0.5">
          Determine which order circle members receive the payout pool.
        </p>
      </div>

      {/* Option Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* OPTION 1 — Automatic Order */}
        <div
          onClick={() => setPayoutMode('automatic')}
          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
            payoutMode === 'automatic'
              ? 'bg-brand-50/50 border-brand-600 shadow-soft'
              : 'bg-ivory-200/50 border-ivory-400 hover:border-ivory-500'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <h5 className="font-bold text-dark-900 text-sm">Automatic Order</h5>
            {payoutMode === 'automatic' && (
              <span className="w-5 h-5 bg-brand-600 text-white rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
            )}
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            DreamSave automatically assigns payout order chronologically based on member join order.
          </p>
          <div className="bg-ivory-100 p-2.5 rounded-xl border border-ivory-400 text-xs font-mono text-dark-800 font-bold flex items-center gap-2">
            <span>1</span> <span className="text-gray-400">→</span>
            <span>2</span> <span className="text-gray-400">→</span>
            <span>3</span> <span className="text-gray-400">→</span>
            <span>4</span> <span className="text-gray-400">...</span>
          </div>
        </div>

        {/* OPTION 2 — Custom Order */}
        <div
          onClick={() => setPayoutMode('custom')}
          className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
            payoutMode === 'custom'
              ? 'bg-brand-50/50 border-brand-600 shadow-soft'
              : 'bg-ivory-200/50 border-ivory-400 hover:border-ivory-500'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <h5 className="font-bold text-dark-900 text-sm">Custom Order</h5>
            {payoutMode === 'custom' && (
              <span className="w-5 h-5 bg-brand-600 text-white rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
            )}
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            Customize exact member payout sequence manually before circle start.
          </p>
          <div className="text-xs font-semibold text-brand-700 flex items-center gap-1">
            Drag-and-Drop or Reorder below
          </div>
        </div>
      </div>

      {/* Member Reorder Drag Ladder */}
      {payoutMode === 'custom' && (
        <div className="bg-ivory-200 border border-ivory-400 rounded-2xl p-4 space-y-3 animate-fade-in">
          <div className="flex items-center justify-between text-xs font-bold text-dark-900 mb-1">
            <span>Payout Sequence Preview</span>
            <span className="text-gray-500 font-normal">{members.length} members</span>
          </div>

          <div className="space-y-2">
            {members.map((m, index) => (
              <div
                key={m.address}
                className="bg-white border border-ivory-400 p-3 rounded-xl flex items-center justify-between shadow-soft hover:border-brand-300 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 bg-brand-100 text-brand-700 rounded-full font-bold text-xs flex items-center justify-center">
                    {index + 1}
                  </span>
                  <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <div className="text-xs font-bold text-dark-900">{m.name}</div>
                    <div className="text-[10px] text-gray-500 font-mono">Round {index + 1} Recipient</div>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className="p-1 text-gray-500 hover:text-brand-600 disabled:opacity-30 hover:bg-ivory-200 rounded"
                    title="Move Up"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(index)}
                    disabled={index === members.length - 1}
                    className="p-1 text-gray-500 hover:text-brand-600 disabled:opacity-30 hover:bg-ivory-200 rounded"
                    title="Move Down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Safety Warning Lock Notice */}
      <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-amber-900">
        <Lock className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
        <div className="text-xs leading-relaxed">
          <strong className="font-bold block mb-0.5">Cryptographic Safety Guarantee:</strong>
          Payout order cannot be changed after the circle starts. The finalized sequence is immutably recorded onchain to protect all members.
        </div>
      </div>
    </div>
  );
};
