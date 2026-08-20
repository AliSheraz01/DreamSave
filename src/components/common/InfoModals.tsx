import React from 'react';
import { X, ShieldCheck, Coins, Sparkles, Users, Lock, CheckCircle2, ArrowRight, Play, ExternalLink } from 'lucide-react';
import { BASE_SEPOLIA_CONFIG, CONTRACT_ADDRESSES } from '../../lib/config';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-lg w-full p-6 shadow-modal relative space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 p-1.5 rounded-full hover:bg-ivory-200">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>About DreamSave</span>
        </div>

        <h3 className="text-2xl font-black text-dark-900">Reinventing Savings Circles for Everyone</h3>

        <p className="text-xs text-gray-600 leading-relaxed">
          DreamSave modernizes traditional community savings circles (ROSCAs / Committees / Tandas) using blockchain technology on Base Testnet. We combine trust, transparent smart contract rules, and automated payouts so friends and communities can save together without financial friction.
        </p>

        <div className="bg-ivory-200 border border-ivory-400 rounded-2xl p-4 space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-dark-900">
            <CheckCircle2 className="w-4 h-4 text-brand-600" />
            <span>0% Hidden Fees</span>
          </div>
          <p className="text-[11px] text-gray-600 pl-6">100% of contributed funds go directly to circle members.</p>

          <div className="flex items-center gap-2 font-bold text-dark-900 pt-1">
            <CheckCircle2 className="w-4 h-4 text-brand-600" />
            <span>Non-Custodial & Programmable</span>
          </div>
          <p className="text-[11px] text-gray-600 pl-6">Payout orders are locked onchain. No central entity can alter recipient order.</p>
        </div>

        <div className="pt-2 flex justify-end">
          <button onClick={onClose} className="bg-dark-900 text-white font-bold text-xs px-5 py-2.5 rounded-full">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const SecurityModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-lg w-full p-6 shadow-modal relative space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 p-1.5 rounded-full hover:bg-ivory-200">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" />
          <span>Security & Smart Contract Safety</span>
        </div>

        <h3 className="text-2xl font-black text-dark-900">Onchain Trust Architecture</h3>

        <div className="space-y-3 text-xs">
          <div className="bg-white border border-ivory-400 p-3.5 rounded-2xl">
            <h4 className="font-bold text-dark-900 flex items-center gap-1.5 mb-1">
              <Lock className="w-4 h-4 text-brand-600" />
              Cryptographically Locked Payout Order
            </h4>
            <p className="text-gray-600 text-[11px]">
              Once a savings circle starts, the recipient order is stored immutably inside <code className="bg-ivory-200 px-1 py-0.5 rounded font-mono">SavingsCircle.sol</code> on Base Sepolia.
            </p>
          </div>

          <div className="bg-white border border-ivory-400 p-3.5 rounded-2xl">
            <h4 className="font-bold text-dark-900 flex items-center gap-1.5 mb-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              OpenZeppelin Reentrancy Protection
            </h4>
            <p className="text-gray-600 text-[11px]">
              Contracts utilize checks-effects-interactions patterns and OpenZeppelin security primitives.
            </p>
          </div>

          <div className="bg-white border border-ivory-400 p-3.5 rounded-2xl font-mono text-[11px] space-y-1">
            <div className="text-gray-500 font-bold">Base Sepolia Address:</div>
            <div className="text-brand-700 truncate">{CONTRACT_ADDRESSES.SAVINGS_CIRCLE}</div>
          </div>
        </div>

        <div className="pt-2 flex justify-between items-center text-xs">
          <a href={BASE_SEPOLIA_CONFIG.blockExplorerUrl} target="_blank" rel="noopener noreferrer" className="text-brand-600 font-bold hover:underline flex items-center gap-1">
            View on Explorer <ExternalLink className="w-3 h-3" />
          </a>
          <button onClick={onClose} className="bg-dark-900 text-white font-bold px-5 py-2 rounded-full">
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export const PricingModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-md w-full p-6 shadow-modal relative space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 p-1.5 rounded-full hover:bg-ivory-200">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider">
          <Coins className="w-4 h-4" />
          <span>Transparent Pricing</span>
        </div>

        <h3 className="text-2xl font-black text-dark-900">100% Free for V1 Testnet</h3>

        <div className="bg-ivory-200 border border-ivory-400 rounded-2xl p-5 text-center space-y-2">
          <div className="text-4xl font-black text-dark-900 font-mono">$0</div>
          <div className="text-xs font-bold text-brand-700">Zero Protocol Fees</div>
          <p className="text-xs text-gray-600">
            DreamSave charges 0% commission on contributions or payouts. All testnet funds pass directly between members.
          </p>
        </div>

        <div className="pt-2 flex justify-end">
          <button onClick={onClose} className="bg-dark-900 text-white font-bold text-xs px-5 py-2.5 rounded-full">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export const VideoDemoModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-2xl w-full p-6 shadow-modal relative space-y-4">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 p-1.5 rounded-full hover:bg-ivory-200">
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-extrabold text-dark-900">How DreamSave Works (Interactive Demo)</h3>

        {/* Video Simulation Container */}
        <div className="aspect-video bg-dark-900 rounded-2xl relative flex flex-col items-center justify-center text-white p-6 text-center shadow-card overflow-hidden">
          <div className="w-16 h-16 bg-brand-600 text-white rounded-full flex items-center justify-center shadow-lg mb-3 cursor-pointer hover:scale-105 transition-transform">
            <Play className="w-8 h-8 fill-current ml-1" />
          </div>
          <h4 className="font-bold text-base">Interactive Savings Circle Walkthrough</h4>
          <p className="text-xs text-gray-400 mt-1 max-w-md">
            Watch how 10 members contribute 100 USDC per round and receive pooled payouts on Base Sepolia.
          </p>
        </div>
      </div>
    </div>
  );
};
