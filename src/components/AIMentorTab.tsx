import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Terminal, 
  Workflow, 
  BrainCircuit, 
  ArrowRight,
  Code,
  Loader2
} from 'lucide-react';
import { ChatMessage } from '../types';
import { INITIAL_CHAT } from '../mockData';

export default function AIMentorTab() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    "Explain Sliding Window design principles.",
    "Draft a quick Java solution for Reverse Link List.",
    "How does O(log N) scale compared to O(N)?",
    "Give me standard behavioral bullet keys."
  ];

  useEffect(() => {
    // Scroll to bottom on updates
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend = inputText) => {
    if (!textToSend.trim()) return;

    const studentMsg: ChatMessage = {
      id: `m_${Date.now()}`,
      sender: 'student',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, studentMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response stream
    setTimeout(() => {
      let aiText = '';
      const text = textToSend.toLowerCase();

      if (text.includes('sliding') || text.includes('window')) {
        aiText = "The Sliding Window pattern is exceptional for processing linear sequences like arrays or lists within continuous bounds. Rather than evaluating each possibility recursively, you maintain window borders. When moving the right pointer forward, add its value to your sum tracker; when moving the left pointer inward, subtract its trailing value. This converts O(N²) quadratic models into O(N) linear time.";
      } else if (text.includes('link') || text.includes('reverse')) {
        aiText = "To reverse a Singly Linked List: \n\n1. Maintain three local pointers: `prev` (NULL), `curr` (head), and `nxt` (NULL).\n2. Iterate through nodes while `curr` exists:\n   a. Store pointer: `nxt = curr.next`\n   b. Adjust linkage directions: `curr.next = prev`\n   c. Walk pointers forward: `prev = curr`, then `curr = nxt`\n3. Mark `prev` as your updated head pointer. \n\nThis solves it in O(N) runtime and O(1) auxiliary variables.";
      } else if (text.includes('complexity') || text.includes('log') || text.includes('scale')) {
        aiText = "O(log N) logarithmic scaling is the gold standard for searching sorted subsets. In absolute numbers, searching an array of 1,000,000 items sequentially via O(N) can take up to 1,000,000 checks. Via O(log N) binary division, it takes at most 20 checks (2²⁰ ≈ 1,048,576). It is highly optimized for massive spatial scaling.";
      } else if (text.includes('behavioral') || text.includes('star')) {
        aiText = "When facing behavioral prompts, organize with STAR:\n\n• Situation: Describe the concrete project background and context.\n• Task: Outline specific problems you were assigned to solve.\n• Action: Detail your active contribution first (avoid blending into team metrics).\n• Result: Report measurable metrics (e.g. throughput boosts, runtime savings, test coverage upgrades).";
      } else {
        aiText = "I would love to help you review that concept step by step! In computer science placements, recruiters prioritize evaluating memory alignments, time-complexity trade-offs, and boundary test validation. Let me know what specific algorithm or topic we should map out together.";
      }

      const aiMsg: ChatMessage = {
        id: `m_${Date.now() + 1}`,
        sender: 'ai',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);

  };

  return (
    <div id="ai-mentor-playground" className="bg-white rounded-2xl border border-slate-100 shadow-xs h-[520px] flex flex-col overflow-hidden">
      
      {/* Header bar representing high quality Linear/Notion interface */}
      <div className="p-4 border-b border-slate-100 bg-linear-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-400/20">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-sm flex items-center gap-1.5">
              <span>CodePath AI Placement Coach</span>
              <Sparkles className="h-3.5 w-3.5 text-yellow-400 animate-pulse" />
            </h3>
            <p className="text-[10px] text-indigo-250 font-semibold font-mono">Powered by DeepMind Gemini Core</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 text-[10px] text-slate-300 font-mono">
          <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" /> System Live</span>
          <span>•</span>
          <span>Response latency 140ms</span>
        </div>
      </div>

      {/* Main chat log */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/50"
      >
        {messages.map((msg) => {
          const isStudent = msg.sender === 'student';
          return (
            <div 
              key={msg.id} 
              className={`flex items-start gap-3 ${isStudent ? 'justify-end' : 'justify-start'}`}
            >
              
              {/* Sender Avatar */}
              {!isStudent && (
                <div className="h-8 w-8 rounded-full bg-indigo-600/10 border border-indigo-200 flex items-center justify-center text-indigo-700 shrink-0 mt-0.5">
                  <Bot className="h-4.5 w-4.5" />
                </div>
              )}

              {/* Message Body */}
              <div className="space-y-1 max-w-[80%]">
                <div 
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm font-medium leading-relaxed ${
                    isStudent 
                      ? 'bg-indigo-600 text-white rounded-br-xs shadow-xs' 
                      : 'bg-white border border-slate-150 text-slate-850 rounded-bl-xs shadow-3xs whitespace-pre-wrap'
                  }`}
                >
                  {msg.text}
                </div>
                <div className={`text-[10px] text-slate-400 font-mono ${isStudent ? 'text-right' : 'text-left'}`}>
                  {msg.timestamp}
                </div>
              </div>

              {isStudent && (
                <div className="h-8 w-8 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0 mt-0.5 font-bold text-xs">
                  JY
                </div>
              )}

            </div>
          );
        })}

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-start gap-3 justify-start"
            >
              <div className="h-8 w-8 rounded-full bg-indigo-600/10 border border-indigo-200 flex items-center justify-center text-indigo-700 shrink-0 mt-0.5">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="bg-white border border-slate-150 p-4 rounded-2xl rounded-bl-xs max-w-[80%] shadow-3xs flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-indigo-600" />
                <span className="text-xs text-slate-500 font-medium">Drafting detailed runtime complexity explanations...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      {/* Suggested chips and input form */}
      <div className="p-4 border-t border-slate-100 bg-white space-y-3 shrink-0">
        
        {/* Suggested questions container */}
        <div className="flex flex-nowrap overflow-x-auto gap-1.5 pb-1 select-none scrollbar-none">
          {suggestedQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q)}
              className="px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 rounded-full text-[11px] text-slate-600 hover:text-indigo-600 border border-slate-150/60 font-semibold cursor-pointer whitespace-nowrap transition-colors flex items-center gap-1 shrink-0"
            >
              <BrainCircuit className="h-3 w-3 text-indigo-400" />
              <span>{q}</span>
            </button>
          ))}
        </div>

        {/* Form elements */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2 items-center"
        >
          <input
            type="text"
            placeholder="Ask AI Coach (e.g. 'explain sliding window')..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-slate-50 text-xs sm:text-sm pl-4 pr-3 py-3 rounded-xl border border-slate-150 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-500 focus:bg-white transition-all shadow-inner"
          />
          <button
            id="btn-send-message"
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-650 hover:to-purple-750 font-bold transition-all disabled:opacity-40 shadow-xs cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
