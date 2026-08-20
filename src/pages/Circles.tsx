import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CircleCard } from '../components/circle/CircleCard';
import { Plus, Users, Search } from 'lucide-react';

export const CirclesPage: React.FC = () => {
  const navigate = useNavigate();
  const { circles } = useApp();

  const [tab, setTab] = useState<'all' | 'active' | 'completed'>('all');
  const [search, setSearch] = useState('');

  const filtered = circles.filter(c => {
    const matchesTab = tab === 'all' ? true : tab === 'active' ? (c.status === 'active' || c.status === 'pending') : c.status === 'completed';
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-dark-900">Savings Circles</h1>
          <p className="text-xs text-gray-600 mt-1">Explore active circles or create a new trusted savings pool.</p>
        </div>

        <button
          onClick={() => navigate('/create-circle')}
          className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-card flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Create Circle</span>
        </button>
      </div>

      {/* Tabs & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-ivory-200 border border-ivory-400 p-2 rounded-2xl">
        <div className="flex items-center gap-1 w-full sm:w-auto">
          {(['all', 'active', 'completed'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-xl text-xs font-bold capitalize transition-colors ${
                tab === t ? 'bg-ivory-100 text-brand-600 shadow-soft border border-ivory-400' : 'text-gray-600 hover:text-dark-900'
              }`}
            >
              {t} Circles
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search circles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-ivory-400 rounded-xl pl-9 pr-3 py-2 text-xs text-dark-900 focus:outline-none focus:border-brand-600"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(circle => (
            <CircleCard key={circle.id} circle={circle} />
          ))}
        </div>
      ) : (
        <div className="bg-ivory-200 border border-ivory-400 rounded-3xl p-12 text-center space-y-3">
          <Users className="w-10 h-10 text-gray-400 mx-auto" />
          <h3 className="text-base font-extrabold text-dark-900">No circles match your filter</h3>
          <p className="text-xs text-gray-600">Try adjusting your search query or create a new savings circle.</p>
        </div>
      )}
    </div>
  );
};
