import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Trophy, Users, Shield, ArrowRight, Sparkles, Star, AlertTriangle } from 'lucide-react';
import { MOCK_CONTESTS } from '../mockData';

export default function ContestsTab() {
  const [registered, setRegistered] = useState<Record<string, boolean>>({});

  const handleRegister = (id: string) => {
    setRegistered(prev => ({ ...prev, [id]: true }));
  };

  return (
    <div id="contests-tab-panel" className="space-y-6">
      
      {/* Header */}
      <div>
        <h3 className="text-xl font-display font-extrabold text-slate-900 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-indigo-500" />
          <span>Placement Competitions & Sprints</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Compete in synchronized online code battles, test boundaries under strict timeout conditions, and catch recruitment eyes.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Contests section */}
        <div className="lg:col-span-2 space-y-4">
          
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">Current Scheduled Matches</h4>
          
          <div className="space-y-4">
            {MOCK_CONTESTS.map((contest) => {
              const imgUrl = contest.id === 'c_weekly' 
                ? 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&q=80&w=600'
                : 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=600';

              const isRegistered = !!registered[contest.id];

              return (
                <div 
                  key={contest.id}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-xs flex flex-col sm:flex-row hover:shadow-md transition-all border-l-4 border-l-indigo-600"
                >
                  
                  {/* Visual Left Accent */}
                  <div className="w-full sm:w-44 h-32 sm:h-auto overflow-hidden relative shrink-0">
                    <img 
                      src={imgUrl} 
                      alt={contest.title}
                      className="w-full h-full object-cover grayscale-sm opacity-90" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white">
                      <span className="text-[9px] bg-indigo-600 px-2 py-0.5 rounded-sm font-bold uppercase tracking-wider font-mono">
                        {contest.duration}
                      </span>
                    </div>
                  </div>

                  {/* Core details */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    
                    <div className="space-y-1">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-display font-extrabold text-slate-900 text-sm sm:text-base leading-tight">
                          {contest.title}
                        </h4>
                        <span className="text-xs font-mono font-bold text-slate-400">🔥 +{contest.xpReward} XP Gifted</span>
                      </div>
                      <p className="text-xs text-slate-500 font-normal">
                        Synchronized placement testing. Compete under active time limitations against 12,000 top CSE peers.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-50">
                      
                      <div className="flex gap-4 text-[11px] font-mono font-semibold text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-slate-400" />
                          <span>{contest.date}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="h-3.5 w-3.5 text-slate-400" />
                          <span>{(contest.registrants + (isRegistered ? 1 : 0)).toLocaleString()} registered</span>
                        </span>
                      </div>

                      <button
                        id={`btn-register-contest-${contest.id}`}
                        onClick={() => handleRegister(contest.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                          isRegistered
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-indigo-600 hover:bg-slate-950 text-white'
                        }`}
                      >
                        <span>{isRegistered ? '✓ Registered' : 'Register Contest'}</span>
                        {!isRegistered && <ArrowRight className="h-3 w-3" />}
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Sidebar constraints */}
        <div className="space-y-6">
          
          {/* Rules and Honor Codes */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
            
            <div className="flex items-center gap-2 pb-3 border-b border-slate-50">
              <Shield className="h-5 w-5 text-indigo-500" />
              <h4 className="font-display font-extrabold text-sm text-slate-950">Honor Shield</h4>
            </div>

            <div className="space-y-3.5">
              <p className="text-xs text-slate-500 leading-relaxed font-normal">
                CodePath maintains strict anti-plagiarism validations checking compilation structures, space indicators, and AST syntax.
              </p>

              <div className="space-y-2.5">
                <div className="flex items-start gap-2.5 text-xs text-slate-650">
                  <AlertTriangle className="h-4.5 w-4.5 text-amber-500 shrink-0" />
                  <span>No second-browser instances or screen overlays permitted during live tests.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-650">
                  <Star className="h-4.5 w-4.5 text-indigo-500 shrink-0" />
                  <span>Verified top 3 scoring students secure automatic referrals to partner recruiting companies.</span>
                </div>
              </div>
            </div>

          </div>

          {/* Promotion bonus */}
          <div className="p-5 bg-gradient-to-tr from-indigo-950 via-slate-900 to-indigo-950 rounded-2xl border border-slate-800 text-white space-y-3 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-cyan-400/10 to-transparent rounded-bl-full pointer-events-none" />
            <h5 className="font-semibold text-xs text-indigo-400 font-mono">CODEPATH SUPREME</h5>
            <p className="font-display font-bold text-sm tracking-tight leading-snug">
              Unlock cumulative bonus points by consistently entering consecutive Weekly Battles.
            </p>
            <p className="text-[10px] text-slate-400">Join contest pipelines to earn massive achievement levels.</p>
          </div>

        </div>

      </div>

    </div>
  );
}
