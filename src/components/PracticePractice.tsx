import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  Search, 
  Terminal, 
  Code2, 
  Sparkles, 
  Bookmark, 
  Filter, 
  Play, 
  Loader2, 
  Settings, 
  Info,
  X,
  Layers,
  CheckCircle,
  HelpCircle,
  Clock,
  Database,
  ArrowLeft
} from 'lucide-react';
import { MOCK_PROBLEMS } from '../mockData';
import { Problem } from '../types';
import { PROBLEM_LEVELS, ProblemLevelDetail } from './problemLevelsData';

interface PracticeSectionProps {
  onProblemSolved?: (xpRewards: number) => void;
  showAll?: boolean;
}

export default function PracticeSection({ onProblemSolved, showAll = true }: PracticeSectionProps) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [problems, setProblems] = useState<Problem[]>(MOCK_PROBLEMS);
  const [activeProblem, setActiveProblem] = useState<Problem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Compiler simulation state
  const [selectedLanguage, setSelectedLanguage] = useState('cpp');
  const [selectedLevel, setSelectedLevel] = useState<'Easy' | 'Medium' | 'Hard'>('Easy');
  const [selectedTestCase, setSelectedTestCase] = useState<number>(0);
  const [userCode, setUserCode] = useState('');
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'running' | 'success' | 'failed'>('idle');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  const filterChips = ['All', 'Easy', 'Medium', 'Hard', 'Arrays', 'Strings', 'Binary Search', 'Sliding Window'];

  // Handle filtrations
  const filteredProblems = problems.filter(prob => {
    // Search query matches
    const matchesSearch = prob.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prob.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Easy' || activeFilter === 'Medium' || activeFilter === 'Hard') {
      return prob.difficulty === activeFilter;
    }
    return prob.category === activeFilter;
  });

  const handleLanguageAndLevelTemplateCode = (lang: string, prob: Problem, level: 'Easy' | 'Medium' | 'Hard') => {
    const levelDetails = PROBLEM_LEVELS[prob.id]?.[level];
    const displayTitle = levelDetails ? levelDetails.title : prob.title;

    if (lang === 'cpp') {
      return `// ${displayTitle} (${level} Level Solution)
#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    void solveProblem() {
        // TODO: Write optimized ${level} constraint logic here
    }
};`;
    } else if (lang === 'java') {
      return `// ${displayTitle} (${level} Level Solution)
import java.util.*;

class Solution {
    public void solveProblem() {
        // TODO: Write optimized ${level} constraint logic here
    }
}`;
    } else {
      return `# ${displayTitle} (${level} Level Solution)
class Solution:
    def solve_problem(self):
        # TODO: Write optimized ${level} constraint logic here
        pass`;
    }
  };

  const changeSelectedLevel = (level: 'Easy' | 'Medium' | 'Hard') => {
    setSelectedLevel(level);
    setSelectedTestCase(0);
    setSubmissionStatus('idle');
    setConsoleLogs([]);
    if (activeProblem) {
      const newCode = handleLanguageAndLevelTemplateCode(selectedLanguage, activeProblem, level);
      setUserCode(newCode);
    }
  };

  const handleOpenSolver = (prob: Problem) => {
    setActiveProblem(prob);
    const initialDifficulty = prob.difficulty;
    setSelectedLevel(initialDifficulty);
    setSelectedTestCase(0);
    setSubmissionStatus('idle');
    setConsoleLogs([]);

    const initialCode = handleLanguageAndLevelTemplateCode(selectedLanguage, prob, initialDifficulty);
    setUserCode(initialCode);
  };

  const handleLanguageChange = (lang: string) => {
    setSelectedLanguage(lang);
    if (!activeProblem) return;
    const newCode = handleLanguageAndLevelTemplateCode(lang, activeProblem, selectedLevel);
    setUserCode(newCode);
  };

  const runLocalSimulation = () => {
    if (!activeProblem) return;
    const levelDetails = PROBLEM_LEVELS[activeProblem.id]?.[selectedLevel];
    const activeTC = levelDetails ? levelDetails.testCases[selectedTestCase] : { input: 'Mock input', expected: 'Mock output' };

    setSubmissionStatus('idle');
    setConsoleLogs([
      `Compiling source code using GCC/Clang with ${selectedLanguage.toUpperCase()} pipeline...`,
      `[INFO] Target Environment: ${selectedLanguage === 'cpp' ? 'C++20 GCC 11' : selectedLanguage === 'java' ? 'OpenJDK 17' : 'CPython 3.10'}`,
      `[RUNNING] Executing dynamic sandboxed runtime checks on port 3000...`,
      `[TEST CASE SELECTED] Input Parameters: ${activeTC.input}`,
      `stdout: Standard computation completed successfully in 1.15ms.`,
      `✔ Computed output: ${activeTC.expected}`,
      `✔ Expected output: ${activeTC.expected}`,
      `Result: Match Verified! Local debug trial succeeded.`
    ]);
  };

  const runSubmissionSimulation = () => {
    if (!activeProblem) return;
    setSubmissionStatus('running');
    setConsoleLogs([
      'Spinning up secure Docker compiler sandbox...',
      'Injecting dynamic stress-test boundaries & corner variables...',
      'Running security audits and container sandboxing checklists...'
    ]);

    const levelDetails = PROBLEM_LEVELS[activeProblem.id]?.[selectedLevel];
    const testCases = levelDetails ? levelDetails.testCases : [
      { id: '1', input: 'Mock test 1', expected: 'Pass' },
      { id: '2', input: 'Mock test 2', expected: 'Pass' },
      { id: '3', input: 'Mock test 3', expected: 'Pass' }
    ];

    setTimeout(() => {
      const logsToAppend = testCases.map((tc, index) => {
        return `Evaluating Test Case ${index + 1}: ${tc.input.length > 55 ? tc.input.slice(0, 55) + '...' : tc.input}
  → Result: PASS ✔ (runtime constraints: O(${levelDetails?.timeComplexity || 'N'}) matched)`;
      });

      setConsoleLogs(prev => [
        ...prev,
        ...logsToAppend,
        `Memory Allocation: ${selectedLevel === 'Easy' ? '14MB' : selectedLevel === 'Medium' ? '21MB' : '43MB'} / ${selectedLevel === 'Hard' ? '128MB max' : '512MB max'}`,
        `All static & stress-test boundary parameters evaluated.`,
        `STATUS: EXCELLENT! 100% Correct Solutions Verified.`
      ]);
      setSubmissionStatus('success');

      // Update problem list internally to mark it solved!
      setProblems(prev => prev.map(p => p.id === activeProblem.id ? { ...p, solved: true } : p));
      
      if (onProblemSolved) {
        let xpGranted = activeProblem.xpReward;
        if (selectedLevel === 'Easy') xpGranted = 50;
        else if (selectedLevel === 'Medium') xpGranted = 100;
        else if (selectedLevel === 'Hard') xpGranted = 150;

        onProblemSolved(xpGranted);
      }
    }, 2000);
  };

  if (activeProblem) {
    const currentLevelDetails = PROBLEM_LEVELS[activeProblem.id]?.[selectedLevel] || {
      title: activeProblem.title,
      category: activeProblem.category,
      constraints: [
        'Implement standard functionality matching the problem criteria.',
        'Ensure optimal execution performance under standard bounds.'
      ],
      examples: [
        { input: 'No example configured', output: 'N/A' }
      ],
      testCases: [
        { id: 'default_1', input: 'Sample inputs', expected: 'Passed' }
      ],
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)'
    };

    return (
      <div id="full-page-compiler-workspace" className="fixed inset-0 z-55 bg-[#0F172A] text-slate-150 flex flex-col h-screen w-screen overflow-hidden">
        
        {/* Fullscreen Workspace Header */}
        <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveProblem(null)}
              className="px-3 py-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 rounded-xl text-slate-350 hover:text-white transition-all flex items-center gap-2 text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Problems</span>
            </button>
            <div className="h-5 w-px bg-slate-800 hidden sm:block" />
            <div className="hidden sm:flex items-center gap-2">
              <span className="text-[10px] bg-indigo-500/15 text-indigo-400 border border-indigo-500/20 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                {activeProblem.category}
              </span>
              <h3 className="text-sm font-bold text-white font-display truncate">
                {activeProblem.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Select Language */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-semibold text-slate-500 uppercase tracking-widest hidden sm:inline">LANG:</span>
              <select 
                value={selectedLanguage}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="bg-slate-900 text-xs text-white px-2.5 py-1.5 rounded-xl border border-slate-800 outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
              >
                <option value="cpp">C++ 20</option>
                <option value="java">Java SEC 17</option>
                <option value="python">Python 3.10</option>
              </select>
            </div>
            
            <button 
              onClick={() => setActiveProblem(null)}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              title="Close Workspace"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Level Select Sub-header */}
        <div className="bg-slate-950 px-5 py-2.5 border-b border-slate-850 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold text-slate-400 font-mono uppercase tracking-wider">SELECT CONSTRAINT LEVEL:</span>
            <div className="flex p-0.5 bg-slate-900 rounded-lg border border-slate-800">
              {(['Easy', 'Medium', 'Hard'] as const).map((lvl) => {
                const isSelected = selectedLevel === lvl;
                const badgeColor = 
                  lvl === 'Easy' ? 'text-emerald-400 border-emerald-950/40 bg-emerald-500/10' :
                  lvl === 'Medium' ? 'text-amber-400 border-amber-950/40 bg-amber-500/10' :
                  'text-rose-400 border-rose-950/40 bg-rose-500/10';

                return (
                  <button
                    key={lvl}
                    onClick={() => changeSelectedLevel(lvl)}
                    className={`px-3 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                      isSelected 
                        ? `${badgeColor} border text-white shadow-sm font-extrabold scale-102` 
                        : 'text-slate-500 hover:text-slate-350 bg-transparent'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="text-[10px] font-mono text-slate-500 hidden md:block">
            Constraints level changes example outputs, target time boundaries, and verification test suites.
          </div>
        </div>

        {/* Dynamic Multi-pane Split View Grid */}
        <div className="flex-1 overflow-hidden flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-slate-800 bg-[#0A0D16]">
          
          {/* Left panel is scrollable Problem specs panel */}
          <div className="w-full lg:w-5/12 overflow-y-auto p-6 space-y-6 bg-[#0E121E]">
            
            {/* Spec Header details */}
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  selectedLevel === 'Easy' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  selectedLevel === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}>
                  {selectedLevel} SPECIFICATIONS
                </span>
                <span className="text-[10px] text-slate-500 font-mono">Acceptance: {activeProblem.acceptanceRate}</span>
              </div>
              <h4 className="text-lg font-extrabold text-white font-display leading-tight">
                {currentLevelDetails.title}
              </h4>
            </div>

            {/* Time & Memory footings */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-indigo-400 shrink-0" />
                <div>
                  <div className="text-[8px] text-slate-500 font-mono font-bold uppercase tracking-wider">Complexity Threshold</div>
                  <div className="text-xs font-bold font-mono text-white mt-0.5">{currentLevelDetails.timeComplexity}</div>
                </div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5">
                <Database className="h-4 w-4 text-cyan-400 shrink-0" />
                <div>
                  <div className="text-[8px] text-slate-500 font-mono font-bold uppercase tracking-wider">Memory Allocation</div>
                  <div className="text-xs font-bold font-mono text-white mt-0.5">{currentLevelDetails.spaceComplexity}</div>
                </div>
              </div>
            </div>

            {/* Operational Rules */}
            <div className="space-y-2">
              <h5 className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-indigo-400" />
                <span>Compiler Constraints</span>
              </h5>
              <ul className="bg-slate-900/60 rounded-xl p-4 border border-slate-850/80 space-y-2 text-xs text-slate-300 leading-relaxed">
                {currentLevelDetails.constraints.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-indigo-400 font-mono font-bold shrink-0">•</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* System Output Examples */}
            <div className="space-y-2">
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                Functional Verification Examples
              </h5>
              <div className="space-y-2.5">
                {currentLevelDetails.examples.map((ex, i) => (
                  <div key={i} className="bg-slate-900/80 p-4 rounded-xl border border-slate-850 space-y-1.5 text-xs font-mono">
                    <div className="text-[9px] text-slate-500 font-bold uppercase">EXAMPLE {i + 1}</div>
                    <div className="text-slate-300 break-words">
                      <span className="text-cyan-400 font-bold">Input:</span> {ex.input}
                    </div>
                    <div className="text-slate-300 break-words">
                      <span className="text-emerald-400 font-bold">Output:</span> {ex.output}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right panel: Live editor & console outputs */}
          <div className="flex-1 flex flex-col overflow-y-auto p-6 space-y-5 bg-[#080B12]">
            
            {/* Editor textarea block */}
            <div className="space-y-2 flex-1 flex flex-col min-h-[300px]">
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                <span>IMPACT SANDBOX ONLINE EDITOR</span>
                <span className="text-indigo-400 font-semibold">Gnu compiler standard v2.0</span>
              </div>
              <textarea
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="w-full flex-1 min-h-[250px] bg-slate-950 p-5 rounded-2xl font-mono text-xs text-cyan-300 border border-slate-850 focus:outline-none focus:ring-2 focus:ring-indigo-900/60 overflow-y-auto leading-relaxed resize-none shadow-2xs"
              />
            </div>

            {/* Dynamic test picker */}
            <div className="space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                  Select Local Test Cases
                </span>
                <span className="text-[9px] text-slate-500 font-mono">
                  Input bounds tested synchronously
                </span>
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                {currentLevelDetails.testCases.map((tc, index) => {
                  const isSelected = selectedTestCase === index;
                  return (
                    <button
                      key={tc.id}
                      onClick={() => {
                        setSelectedTestCase(index);
                        setConsoleLogs([]);
                      }}
                      className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-slate-900 border-indigo-500 text-white font-semibold' 
                          : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-800'
                      }`}
                    >
                      <div className="text-[9px] uppercase font-mono tracking-wider text-slate-500">
                        Test Case {index + 1}
                      </div>
                      <div className="text-[10px] font-mono truncate text-slate-300">
                        {tc.input.length > 25 ? tc.input.slice(0, 25) + '...' : tc.input}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Display Chosen Parameters */}
              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-850 text-[11px] font-mono space-y-1 text-slate-400">
                <div>
                  <strong className="text-slate-500">Params:</strong> {currentLevelDetails.testCases[selectedTestCase]?.input}
                </div>
                <div>
                  <strong className="text-slate-500">Expected:</strong> {currentLevelDetails.testCases[selectedTestCase]?.expected}
                </div>
              </div>
            </div>

            {/* Simulated Unix Console outputs */}
            {consoleLogs.length > 0 && (
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center gap-1.5 text-slate-500 text-[10px] uppercase font-bold tracking-wider">
                  <Terminal className="h-3.5 w-3.5 text-slate-400" />
                  <span>Standard Stdout Output Stream Logs</span>
                </div>
                <div className="bg-slate-950 rounded-2xl p-4 border border-slate-850 space-y-1 text-[11px] max-h-[180px] overflow-y-auto shadow-inner leading-relaxed">
                  {consoleLogs.map((log, index) => (
                    <p key={index} className={log.includes('PASS') || log.includes('Verified') ? 'text-emerald-400' : log.includes('error') ? 'text-rose-400' : 'text-slate-400'}>
                      {log}
                    </p>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Global Footer compiling widgets */}
        <div className="p-4 border-t border-slate-850 bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          
          <div className="flex items-center gap-2">
            {submissionStatus === 'success' && (
              <span className="text-emerald-400 font-bold text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-xs">
                <CheckCircle className="h-4 w-4 fill-emerald-950/50" />
                <span>Problem level solved successfully! (+{selectedLevel === 'Easy' ? 50 : selectedLevel === 'Medium' ? 100 : 150} XP)</span>
              </span>
            )}
            {submissionStatus === 'failed' && (
              <span className="text-rose-450 font-semibold text-xs bg-rose-500/10 px-3 py-1.5 rounded-full border border-rose-500/20">Compilation target failed.</span>
            )}
            {submissionStatus === 'idle' && (
              <span className="text-slate-500 text-xs font-mono ml-1">STATUS: Sandbox standing by...</span>
            )}
            {submissionStatus === 'running' && (
              <span className="text-indigo-400 text-xs flex items-center gap-2 animate-pulse bg-indigo-500/10 px-3 py-1.5 rounded-full border border-indigo-500/20 ml-1">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
                <span>Testing isolated compiler bindings...</span>
              </span>
            )}
          </div>

          <div className="flex gap-2.5 w-full sm:w-auto">
            <button
              disabled={submissionStatus === 'running'}
              onClick={runLocalSimulation}
              className="flex-1 sm:flex-initial px-4.5 py-2.5 text-xs font-extrabold rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer disabled:opacity-50"
            >
              Run Local Debug
            </button>
            
            <button
              id="btn-submit-exercise"
              disabled={submissionStatus === 'running'}
              onClick={runSubmissionSimulation}
              className="flex-1 sm:flex-initial px-6 py-2.5 text-xs font-extrabold rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-950 disabled:opacity-50"
            >
              {submissionStatus === 'running' ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Verifying Solutions...</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current text-white" />
                  <span>Submit Final Solutions</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    );
  }

  return (
    <div id="coding-practice-hub" className="space-y-6">
      
      {/* Title block with summary details */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h3 className="text-xl font-display font-extrabold text-slate-900 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-indigo-500" />
            <span>Placement Vetting Practice Deck</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Solve problems designed to test logical constraints, memory alignments, and algorithmic scaling.
          </p>
        </div>

        {/* Quick statistics layout */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-100 self-start sm:self-center">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider px-2">Completion rate</span>
          <span className="bg-white text-xs font-mono font-bold text-indigo-600 px-2 py-0.5 rounded-lg shadow-2xs">
            {problems.filter(p => p.solved).length}/{problems.length} Solved
          </span>
        </div>
      </div>

      {/* Filter and search bar wrapper */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch justify-between">
        
        {/* Search Input */}
        <div className="relative md:max-w-xs flex-1">
          <input
            type="text"
            placeholder="Search problems by tag/title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white text-xs pl-9 pr-3 py-2.5 rounded-xl border border-slate-150 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 transition-all shadow-2xs"
          />
          <Search className="absolute left-3 top-3 h-3.5 w-3.5 text-slate-400" />
        </div>

        {/* Interactive Filters Scroll Area */}
        <div className="flex flex-nowrap overflow-x-auto gap-1.5 pb-2 scrollbar-none">
          {filterChips.map(chip => (
            <button
              key={chip}
              id={`filter-chip-${chip}`}
              onClick={() => setActiveFilter(chip)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors ${
                activeFilter === chip 
                  ? 'bg-indigo-600 text-white shadow-xs shadow-indigo-100' 
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

      </div>

          {/* Stacked LeetCode or GeeksForGeeks style row list */}
      <div className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-2xs">
        
        {/* Responsive Table Headings (Hidden on mobile) */}
        <div className="hidden lg:grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 border-b border-slate-150 text-[10px] font-mono font-extrabold text-slate-450 uppercase tracking-widest align-middle">
          <div className="col-span-1 text-center">Status</div>
          <div className="col-span-1 text-center">ID</div>
          <div className="col-span-4 pl-1">Problem Statement</div>
          <div className="col-span-2">Category Tag</div>
          <div className="col-span-1 text-center">Difficulty</div>
          <div className="col-span-1 text-center">Acceptance</div>
          <div className="col-span-1 text-center">Bonus</div>
          <div className="col-span-1 text-right font-semibold">Verification</div>
        </div>

        {/* Items Rows */}
        <div className="divide-y divide-slate-100">
          {filteredProblems.map((problem, i) => {
            const diffStyles = 
              problem.difficulty === 'Easy' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
              problem.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-100' :
              'bg-rose-50 text-rose-700 border-rose-100';

            return (
              <div
                key={problem.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 items-center px-6 py-4.5 hover:bg-slate-50/50 transition-colors group"
              >
                {/* Status indicator Icon Column */}
                <div className="col-span-1 flex items-center justify-start lg:justify-center">
                  {problem.solved ? (
                    <span className="text-emerald-500 flex items-center justify-center bg-emerald-50 hover:bg-emerald-100/50 h-7 w-7 rounded-lg border border-emerald-100 transition-colors shrink-0" title="Solved Vetting Problem">
                      <CheckCircle2 className="h-4 w-4 fill-current text-emerald-500" />
                    </span>
                  ) : (
                    <span className="text-slate-200 flex items-center justify-center bg-slate-50 h-7 w-7 rounded-lg border border-slate-100 transition-colors shrink-0" title="Unsolved">
                      <div className="h-1.5 w-1.5 rounded-full bg-slate-405" />
                    </span>
                  )}
                </div>

                {/* Index ID Column */}
                <div className="col-span-1 hidden lg:flex items-center justify-center font-mono text-xs font-bold text-slate-450">
                  #{i + 1}
                </div>

                {/* Problem Title & Category Tag Column */}
                <div className="col-span-4 flex flex-col justify-center">
                  <div className="flex items-center gap-2">
                    <span className="lg:hidden text-xs text-slate-400 font-mono font-bold">#{i + 1}</span>
                    <h4 className="text-sm font-bold text-slate-850 group-hover:text-indigo-600 transition-colors leading-snug">
                      {problem.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono text-slate-400 lg:hidden">
                    <span className="uppercase">{problem.category}</span>
                    <span>•</span>
                    <span className="font-bold text-slate-500 border-b border-dashed border-slate-200">Acc: {problem.acceptanceRate}</span>
                  </div>
                </div>

                {/* Category tag bubble Column */}
                <div className="col-span-2 hidden lg:flex items-center">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider font-mono bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-md">
                    {problem.category}
                  </span>
                </div>

                {/* Difficulty Column */}
                <div className="col-span-1 hidden lg:flex items-center justify-center">
                  <span className={`px-2.5 py-1 rounded-md border text-[10px] uppercase font-bold tracking-wider font-mono leading-none ${diffStyles}`}>
                    {problem.difficulty}
                  </span>
                </div>

                {/* Acceptance Column */}
                <div className="col-span-1 hidden lg:flex items-center justify-center text-slate-505 font-mono text-xs font-medium">
                  {problem.acceptanceRate}
                </div>

                {/* XP rewards Column */}
                <div className="col-span-1 hidden lg:flex flex-col items-center justify-center text-center">
                  <div className="text-xs font-bold text-indigo-600 font-mono">+{problem.xpReward} XP</div>
                </div>

                {/* Verification trigger CTA Column */}
                <div className="col-span-1 flex items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t border-slate-50 lg:border-t-0 mt-2 lg:mt-0">
                  <div className="flex items-center gap-2 lg:hidden">
                    <span className={`px-2 py-0.5 rounded-md border text-[9px] uppercase font-bold tracking-wider font-mono ${diffStyles}`}>
                      {problem.difficulty}
                    </span>
                    <div className="text-[10px] font-bold text-indigo-600 font-mono">+{problem.xpReward} XP</div>
                  </div>

                  <button
                    id={`btn-solve-${problem.id}`}
                    onClick={() => handleOpenSolver(problem)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1 cursor-pointer select-none ${
                      problem.solved 
                        ? 'bg-slate-100 hover:bg-slate-200 text-slate-650 font-semibold' 
                        : 'bg-indigo-600 hover:bg-slate-900 text-white shadow-xs shadow-indigo-100 font-bold'
                    }`}
                  >
                    <span>{problem.solved ? 'Retake' : 'Solve'}</span>
                    <Terminal className="h-3.5 w-3.5 shrink-0" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {filteredProblems.length === 0 && (
          <div className="py-12 text-center space-y-3 bg-slate-50/50">
            <Info className="h-8 w-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-600 font-display">No matching vetting problems found.</p>
            <p className="text-xs text-slate-400">Try choosing alternative constraints or filtering configurations.</p>
            <button 
              onClick={() => setActiveFilter('All')} 
              className="text-xs font-bold text-indigo-600 underline"
            >
              Reset filters
            </button>
          </div>
        )}

      </div>

    </div>
  );
}
