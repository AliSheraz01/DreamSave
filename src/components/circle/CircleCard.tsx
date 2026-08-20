import React from 'react';
import { useNavigate } from 'react-router-dom';
import { SavingsCircle } from '../../lib/types';
import { Users, Calendar, ArrowRight, ShieldCheck, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface CircleCardProps {
  circle: SavingsCircle;
}

export const CircleCard: React.FC<CircleCardProps> = ({ circle }) => {
  const navigate = useNavigate();
  const { user } = useApp();

  const progressPercent = Math.round(((circle.currentRound - 1) / circle.totalRounds) * 100);

  // Find user payout position
  const userMember = user ? circle.members.find(m => m.address.toLowerCase() === user.walletAddress.toLowerCase()) : null;
  const userPos = userMember ? userMember.payoutPosition || (circle.members.findIndex(m => m.address.toLowerCase() === user.walletAddress.toLowerCase()) + 1) : null;

  // Next Recipient
  const recipientAddress = circle.payoutOrder[circle.currentRound - 1];
  const recipientMember = circle.members.find(m => m.address.toLowerCase() === recipientAddress?.toLowerCase());

  return (
    <div
      onClick={() => navigate(`/circle/${circle.id}`)}
      className="bg-ivory-200 hover:bg-ivory-300/80 border border-ivory-400 rounded-3xl p-5 shadow-card hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between group"
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="font-extrabold text-dark-900 text-lg group-hover:text-brand-700 transition-colors">
              {circle.name}
            </h3>
            <p className="text-xs text-gray-600 line-clamp-1 mt-0.5">{circle.description}</p>
          </div>

          {/* Status Badge */}
          {circle.status === 'active' && (
            <span className="bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Active
            </span>
          )}
          {circle.status === 'pending' && (
            <span className="bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Recruiting
            </span>
          )}
          {circle.status === 'completed' && (
            <span className="bg-blue-100 text-blue-800 border border-blue-300 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              Completed
            </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5 mb-5">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-gray-600">
              Round {circle.currentRound} of {circle.totalRounds}
            </span>
            <span className="text-brand-700 font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full bg-ivory-400 h-2 rounded-full overflow-hidden">
            <div
              className="bg-brand-600 h-full rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
          <div className="bg-ivory-100 p-2.5 rounded-2xl border border-ivory-400">
            <span className="text-[10px] text-gray-500 block">Contribution</span>
            <strong className="text-dark-900 font-extrabold font-mono text-sm">
              ${circle.contributionAmount} <span className="text-[10px] font-normal text-gray-500">/{circle.frequency}</span>
            </strong>
          </div>

          <div className="bg-ivory-100 p-2.5 rounded-2xl border border-ivory-400">
            <span className="text-[10px] text-gray-500 block">Total Pool</span>
            <strong className="text-brand-700 font-extrabold font-mono text-sm">
              ${(circle.contributionAmount * circle.maxMembers).toLocaleString()} USDC
            </strong>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="border-t border-ivory-400 pt-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          {/* Member Avatars */}
          <div className="flex -space-x-2 overflow-hidden">
            {circle.members.slice(0, 4).map((m) => (
              <img
                key={m.address}
                src={m.avatar}
                alt={m.name}
                className="inline-block h-6 w-6 rounded-full ring-2 ring-ivory-200 object-cover"
              />
            ))}
            {circle.members.length > 4 && (
              <span className="flex items-center justify-center h-6 w-6 rounded-full bg-ivory-300 text-[10px] font-bold text-gray-700 ring-2 ring-ivory-200">
                +{circle.members.length - 4}
              </span>
            )}
          </div>
          <span className="text-[11px] text-gray-500 font-medium">
            {circle.members.length}/{circle.maxMembers}
          </span>
        </div>

        <div className="flex items-center gap-1 text-brand-700 font-bold group-hover:translate-x-1 transition-transform">
          <span>View Details</span>
          <ArrowRight className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};
