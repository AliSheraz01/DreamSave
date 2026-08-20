import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { DragDropOrder } from '../components/circle/DragDropOrder';
import { PayoutMode } from '../lib/types';
import { DEMO_MEMBERS } from '../lib/mockData';
import { ArrowLeft, ArrowRight, Check, Sparkles, ShieldCheck, Users, Calculator, Lock } from 'lucide-react';

export const CreateCirclePage: React.FC = () => {
  const navigate = useNavigate();
  const { user, createCircle } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1 Details
  const [name, setName] = useState('Family Emergency Fund');
  const [description, setDescription] = useState('Trusted savings circle for family emergency reserves.');
  const [savingsGoal, setSavingsGoal] = useState('5000');
  const [maxMembers, setMaxMembers] = useState('5');

  // Step 2 Contribution
  const [contributionAmount, setContributionAmount] = useState('100');
  const [frequency, setFrequency] = useState<'Weekly' | 'Biweekly' | 'Monthly'>('Monthly');

  // Step 3 Payout Order
  const [payoutMode, setPayoutMode] = useState<PayoutMode>('custom');
  const [members, setMembers] = useState(
    DEMO_MEMBERS.slice(0, parseInt(maxMembers) || 5)
  );

  // Confirm Payout Lock warning check
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const numMembers = parseInt(maxMembers) || 5;
  const contribVal = parseFloat(contributionAmount) || 100;
  const totalPoolPerRound = numMembers * contribVal;

  const handleNextStep = () => {
    if (step === 1) {
      if (!name || !maxMembers) return;
      // Adjust member list length to match maxMembers
      setMembers(DEMO_MEMBERS.slice(0, numMembers));
      setStep(2);
    } else if (step === 2) {
      if (!contributionAmount) return;
      setStep(3);
    } else if (step === 3) {
      if (!orderConfirmed) {
        alert('Please confirm that you understand payout order cannot be changed after the circle starts.');
        return;
      }
      setStep(4);
    }
  };

  const handleFinalCreate = () => {
    if (!user) return;

    const formattedMembers = members.map((m, idx) => ({
      address: m.address,
      username: m.username,
      name: m.name,
      avatar: m.avatar,
      isCreator: m.address.toLowerCase() === user.walletAddress.toLowerCase(),
      joinedAt: new Date().toISOString(),
      status: 'joined' as const,
      payoutPosition: idx + 1
    }));

    const payoutOrderAddresses = members.map(m => m.address);

    const newCircle = createCircle({
      name,
      description,
      savingsGoal: parseFloat(savingsGoal) || 5000,
      contributionAmount: contribVal,
      frequency,
      maxMembers: numMembers,
      currentRound: 1,
      totalRounds: numMembers,
      payoutMode,
      status: 'active',
      creatorAddress: user.walletAddress,
      creatorUsername: user.username,
      members: formattedMembers,
      payoutOrder: payoutOrderAddresses,
      nextPayoutDate: '2026-09-01T00:00:00Z'
    });

    navigate(`/invite/${newCircle.id}`);
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Top Header & Stepper */}
      <div className="flex items-center justify-between border-b border-ivory-400 pb-4">
        <button
          onClick={() => step > 1 ? setStep((step - 1) as any) : navigate('/dashboard')}
          className="text-xs font-bold text-gray-600 hover:text-dark-900 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                step === s
                  ? 'bg-brand-600 text-white shadow-soft'
                  : step > s
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-ivory-300 text-gray-500'
              }`}
            >
              {step > s ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : s}
            </div>
          ))}
        </div>
      </div>

      {/* STEP 1 — Circle Details */}
      {step === 1 && (
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 space-y-5 shadow-card">
          <div>
            <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Step 1 of 4
            </div>
            <h2 className="text-2xl font-black text-dark-900">Circle Details</h2>
            <p className="text-xs text-gray-600 mt-1">Set up basic parameters for your new savings circle.</p>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-dark-900 block mb-1">Circle Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Family Emergency Fund, Summer Vacation..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3.5 py-3 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-medium"
              />
            </div>

            <div>
              <label className="font-bold text-dark-900 block mb-1">Description</label>
              <textarea
                rows={2}
                placeholder="Describe the purpose of this savings circle..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-white border border-ivory-400 rounded-xl px-3.5 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-dark-900 block mb-1">Total Savings Goal ($)</label>
                <input
                  type="number"
                  required
                  value={savingsGoal}
                  onChange={(e) => setSavingsGoal(e.target.value)}
                  className="w-full bg-white border border-ivory-400 rounded-xl px-3.5 py-3 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-mono font-bold"
                />
              </div>

              <div>
                <label className="font-bold text-dark-900 block mb-1">Maximum Members</label>
                <select
                  value={maxMembers}
                  onChange={(e) => setMaxMembers(e.target.value)}
                  className="w-full bg-white border border-ivory-400 rounded-xl px-3.5 py-3 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-bold"
                >
                  <option value="2">2 Members</option>
                  <option value="4">4 Members</option>
                  <option value="5">5 Members</option>
                  <option value="10">10 Members</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleNextStep}
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-card flex items-center gap-2"
            >
              <span>Continue to Contribution</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2 — Contribution */}
      {step === 2 && (
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 space-y-6 shadow-card">
          <div>
            <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Calculator className="w-4 h-4" /> Step 2 of 4
            </div>
            <h2 className="text-2xl font-black text-dark-900">Contribution Rules</h2>
            <p className="text-xs text-gray-600 mt-1">Set payment amounts and frequency schedules.</p>
          </div>

          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-dark-900 block mb-1">Contribution per Round (USDC)</label>
                <input
                  type="number"
                  required
                  value={contributionAmount}
                  onChange={(e) => setContributionAmount(e.target.value)}
                  className="w-full bg-white border border-ivory-400 rounded-xl px-3.5 py-3 text-sm font-mono font-black text-brand-700 focus:outline-none focus:border-brand-600"
                />
              </div>

              <div>
                <label className="font-bold text-dark-900 block mb-1">Frequency</label>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value as any)}
                  className="w-full bg-white border border-ivory-400 rounded-xl px-3.5 py-3 text-xs text-dark-900 focus:outline-none focus:border-brand-600 font-bold"
                >
                  <option value="Weekly">Weekly</option>
                  <option value="Biweekly">Biweekly</option>
                  <option value="Monthly">Monthly</option>
                </select>
              </div>
            </div>

            {/* Clear Calculation Box (Requirement 7) */}
            <div className="bg-white border-2 border-brand-200 rounded-2xl p-4 shadow-soft">
              <div className="text-xs font-bold text-brand-700 uppercase tracking-wider mb-2">
                Calculation Breakdown
              </div>
              <div className="text-lg sm:text-xl font-black text-dark-900 font-mono">
                {numMembers} members × {contribVal} USDC = <span className="text-brand-600">${totalPoolPerRound.toLocaleString()} USDC</span> payout per round
              </div>
              <p className="text-xs text-gray-600 mt-2">
                Number of rounds automatically equals the member count ({numMembers} rounds total). Every member receives one ${totalPoolPerRound.toLocaleString()} payout.
              </p>
            </div>
          </div>

          <div className="pt-2 flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="bg-ivory-300 hover:bg-ivory-400 text-dark-900 font-bold text-xs px-5 py-3 rounded-xl"
            >
              Back
            </button>
            <button
              onClick={handleNextStep}
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-card flex items-center gap-2"
            >
              <span>Choose Payout Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3 — Payout Order Selection (Requirement 8) */}
      {step === 3 && (
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 space-y-6 shadow-card">
          <div>
            <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Lock className="w-4 h-4" /> Step 3 of 4
            </div>
            <h2 className="text-2xl font-black text-dark-900">Choose Payout Order</h2>
            <p className="text-xs text-gray-600 mt-1">Select whether payouts follow join sequence or custom drag-and-drop order.</p>
          </div>

          <DragDropOrder
            payoutMode={payoutMode}
            setPayoutMode={setPayoutMode}
            members={members}
            setMembers={setMembers}
          />

          {/* Explicit Confirmation Checkbox (Requirement 8) */}
          <div className="bg-white border border-ivory-400 rounded-2xl p-4 flex items-center gap-3">
            <input
              type="checkbox"
              id="confirmOrder"
              checked={orderConfirmed}
              onChange={(e) => setOrderConfirmed(e.target.checked)}
              className="w-4 h-4 text-brand-600 rounded border-gray-300 focus:ring-brand-500"
            />
            <label htmlFor="confirmOrder" className="text-xs text-dark-900 font-semibold cursor-pointer">
              I understand that payout order cannot be changed after the circle starts.
            </label>
          </div>

          <div className="pt-2 flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="bg-ivory-300 hover:bg-ivory-400 text-dark-900 font-bold text-xs px-5 py-3 rounded-xl"
            >
              Back
            </button>
            <button
              onClick={handleNextStep}
              className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-card flex items-center gap-2"
            >
              <span>Review Circle</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4 — Summary & Onchain Creation */}
      {step === 4 && (
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 space-y-6 shadow-card">
          <div>
            <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Final Step 4 of 4
            </div>
            <h2 className="text-2xl font-black text-dark-900">Review & Create Circle</h2>
            <p className="text-xs text-gray-600 mt-1">Review finalized smart contract rules before deploying on Base Sepolia.</p>
          </div>

          <div className="bg-white border border-ivory-400 rounded-2xl p-5 space-y-3 text-xs">
            <div className="flex justify-between border-b border-ivory-400 pb-2">
              <span className="text-gray-600 font-medium">Circle Name</span>
              <span className="font-bold text-dark-900">{name}</span>
            </div>

            <div className="flex justify-between border-b border-ivory-400 pb-2">
              <span className="text-gray-600 font-medium">Contribution</span>
              <span className="font-mono font-bold text-brand-700">{contribVal} USDC / {frequency}</span>
            </div>

            <div className="flex justify-between border-b border-ivory-400 pb-2">
              <span className="text-gray-600 font-medium">Payout Pool per Round</span>
              <span className="font-mono font-bold text-dark-900">${totalPoolPerRound.toLocaleString()} USDC</span>
            </div>

            <div className="flex justify-between border-b border-ivory-400 pb-2">
              <span className="text-gray-600 font-medium">Payout Order Mode</span>
              <span className="font-bold text-dark-900 capitalize">{payoutMode} Order</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600 font-medium">Members</span>
              <span className="font-bold text-dark-900">{numMembers} Members ({numMembers} Rounds)</span>
            </div>
          </div>

          <div className="pt-2 flex justify-between">
            <button
              onClick={() => setStep(3)}
              className="bg-ivory-300 hover:bg-ivory-400 text-dark-900 font-bold text-xs px-5 py-3 rounded-xl"
            >
              Back
            </button>
            <button
              onClick={handleFinalCreate}
              className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-8 py-3.5 rounded-xl shadow-card hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Deploy Circle on Base Testnet</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
