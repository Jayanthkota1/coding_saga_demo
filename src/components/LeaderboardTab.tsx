import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Trophy, Award, Search, Sparkles, Flame, UserPlus, Shield, ChevronUp } from 'lucide-react';
import { MOCK_LEADERBOARD } from '../mockData';

export default function LeaderboardTab() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSegment, setActiveSegment] = useState<'PES' | 'All'>('All');

  const filteredLeaderboard = MOCK_LEADERBOARD.filter((student) => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.school.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeSegment === 'PES') {
      return matchesSearch && student.school.includes('PES');
    }
    return matchesSearch;
  });

  return (
    <div id="leaderboard-full-panel" className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-display font-extrabold text-slate-900 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-indigo-500 animate-bounce" />
            <span>Placement Placement Leaderboard</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Stay consistent, earn bonus XP multiplication tags, and boost your campus ranking visibility.
          </p>
        </div>

        {/* Division state segmented options */}
        <div className="flex gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-100 self-start sm:self-center">
          <button 
            onClick={() => setActiveSegment('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${activeSegment === 'All' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            All Colleges
          </button>
          <button 
            onClick={() => setActiveSegment('PES')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${activeSegment === 'PES' ? 'bg-white text-indigo-600 shadow-2xs' : 'text-slate-600 hover:text-slate-900'}`}
          >
            My College
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2-columns: Leaderboard details */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
          
          {/* Quick Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search participants by name, university..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-150 focus:outline-none focus:ring-1 focus:ring-indigo-400 focus:bg-white transition-all shadow-3xs"
            />
            <Search className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
          </div>

          {/* Ranks Stack */}
          <div className="space-y-2">
            {filteredLeaderboard.map((student) => {
              const isFirst = student.rank === 1;
              const isSecond = student.rank === 2;
              const isUser = student.isCurrentUser;

              let rankStyle = 'bg-slate-50 text-slate-500 border-slate-200';
              if (isFirst) rankStyle = 'bg-amber-100 text-amber-700 border-amber-200';
              if (isSecond) rankStyle = 'bg-slate-100 text-slate-600 border-slate-200';
              if (isUser) rankStyle = 'bg-indigo-600 text-white border-indigo-600';

              return (
                <motion.div
                  layout
                  key={student.rank}
                  className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${
                    isUser 
                      ? 'bg-gradient-to-r from-indigo-50 to-purple-50/50 border-indigo-200 outline-none' 
                      : 'bg-white border-slate-150 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    
                    {/* Rank Badge */}
                    <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-bold font-mono text-xs border ${rankStyle}`}>
                      {student.rank}
                    </div>

                    {/* Avatar with relative online point */}
                    <div className="relative">
                      <img 
                        src={student.avatar} 
                        alt={student.name}
                        className="h-9 w-9 rounded-full border border-slate-150 object-cover" 
                      />
                      {isFirst && <Award className="absolute -top-1.5 -right-1.5 h-4 w-4 text-amber-500 fill-amber-300" />}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs sm:text-sm text-slate-800">{student.name}</span>
                        {isUser && (
                          <span className="text-[9px] bg-indigo-100 text-indigo-700 font-extrabold px-1.5 py-0.5 rounded-full font-mono uppercase">
                            You
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium font-mono">{student.school}</span>
                    </div>

                  </div>

                  {/* XP Reward score display */}
                  <div className="text-right space-y-0.5">
                    <span className="text-xs sm:text-sm font-extrabold text-slate-900 font-mono">
                      {student.xp.toLocaleString()} XP
                    </span>
                    <div className="flex items-center justify-end gap-0.5 text-[9px] text-emerald-600 font-bold">
                      <ChevronUp className="h-3 w-3" />
                      <span>+140 Today</span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Right 1-column sidebar: Interactive tier breakdown */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-50">
            <Shield className="h-5 w-5 text-indigo-500" />
            <h4 className="font-display font-extrabold text-sm text-slate-900">Rankings & Tiers</h4>
          </div>

          <div className="space-y-3.5">
            <p className="text-xs text-slate-500 leading-normal">
              Earn XP ratios by submitting correct solutions, coding consistently, and joining scheduled live matches.
            </p>

            <div className="space-y-2">
              <div className="flex justify-between items-center bg-amber-50/50 p-2.5 rounded-lg border border-amber-100/50">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span className="text-xs font-bold text-amber-900">Legendary Board</span>
                </div>
                <span className="text-[10px] text-amber-700 font-semibold font-mono">Top 2%</span>
              </div>

              <div className="flex justify-between items-center bg-indigo-50/50 p-2.5 rounded-lg border border-indigo-100/50">
                <div className="flex items-center gap-2">
                  <Flame className="h-4 w-4 text-indigo-500" />
                  <span className="text-xs font-bold text-indigo-900">Grandmaster Panel</span>
                </div>
                <span className="text-[10px] text-indigo-700 font-semibold font-mono">Top 10%</span>
              </div>

              <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded-lg border border-slate-150">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-slate-400" />
                  <span className="text-xs font-medium text-slate-700">Apprentice Bracket</span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">Remaining</span>
              </div>
            </div>

            <div className="p-4 bg-violet-950 text-white rounded-xl space-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,rgba(6,182,212,0.15),transparent_70%)] pointer-events-none" />
              <p className="text-[10px] text-indigo-250 font-bold uppercase tracking-wider font-mono">My Global Tier Reward</p>
              <p className="text-xs font-semibold leading-relaxed">
                Stay in Top 10% to get your CodePath certification dispatched directly to partner recruiters.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
