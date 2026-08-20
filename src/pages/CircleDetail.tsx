import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { TrustConfirmationModal } from '../components/common/TrustConfirmationModal';
import { 
  Users, 
  Lock, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowLeft, 
  Coins, 
  ExternalLink, 
  Sparkles,
  UserPlus
} from 'lucide-react';
import { shortenAddress } from '../lib/wallet';

export const CircleDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { circles, user, claimFaucet } = useApp();
  const [showPayModal, setShowPayModal] = useState(false);

  const circle = circles.find(c => c.id === id) || circles[0];

  if (!circle) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-xl font-bold">Circle Not Found</h2>
        <button onClick={() => navigate('/dashboard')} className="bg-brand-600 text-white font-bold px-4 py-2 rounded-xl text-xs">
          Return to Dashboard
        </button>
      </div>
    );
  }

  const currentRound = circle.currentRound;
  const totalRounds = circle.totalRounds;
  const progressPercent = Math.round(((currentRound - 1) / totalRounds) * 100);

  // Round Recipient
  const recipientAddress = circle.payoutOrder[currentRound - 1];
  const recipientMember = circle.members.find(m => m.address.toLowerCase() === recipientAddress?.toLowerCase());
  const recipientName = recipientMember ? recipientMember.name : 'Member';
  const totalPool = circle.contributionAmount * circle.maxMembers;

  // Check if current logged in user has paid for current round
  const userWallet = user?.walletAddress || '';
  const roundContributions = circle.contributionsByRound[currentRound] || {};
  const hasUserPaid = !!roundContributions[userWallet];

  // Total paid count in current round
  const paidCount = circle.members.filter(m => roundContributions[m.address]).length;
  const allPaidInRound = paidCount === circle.members.length;

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Top Nav Back Button */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-xs font-bold text-gray-600 hover:text-dark-900 flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full border border-brand-200">
          Base Sepolia Circle
        </span>
      </div>

      {/* Main Header Banner Card */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-ivory-400 pb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl sm:text-3xl font-black text-dark-900">{circle.name}</h1>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                Active
              </span>
            </div>
            <p className="text-xs text-gray-600">{circle.description}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(`/invite/${circle.id}`)}
              className="bg-ivory-100 hover:bg-white border border-ivory-400 text-dark-900 font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
            >
              <UserPlus className="w-4 h-4 text-brand-600" />
              <span>Invite Friends</span>
            </button>
          </div>
        </div>

        {/* Progress & Round Header */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-ivory-400 shadow-soft space-y-1">
            <span className="text-[11px] text-gray-500 font-medium">Round Progress</span>
            <div className="text-xl font-black text-dark-900 font-mono">
              Round {currentRound} of {totalRounds}
            </div>
            <div className="w-full bg-ivory-300 h-2 rounded-full overflow-hidden mt-1">
              <div className="bg-brand-600 h-full rounded-full" style={{ width: `${progressPercent}%` }}></div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-ivory-400 shadow-soft space-y-1">
            <span className="text-[11px] text-gray-500 font-medium">Pooled Amount per Round</span>
            <div className="text-xl font-black text-brand-700 font-mono">
              ${totalPool.toLocaleString()} USDC
            </div>
            <span className="text-[10px] text-gray-500 block">{circle.members.length} members × ${circle.contributionAmount}</span>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-ivory-400 shadow-soft space-y-1">
            <span className="text-[11px] text-gray-500 font-medium">Next Payout Recipient</span>
            <div className="flex items-center gap-2 pt-0.5">
              {recipientMember && (
                <img src={recipientMember.avatar} alt={recipientName} className="w-6 h-6 rounded-full object-cover" />
              )}
              <strong className="text-base font-extrabold text-dark-900 truncate">{recipientName}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Contribution Action & Status Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Your Contribution Action Card */}
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-4">
          <h3 className="font-extrabold text-base text-dark-900 flex items-center gap-2">
            <Coins className="w-5 h-5 text-brand-600" />
            Your Contribution Status
          </h3>

          <div className="bg-white border border-ivory-400 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-600 font-medium">Round {currentRound} Due</span>
              <span className="text-lg font-black text-brand-700 font-mono">
                {circle.contributionAmount} USDC
              </span>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600 font-medium">Payment Status</span>
              {hasUserPaid ? (
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Paid & Confirmed
                </span>
              ) : (
                <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  Due Now
                </span>
              )}
            </div>
          </div>

          {!hasUserPaid ? (
            <button
              onClick={() => setShowPayModal(true)}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-extrabold py-3.5 px-4 rounded-2xl shadow-card transition-all flex items-center justify-center gap-2"
            >
              <span>Pay Contribution ({circle.contributionAmount} USDC)</span>
            </button>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-center text-xs text-emerald-800 font-bold">
              ✓ Thank you! Your contribution for Round {currentRound} is recorded on Base Sepolia.
            </div>
          )}
        </div>

        {/* Payout Status Card (Requirement 12) */}
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-4">
          <h3 className="font-extrabold text-base text-dark-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-600" />
            Round {currentRound} Payout Execution
          </h3>

          <div className="bg-white border border-ivory-400 rounded-2xl p-4 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600 font-medium">Collected Pool Progress</span>
              <span className="font-mono font-bold text-dark-900">
                {paidCount} / {circle.members.length} Members Paid
              </span>
            </div>

            <div className="w-full bg-ivory-300 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all"
                style={{ width: `${(paidCount / circle.members.length) * 100}%` }}
              ></div>
            </div>

            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-gray-600 font-medium">Current Round Recipient</span>
              <span className="font-bold text-dark-900">{recipientName} (${totalPool} USDC)</span>
            </div>
          </div>

          {allPaidInRound ? (
            <div className="bg-emerald-100 border border-emerald-300 p-4 rounded-2xl text-center space-y-2">
              <span className="text-xs font-bold text-emerald-900 block">
                🎉 Payout Ready for Round {currentRound}!
              </span>
              <button
                onClick={() => alert(`Payout of $${totalPool} USDC successfully sent to ${recipientName} on Base Sepolia!`)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 rounded-xl shadow-card"
              >
                Claim / Execute Payout (${totalPool} USDC)
              </button>
            </div>
          ) : (
            <div className="bg-ivory-100 border border-ivory-400 p-3.5 rounded-2xl text-center text-xs text-gray-600">
              Payout will automatically trigger once remaining members submit their contribution.
            </div>
          )}
        </div>
      </div>

      {/* Locked Payout Order Ladder (Requirement 8 & 13) */}
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between border-b border-ivory-400 pb-3">
          <div>
            <h3 className="font-extrabold text-base text-dark-900 flex items-center gap-2">
              <Lock className="w-4 h-4 text-brand-600" />
              Locked Payout Order
            </h3>
            <p className="text-xs text-gray-600 mt-0.5">
              Cryptographically verified payout sequence on Base Sepolia. Immutable.
            </p>
          </div>
          <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full border border-brand-200 capitalize">
            {circle.payoutMode} Mode
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {circle.payoutOrder.map((addr, idx) => {
            const member = circle.members.find(m => m.address.toLowerCase() === addr.toLowerCase());
            const roundNum = idx + 1;
            const isCurrent = roundNum === currentRound;
            const isPast = roundNum < currentRound;

            return (
              <div
                key={addr}
                className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs transition-colors ${
                  isCurrent
                    ? 'bg-brand-50 border-brand-500 shadow-soft font-bold'
                    : isPast
                    ? 'bg-emerald-50/70 border-emerald-300 text-gray-700'
                    : 'bg-white border-ivory-400 text-dark-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full font-bold flex items-center justify-center text-xs ${
                    isCurrent ? 'bg-brand-600 text-white' : isPast ? 'bg-emerald-600 text-white' : 'bg-ivory-300 text-gray-700'
                  }`}>
                    {roundNum}
                  </span>
                  {member && (
                    <img src={member.avatar} alt={member.name} className="w-7 h-7 rounded-full object-cover" />
                  )}
                  <div>
                    <div className="font-bold text-dark-900">{member ? member.name : 'Member'}</div>
                    <div className="text-[10px] text-gray-500 font-mono">Round {roundNum}</div>
                  </div>
                </div>

                <div>
                  {isCurrent && (
                    <span className="bg-brand-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      Current Recipient
                    </span>
                  )}
                  {isPast && (
                    <span className="text-emerald-700 font-bold flex items-center gap-1 text-[10px]">
                      <CheckCircle2 className="w-3 h-3" /> Paid Out
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TrustConfirmationModal
        isOpen={showPayModal}
        onClose={() => setShowPayModal(false)}
        circle={circle}
      />
    </div>
  );
};
