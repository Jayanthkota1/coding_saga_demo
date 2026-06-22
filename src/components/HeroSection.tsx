import React from 'react';
import { motion } from 'motion/react';
import { 
  Trophy, 
  Flame, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  Brain,
  Hourglass,
  GraduationCap
} from 'lucide-react';
import { USER_PROFILE, CONTINUE_LEARNING_DATA } from '../mockData';

interface HeroSectionProps {
  onContinue: () => void;
}

export default function HeroSection({ onContinue }: HeroSectionProps) {
  return (
    <div id="hero-welcome-section" className="space-y-6 relative">
      
      {/* Decorative Gradient Blobs representing Stripe + Linear aesthetic */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-indigo-200/40 rounded-full filter blur-3xl opacity-30 animate-blob-1 -z-10 pointer-events-none" />
      <div className="absolute bottom-4 -right-10 w-80 h-80 bg-cyan-200/40 rounded-full filter blur-3xl opacity-30 animate-blob-2 -z-10 pointer-events-none" />

      {/* Hero Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-linear-to-r from-indigo-950 via-slate-900 to-indigo-950 rounded-2xl text-white shadow-xl overflow-hidden relative border border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(124,58,237,0.15),transparent_60%)] pointer-events-none" />
        
        <div className="space-y-2 z-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-indigo-500/10 text-indigo-300 rounded-full text-xs font-semibold border border-indigo-400/20">
            <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
            <span>Placement Campaign 2026</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight leading-none">
            Welcome back, <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-indigo-200 bg-clip-text text-transparent">{USER_PROFILE.name} 👋</span>
          </h1>
          <p className="text-slate-300 text-sm font-medium">
            Continue your placement journey. PES University campus hiring drives resume in 12 days.
          </p>
        </div>

        {/* Level badge */}
        <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md p-4 rounded-xl border border-white/10 shrink-0 z-10 self-start md:self-center">
          <div className="h-12 w-12 bg-gradient-to-tr from-indigo-500 via-purple-500 to-cyan-400 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-inner">
            {USER_PROFILE.level}
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold font-mono">Current Tier</div>
            <div className="text-sm font-bold text-white flex items-center gap-1">
              <span>Code Master</span>
              <Sparkles className="h-3.5 w-3.5 text-yellow-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Statistical Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Statistics Card 1: Placement Readiness */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.15 } }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-indigo-500/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Placement Readiness</span>
              <div className="text-3xl font-display font-extrabold text-slate-950 flex items-baseline gap-1">
                <span>{USER_PROFILE.readinessRate}%</span>
                <span className="text-xs text-emerald-500 font-semibold flex items-center gap-0.5">
                  <TrendingUp className="h-3 w-3" />
                  +2.4%
                </span>
              </div>
            </div>
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600 transition-colors duration-200 group-hover:bg-indigo-600 group-hover:text-white">
              <Trophy className="h-5 w-5" />
            </div>
          </div>
          
          {/* Subtle micro-progress line */}
          <div className="mt-4 w-full bg-slate-100 h-1 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${USER_PROFILE.readinessRate}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="bg-indigo-500 h-1 rounded-full" 
            />
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Passed mock code assessments & recruiter checks.</p>
        </motion.div>

        {/* Statistics Card 2: Problems Solved */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.15 } }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Problems Solved</span>
              <div className="text-3xl font-display font-extrabold text-slate-950">
                {USER_PROFILE.solvedCount}
              </div>
            </div>
            <div className="p-2 bg-cyan-50 rounded-lg text-cyan-600 transition-colors duration-200 group-hover:bg-cyan-500 group-hover:text-white">
              <Brain className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex gap-1 items-center">
            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-sm">70 Easy</span>
            <span className="text-[10px] font-mono text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded-sm">48 Medium</span>
            <span className="text-[10px] font-mono text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-sm">8 Hard</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">In top 8% of all candidates globally.</p>
        </motion.div>

        {/* Statistics Card 3: Current Streak */}
        <motion.div 
          whileHover={{ y: -4, transition: { duration: 0.15 } }}
          className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all duration-300 cursor-pointer relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-amber-500/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Current Streak</span>
              <div className="text-3xl font-display font-extrabold text-slate-950 flex items-center gap-1.5">
                <span>{USER_PROFILE.streak} Days</span>
                <span className="text-amber-500">🔥</span>
              </div>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg text-amber-600 transition-colors duration-200 group-hover:bg-amber-500 group-hover:text-white">
              <Flame className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1">
            {[...Array(7)].map((_, i) => (
              <div 
                key={i} 
                className={`h-2 flex-1 rounded-xs ${
                  i < 6 
                    ? 'bg-gradient-to-tr from-amber-400 to-orange-500' 
                    : 'bg-slate-200'
                }`} 
              />
            ))}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Daily reward multiplier active (+20% XP).</p>
        </motion.div>
      </div>

      {/* Continue Learning Featured Card */}
      <motion.div 
        whileHover={{ y: -2 }}
        className="bg-gradient-to-r from-indigo-50 via-white to-purple-50/40 p-6 rounded-2xl border border-indigo-100/50 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/3 w-32 h-32 bg-indigo-500/5 rounded-full filter blur-xl pointer-events-none" />
        
        <div className="space-y-3 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md font-semibold tracking-wide uppercase">
              Current Topic
            </span>
            <span className="text-slate-400 text-xs font-semibold">•</span>
            <span className="text-slate-500 text-xs font-semibold flex items-center gap-1">
              <Hourglass className="h-3 w-3 text-indigo-400" />
              Est. {CONTINUE_LEARNING_DATA.estMin} mins remaining
            </span>
          </div>
          
          <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight leading-none">
            {CONTINUE_LEARNING_DATA.topic}
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            Next Problem: <span className="text-indigo-600 font-semibold font-mono">{CONTINUE_LEARNING_DATA.subTopic}</span>
          </p>

          <div className="space-y-1.5 max-w-md">
            <div className="flex justify-between items-center text-xs text-slate-500 font-semibold">
              <span>Overall Section Progress</span>
              <span>{CONTINUE_LEARNING_DATA.progress}%</span>
            </div>
            <div className="w-full bg-slate-150 h-2 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${CONTINUE_LEARNING_DATA.progress}%` }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full" 
              />
            </div>
          </div>
        </div>

        <button 
          id="btn-continue-learning-active"
          onClick={onContinue}
          className="w-full md:w-auto px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-xs sm:text-sm shadow-md shadow-indigo-100 hover:shadow-indigo-300 hover:from-indigo-700 hover:to-purple-750 transform active:scale-98 transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <span>Continue Learning</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </motion.div>

    </div>
  );
}
