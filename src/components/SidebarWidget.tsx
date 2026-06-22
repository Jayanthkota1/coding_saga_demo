import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, 
  Trophy, 
  Zap, 
  Flame, 
  Layers, 
  Binary, 
  Sparkles, 
  Award, 
  Quote, 
  Calendar, 
  Target, 
  ArrowRight,
  Clock,
  Coins
} from 'lucide-react';
import { 
  USER_PROFILE, 
  MOCK_ACHIEVEMENTS, 
  MOCK_CONTESTS, 
  STATIC_MOTIVATIONAL_QUOTES 
} from '../mockData';

export default function SidebarWidget() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [acceptedChallenge, setAcceptedChallenge] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 12 });

  // Rotate motivational quotes slowly
  useEffect(() => {
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % STATIC_MOTIVATIONAL_QUOTES.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  // Simple simulated countdown ticking
  useEffect(() => {
    const clock = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(clock);
  }, []);

  // Badge dynamic icon helper
  const renderBadgeIcon = (name: string, color: string) => {
    switch(name) {
      case 'Trophy': return <Trophy className={`h-5 w-5 text-white`} />;
      case 'Flame': return <Flame className={`h-5 w-5 text-white`} />;
      case 'Zap': return <Zap className={`h-5 w-5 text-white`} />;
      case 'Layers': return <Layers className={`h-5 w-5 text-white`} />;
      case 'Binary': return <Binary className={`h-5 w-5 text-white`} />;
      default: return <Award className={`h-5 w-5 text-white`} />;
    }
  };

  return (
    <div id="right-sidebar-widgets" className="space-y-6">

      {/* TODAY'S GOAL WIDGET */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-50">
          <div className="flex items-center gap-2">
            <Target className="h-4.5 w-4.5 text-indigo-500" />
            <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900">Today's Goals</h4>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">1/2 Done</span>
        </div>

        {/* Circular Progress & Info */}
        <div className="flex items-center gap-4">
          
          {/* Svg Radial Progress Circle */}
          <div className="relative h-16 w-16 flex items-center justify-center shrink-0">
            <svg className="h-16 w-16 transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="#EEF2F6"
                strokeWidth="6"
                fill="transparent"
              />
              <motion.circle
                cx="32"
                cy="32"
                r="26"
                stroke="url(#indigoPurpleGrad)"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 26}
                initial={{ strokeDashoffset: 2 * Math.PI * 26 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 26 * (1 - 1/2) }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="indigoPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute text-xs sm:text-xs font-extrabold text-indigo-950">50%</span>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold text-slate-800 leading-normal">Complete 2 problems</p>
            <p className="text-[10px] text-slate-500 leading-none">Complete 1 more solved problem to continue streak multiplication factors.</p>
          </div>

        </div>

        {/* Upcoming Reward Card */}
        <div className="p-3 bg-gradient-to-tr from-indigo-50/50 via-purple-50/30 to-slate-50 rounded-xl border border-indigo-100/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-amber-500 animate-pulse" />
            <div>
              <p className="text-[9px] text-slate-400 uppercase font-mono tracking-wider">UPCOMING BONUS</p>
              <p className="text-xs font-bold text-slate-800">+100 XP Milestone bundle</p>
            </div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 text-indigo-400" />
        </div>
      </div>

      {/* DAILY CHALLENGE COUNTDOWN CARD */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50/30 rounded-2xl border border-indigo-100/40 p-5 shadow-xs space-y-4">
        
        <div className="flex items-center justify-between pb-2">
          <span className="text-[9px] bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-md font-extrabold uppercase font-mono tracking-wider">
            Daily Challenge
          </span>
          
          {/* Ticking timer representation */}
          <div className="flex items-center gap-1 text-[10px] text-slate-500 font-bold font-mono">
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            <span>
              {String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="space-y-1">
          <h4 className="font-display font-extrabold text-slate-900 text-sm leading-tight">
            Binary Search Master
          </h4>
          <p className="text-slate-600 text-xs leading-normal">
            Explain or code binary boundary cases under O(log N) constraints.
          </p>
        </div>

        {/* Rewards */}
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5 text-xs text-indigo-700 font-extrabold font-mono">
            <Zap className="h-4 w-4 text-indigo-500" />
            <span>+150 XP</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-cyan-700 font-extrabold font-mono">
            <Coins className="h-4 w-4 text-cyan-500" />
            <span>+20 Coins</span>
          </div>
        </div>

        {/* Action button */}
        <button
          id="btn-accept-daily-challenge"
          disabled={acceptedChallenge}
          onClick={() => setAcceptedChallenge(true)}
          className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs shrink-0 cursor-pointer ${
            acceptedChallenge
              ? 'bg-emerald-100 text-emerald-800 font-extrabold cursor-default border border-emerald-200'
              : 'bg-indigo-600 hover:bg-slate-950 text-white hover:shadow-indigo-200'
          }`}
        >
          {acceptedChallenge ? '✓ Challenge Accepted' : 'Accept Challenge'}
        </button>

      </div>

      {/* ACHIEVEMENTS GRID */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-50">
          <div className="flex items-center gap-2">
            <Award className="h-4.5 w-4.5 text-indigo-500" />
            <span className="font-display font-bold text-xs sm:text-sm text-slate-900">My Achievements</span>
          </div>
          <span className="text-[10px] text-indigo-600 font-bold hover:underline cursor-pointer">All (5)</span>
        </div>

        <div className="grid grid-cols-5 gap-2 pt-1">
          {MOCK_ACHIEVEMENTS.map((ach) => {
            const isLocked = ach.name === 'Binary Search Expert';
            return (
              <div key={ach.id} className="relative group">
                <motion.div
                  whileHover={{ scale: 1.15, rotate: 4 }}
                  className={`h-11 w-11 rounded-full bg-gradient-to-br ${ach.color} flex items-center justify-center shadow-md relative cursor-pointer ${
                    isLocked ? 'opacity-40 grayscale-xs' : ''
                  }`}
                >
                  {renderBadgeIcon(ach.badge, ach.color)}
                </motion.div>

                {/* Micro tooltip popup on hover */}
                <span className="absolute bottom-13 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-semibold p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-30 shadow-md">
                  <span className="font-bold block text-indigo-400">{ach.name}</span>
                  <span>{isLocked ? '🔒 Locked' : `Earned (+${ach.xpValue} XP)`}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* UPCOMING CONTESTS EVENT WIDGET */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-50">
          <div className="flex items-center gap-2">
            <Calendar className="h-4.5 w-4.5 text-indigo-500" />
            <h4 className="font-display font-bold text-xs sm:text-sm text-slate-900 font-semibold">Upcoming Contests</h4>
          </div>
        </div>

        <div className="space-y-3">
          {MOCK_CONTESTS.map((contest) => (
            <div key={contest.id} className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-2">
              <div className="flex justify-between items-start gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-800">{contest.title}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{contest.date} • {contest.duration}</p>
                </div>
                <span className="text-[10px] bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded-md font-bold text-indigo-600 font-mono">
                  {contest.registrants.toLocaleString()} Joined
                </span>
              </div>
              
              <div className="flex justify-between items-center pt-2 border-t border-slate-150/60 mt-2 text-[10px]">
                <span className="text-slate-500 font-bold font-mono">+{contest.xpReward} XP Bundle</span>
                <button className="text-indigo-600 font-bold hover:underline cursor-pointer">Register Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MOTIVATIONAL QUOTE CONTAINER */}
      <div className="bg-slate-50 border border-slate-150 rounded-2xl p-4 shadow-3xs relative overflow-hidden">
        <div className="absolute -top-1 right-2 opacity-5">
          <Quote className="h-16 w-16" />
        </div>
        
        <div className="flex items-start gap-2 relative z-10">
          <Quote className="h-4.5 w-4.5 text-indigo-400 shrink-0 mt-0.5" />
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="text-xs text-slate-600 italic leading-relaxed"
            >
              {STATIC_MOTIVATIONAL_QUOTES[quoteIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

    </div>
  );
}
