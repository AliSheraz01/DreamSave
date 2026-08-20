import React from 'react';
import { useApp } from '../../context/AppContext';
import { Wallet, ShieldCheck, CheckCircle2, Link2, Sparkles, X } from 'lucide-react';
import { shortenAddress } from '../../lib/wallet';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { user, loginWithGoogle, connectWallet, unlinkWallet, logout } = useApp();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-dark-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-ivory-100 border border-ivory-400 rounded-3xl max-w-md w-full p-6 shadow-modal relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 p-1.5 rounded-full hover:bg-ivory-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <img src="/logo.svg" alt="DreamSave" className="h-9 mx-auto mb-3" />
          <h3 className="text-xl font-extrabold text-dark-900">Welcome to DreamSave</h3>
          <p className="text-xs text-gray-600 mt-1 max-w-xs mx-auto">
            Create trusted savings circles with friends on Base Testnet. No crypto experience required.
          </p>
        </div>

        {!user ? (
          <div className="flex flex-col gap-3">
            {/* Option A — Google Login */}
            <button
              onClick={() => {
                loginWithGoogle();
                onClose();
              }}
              className="w-full bg-white hover:bg-ivory-50 border-2 border-ivory-400 text-dark-900 font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-3 transition-all hover:shadow-soft group"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.13C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.63H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.37l3.99-3.13z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.63l3.99 3.13c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-ivory-400"></div>
              <span className="flex-shrink mx-3 text-gray-400 text-xs font-semibold uppercase">Or</span>
              <div className="flex-grow border-t border-ivory-400"></div>
            </div>

            {/* Option B — Connect Wallet */}
            <button
              onClick={async () => {
                await connectWallet();
                onClose();
              }}
              className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 transition-all shadow-card hover:shadow-lg"
            >
              <Wallet className="w-5 h-5" />
              <span>Connect Wallet</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="bg-ivory-200 p-4 rounded-2xl border border-ivory-400">
              <div className="flex items-center gap-3 mb-3">
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full border-2 border-brand-300" />
                <div>
                  <h4 className="font-bold text-dark-900 text-base">{user.name}</h4>
                  <div className="text-xs text-gray-500 font-mono">{user.username}</div>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-ivory-400">
                  <span className="text-gray-600 font-medium">Primary Address</span>
                  <span className="font-mono font-bold text-dark-900">{shortenAddress(user.walletAddress)}</span>
                </div>

                {user.linkedWallet ? (
                  <div className="flex justify-between items-center bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                    <span className="text-emerald-800 font-medium flex items-center gap-1">
                      <Link2 className="w-3.5 h-3.5" />
                      Linked Web3 Wallet
                    </span>
                    <span className="font-mono font-bold text-emerald-900">{shortenAddress(user.linkedWallet)}</span>
                  </div>
                ) : (
                  <button
                    onClick={connectWallet}
                    className="w-full bg-brand-50 hover:bg-brand-100 text-brand-700 font-semibold py-2 px-3 rounded-xl border border-brand-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Link2 className="w-4 h-4" />
                    Link External Web3 Wallet
                  </button>
                )}
              </div>
            </div>

            <button
              onClick={() => {
                logout();
                onClose();
              }}
              className="w-full bg-red-50 hover:bg-red-100 text-red-600 font-semibold py-2.5 rounded-xl text-xs transition-colors"
            >
              Sign Out
            </button>
          </div>
        )}

        <div className="mt-5 text-center">
          <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-600" />
            Base Sepolia Testnet • Private keys are never stored
          </p>
        </div>
      </div>
    </div>
  );
};
