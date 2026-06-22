import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  UserCheck, 
  Cpu, 
  Coffee, 
  Database, 
  Network, 
  MessageSquareText, 
  CheckCircle,
  HelpCircle,
  ArrowRight,
  BookOpen,
  X,
  Play
} from 'lucide-react';
import { MOCK_INTERVIEW_PREP } from '../mockData';
import { InterviewCard } from '../types';

export default function InterviewPrepTab() {
  const [selectedCard, setSelectedCard] = useState<InterviewCard | null>(null);
  const [completedQuestions, setCompletedQuestions] = useState<Record<string, boolean>>({});

  // Icon mapping helper
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'UserCheck': return <UserCheck className="h-6 w-6 text-indigo-500" />;
      case 'Cpu': return <Cpu className="h-6 w-6 text-purple-500" />;
      case 'Coffee': return <Coffee className="h-6 w-6 text-amber-600" />;
      case 'Database': return <Database className="h-6 w-6 text-cyan-500" />;
      case 'Network': return <Network className="h-6 w-6 text-rose-500" />;
      case 'MessageSquareText': return <MessageSquareText className="h-6 w-6 text-emerald-500" />;
      default: return <UserCheck className="h-6 w-6 text-slate-500" />;
    }
  };

  // Mock questions for each track
  const trackQuestions: Record<string, { id: string; q: string; a: string }[]> = {
    int_hr: [
      { id: 'hr_1', q: 'Tell me about yourself and your background in computer science.', a: 'Focus on your academic projects, coding achievements, and why you are looking forward to joining this company.' },
      { id: 'hr_2', q: 'Where do you see yourself in five years?', a: 'Emphasize your intent to deepen functional engineering expertise and drive core software architectural setups.' },
      { id: 'hr_3', q: 'How do you handle conflict or failures within engineering taskforces?', a: 'Use standard STAR model. Highlight active alignment checks, empathetic active listening, and logical prioritization.' }
    ],
    int_tech: [
      { id: 'tc_1', q: 'Explain the difference between Time and Space complexity.', a: 'Time complexity measures how operation count scales with input size (Big O). Space complexity measures auxiliary memory allocation.' },
      { id: 'tc_2', q: 'What is Hash Collision and how do you resolve it?', a: 'Occurs when different keys return identical index hashes. Resolved via Chaining (linked lists) or Open Addressing (probing).' }
    ],
    int_java: [
      { id: 'jv_1', q: 'How does HashMap internal working look like in Java 8?', a: 'Works on hashing. Uses arrays of Nodes. If collision chains exceed threshold 8, converts list to balanced Red-Black tree.' },
      { id: 'jv_2', q: 'Explain the difference between HashMap and ConcurrentHashMap.', a: 'HashMap is not thread-safe. ConcurrentHashMap provides lock segmentation permitting multiple concurrent writes safely.' }
    ],
    int_sql: [
      { id: 'sq_1', q: 'Explain Indexes and how they work.', a: 'Indexes are auxiliary balanced-tree lookup tables. They speed up queries significantly at expense of slower INSERTs.' },
      { id: 'sq_2', q: 'What is database ACID validation?', a: 'Atomicity (all or nothing), Consistency, Isolation (serializability), and Durability (disk write confirmation).' }
    ],
    int_sys: [
      { id: 'sy_1', q: 'What is CDN caching and why is it used?', a: 'Content Delivery Networks store static assets in servers distributed globally, decreasing lookup latencies for end users.' },
      { id: 'sy_2', q: 'How do you choose between SQL and NoSQL databases?', a: 'Choose SQL for atomic transaction normalization; chose NoSQL (document/key-value) for massive scaling and unstructured data.' }
    ],
    int_beh: [
      { id: 'bh_1', q: 'Tell me about a time you missed an engineering deadline.', a: 'Focus on prompt stakeholder escalation, task mitigation strategies, and post-mortem system adjustments implemented.' }
    ]
  };

  const handleToggleQuestion = (id: string, cardId: string) => {
    setCompletedQuestions(prev => {
      const updated = { ...prev, [id]: !prev[id] };
      return updated;
    });
  };

  return (
    <div id="interview-preparation-hub" className="space-y-6">
      
      {/* Tab Header */}
      <div>
        <h3 className="text-xl font-display font-extrabold text-slate-900 flex items-center gap-2">
          <UserCheck className="h-5 w-5 text-indigo-500" />
          <span>Campus Interview Prep Core</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Review core HR behaviors, SQL indices, concurrency, system design pipelines, and standard behavioral feedback pools.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {MOCK_INTERVIEW_PREP.map((card) => {
          return (
            <motion.div
              layout
              key={card.id}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              className="bg-white rounded-2xl border border-slate-100 p-5 shadow-xs flex flex-col justify-between gap-4 cursor-pointer hover:shadow-md transition-all group"
              onClick={() => setSelectedCard(card)}
            >
              
              <div className="space-y-3">
                
                {/* Icon & title head */}
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    {getIcon(card.icon)}
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 font-mono tracking-wider">
                    {card.questionsCount} Questions
                  </span>
                </div>

                {/* Content description */}
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {card.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {card.tags.map((tag, i) => (
                    <span key={i} className="text-[9px] bg-slate-50 border border-slate-150 px-2 py-0.5 rounded-md font-mono text-slate-500">
                      {tag}
                    </span>
                  ))}
                </div>

              </div>

              {/* Progress feedback */}
              <div className="pt-3 border-t border-slate-50 flex items-center justify-between mt-2">
                <div className="flex-1 max-w-[70%]">
                  <div className="flex justify-between text-[10px] text-slate-400 font-bold mb-1">
                    <span>COMPLETE</span>
                    <span>{card.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1 rounded-full" 
                      style={{ width: `${card.progress}%` }}
                    />
                  </div>
                </div>

                <span className="text-xs text-indigo-600 font-bold flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                  <span>Practice</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Interactive Mock Exam Simulator overlay */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-55 bg-indigo-950/40 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden shadow-2xl flex flex-col border border-slate-100"
            >
              
              {/* Header */}
              <div className="p-4 bg-slate-50 border-b border-slate-100/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg shrink-0">
                    {getIcon(selectedCard.icon)}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-slate-900 text-sm sm:text-base leading-none">
                      {selectedCard.title} Prep Deck
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-1 font-mono uppercase tracking-wider">
                      Interactive Practice Arena
                    </p>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedCard(null)}
                  className="p-1 px-1.5 hover:bg-slate-200 rounded-lg text-slate-400 hover:text-slate-800 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Questions Area */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50/30 p-4 rounded-xl border border-indigo-100/40 text-xs">
                  <span className="text-[10px] uppercase font-extrabold tracking-wide text-indigo-600 font-mono">Simulated Interview Prompts</span>
                  <p className="text-slate-600 mt-1">
                    Mark each question as practiced to register completion status. Review target answering tips formulated with recruiting representatives.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {trackQuestions[selectedCard.id]?.map((item, index) => {
                    const isPracticed = !!completedQuestions[item.id];
                    return (
                      <div 
                        key={item.id} 
                        className={`p-4 rounded-xl border transition-all ${
                          isPracticed 
                            ? 'bg-emerald-50/30 border-emerald-100' 
                            : 'bg-white border-slate-150 shadow-2xs'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div className="space-y-1">
                            <span className="text-[10px] font-bold text-indigo-500 font-mono uppercase tracking-wider">Prompt #{index + 1}</span>
                            <h5 className="font-bold text-slate-800 text-xs sm:text-sm">{item.q}</h5>
                          </div>

                          <button
                            onClick={() => handleToggleQuestion(item.id, selectedCard.id)}
                            className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                              isPracticed 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-slate-100 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600'
                            }`}
                          >
                            <CheckCircle className="h-4.5 w-4.5" />
                          </button>
                        </div>

                        {/* Tips */}
                        <div className="mt-3 p-3 bg-slate-50/80 rounded-lg border border-slate-100">
                          <span className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest font-mono">Expert Guidance Tips</span>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed font-normal">{item.a}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100/80 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-mono">
                  Progress: {Math.round((Object.keys(completedQuestions).filter(k => k.startsWith(selectedCard.id.replace('int_', ''))).length / (trackQuestions[selectedCard.id]?.length || 1)) * 100)}% Complete
                </span>
                <button 
                  onClick={() => setSelectedCard(null)}
                  className="px-4 py-2 font-bold text-white bg-indigo-600 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                >
                  Save Practice Session
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
