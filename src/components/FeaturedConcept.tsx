import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Terminal, Code2, BookOpen, ChevronRight, Play } from 'lucide-react';

export default function FeaturedConcept() {
  const [showFullSandbox, setShowFullSandbox] = useState(false);

  const mockSlidingWindowConcept = {
    title: 'Sliding Window Pattern',
    category: 'Optimization Pattern',
    paragraph: 'The Sliding Window pattern is used to convert nested loops into a single linear pass over arrays or strings. By maintaining two pointers (representing the left and right borders of your active window), you can add and subtract values sequentially from the running sum without recalculating elements from scratch. This converts slow O(N²) quadratic calculations into blistering fast O(N) linear operations.',
    quickExample: 'Find maximum sum array of length K:\n\nint maxSum = 0, currentSum = 0;\n// Initial window summation\nfor (int i = 0; i < k; i++) currentSum += arr[i];\nmaxSum = currentSum;\n\n// Slide the window forward\nfor (int i = k; i < n; i++) {\n  currentSum += arr[i] - arr[i - k]; // slide! \n  maxSum = max(maxSum, currentSum);\n}',
    complexity: 'O(N) Time complexity | O(1) Auxiliary space'
  };

  return (
    <div id="featured-concept-of-the-day" className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-950 rounded-2xl border border-slate-800 p-6 text-slate-150 shadow-xl relative overflow-hidden">
      
      {/* Visual background lights representing Linear theme */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-36 h-36 bg-cyan-400/5 rounded-full filter blur-2xl pointer-events-none animate-pulse-slow" />

      {/* Decorative SVG grid wires */}
      <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start relative z-10">
        
        {/* Left Explanation Portion */}
        <div className="space-y-4 flex-1">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 bg-indigo-500/10 text-indigo-300 font-bold px-2 py-0.5 rounded-md border border-indigo-500/20 text-[10px] uppercase font-mono">
              <Sparkles className="h-3 w-3 text-indigo-400 animate-spin" />
              <span>Concept of the Day</span>
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-[10px] text-cyan-400 font-semibold font-mono tracking-wider">{mockSlidingWindowConcept.category}</span>
          </div>

          <h3 className="font-display font-extrabold text-white text-xl sm:text-2xl tracking-normal">
            {mockSlidingWindowConcept.title}
          </h3>

          <p className="text-slate-300 text-xs sm:text-sm font-normal leading-relaxed">
            {mockSlidingWindowConcept.paragraph}
          </p>

          <div className="text-[10px] text-slate-400 bg-slate-900/50 p-2.5 rounded-lg border border-slate-850 inline-block font-mono">
            {mockSlidingWindowConcept.complexity}
          </div>

          <div>
            <button
              id="btn-trigger-sliding-sandbox"
              onClick={() => setShowFullSandbox(!showFullSandbox)}
              className="px-4 py-2 rounded-xl bg-indigo-650 hover:bg-white text-white hover:text-indigo-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>{showFullSandbox ? 'Hide Code Snippet' : 'Review Optimization Snippet'}</span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Right Code Visualizer Block */}
        <div className="w-full lg:w-96 bg-slate-950/80 backdrop-blur-md rounded-xl p-4 border border-slate-800 shadow-inner font-mono text-[11px] space-y-3 prose shrink-0 self-stretch flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-[10px] pb-2 border-b border-slate-850">
              <span className="flex items-center gap-1"><Terminal className="h-3.5 w-3.5 text-indigo-400" /> main.cpp</span>
              <span className="text-emerald-500 font-semibold">O(N) sliding verified</span>
            </div>
            
            <pre className="text-cyan-400 overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-56">
              {mockSlidingWindowConcept.quickExample}
            </pre>
          </div>

          <p className="text-[10px] text-slate-500 pt-2 border-t border-slate-850 font-sans italic">
            This pattern converts O(N²) quadratic nested pointers into O(N) linear time. Perfect for placement problems measuring sub-array sums.
          </p>
        </div>

      </div>

    </div>
  );
}
