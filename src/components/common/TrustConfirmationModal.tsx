import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, ArrowRight, CheckCircle2, Loader2, ExternalLink } from 'lucide-react';
import { SavingsCircle } from '../../lib/types';
import { useApp } from '../../context/AppContext';
import confetti from 'canvas-confetti';

interface TrustConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  circle: SavingsCircle;
  onSuccess?: () => void;
}

export const TrustConfirmationModal: React.FC<TrustConfirmationModalProps> = ({
  isOpen,
  onClose,
  circle,
  onSuccess
}) => {
  const { contributeToCircle, user } = useApp();
  const [loading, setLoading] = useState(false);
  const [txConfirmedHash, setTxConfirmedHash] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  // Determine current recipient
  const recipientAddress = circle.payoutOrder[circle.currentRound - 1];
  const recipientMember = circle.members.find(m => m.address.toLowerCase() === recipientAddress?.toLowerCase());
  const recipientName = recipientMember ? recipientMember.name : 'Circle Member';

  const handleConfirm = async () => {
    setLoading(true);
    setErrorMsg(null);

    try {
      // Simulate contract latency
      await new Promise(res => setTimeout(res, 1200));

      const tx = await contributeToCircle(circle.id);
      setTxConfirmedHash(tx.txHash);

      // Trigger celebrate confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      if (onSuccess) onSuccess();
    } catch (err: any) {
      setErrorMsg('Contribution couldn\'t be completed. Please check your testnet USDC balance and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-md w-full p-6 shadow-modal relative">
        {!txConfirmedHash ? (
          <>
            <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Trust-First Blockchain Confirmation</span>
            </div>

            <h3 className="text-xl font-extrabold text-dark-900 mb-1">
              Confirm Your Contribution
            </h3>
            <p className="text-xs text-gray-600 mb-5">
              Review exact onchain transaction details before signing on Base Sepolia.
            </p>

            {/* Financial Overview Card */}
            <div className="bg-ivory-200 border border-ivory-400 rounded-2xl p-4 space-y-3 mb-5">
              <div className="flex justify-between items-center pb-2 border-b border-ivory-400/80">
                <span className="text-xs text-gray-600 font-medium">Circle</span>
                <span className="text-sm font-bold text-dark-900">{circle.name}</span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-ivory-400/80">
                <span className="text-xs text-gray-600 font-medium">Contribution Amount</span>
                <span className="text-lg font-black text-brand-700 font-mono">
                  {circle.contributionAmount} USDC
                </span>
              </div>

              <div className="flex justify-between items-center pb-2 border-b border-ivory-400/80">
                <span className="text-xs text-gray-600 font-medium">Current Round</span>
                <span className="text-xs font-bold text-dark-900 bg-ivory-100 px-2 py-0.5 rounded border border-ivory-400">
                  Round {circle.currentRound} of {circle.totalRounds}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-600 font-medium">Round Recipient</span>
                <div className="flex items-center gap-1.5 font-bold text-xs text-dark-900">
                  {recipientMember && (
                    <img src={recipientMember.avatar} alt={recipientName} className="w-4 h-4 rounded-full" />
                  )}
                  <span>{recipientName}</span>
                </div>
              </div>
            </div>

            {/* Error banner if any */}
            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-xl mb-4 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Transaction Failed</p>
                  <p className="text-[11px] text-red-600">{errorMsg}</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                disabled={loading}
                className="flex-1 bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 text-dark-900 font-bold py-3 rounded-2xl text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                disabled={loading}
                className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-2xl text-xs transition-all shadow-card flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing onchain...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Contribution</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </>
        ) : (
          /* Transaction Confirmed Screen */
          <div className="text-center py-4">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-emerald-300">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-dark-900 mb-1">
              Contribution Confirmed!
            </h3>
            <p className="text-xs text-gray-600 mb-5">
              Your {circle.contributionAmount} USDC contribution to {circle.name} has been securely recorded on Base Sepolia.
            </p>

            <a
              href={`https://sepolia.basescan.org/tx/${txConfirmedHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-ivory-200 border border-ivory-400 text-brand-700 text-xs font-mono px-3 py-2 rounded-xl mb-6 hover:bg-ivory-300 transition-colors"
            >
              Tx: {txConfirmedHash.slice(0, 10)}...{txConfirmedHash.slice(-8)}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => {
                onClose();
                setTxConfirmedHash(null);
              }}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-2xl text-xs transition-colors shadow-card"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
