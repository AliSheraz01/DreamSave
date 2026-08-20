import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  Play, 
  Star, 
  Users, 
  Send, 
  DollarSign, 
  Gift, 
  Laptop, 
  Plane, 
  Shield, 
  Lock, 
  CheckCircle2, 
  ExternalLink,
  Plus,
  Coins,
  ChevronRight
} from 'lucide-react';
import { AuthModal } from '../components/auth/AuthModal';
import { AboutModal, SecurityModal, PricingModal, VideoDemoModal } from '../components/common/InfoModals';
import { TrustConfirmationModal } from '../components/common/TrustConfirmationModal';
import { useApp } from '../context/AppContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, circles } = useApp();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showSecurityModal, setShowSecurityModal] = useState(false);
  const [showPricingModal, setShowPricingModal] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showPayModal, setShowPayModal] = useState(false);

  const sampleCircle = circles[0];

  const handleStart = () => {
    if (user) {
      navigate('/dashboard');
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-dark-900 selection:bg-brand-100 font-sans">
      {/* Top Header Navbar */}
      <nav className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <img src="/logo.svg" alt="DreamSave Logo" className="h-9 w-auto" />
          </div>

          <div className="hidden lg:flex items-center gap-7 text-xs font-semibold text-gray-600">
            <a href="#features" className="hover:text-dark-900 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-dark-900 transition-colors">How It Works</a>
            <button onClick={() => setShowSecurityModal(true)} className="hover:text-dark-900 transition-colors">Security</button>
            <button onClick={() => setShowPricingModal(true)} className="hover:text-dark-900 transition-colors">Pricing</button>
            <button onClick={() => setShowAboutModal(true)} className="hover:text-dark-900 transition-colors">About</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleStart}
            className="text-xs font-bold text-dark-800 hover:text-dark-900 px-4 py-2 bg-ivory-200 hover:bg-ivory-300 rounded-full border border-ivory-400 transition-colors"
          >
            Log in
          </button>
          <button
            onClick={handleStart}
            className="bg-dark-900 hover:bg-black text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-card hover:shadow-lg transition-all"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-6xl font-black text-dark-900 tracking-tight leading-[1.08]">
              Save together.<br />
              Make your <br />
              <span className="text-brand-600">dreams</span> happen.
            </h1>

            <p className="text-sm sm:text-base text-gray-600 max-w-md leading-relaxed">
              Create trusted savings circles with friends, family, or your community. Simple. Transparent. Secure.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleStart}
                className="bg-dark-900 hover:bg-black text-white font-extrabold text-xs px-7 py-3.5 rounded-full shadow-card hover:shadow-lg transition-all flex items-center gap-2"
              >
                <span>Start Saving</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowVideoModal(true)}
                className="bg-[#F0EDE6] hover:bg-ivory-300 border border-ivory-400 text-dark-900 font-bold text-xs px-6 py-3.5 rounded-full transition-colors flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-current text-dark-900" />
                <span>See How It Works</span>
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-4 pt-4 border-t border-ivory-400/80">
              <div className="flex -space-x-2 overflow-hidden">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-ivory-100 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-ivory-100 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-ivory-100 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-ivory-100 object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80" alt="" />
                <span className="flex items-center justify-center h-8 w-8 rounded-full bg-brand-600 text-white font-bold text-[10px]">10K+</span>
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                  <span>4.9/5</span>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 stroke-none" />
                    ))}
                  </div>
                </div>
                <span className="text-[11px] text-gray-500 font-medium">Trusted by 10,000+ users</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Vault & Live Interactive Dashboard Card (Image 2 Match) */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-ivory-400 rounded-3xl p-6 shadow-modal space-y-5">
              {/* Dashboard Preview Header */}
              <div className="flex items-center justify-between border-b border-ivory-400 pb-3">
                <div className="flex items-center gap-2">
                  <img src="/logo.svg" alt="DreamSave" className="h-6 w-auto" />
                  <span className="text-xs font-mono text-gray-500">app.dreamsave.io</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-dark-900">Good morning, Zohab 👋</span>
                </div>
              </div>

              {/* Stats Metrics Row */}
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div className="bg-[#FAF8F5] p-3 rounded-2xl border border-ivory-400">
                  <span className="text-[10px] text-gray-500 block">Total Savings</span>
                  <strong className="text-dark-900 font-black text-xs font-mono">2,450.00 <span className="text-[9px] text-gray-500">USDC</span></strong>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-2xl border border-ivory-400">
                  <span className="text-[10px] text-gray-500 block">Upcoming Contribution</span>
                  <div className="text-xs font-black text-brand-600 font-mono">150.00 <span className="text-[9px]">USDC</span></div>
                  <button
                    onClick={() => setShowPayModal(true)}
                    className="mt-1 bg-dark-900 text-white font-bold text-[10px] px-2 py-0.5 rounded-md hover:bg-black w-full"
                  >
                    Pay Now
                  </button>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-2xl border border-ivory-400">
                  <span className="text-[10px] text-gray-500 block">Active Circles</span>
                  <strong className="text-dark-900 font-black text-xs font-mono">3</strong>
                </div>

                <div className="bg-[#FAF8F5] p-3 rounded-2xl border border-ivory-400">
                  <span className="text-[10px] text-gray-500 block">Completed Circles</span>
                  <strong className="text-dark-900 font-black text-xs font-mono">12</strong>
                </div>
              </div>

              {/* Your Savings Circles List Cards */}
              <div className="space-y-2.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-dark-900">Your Savings Circles</span>
                  <button onClick={() => navigate('/circles')} className="text-brand-700 font-bold hover:underline">View All</button>
                </div>

                {/* Friends Circle */}
                <div
                  onClick={() => navigate('/circle/circle-1')}
                  className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-ivory-400 flex items-center justify-between shadow-soft hover:border-brand-300 cursor-pointer transition-colors"
                >
                  <div>
                    <h4 className="font-extrabold text-xs text-dark-900">Friends Circle</h4>
                    <p className="text-[10px] text-gray-500">Round 4 of 12 • $1,200.00 USDC Pool</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                      Healthy
                    </span>
                    <div className="w-9 h-9 rounded-full bg-brand-600 text-white font-black text-xs flex items-center justify-center font-mono shadow-soft">
                      75%
                    </div>
                  </div>
                </div>

                {/* Family Savings */}
                <div
                  onClick={() => navigate('/circle/circle-2')}
                  className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-ivory-400 flex items-center justify-between shadow-soft hover:border-brand-300 cursor-pointer transition-colors"
                >
                  <div>
                    <h4 className="font-extrabold text-xs text-dark-900">Family Savings</h4>
                    <p className="text-[10px] text-gray-500">Round 2 of 10 • $800.00 USDC Pool</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                      Healthy
                    </span>
                    <div className="w-9 h-9 rounded-full bg-ivory-200 border border-ivory-400 text-dark-900 font-black text-xs flex items-center justify-center font-mono">
                      40%
                    </div>
                  </div>
                </div>

                {/* Bike Fund */}
                <div
                  onClick={() => navigate('/circle/circle-1')}
                  className="bg-[#FAF8F5] p-3.5 rounded-2xl border border-ivory-400 flex items-center justify-between shadow-soft hover:border-brand-300 cursor-pointer transition-colors"
                >
                  <div>
                    <h4 className="font-extrabold text-xs text-dark-900">Bike Fund</h4>
                    <p className="text-[10px] text-gray-500">Round 1 of 5 • $400.00 USDC Pool</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-300">
                      Needs Attention
                    </span>
                    <div className="w-9 h-9 rounded-full bg-ivory-200 border border-ivory-400 text-dark-900 font-black text-xs flex items-center justify-center font-mono">
                      20%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS & My Dreams Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-6 py-16 border-t border-ivory-400">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 4 Steps Grid */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-[11px] font-extrabold text-brand-600 uppercase tracking-widest block mb-1">HOW IT WORKS</span>
              <h2 className="text-3xl font-black text-dark-900 tracking-tight">Saving together is simple</h2>
              <p className="text-xs text-gray-600 mt-1">Four easy steps to reach your goals faster, together.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
                <div className="w-8 h-8 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center font-bold">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-brand-700 font-bold block">01</span>
                <h4 className="font-extrabold text-dark-900 text-sm">Create a Circle</h4>
                <p className="text-gray-600 leading-relaxed text-[11px]">
                  Set up your savings circle in minutes. Choose amount, members, and duration.
                </p>
              </div>

              <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
                <div className="w-8 h-8 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center font-bold">
                  <Send className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-brand-700 font-bold block">02</span>
                <h4 className="font-extrabold text-dark-900 text-sm">Invite Members</h4>
                <p className="text-gray-600 leading-relaxed text-[11px]">
                  Share your link and invite friends or family to join your circle.
                </p>
              </div>

              <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
                <div className="w-8 h-8 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center font-bold">
                  <DollarSign className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-brand-700 font-bold block">03</span>
                <h4 className="font-extrabold text-dark-900 text-sm">Contribute</h4>
                <p className="text-gray-600 leading-relaxed text-[11px]">
                  Everyone contributes USDC on schedule. Track progress in real-time.
                </p>
              </div>

              <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
                <div className="w-8 h-8 bg-brand-100 text-brand-700 rounded-xl flex items-center justify-center font-bold">
                  <Gift className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-brand-700 font-bold block">04</span>
                <h4 className="font-extrabold text-dark-900 text-sm">Get Paid</h4>
                <p className="text-gray-600 leading-relaxed text-[11px]">
                  Smart contracts release payouts automatically on the scheduled date.
                </p>
              </div>
            </div>
          </div>

          {/* Middle My Dreams Card */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-dark-900">My Dreams</h3>
              <button onClick={() => navigate('/dreams')} className="text-xs font-bold text-brand-700 hover:underline">View all</button>
            </div>

            <div className="space-y-3">
              <div className="bg-white border border-ivory-400 p-4 rounded-2xl shadow-soft space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-brand-600" />
                    <span className="font-bold text-dark-900">New Laptop</span>
                  </div>
                  <span className="font-mono text-gray-500 font-bold">$650 <span className="text-[10px] text-gray-400">/ $1,500</span></span>
                </div>
                <div className="w-full bg-ivory-300 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-600 h-full rounded-full w-[43%]"></div>
                </div>
                <div className="text-[10px] text-gray-500 font-bold text-right">43%</div>
              </div>

              <div className="bg-white border border-ivory-400 p-4 rounded-2xl shadow-soft space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Plane className="w-4 h-4 text-blue-600" />
                    <span className="font-bold text-dark-900">Travel Fund</span>
                  </div>
                  <span className="font-mono text-gray-500 font-bold">$1,200 <span className="text-[10px] text-gray-400">/ $3,000</span></span>
                </div>
                <div className="w-full bg-ivory-300 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-600 h-full rounded-full w-[40%]"></div>
                </div>
                <div className="text-[10px] text-gray-500 font-bold text-right">40%</div>
              </div>

              <div className="bg-white border border-ivory-400 p-4 rounded-2xl shadow-soft space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-dark-900">Emergency Fund</span>
                  </div>
                  <span className="font-mono text-gray-500 font-bold">$350 <span className="text-[10px] text-gray-400">/ $1,000</span></span>
                </div>
                <div className="w-full bg-ivory-300 h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-600 h-full rounded-full w-[35%]"></div>
                </div>
                <div className="text-[10px] text-gray-500 font-bold text-right">35%</div>
              </div>
            </div>
          </div>

          {/* Right Mobile Smartphone Device Mockup (Matching Image 2) */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="w-64 bg-dark-900 p-3 rounded-[36px] shadow-modal border-4 border-dark-800 space-y-3">
              {/* Smartphone Notch & Display */}
              <div className="bg-[#FAF8F5] rounded-[28px] p-3 text-dark-900 space-y-3">
                <div className="flex justify-between items-center text-[10px] font-bold text-gray-600 pt-1">
                  <span>9:41</span>
                  <span>Base Testnet</span>
                </div>

                <div>
                  <h5 className="font-extrabold text-xs">Good morning, Zohab 👋</h5>
                </div>

                <div className="bg-white p-3 rounded-2xl border border-ivory-400 space-y-1">
                  <span className="text-[9px] text-gray-500">Total Savings</span>
                  <div className="text-base font-black font-mono">2,450.00 USDC</div>
                  <span className="text-[9px] text-emerald-600 font-bold">↑ 12.5% from last month</span>
                </div>

                <div className="bg-white p-3 rounded-2xl border border-ivory-400 space-y-2">
                  <span className="text-[9px] text-gray-500">Upcoming Contribution</span>
                  <div className="text-xs font-black font-mono">150.00 USDC</div>
                  <button
                    onClick={() => setShowPayModal(true)}
                    className="w-full bg-brand-600 text-white font-bold text-[10px] py-1.5 rounded-xl shadow-card"
                  >
                    Pay Now
                  </button>
                </div>

                {/* Mobile Bottom Navigation Bar */}
                <div className="bg-white border-t border-ivory-400 p-2 rounded-2xl flex items-center justify-around text-[9px] font-bold text-gray-500">
                  <span className="text-brand-600">Home</span>
                  <span>Circles</span>
                  <span className="bg-brand-600 text-white p-1.5 rounded-full">+</span>
                  <span>Dreams</span>
                  <span>Wallet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built for Trust Section */}
      <section id="security" className="max-w-7xl mx-auto px-6 py-16 border-t border-ivory-400 space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-dark-900">Built for trust. Secured by technology.</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
            <span className="font-bold text-dark-900 block text-sm">Transparent</span>
            <p className="text-gray-600 leading-relaxed text-[11px]">All contributions and payouts are recorded on-chain.</p>
          </div>

          <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
            <span className="font-bold text-dark-900 block text-sm">Secure</span>
            <p className="text-gray-600 leading-relaxed text-[11px]">Smart contracts handle everything. No manual intervention.</p>
          </div>

          <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
            <span className="font-bold text-dark-900 block text-sm">Automated</span>
            <p className="text-gray-600 leading-relaxed text-[11px]">Payments are released automatically on the circle schedule.</p>
          </div>

          <div className="bg-white border border-ivory-400 p-5 rounded-2xl space-y-2 shadow-soft">
            <span className="font-bold text-dark-900 block text-sm">Verifiable</span>
            <p className="text-gray-600 leading-relaxed text-[11px]">Every transaction is verifiable on Base Sepolia and Arc Testnet explorers.</p>
          </div>
        </div>

        {/* Built on BASE + Arc Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Base Sepolia */}
          <div className="bg-white border border-ivory-400 rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-soft">
            <div>
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Built on</span>
              <div className="text-xl font-black text-dark-900 flex items-center gap-2 mt-0.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#0052FF]"></span>
                BASE SEPOLIA
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Base is the #1 Ethereum Layer 2, incubated by Coinbase — fast, secure, and low-cost.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://sepolia.basescan.org" target="_blank" rel="noopener noreferrer"
                className="bg-[#FAF8F5] border border-ivory-400 text-dark-900 font-bold text-xs px-3.5 py-2 rounded-xl hover:bg-ivory-200 transition-colors flex items-center gap-1">
                Explorer <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://docs.base.org/get-started/base" target="_blank" rel="noopener noreferrer"
                className="bg-[#FAF8F5] border border-ivory-400 text-dark-900 font-bold text-xs px-3.5 py-2 rounded-xl hover:bg-ivory-200 transition-colors flex items-center gap-1">
                Docs <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Arc Testnet */}
          <div className="bg-white border border-ivory-400 rounded-3xl p-6 flex flex-col justify-between gap-4 shadow-soft">
            <div>
              <span className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Also Built on</span>
              <div className="text-xl font-black text-dark-900 flex items-center gap-2 mt-0.5">
                <span className="w-3.5 h-3.5 rounded-full bg-[#3E74BB]"></span>
                ARC TESTNET
              </div>
              <p className="text-xs text-gray-600 mt-1">
                Arc Network provides onchain finance with stablecoins — EVM-compatible with Circle USDC.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a href="https://testnet.arcscan.app" target="_blank" rel="noopener noreferrer"
                className="bg-[#FAF8F5] border border-ivory-400 text-dark-900 font-bold text-xs px-3.5 py-2 rounded-xl hover:bg-ivory-200 transition-colors flex items-center gap-1">
                ArcScan <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://docs.arc.io" target="_blank" rel="noopener noreferrer"
                className="bg-[#FAF8F5] border border-ivory-400 text-dark-900 font-bold text-xs px-3.5 py-2 rounded-xl hover:bg-ivory-200 transition-colors flex items-center gap-1">
                Docs <ExternalLink className="w-3 h-3" />
              </a>
              <a href="https://faucet.circle.com" target="_blank" rel="noopener noreferrer"
                className="bg-[#FAF8F5] border border-ivory-400 text-dark-900 font-bold text-xs px-3.5 py-2 rounded-xl hover:bg-ivory-200 transition-colors flex items-center gap-1">
                Faucet <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer CTA Banner matching Image 2 */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-[#0C0C0E] text-white rounded-3xl p-8 sm:p-12 space-y-6 relative overflow-hidden">
          <div className="max-w-xl space-y-4 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Ready to start your savings journey?
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
              Join thousands of people who are saving together and achieving their dreams with DreamSave.
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate('/create-circle')}
                className="bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-8 py-4 rounded-full shadow-card transition-all flex items-center gap-2"
              >
                <span>Create Your First Circle</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Footer */}
      <footer className="border-t border-ivory-400 py-8 px-6 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="DreamSave" className="h-6 w-auto" />
            <span>— SAVE TOGETHER. REACH YOUR DREAMS.</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium">
            <span>© 2026 DreamSave Inc.</span>
            <span>•</span>
            <span className="font-mono">Base Sepolia Testnet</span>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <AboutModal isOpen={showAboutModal} onClose={() => setShowAboutModal(false)} />
      <SecurityModal isOpen={showSecurityModal} onClose={() => setShowSecurityModal(false)} />
      <PricingModal isOpen={showPricingModal} onClose={() => setShowPricingModal(false)} />
      <VideoDemoModal isOpen={showVideoModal} onClose={() => setShowVideoModal(false)} />
      {sampleCircle && (
        <TrustConfirmationModal
          isOpen={showPayModal}
          onClose={() => setShowPayModal(false)}
          circle={sampleCircle}
        />
      )}
    </div>
  );
};
