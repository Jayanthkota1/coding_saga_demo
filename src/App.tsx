import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Sparkles, 
  Flame, 
  Coins, 
  LogOut, 
  Settings, 
  ArrowRight,
  BookOpen,
  Users,
  Timer,
  AlertCircle,
  BellRing,
  X,
  Map,
  Code,
  Briefcase,
  HelpCircle,
  Star,
  ChevronRight,
  Target
} from 'lucide-react';

// Subcomponents import
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Roadmap from './components/Roadmap';
import PracticeSection from './components/PracticePractice';
import FeaturedConcept from './components/FeaturedConcept';
import InterviewPrepTab from './components/InterviewPrepTab';
import LeaderboardTab from './components/LeaderboardTab';
import AIMentorTab from './components/AIMentorTab';
import ContestsTab from './components/ContestsTab';
import SidebarWidget from './components/SidebarWidget';
import Footer from './components/Footer';

// Type references
import { USER_PROFILE } from './mockData';

// Custom Section Header component
interface SectionHeaderProps {
  num: string;
  title: string;
  description: string;
  badgeBg: string;
  badgeText: string;
}

function SectionHeader({ num, title, description, badgeBg, badgeText }: SectionHeaderProps) {
  return (
    <div id={`section-header-${num}`} className="mb-6 pb-4 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${badgeBg} ${badgeText}`}>
            SECTION {num}
          </span>
          <span className="text-[10px] text-slate-400 font-mono font-semibold">CodePath Platform Suite</span>
        </div>
        <h3 className="text-xl font-display font-extrabold text-slate-900 tracking-tight">{title}</h3>
        <p className="text-xs text-slate-500 mt-0.5">{description}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [xpPoints, setXpPoints] = useState(USER_PROFILE.xpCurrent);
  const [coinCount, setCoinCount] = useState(USER_PROFILE.coins);
  const [userLevel, setUserLevel] = useState(USER_PROFILE.level);
  const [xpNotification, setXpNotification] = useState<{ text: string; xp: number } | null>(null);

  // Simulated activity logging timeline items (synced with solve events!)
  const [timelineActivities, setTimelineActivities] = useState([
    { id: '1', title: 'Two Sum Successfully Completed', detail: 'Complexity verified O(N) linear scan', time: '2 hours ago', icon: 'Check' },
    { id: '2', title: 'Unlocked Sliding Window Path', detail: 'Completed Search Foundation metrics', time: 'Yesterday', icon: 'Unlock' },
    { id: '3', title: 'Weekly Contest Registration', detail: 'Matches start Saturday at 8 PM', time: '3 days ago', icon: 'Calendar' }
  ]);

  // Handle problem solved micro-gamification!
  const handleProblemSolved = (xpReward: number) => {
    // Show top-right elegant toast allocation
    setXpNotification({ text: 'Solution Accepted! Code optimized efficiently.', xp: xpReward });
    
    setXpPoints(prev => {
      const updatedXp = prev + xpReward;
      const threshold = USER_PROFILE.xpRequired;
      if (updatedXp >= threshold) {
        setUserLevel(lvl => lvl + 1);
        return updatedXp - threshold;
      }
      return updatedXp;
    });

    setCoinCount(prev => prev + 20);

    // Append to timeline list
    setTimelineActivities(prev => [
      {
        id: String(Date.now()),
        title: 'Problem Solved: Practice Deck Code Verified!',
        detail: `Earned +${xpReward} XP and +20 coins. Boundary cases passed.`,
        time: 'Just now',
        icon: 'Sparkle'
      },
      ...prev
    ]);

    setTimeout(() => {
      setXpNotification(null);
    }, 4500);
  };

  return (
    <div id="app-container" className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans flex flex-col justify-between selection:bg-indigo-505 selection:text-white">
      
      {/* Global Campus Announcement banner */}
      <div id="campus-alert-banner" className="bg-gradient-to-r from-indigo-600 via-[#7C3AED] to-[#06B6D4] text-white text-[11px] font-bold py-2 px-4 flex items-center justify-center gap-2 relative z-55 shadow-xs">
        <Sparkles className="h-3.5 w-3.5 animate-spin text-yellow-300" />
        <span className="text-center">
          🔥 SPECIAL OFFER: PES University Placement Mock Assessment starts next week. Complete DSA Roadmaps to earn auto-referrals!
        </span>
      </div>

      {/* Dynamic XP Notifications Toast */}
      <AnimatePresence>
        {xpNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-18 right-4 sm:right-8 z-55 max-w-sm w-[90%] bg-slate-900 border border-slate-800 text-white p-4 rounded-xl shadow-2xl flex items-start gap-3"
          >
            <div className="h-9 w-9 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
              <Trophy className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-1">
              <h5 className="font-display font-bold text-xs sm:text-sm text-emerald-400">Success! Vetting Verified</h5>
              <p className="text-[11px] text-slate-350">{xpNotification.text}</p>
              <div className="flex items-center gap-3 pt-1 text-[10px] font-mono font-bold text-indigo-300">
                <span>+{xpNotification.xp} XP Granted</span>
                <span>+20 Gold Coins</span>
              </div>
            </div>
            <button 
              onClick={() => setXpNotification(null)}
              className="p-1 hover:bg-slate-800 rounded-lg text-slate-500 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header element */}
      <header className="w-full shrink-0">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      </header>

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <AnimatePresence mode="wait">
          
          {/* TAB 1: DISTINCT HOME PAGE VIEW */}
          {activeTab === 'home' && (
            <motion.div
              key="home-screen"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              <div className="lg:col-span-2 space-y-6">
                
                {/* Greeting Hero and Stats */}
                <HeroSection onContinue={() => setActiveTab('roadmaps')} />

                {/* Concept of the Day Card */}
                <div id="homepage-featured-concept" className="rounded-2xl border border-slate-100 overflow-hidden shadow-xs">
                  <div className="bg-indigo-600 px-4 py-2 text-white text-[11px] font-bold tracking-wider font-mono flex items-center gap-1.5">
                    <Star className="h-3.5 w-3.5 animate-spin" />
                    <span>DAILY HANDPICKED RECOMMENDATION</span>
                  </div>
                  <FeaturedConcept />
                </div>

                {/* Quick Dashboard Entry points */}
                <div id="dashboard-navigator-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div 
                    onClick={() => setActiveTab('roadmaps')}
                    className="p-5 bg-gradient-to-tr from-white to-teal-50/20 border border-slate-100 rounded-2xl hover:border-teal-200 transition-all cursor-pointer group"
                  >
                    <div className="h-10 w-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                      <Map className="h-5 w-5" />
                    </div>
                    <h4 className="font-display font-extrabold text-slate-900 text-sm flex items-center gap-1">
                      <span>DSA Study Roadmaps</span>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Follow structured checkpoints from Zero to Recursion & Graphs.
                    </p>
                  </div>

                  <div 
                    onClick={() => setActiveTab('practice')}
                    className="p-5 bg-gradient-to-tr from-white to-indigo-50/20 border border-slate-100 rounded-2xl hover:border-indigo-200 transition-all cursor-pointer group"
                  >
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 transition-transform group-hover:scale-105">
                      <Code className="h-5 w-5" />
                    </div>
                    <h4 className="font-display font-extrabold text-slate-900 text-sm flex items-center gap-1">
                      <span>Interactive Coding Practice</span>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Vibe with real compilations, tests, and double-pointer exercises.
                    </p>
                  </div>
                </div>

              </div>

              {/* Home Page Right Column */}
              <div className="lg:col-span-1 space-y-6">
                
                <SidebarWidget />

                {/* Interactive Placement Prep Checklist */}
                <div id="homepage-checklist" className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-50">
                    <Target className="h-4.5 w-4.5 text-indigo-600" />
                    <h4 className="font-display font-bold text-slate-900 text-sm">Placement Prep Tracker</h4>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="h-4 w-4 text-indigo-600 border-slate-205 rounded-sm focus:ring-indigo-500 cursor-pointer" />
                      <span className="text-xs font-semibold text-slate-650 line-through">Complete profile setup</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="h-4 w-4 text-indigo-600 border-slate-205 rounded-sm focus:ring-indigo-500 cursor-pointer" />
                      <span className="text-xs font-semibold text-slate-650">Solve Sliding Window exercises</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="h-4 w-4 text-indigo-600 border-slate-205 rounded-sm focus:ring-indigo-500 cursor-pointer" />
                      <span className="text-xs font-semibold text-slate-650">Consult AI on binary tree reversals</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <input type="checkbox" className="h-4 w-4 text-indigo-600 border-slate-205 rounded-sm focus:ring-indigo-500 cursor-pointer" />
                      <span className="text-xs font-semibold text-slate-650">Register for Mock Placement Contest</span>
                    </div>
                  </div>
                </div>

                {/* Recent Activities Timeline */}
                <div id="recent-activity-timeline" className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-150">
                    <h4 className="font-display font-bold text-slate-900 text-xs sm:text-sm">
                      Recent Activity Timeline
                    </h4>
                    <span className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md font-mono font-bold uppercase">LIVE FEED</span>
                  </div>
                  <div className="space-y-4 relative pl-3.5 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                    {timelineActivities.map((act) => (
                      <div key={act.id} className="relative flex justify-between gap-3 items-start">
                        {/* Dot indicator */}
                        <div className="absolute -left-15 top-1.5 h-2.5 w-2.5 rounded-full border border-indigo-600 bg-white" />
                        
                        <div className="space-y-0.5">
                          <p className="text-xs font-bold text-slate-800">{act.title}</p>
                          <p className="text-[11px] text-slate-500 font-medium leading-normal">{act.detail}</p>
                        </div>
                        <span className="text-[9px] text-slate-400 font-mono shrink-0 font-semibold">{act.time}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* TAB 2: DSA ROADMAPS VIEW */}
          {activeTab === 'roadmaps' && (
            <motion.div
              key="roadmaps-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6"
            >
              <SectionHeader 
                num="01" 
                title="Structured DSA Study Roadmaps" 
                description="Click learning checkpoint nodes in order to unlock sub-topics, review core logic paradigms, and practice vetting challenges."
                badgeBg="bg-teal-50"
                badgeText="text-teal-700"
              />
              <Roadmap onNodeClick={() => setActiveTab('practice')} />
            </motion.div>
          )}

          {/* TAB 3: CODING PRACTICE HUB VIEW */}
          {activeTab === 'practice' && (
            <motion.div
              key="practice-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6"
            >
              <SectionHeader 
                num="02" 
                title="Placement Vetting Practice Arena" 
                description="Solve problems with real IDE compilers, custom automated test validations, and multi-language runtime feedback."
                badgeBg="bg-indigo-50"
                badgeText="text-indigo-700"
              />
              <PracticeSection onProblemSolved={handleProblemSolved} showAll={true} />
            </motion.div>
          )}

          {/* TAB 4: INTERVIEW PREPPING VIEW */}
          {activeTab === 'interview' && (
            <motion.div
              key="interview-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6"
            >
              <SectionHeader 
                num="03" 
                title="Company-specific Interview Prep Suite" 
                description="Hone pattern-based methodologies (Sliding Window, Double Pointers, Star techniques) and mock interview summaries."
                badgeBg="bg-amber-50"
                badgeText="text-amber-800"
              />
              <InterviewPrepTab />
            </motion.div>
          )}

          {/* TAB 5: WEEKLY CONTESTS VIEW */}
          {activeTab === 'contests' && (
            <motion.div
              key="contests-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6"
            >
              <SectionHeader 
                num="04" 
                title="Weekly Placement Assessments & Battles" 
                description="Secure automated referrals by registering for upcoming tournaments, practicing past papers, and scoring on time."
                badgeBg="bg-rose-50"
                badgeText="text-rose-700"
              />
              <ContestsTab />
            </motion.div>
          )}

          {/* TAB 6: CAMPUS LEADERBOARDS VIEW */}
          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6"
            >
              <SectionHeader 
                num="05" 
                title="PES University Campus Standings" 
                description="Check real-time standings, streak counts, and solution accuracy grades compared against direct batch peers."
                badgeBg="bg-cyan-50"
                badgeText="text-cyan-700"
              />
              <LeaderboardTab />
            </motion.div>
          )}

          {/* TAB 7: GEMINI AI MENTOR VIEW */}
          {activeTab === 'aimentor' && (
            <motion.div
              key="aimentor-screen"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl border border-slate-100 p-6 md:p-8 shadow-xs space-y-6"
            >
              <SectionHeader 
                num="06" 
                title="Interactive Gemini AI Code Mentor" 
                description="Review algorithmic complexities, test corner constraints, and simplify recursive loops instantly."
                badgeBg="bg-purple-50"
                badgeText="text-purple-700"
              />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <AIMentorTab />
                </div>
                
                {/* Visual Coach Specification card */}
                <div className="bg-slate-50 rounded-xl border border-slate-100 p-5 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <span className="text-[9px] bg-indigo-50 border border-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider font-mono">
                      Mentor Specs
                    </span>
                    <h4 className="font-display font-extrabold text-[#111827] text-sm leading-tight">Prompt Constraints</h4>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      Powered by server-side Gemini models, your assistant returns instant analytical responses. Test custom corner cases with space complexity estimates.
                    </p>
                  </div>
                  
                  <div className="p-3.5 bg-white rounded-lg border border-slate-150 space-y-1.5 text-xs">
                    <span className="text-[9px] font-bold text-indigo-600 font-mono tracking-widest uppercase">SMART PHRASES</span>
                    <p className="text-[#374151] leading-normal text-[11px]">
                      Ask <span className="font-semibold underline text-indigo-700">"Explain sliding window"</span> or <span className="font-semibold underline text-indigo-700">"Explain binary tree reversal"</span>.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer />

    </div>
  );
}
