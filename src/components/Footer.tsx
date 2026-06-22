import React from 'react';
import { Trophy, Github, Linkedin, Twitter, Sparkles, ShieldAlert } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="platform-footer" className="bg-white border-t border-slate-100/80 mt-16 shrink-0 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo Brand portion */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-xs">
                <Trophy className="h-5 w-5" />
              </div>
              <span className="font-display font-extrabold text-lg text-slate-900">
                CodePath
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">
              Premium modern placement preparation platform designed to help computer science candidates master critical algorithms and system designs.
            </p>
          </div>

          {/* Quick Links Column 1: Core Platform */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Platform Resource</h5>
            <ul className="space-y-2 text-xs font-semibold text-slate-500">
              <li><a href="#home" className="hover:text-indigo-600 transition-colors">Vetting Problems</a></li>
              <li><a href="#roadmaps" className="hover:text-indigo-600 transition-colors">DSA Roadmaps</a></li>
              <li><a href="#interview" className="hover:text-indigo-600 transition-colors">Mock Prep Hub</a></li>
              <li><a href="#contests" className="hover:text-indigo-600 transition-colors">Live Contests</a></li>
            </ul>
          </div>

          {/* Quick Links Column 2: Legal Rules */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Legal & Privacy</h5>
            <ul className="space-y-2 text-xs font-semibold text-slate-500">
              <li><a href="#privacy" className="hover:text-indigo-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-indigo-600 transition-colors">Terms of Operations</a></li>
              <li><a href="#honor" className="hover:text-indigo-600 transition-colors">Honor Code Guidelines</a></li>
              <li><a href="#recruiting" className="hover:text-indigo-600 transition-colors">Recruiting FAQs</a></li>
            </ul>
          </div>

          {/* Quick Links Column 4: Community & Contact */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-950 uppercase tracking-wider font-mono">Community Integration</h5>
            <p className="text-xs text-slate-500">Join over 14,000 active Indian student groups competing weekly on leaderboard rankings.</p>
            
            <div className="flex gap-2 pt-1">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-50 hover:bg-indigo-50 border border-slate-150 rounded-lg text-slate-400 hover:text-indigo-600 transition-all cursor-pointer">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-50 hover:bg-slate-950 border border-slate-150 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer">
                <Github className="h-4 w-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-slate-50 hover:bg-cyan-50 border border-slate-150 rounded-lg text-slate-400 hover:text-cyan-600 transition-all cursor-pointer">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Lower row */}
        <div className="pt-8 border-t border-slate-100 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-slate-400 font-semibold font-mono">
          <span>© {currentYear} CodePath Placement Inc. Made in compliance with standard security directives.</span>
          <span className="flex items-center gap-1.5 bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-sm">
            <ShieldAlert className="h-3.5 w-3.5 text-indigo-500" />
            <span>SaaS Investor Demo Mode Active</span>
          </span>
        </div>

      </div>
    </footer>
  );
}
