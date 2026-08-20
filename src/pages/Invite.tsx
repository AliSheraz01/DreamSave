import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { QRCodeSvg } from '../components/common/QRCodeSvg';
import { Copy, Share2, Check, UserPlus, Users, ArrowRight, ShieldCheck, Search } from 'lucide-react';
import { shortenAddress } from '../lib/wallet';

export const InvitePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { circles } = useApp();

  const circle = circles.find(c => c.id === id) || circles[0];

  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [invitedStatus, setInvitedStatus] = useState<Record<string, boolean>>({});

  const inviteUrl = `${window.location.origin}/invite/${circle.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendInvite = (username: string) => {
    setInvitedStatus(prev => ({ ...prev, [username]: true }));
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-6 shadow-card space-y-6">
        <div className="text-center max-w-md mx-auto space-y-2">
          <span className="bg-brand-100 text-brand-700 text-xs font-bold px-3 py-1 rounded-full border border-brand-200 inline-block">
            Circle Created Successfully 🎉
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-dark-900">
            Invite Members to {circle.name}
          </h1>
          <p className="text-xs text-gray-600">
            Share your circle invite link or QR code. The circle starts once all {circle.maxMembers} members join.
          </p>
        </div>

        {/* QR Code & Share Link Card */}
        <div className="bg-white border border-ivory-400 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-6 shadow-soft">
          <div className="p-3 bg-ivory-100 rounded-2xl border border-ivory-400">
            <QRCodeSvg value={inviteUrl} size={130} />
          </div>

          <div className="flex-1 w-full space-y-3">
            <div>
              <label className="text-xs font-bold text-dark-900 block mb-1">Shareable Invite Link</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={inviteUrl}
                  className="w-full bg-ivory-100 border border-ivory-400 rounded-xl px-3 py-2 text-xs font-mono text-gray-700 focus:outline-none"
                />
                <button
                  onClick={handleCopy}
                  className="bg-brand-600 hover:bg-brand-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-sm flex-shrink-0"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({ title: `Join ${circle.name} on DreamSave`, url: inviteUrl });
                  } else {
                    handleCopy();
                  }
                }}
                className="w-full bg-ivory-200 hover:bg-ivory-300 border border-ivory-400 text-dark-900 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1.5"
              >
                <Share2 className="w-4 h-4 text-brand-600" />
                <span>Share via App</span>
              </button>
            </div>
          </div>
        </div>

        {/* Username / Address Lookup Invitation */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold text-dark-900 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-brand-600" />
            Invite by Username or Wallet Address
          </h3>

          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search @ali, @sara, or paste 0x wallet address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-ivory-400 rounded-xl pl-9 pr-4 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600"
            />
          </div>

          {searchQuery && (
            <div className="bg-white border border-ivory-400 rounded-xl p-3 flex items-center justify-between">
              <span className="text-xs font-bold text-dark-900">{searchQuery}</span>
              <button
                onClick={() => handleSendInvite(searchQuery)}
                disabled={invitedStatus[searchQuery]}
                className="bg-brand-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg disabled:bg-emerald-600 flex items-center gap-1"
              >
                {invitedStatus[searchQuery] ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Invited
                  </>
                ) : (
                  'Send Invite'
                )}
              </button>
            </div>
          )}
        </div>

        {/* Onboarding Member Status Grid (Requirement 9) */}
        <div className="space-y-3 border-t border-ivory-400 pt-4">
          <div className="flex items-center justify-between text-xs font-bold text-dark-900">
            <span>Member Onboarding Status</span>
            <span className="text-brand-700 font-mono">
              {circle.members.length} / {circle.maxMembers} Joined
            </span>
          </div>

          <div className="space-y-2">
            {circle.members.map((m) => (
              <div key={m.address} className="bg-white border border-ivory-400 p-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full object-cover" />
                  <div>
                    <div className="text-xs font-bold text-dark-900">{m.name}</div>
                    <div className="text-[10px] text-gray-500 font-mono">{m.username}</div>
                  </div>
                </div>

                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                  Joined
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            onClick={() => navigate(`/circle/${circle.id}`)}
            className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-6 py-3 rounded-xl shadow-card flex items-center gap-2"
          >
            <span>Go to Circle Page</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
