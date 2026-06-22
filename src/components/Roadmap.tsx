import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, Play, Lock, BookOpen, Layers } from 'lucide-react';
import { MOCK_ROADMAP } from '../mockData';
import { RoadmapNode } from '../types';

interface RoadmapProps {
  onNodeClick?: (nodeId: string) => void;
}

export default function Roadmap({ onNodeClick }: RoadmapProps) {
  const [selectedNode, setSelectedNode] = useState<RoadmapNode>(MOCK_ROADMAP[3]); // Default to Sliding Window

  return (
    <div id="personalized-roadmap" className="bg-white rounded-2xl border border-slate-100 p-6 shadow-xs space-y-6">
      
      {/* Roadmap Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-extrabold text-lg text-slate-950 flex items-center gap-2">
            <Layers className="h-5 w-5 text-indigo-500" />
            <span>Master DSA: Personalized Roadmap</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Follow our optimized trajectory designed by top tech lead consultants to clear FAANG placement rounds.
          </p>
        </div>
        
        {/* Status Indicators Legend */}
        <div className="flex gap-3 text-[10px] font-semibold text-slate-400">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Done</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-indigo-500" /> Current</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-slate-350" /> Locked</span>
        </div>
      </div>

      {/* Horizontal Scrollable Node connector Map */}
      <div className="relative pt-4 pb-2">
        
        {/* Connection guide line */}
        <div className="absolute top-[48px] left-8 right-8 h-1 bg-slate-150 rounded-full -z-0 hidden md:block" />
        
        {/* Horizontal Container */}
        <div className="flex flex-nowrap overflow-x-auto gap-4 md:justify-between pb-4 snap-x relative z-10 scrollbar-none">
          {MOCK_ROADMAP.map((node, i) => {
            const isCompleted = node.status === 'Completed';
            const isCurrent = node.status === 'Current';
            const isSelected = selectedNode.id === node.id;

            return (
              <div 
                key={node.id}
                id={`roadmap-node-${node.id}`}
                className="snap-center shrink-0 min-w-[120px] md:min-w-[110px] text-center space-y-2 cursor-pointer group"
                onClick={() => setSelectedNode(node)}
              >
                {/* Node bubble */}
                <div className="flex justify-center relative">
                  
                  {isCompleted && (
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      className={`h-11 w-11 rounded-full flex items-center justify-center text-white shadow-md border-2 ${
                        isSelected 
                          ? 'bg-emerald-600 border-indigo-400 shadow-indigo-100Scale' 
                          : 'bg-emerald-500 border-white shadow-emerald-50'
                      }`}
                    >
                      <Check className="h-5 w-5 stroke-[3]" />
                    </motion.div>
                  )}

                  {isCurrent && (
                    <motion.div 
                      whileHover={{ scale: 1.1 }}
                      animate={{ 
                        boxShadow: ['0 0 0 0px rgba(79, 70, 229, 0.4)', '0 0 0 8px rgba(79, 70, 229, 0)', '0 0 0 0px rgba(79, 70, 229, 0.4)'] 
                      }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className={`h-11 w-11 rounded-full flex items-center justify-center text-white border-2 ${
                        isSelected
                          ? 'bg-indigo-600 border-cyan-400'
                          : 'bg-indigo-500 border-white'
                      }`}
                    >
                      <Play className="h-4.5 w-4.5 fill-white ml-0.5" />
                    </motion.div>
                  )}

                  {node.status === 'Upcoming' && (
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className={`h-11 w-11 rounded-full flex items-center justify-center text-slate-400 border-2 bg-slate-50 ${
                        isSelected 
                          ? 'border-indigo-400 text-slate-600 bg-indigo-50/50' 
                          : 'border-slate-200'
                      }`}
                    >
                      <Lock className="h-4 w-4" />
                    </motion.div>
                  )}

                  {/* Connected line in mobile viewport */}
                  {i < MOCK_ROADMAP.length - 1 && (
                    <div className="absolute top-[22px] left-[44px] w-full h-0.5 bg-slate-100 -z-10 md:hidden" />
                  )}
                </div>

                {/* Info Text */}
                <div className="space-y-0.5">
                  <div className={`text-[10px] font-bold uppercase tracking-wider ${
                    node.phase === 'Foundation' ? 'text-emerald-500' : 
                    node.phase === 'Intermediate' ? 'text-indigo-500' : 'text-slate-400'
                  }`}>
                    {node.phase}
                  </div>
                  <div className={`text-xs font-semibold truncate max-w-[120px] ${
                    isSelected ? 'text-indigo-600 font-extrabold' : 'text-slate-700'
                  }`}>
                    {node.title}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Node Details Drawer/Box */}
      <AnimatePresence mode="wait">
        {selectedNode && (
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-5 bg-slate-100/50 border border-slate-100 rounded-xl"
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              
              <div className="space-y-1">
                <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md font-mono ${
                  selectedNode.phase === 'Foundation' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                  selectedNode.phase === 'Intermediate' ? 'bg-indigo-50 text-indigo-750 border border-indigo-100' : 
                  'bg-slate-100 text-slate-600 border border-slate-200'
                }`}>
                  {selectedNode.phase} Stage
                </span>
                <h4 className="font-display font-extrabold text-slate-900 text-base flex items-center gap-2 mt-2">
                  <span>{selectedNode.title} Track</span>
                  {selectedNode.status === 'Completed' && <span className="text-xs text-emerald-600 font-medium font-sans">✓ Completed Section</span>}
                  {selectedNode.status === 'Current' && <span className="text-xs text-indigo-600 font-medium font-sans animate-pulse">● Currently Active Module</span>}
                  {selectedNode.status === 'Upcoming' && <span className="text-xs text-slate-400 font-medium font-sans">🔒 Locked Module</span>}
                </h4>
              </div>

              {selectedNode.status !== 'Upcoming' ? (
                <button 
                  id={`btn-start-${selectedNode.id}`}
                  onClick={() => onNodeClick && onNodeClick(selectedNode.id)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-slate-900 text-white flex items-center gap-1.5 self-start sm:self-center transition-all cursor-pointer shadow-xs"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Interactive Exercises</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ) : (
                <div className="text-[11px] text-slate-400 font-semibold flex items-center gap-1.5 self-start sm:self-center">
                  <Lock className="h-3.5 w-3.5 text-slate-350" />
                  <span>Complete earlier phases to unlock</span>
                </div>
              )}

            </div>

            {/* Sub-topics item checklists */}
            <div className="mt-4">
              <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider font-mono">Core Syllabus Topics</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-2">
                {selectedNode.topics.map((topic, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-150/60 shadow-xs">
                    <div className={`h-4.5 w-4.5 rounded-full flex items-center justify-center shrink-0 ${
                      selectedNode.status === 'Completed' 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : selectedNode.status === 'Current' && index < 2
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-400'
                    }`}>
                      <Check className="h-3 w-3 stroke-[3.5]" />
                    </div>
                    <span className="text-xs font-medium text-slate-700">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
