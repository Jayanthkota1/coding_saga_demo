import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Search, 
  Bell, 
  Sparkles, 
  Menu, 
  X, 
  Flame, 
  Coins, 
  User,
  LogOut,
  Settings,
  HelpCircle
} from 'lucide-react';
import { USER_PROFILE } from '../mockData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'practice', label: 'Coding Practice' },
    { id: 'roadmaps', label: 'DSA Roadmaps' },
    { id: 'interview', label: 'Interview Prep' },
    { id: 'contests', label: 'Contests' },
    { id: 'leaderboard', label: 'Leaderboards' },
    { id: 'aimentor', label: 'AI Mentor', isSpark: true },
  ];

  const notifications = [
    { id: '1', text: '🏆 Your solution to "Two Sum" was accepted! (+100 XP)', time: '2h ago', read: false },
    { id: '2', text: '🔥 Weekly Coding Battle starts tomorrow at 8:00 PM.', time: '5h ago', read: false },
    { id: '3', text: '💬 AI Mentor answered your query on Binary Search.', time: '1d ago', read: true },
  ];

  return (
    <nav id="navbar" className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left Portion: Brand Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Trophy className="h-5.5 w-5.5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-900 bg-clip-text text-transparent">
              CodePath
            </span>
          </div>

          {/* Middle Portion: Responsive Navigation Tabs */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive 
                      ? 'text-indigo-600' 
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  {item.isSpark && (
                    <Sparkles className={`h-3.5 w-3.5 ${isActive ? 'text-indigo-500' : 'text-amber-500'}`} />
                  )}
                  <span>{item.label}</span>
                  
                  {/* Fluid Dynamic Slider */}
                  {isActive && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right portion: Notifications, Search, Profile, XP Badge */}
          <div className="flex items-center gap-3">
            
            {/* Elegant Search Input */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search DSA problems..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 xl:w-64 bg-slate-100/80 text-xs text-slate-800 placeholder-slate-400 pl-8 pr-3 py-2 rounded-full border border-transparent focus:border-indigo-100 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100 transition-all duration-200"
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
            </div>

            {/* Streak Indicator (Duolingo Inspiration) */}
            <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full text-xs font-semibold border border-amber-100 shadow-xs">
              <Flame className="h-4.5 w-4.5 text-amber-500 animate-pulse" />
              <span>{USER_PROFILE.streak} Days</span>
            </div>

            {/* Coin count (Gamification) */}
            <div className="hidden sm:flex items-center gap-1 bg-cyan-50 text-cyan-700 px-2.5 py-1 rounded-full text-xs font-semibold border border-cyan-100">
              <Coins className="h-4 w-4 text-cyan-500" />
              <span>{USER_PROFILE.coins} Coins</span>
            </div>

            {/* Notifications Button */}
            <div className="relative">
              <button
                id="btn-notifications"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileDropdown(false);
                }}
                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-50 transition-all duration-150 cursor-pointer relative"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-rose-500 rounded-full animate-ping" />
                <span className="absolute top-1 right-1 h-2 w-2 bg-rose-500 rounded-full" />
              </button>

              {/* Notification Menu Card */}
              <AnimatePresence>
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2.5 w-80 bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                      <span className="font-semibold text-sm text-slate-800">Notifications</span>
                      <button className="text-xs text-indigo-600 hover:underline">Mark all read</button>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="p-3 hover:bg-slate-50 transition-colors">
                          <p className="text-xs text-slate-700 font-medium">{n.text}</p>
                          <div className="flex justify-between items-center mt-1.5">
                            <span className="text-[10px] text-slate-400">{n.time}</span>
                            {!n.read && <span className="h-1.5 w-1.5 bg-indigo-500 rounded-full" />}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Avatar and XP Badge Container */}
            <div className="relative">
              <button
                id="btn-profile"
                onClick={() => {
                  setShowProfileDropdown(!showProfileDropdown);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <div className="relative">
                  <img
                    src={USER_PROFILE.avatar}
                    alt="Jayanth avatar"
                    className="h-8 w-8 rounded-full border-2 border-indigo-500 object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-[9px] font-bold text-white px-1.5 py-0.5 rounded-full border border-white shadow-xs">
                    Lvl {USER_PROFILE.level}
                  </div>
                </div>
              </button>

              {/* Profile Dropdown */}
              <AnimatePresence>
                {showProfileDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2.5 w-56 bg-white border border-slate-100 rounded-xl shadow-xl z-50 overflow-hidden"
                  >
                    <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50/40 border-b border-slate-100">
                      <p className="font-semibold text-sm text-slate-900">{USER_PROFILE.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5 font-mono">PES University • Lvl {USER_PROFILE.level}</p>
                      <div className="mt-2.5">
                        <div className="flex justify-between text-[10px] text-slate-400 font-semibold">
                          <span>XP PROGRESS</span>
                          <span>{USER_PROFILE.xpCurrent}/{USER_PROFILE.xpRequired} XP</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full mt-1 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1.5 rounded-full transition-all duration-500" 
                            style={{ width: `${(USER_PROFILE.xpCurrent / USER_PROFILE.xpRequired) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="p-1.5 divide-y divide-slate-100">
                      <div className="py-1">
                        <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer transition-colors">
                          <User className="h-3.5 w-3.5 text-slate-400" />
                          <span>View Profile</span>
                        </button>
                        <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer transition-colors">
                          <Settings className="h-3.5 w-3.5 text-slate-400" />
                          <span>Settings</span>
                        </button>
                      </div>
                      <div className="py-1">
                        <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer transition-colors">
                          <LogOut className="h-3.5 w-3.5 text-rose-400" />
                          <span>Switch Account</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu hamburger toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-slate-50"
              >
                {showMobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown Panel */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-slate-100 bg-white overflow-hidden shadow-inner"
          >
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setShowMobileMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                      isActive 
                        ? 'bg-indigo-50 text-indigo-700' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {item.isSpark && <Sparkles className="h-4 w-4 text-amber-500" />}
                      <span>{item.label}</span>
                    </div>
                    {isActive && <div className="h-2 w-2 bg-indigo-600 rounded-full" />}
                  </button>
                );
              })}
            </div>
            
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 space-y-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search DSA problems..."
                  className="w-full bg-white text-xs pl-8 pr-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400"
                />
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
              </div>
              <div className="flex gap-2 justify-between">
                <div className="flex-1 flex items-center justify-center gap-1.5 bg-amber-50 text-amber-800 p-2 rounded-lg text-xs font-semibold border border-amber-100">
                  <Flame className="h-4.5 w-4.5 text-amber-500" />
                  <span>{USER_PROFILE.streak} Days Focus</span>
                </div>
                <div className="flex-1 flex items-center justify-center gap-1.5 bg-cyan-50 text-cyan-800 p-2 rounded-lg text-xs font-semibold border border-cyan-100">
                  <Coins className="h-4.5 w-4.5 text-cyan-500" />
                  <span>{USER_PROFILE.coins} Coins</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
