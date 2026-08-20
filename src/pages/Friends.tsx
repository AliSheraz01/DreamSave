import React, { useState } from 'react';
import { DEMO_MEMBERS } from '../lib/mockData';
import { UserCheck, Search, UserPlus, ShieldCheck, Check } from 'lucide-react';
import { shortenAddress } from '../lib/wallet';

export const FriendsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [invited, setInvited] = useState<Record<string, boolean>>({});

  const filtered = DEMO_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(search.toLowerCase()) || 
    m.username.toLowerCase().includes(search.toLowerCase())
  );

  const handleInvite = (username: string) => {
    setInvited(prev => ({ ...prev, [username]: true }));
  };

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-dark-900 flex items-center gap-2">
            <UserCheck className="w-7 h-7 text-brand-600" />
            Friends & Community
          </h1>
          <p className="text-xs text-gray-600 mt-1">
            Search verified DreamSave handles (@ali, @sara) and invite trusted friends to circles.
          </p>
        </div>
      </div>

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Search by name or @username..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-ivory-200 border border-ivory-400 rounded-2xl pl-9 pr-4 py-2.5 text-xs text-dark-900 focus:outline-none focus:border-brand-600"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(friend => (
          <div key={friend.address} className="bg-ivory-200 border border-ivory-400 rounded-3xl p-5 shadow-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={friend.avatar} alt={friend.name} className="w-10 h-10 rounded-full object-cover border border-brand-300" />
              <div>
                <h4 className="font-extrabold text-dark-900 text-sm">{friend.name}</h4>
                <div className="text-xs text-brand-700 font-mono font-semibold">{friend.username}</div>
                <div className="text-[10px] text-gray-500 font-mono mt-0.5">{shortenAddress(friend.address)}</div>
              </div>
            </div>

            <button
              onClick={() => handleInvite(friend.username)}
              disabled={invited[friend.username]}
              className="bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors disabled:bg-emerald-600 flex items-center gap-1"
            >
              {invited[friend.username] ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Invited
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" /> Invite
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
