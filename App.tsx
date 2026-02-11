
import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ChevronRight, ChevronLeft, ExternalLink, MapPin, Phone, Mail, Users, Calendar, Award, 
  Trophy, ArrowUp, Download, Info, CheckCircle, FileText, Flag, Facebook, Twitter, 
  Youtube, Shield, Zap, Star, Target, ArrowRight, Lock, User, Eye, EyeOff, LogIn, 
  UserCircle, UserPlus, BookOpen, Heart, CalendarDays, School, Droplet, Hash, MessageCircle, Send, Bot, Sparkles
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { 
  NAV_LINKS, MOCK_NOTICES, MOCK_ACTIVITIES, MOCK_LEADERS, MOCK_GALLERY, SLIDER_IMAGES, LOGO_URL
} from './constants';

// --- Sub-components for each section ---

// AI Chatbot Component
const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'আসসালামু আলাইকুম! আমি সেন্ট নিকোলাস স্কাউট গ্রুপের এআই সহকারী। আপনাকে কীভাবে সাহায্য করতে পারি?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      // Netlify handles environment variables which will be available as process.env.API_KEY
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({
          role: m.role === 'bot' ? 'model' : 'user',
          parts: [{ text: m.text }]
        })), { role: 'user', parts: [{ text: userMessage }] }],
        config: {
          systemInstruction: 'আপনি সেন্ট নিকোলাস স্কাউট গ্রুপের (কালীগঞ্জ, গাজীপুর) একজন বিশেষজ্ঞ এআই সহকারী। আপনি স্কাউটিং সম্পর্কিত তথ্য, গ্রুপের নিয়মাবলী, এবং স্কাউটদের বিভিন্ন জিজ্ঞাসার উত্তর বাংলা ভাষায় দেন। আপনার মেজাজ হবে বিনয়ী, সাহসী এবং উৎসাহব্যঞ্জক। যদি কেউ স্কাউটিংয়ের আইন বা প্রতিজ্ঞা জানতে চায় তবে তা নির্ভুলভাবে প্রদান করুন। গ্রুপের লোগো SNS এবং এটি একটি সক্রিয় ও আদর্শভিত্তিক ইউনিট।',
          temperature: 0.7,
        },
      });

      const botResponse = response.text || "দুঃখিত, আমি এই মুহূর্তে উত্তর দিতে পারছি না। আবার চেষ্টা করুন।";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "দুঃখিত, কানেকশনে সমস্যা হচ্ছে। দয়া করে আপনার নেট কানেকশন চেক করুন এবং পুনরায় চেষ্টা করুন।" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 left-8 z-[100] flex flex-col items-start">
      {isOpen && (
        <div className="mb-4 w-[350px] md:w-[400px] h-[500px] bg-white rounded-[2rem] shadow-3xl border border-slate-100 flex flex-col overflow-hidden animate-fade-up">
          {/* Header */}
          <div className="bg-[#2D5A27] p-6 text-white flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-xl">
                <Bot size={24} />
              </div>
              <div>
                <h4 className="font-black text-sm">স্কাউট এআই বন্ধু</h4>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  <span className="text-[10px] font-bold opacity-70">অনলাইন</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-2 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar bg-slate-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-medium shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-[#2D5A27] text-white rounded-tr-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="relative group">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="আপনার প্রশ্ন এখানে লিখুন..."
                className="w-full pl-6 pr-14 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all ${
                  input.trim() && !isLoading ? 'bg-[#2D5A27] text-white shadow-lg shadow-[#2D5A27]/20 scale-100' : 'bg-slate-200 text-slate-400 scale-90'
                }`}
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-[#2D5A27] text-white rounded-2xl shadow-2xl flex items-center justify-center transform hover:scale-110 active:scale-95 transition-all group border-4 border-white"
      >
        {isOpen ? <X size={28} /> : (
          <div className="relative">
            <MessageCircle size={28} />
            <div className="absolute -top-4 -right-4 bg-[#F6AD55] text-slate-900 p-1.5 rounded-lg shadow-lg group-hover:animate-bounce">
              <Sparkles size={12} />
            </div>
          </div>
        )}
      </button>
    </div>
  );
};

// Modal for user login and registration
const AuthModal = ({ type, setType, onClose }: { type: 'login' | 'register' | null, setType: (t: 'login' | 'register') => void, onClose: () => void }) => {
  const [showPassword, setShowPassword] = useState(false);
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-y-auto py-10">
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity duration-500" onClick={onClose}></div>
      <div className="relative w-full max-w-xl bg-white rounded-[2.5rem] shadow-3xl overflow-hidden animate-fade-up border border-slate-100 my-auto">
        <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-slate-100 hover:bg-red-50 hover:text-red-500 rounded-xl transition-all z-10"><X size={20} /></button>
        <div className="p-8 md:p-10 pt-16">
          {type === 'login' ? (
            <>
              <div className="text-center mb-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-50 text-[#2D5A27] rounded-3xl mb-6 shadow-sm border border-emerald-100"><Shield size={40} /></div>
                <h2 className="text-3xl font-black text-slate-900 mb-2">সদস্য লগইন</h2>
                <p className="text-slate-500 font-medium">সেন্ট নিকোলাস স্কাউটস পোর্টালে স্বাগতম</p>
              </div>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">স্কাউট আইডি / ইমেইল</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27] transition-colors" size={20} />
                    <input type="text" placeholder="আপনার আইডি লিখুন" className="w-full pl-14 pr-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] focus:ring-4 focus:ring-[#2D5A27]/5 outline-none transition-all font-bold text-slate-700" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">পাসওয়ার্ড</label>
                  <div className="relative group">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27] transition-colors" size={20} />
                    <input type={showPassword ? "text" : "password"} placeholder="পাসওয়ার্ড লিখুন" className="w-full pl-14 pr-14 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] focus:ring-4 focus:ring-[#2D5A27]/5 outline-none transition-all font-bold text-slate-700" />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
                  </div>
                </div>
                <div className="flex justify-end"><button type="button" className="text-sm font-bold text-[#2D5A27] hover:underline">পাসওয়ার্ড ভুলে গেছেন?</button></div>
                <button className="w-full py-5 bg-[#2D5A27] text-white font-black rounded-2xl shadow-xl shadow-[#2D5A27]/20 hover:bg-[#1e3d1a] hover:scale-[1.02] active:scale-95 transition-all text-lg flex items-center justify-center gap-3"><LogIn size={20} />লগইন করুন</button>
                <div className="pt-6 border-t border-slate-100 text-center"><p className="text-slate-500 font-medium text-sm">আপনি কি নতুন সদস্য? <button onClick={() => setType('register')} type="button" className="text-[#2D5A27] font-black hover:underline">রেজিস্ট্রেশন করুন</button></p></div>
              </form>
            </>
          ) : (
            <>
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl mb-4 shadow-sm border border-blue-100"><UserPlus size={32} /></div>
                <h2 className="text-2xl font-black text-slate-900 mb-1">নতুন সদস্য রেজিস্ট্রেশন</h2>
                <p className="text-slate-500 font-medium text-sm">স্কাউট আন্দোলনে যোগ দিতে নিচের তথ্যগুলো প্রদান করুন</p>
              </div>
              <form className="space-y-4 max-h-[60vh] overflow-y-auto px-1 custom-scrollbar" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">পূর্ণ নাম (বাংলায়)</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27]" size={16} />
                      <input type="text" placeholder="নাম লিখুন" className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">স্কাউট বিএসআইডি (BS ID)</label>
                    <div className="relative group">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27]" size={16} />
                      <input type="text" placeholder="আপনার বিএসআইডি লিখুন" className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">জন্ম তারিখ</label>
                    <div className="relative group">
                      <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27]" size={16} />
                      <input type="date" className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">রক্তের গ্রুপ</label>
                    <div className="relative group">
                      <Droplet className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-red-500" size={16} />
                      <select className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm appearance-none">
                        <option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>O+</option><option>O-</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">পিতার নাম</label><input type="text" placeholder="পিতার নাম লিখুন" className="w-full px-5 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" /></div>
                  <div className="space-y-1"><label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">মাতার নাম</label><input type="text" placeholder="মাতার নাম লিখুন" className="w-full px-5 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" /></div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">শিক্ষা প্রতিষ্ঠান</label>
                  <div className="relative group">
                    <School className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27]" size={16} />
                    <input type="text" placeholder="প্রতিষ্ঠানের নাম লিখুন" className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">পছন্দনীয় ইউনিট</label>
                  <select className="w-full px-5 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm appearance-none">
                    <option>কাব স্কাউট (৮-১১ বছর)</option><option>স্কাউট (১১-১৬ বছর)</option><option>রোভার স্কাউট (১৬-২৫ বছর)</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">মোবাইল নম্বর</label>
                    <div className="relative group"><Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27]" size={16} /><input type="tel" placeholder="০১৭XXXXXXXX" className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" /></div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">ইমেইল এড্রেস</label>
                    <div className="relative group"><Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#2D5A27]" size={16} /><input type="email" placeholder="example@mail.com" className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border-transparent focus:bg-white focus:border-[#2D5A27] outline-none transition-all font-bold text-sm" /></div>
                  </div>
                </div>
                <button className="w-full mt-4 py-4 bg-[#2D5A27] text-white font-black rounded-2xl shadow-lg hover:bg-[#1e3d1a] hover:scale-[1.01] active:scale-95 transition-all text-base flex items-center justify-center gap-3">রেজিস্ট্রেশন সম্পন্ন করুন</button>
                <div className="pt-4 border-t border-slate-100 text-center"><p className="text-slate-500 font-medium text-xs">ইতিমধ্যেই সদস্য? <button onClick={() => setType('login')} type="button" className="text-[#2D5A27] font-black hover:underline">লগইন করুন</button></p></div>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Information bar at the very top of the page
const TopBar = ({ onLoginClick }: { onLoginClick: () => void }) => (
  <div className="fixed top-0 w-full z-[60] bg-slate-900 py-2 hidden md:block">
    <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/60">
      <div className="flex items-center space-x-6">
        <span className="flex items-center gap-2 hover:text-[#F6AD55] transition-colors cursor-pointer"><Phone size={12} /> +৮৮০ ১৭১২-৩৪৫৬৭৮</span>
        <span className="flex items-center gap-2 hover:text-[#F6AD55] transition-colors cursor-pointer"><Mail size={12} /> info@stnicholasscouts.org</span>
      </div>
      <div className="flex items-center space-x-6">
        <button onClick={onLoginClick} className="flex items-center gap-2 text-[#F6AD55] hover:text-white transition-all"><UserCircle size={14} /> সদস্য পোর্টাল (লগইন)</button>
        <div className="flex items-center space-x-3"><Facebook size={12} className="hover:text-white cursor-pointer" /><Twitter size={12} className="hover:text-white cursor-pointer" /><Youtube size={12} className="hover:text-white cursor-pointer" /></div>
      </div>
    </div>
  </div>
);

// Main navigation bar component
const Navbar = ({ scrolled, isMenuOpen, setIsMenuOpen, scrollToSection, onLoginClick }: any) => (
  <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'top-0 bg-white/90 backdrop-blur-lg shadow-xl py-2' : 'top-0 md:top-8 bg-transparent py-4'}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center cursor-pointer group" onClick={() => scrollToSection('#home')}>
          <div className="relative p-1 bg-white rounded-xl shadow-lg mr-4 transform group-hover:scale-110 transition-transform overflow-hidden">
            <img src={LOGO_URL} alt="SNS Logo" className="h-10 w-10 md:h-12 md:w-12 object-contain" />
          </div>
          <div className="hidden sm:block">
            <h1 className={`text-xl font-black leading-tight transition-colors ${scrolled ? 'text-[#1A365D]' : 'text-white'}`}>সেন্ট নিকোলাস <span className="text-[#F6AD55]">স্কাউট</span></h1>
            <p className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${scrolled ? 'text-[#2D5A27]' : 'text-white/80'}`}>বাংলাদেশ স্কাউটস</p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-2">
          {NAV_LINKS.map((link) => (
            <button key={link.path} onClick={() => scrollToSection(link.path)} className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 hover:bg-black/5 ${scrolled ? 'text-slate-700 hover:text-[#2D5A27]' : 'text-white hover:bg-white/10'}`}>{link.label}</button>
          ))}
          <div className="flex items-center ml-4 space-x-3">
            <button onClick={onLoginClick} className={`px-5 py-2.5 rounded-xl font-black text-sm transition-all flex items-center gap-2 group ${scrolled ? 'bg-[#2D5A27] text-white shadow-lg' : 'bg-white/10 text-white hover:bg-white/20'}`}><LogIn size={16} className="group-hover:translate-x-1 transition-transform" />লগইন</button>
            <button onClick={() => scrollToSection('#contact')} className="px-6 py-2.5 bg-[#F6AD55] text-slate-900 font-black rounded-xl shadow-lg hover:shadow-[#F6AD55]/30 hover:-translate-y-0.5 transition-all active:scale-95">যোগদান</button>
          </div>
        </div>
        <div className="md:hidden flex items-center gap-4">
          <button onClick={onLoginClick} className={`p-2 rounded-xl ${scrolled ? 'text-slate-800' : 'text-white'}`}><LogIn size={24} /></button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`p-2 rounded-xl transition-colors ${scrolled ? 'text-slate-800' : 'text-white'}`}>{isMenuOpen ? <X size={28} /> : <Menu size={28} />}</button>
        </div>
      </div>
    </div>
    {/* Mobile Panel */}
    <div className={`md:hidden absolute w-full bg-white/95 backdrop-blur-xl shadow-2xl transition-all duration-300 transform ${isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
      <div className="px-4 pt-4 pb-8 space-y-2">
        {NAV_LINKS.map((link) => (
          <button key={link.path} onClick={() => { scrollToSection(link.path); setIsMenuOpen(false); }} className="block w-full text-left px-5 py-4 text-slate-700 hover:bg-[#2D5A27]/5 hover:text-[#2D5A27] font-bold rounded-2xl transition-colors">{link.label}</button>
        ))}
        <div className="pt-4 flex flex-col gap-3">
          <button onClick={() => { onLoginClick(); setIsMenuOpen(false); }} className="w-full py-4 bg-slate-100 text-slate-700 font-black rounded-2xl flex items-center justify-center gap-3"><LogIn size={20} />সদস্য লগইন</button>
          <button onClick={() => { scrollToSection('#contact'); setIsMenuOpen(false); }} className="w-full py-4 bg-[#2D5A27] text-white font-black rounded-2xl shadow-xl">সদস্য হতে আবেদন করুন</button>
        </div>
      </div>
    </div>
  </nav>
);

// Hero section with a background image slider
const Hero = ({ scrollToSection }: { scrollToSection: (s: string) => void }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % SLIDER_IMAGES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + SLIDER_IMAGES.length) % SLIDER_IMAGES.length);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {SLIDER_IMAGES.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
            }`}
          >
            <img src={slide.url} alt={`Slide ${idx + 1}`} className="w-full h-full object-cover brightness-[0.4]" />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A365D]/60 via-transparent to-[#1A365D]/80"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-6xl">
        <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md border border-white/20 text-white px-6 py-2.5 rounded-full font-black text-xs md:text-sm mb-10 tracking-[0.2em] uppercase shadow-2xl">
          <span className="flex h-2 w-2 rounded-full bg-[#F6AD55] animate-pulse"></span>
          <span>Est. 2005 • Be Prepared</span>
        </div>
        <h2 className="text-5xl md:text-8xl font-black text-white mb-8 drop-shadow-2xl leading-tight">
          সেন্ট নিকোলাস <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F6AD55] to-amber-200">স্কাউট গ্রুপ</span>
        </h2>
        <p className="text-xl md:text-3xl font-medium text-white/90 mb-14 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
          {SLIDER_IMAGES[currentSlide].caption}
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button onClick={() => scrollToSection('#about')} className="group relative px-10 py-5 bg-[#2D5A27] text-white rounded-2xl font-black overflow-hidden shadow-2xl transition-all hover:scale-105">আমাদের পরিচয় <ChevronRight className="inline-block ml-2 group-hover:translate-x-1 transition-transform" /></button>
          <button onClick={() => scrollToSection('#notice')} className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl font-black hover:bg-white/20 transition-all shadow-xl hover:scale-105">সর্বশেষ নোটিশ</button>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-24 flex justify-center gap-3 z-20">
        {SLIDER_IMAGES.map((_, idx) => (
          <button key={idx} onClick={() => setCurrentSlide(idx)} className={`h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-10 bg-[#F6AD55]' : 'w-2 bg-white/30 hover:bg-white/50'}`} />
        ))}
      </div>
      
      <button 
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white rounded-full border border-white/10 transition-all z-20 hidden md:block group"
      >
        <ChevronLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white rounded-full border border-white/10 transition-all z-20 hidden md:block group"
      >
        <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </section>
  );
};

// Reusable component for section titles
const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle?: string, light?: boolean }) => (
  <div className="text-center mb-16">
    <h2 className={`text-4xl md:text-5xl font-black mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
    {subtitle && <p className={`text-lg font-medium max-w-2xl mx-auto ${light ? 'text-white/70' : 'text-slate-500'}`}>{subtitle}</p>}
    <div className="w-24 h-2 bg-[#F6AD55] mx-auto mt-6 rounded-full"></div>
  </div>
);

// The main application component
const App = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [authType, setAuthType] = useState<'login' | 'register' | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white selection:bg-[#2D5A27] selection:text-white">
      <TopBar onLoginClick={() => setAuthType('login')} />
      <Navbar scrolled={scrolled} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} scrollToSection={scrollToSection} onLoginClick={() => setAuthType('login')} />
      
      <Hero scrollToSection={scrollToSection} />

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading title="আমাদের সম্পর্কে" subtitle="সেন্ট নিকোলাস স্কাউট গ্রুপ ২০০৫ সাল থেকে তরুণদের শারীরিক, মানসিক এবং আধ্যাত্মিক বিকাশে কাজ করে যাচ্ছে।" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
                {[
                  { icon: <Target className="text-emerald-600" />, title: "আমাদের লক্ষ্য", text: "সুনাগরিক হিসেবে তরুণদের গড়ে তোলা।" },
                  { icon: <Shield className="text-blue-600" />, title: "আমাদের মূল্যবোধ", text: "সততা, একতা এবং নিঃস্বার্থ সেবা।" },
                  { icon: <Zap className="text-amber-500" />, title: "আমাদের দক্ষতা", text: "নেতৃত্ব ও সমস্যা সমাধানের সক্ষমতা।" },
                  { icon: <Users className="text-purple-600" />, title: "আমাদের একতা", text: "ভ্রাতৃত্ব ও সহমর্মিতার বন্ধন।" }
                ].map((item, i) => (
                  <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">{item.icon}</div>
                    <h4 className="text-lg font-black text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-slate-500 text-sm">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl aspect-square">
                <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80" className="w-full h-full object-cover" alt="About" />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-[#2D5A27] text-white p-10 rounded-[2.5rem] shadow-xl z-20 hidden md:block">
                <p className="text-5xl font-black mb-1">২০+</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-80">বছরের গৌরবময় পথচলা</p>
              </div>
              <div className="absolute -top-8 -right-8 w-48 h-48 bg-[#F6AD55] rounded-full -z-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Notice Section */}
      <section id="notice" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="সর্বশেষ নোটিশ" subtitle="গ্রুপের গুরুত্বপূর্ণ আপডেট এবং আসন্ন ইভেন্টসমূহ এখান থেকে জেনে নিন।" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_NOTICES.map((notice) => (
              <div key={notice.id} className="group p-8 bg-slate-50 rounded-[2rem] border border-transparent hover:border-[#2D5A27]/20 hover:bg-white hover:shadow-2xl transition-all">
                <div className="flex justify-between items-start mb-6">
                  <span className="px-4 py-1.5 bg-white text-[#2D5A27] text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">{notice.category}</span>
                  <span className="text-slate-400 text-xs font-bold">{notice.date}</span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4 group-hover:text-[#2D5A27] transition-colors">{notice.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8">{notice.description}</p>
                <button className="flex items-center gap-2 text-sm font-black text-[#2D5A27] group-hover:gap-4 transition-all">বিস্তারিত দেখুন <ArrowRight size={16} /></button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Section */}
      <section id="activities" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="আমাদের কার্যক্রম" subtitle="আমরা বিভিন্ন ধরণের প্রশিক্ষণ, সামাজিক সেবা এবং রোমাঞ্চকর আউটডোর অ্যাক্টিভিটি আয়োজন করে থাকি।" light />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {MOCK_ACTIVITIES.map((activity) => (
              <div key={activity.id} className="group relative overflow-hidden rounded-[2.5rem] bg-slate-800 aspect-[4/5] shadow-2xl">
                <img src={activity.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60" alt={activity.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent"></div>
                <div className="absolute bottom-0 p-10 w-full">
                  <span className="inline-block px-4 py-1.5 bg-[#F6AD55] text-slate-900 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">{activity.category}</span>
                  <h3 className="text-2xl font-black mb-3">{activity.title}</h3>
                  <p className="text-white/70 text-sm line-clamp-2 mb-6">{activity.description}</p>
                  <div className="h-px w-full bg-white/10 mb-6"></div>
                  <div className="flex items-center gap-3 text-xs font-bold text-white/50"><BookOpen size={14} /> শিক্ষা: {activity.learning}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leaders Section */}
      <section id="leaders" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="আমাদের লিডারবৃন্দ" subtitle="অভিজ্ঞ ও দক্ষ লিডারদের তত্ত্বাবধানে আমাদের স্কাউটরা সুশৃঙ্খলভাবে পরিচালিত হয়।" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {MOCK_LEADERS.map((leader) => (
              <div key={leader.id} className="text-center group">
                <div className="relative mb-8 inline-block">
                  <div className="w-64 h-64 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-slate-50 group-hover:border-[#F6AD55]/20 transition-all">
                    <img src={leader.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={leader.name} />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-[#2D5A27] text-white p-4 rounded-2xl shadow-xl"><Award size={24} /></div>
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-1">{leader.name}</h3>
                <p className="text-[#2D5A27] font-black uppercase text-xs tracking-widest mb-4">{leader.role}</p>
                <p className="text-slate-500 text-sm max-w-xs mx-auto">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeading title="ফটো গ্যালারি" subtitle="স্কাউটিংয়ের রঙিন মুহূর্তগুলো এক নজরে দেখে নিন।" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {MOCK_GALLERY.map((item) => (
              <div key={item.id} className="group relative aspect-square overflow-hidden rounded-3xl shadow-lg">
                <img src={item.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={item.title} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-center p-4">
                    <p className="text-white font-black text-sm mb-1">{item.title}</p>
                    <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">{item.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <button className="px-10 py-5 bg-white text-slate-900 font-black rounded-2xl shadow-xl hover:bg-slate-50 transition-all border border-slate-100">আরও ছবি দেখুন</button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-[#1A365D] rounded-[3rem] overflow-hidden shadow-3xl flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-20">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-8">যোগাযোগ করুন</h2>
              <p className="text-white/70 text-lg mb-12">আপনার যেকোনো জিজ্ঞাসা বা স্কাউটিংয়ে যোগদানের বিষয়ে আমাদের সাথে যোগাযোগ করুন।</p>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#F6AD55]"><MapPin size={24} /></div>
                  <div>
                    <p className="text-white/50 text-xs font-black uppercase tracking-widest mb-1">ঠিকানা</p>
                    <p className="text-white font-bold">সেন্ট নিকোলাস গির্জা সংলগ্ন, কালীগঞ্জ, গাজীপুর</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#F6AD55]"><Phone size={24} /></div>
                  <div>
                    <p className="text-white/50 text-xs font-black uppercase tracking-widest mb-1">ফোন</p>
                    <p className="text-white font-bold">+৮৮০ ১৭১২-৩৪৫৬৭৮</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-[#F6AD55]"><Mail size={24} /></div>
                  <div>
                    <p className="text-white/50 text-xs font-black uppercase tracking-widest mb-1">ইমেইল</p>
                    <p className="text-white font-bold">info@stnicholasscouts.org</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 bg-white/5 backdrop-blur-sm p-12 lg:p-20">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/50 ml-2">আপনার নাম</label>
                    <input type="text" className="w-full bg-white/10 border-transparent rounded-2xl px-6 py-4 text-white focus:bg-white/20 outline-none transition-all font-bold" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-white/50 ml-2">ইমেইল</label>
                    <input type="email" className="w-full bg-white/10 border-transparent rounded-2xl px-6 py-4 text-white focus:bg-white/20 outline-none transition-all font-bold" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-white/50 ml-2">বার্তা</label>
                  <textarea rows={4} className="w-full bg-white/10 border-transparent rounded-2xl px-6 py-4 text-white focus:bg-white/20 outline-none transition-all font-bold resize-none"></textarea>
                </div>
                <button className="w-full py-5 bg-[#F6AD55] text-slate-900 font-black rounded-2xl shadow-2xl hover:bg-amber-400 transition-all text-lg">বার্তা পাঠান</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-8">
                <img src={LOGO_URL} alt="SNS Logo" className="h-12 w-12 mr-4 object-contain brightness-0 invert" />
                <div>
                  <h3 className="text-2xl font-black">সেন্ট নিকোলাস <span className="text-[#F6AD55]">স্কাউট</span></h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">বাংলাদেশ স্কাউটস</p>
                </div>
              </div>
              <p className="text-white/50 leading-relaxed max-w-md mb-8">তরুণদের দেশপ্রেমিক ও যোগ্য নাগরিক হিসেবে গড়ে তোলার লক্ষ্যে আমরা নিরলস কাজ করে যাচ্ছি। স্কাউট আন্দোলনের মাধ্যমে একটি সুন্দর ও শান্তিময় পৃথিবী গড়তে আমাদের সাথে যোগ দিন।</p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-[#F6AD55] hover:text-slate-900 transition-all shadow-lg"><Icon size={20} /></a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-black mb-8 border-l-4 border-[#F6AD55] pl-4">দ্রুত লিংক</h4>
              <ul className="space-y-4 text-white/50 font-bold">
                {NAV_LINKS.slice(0, 5).map(link => (
                  <li key={link.path}><button onClick={() => scrollToSection(link.path)} className="hover:text-white transition-colors">{link.label}</button></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-black mb-8 border-l-4 border-[#F6AD55] pl-4">গুরুত্বপূর্ণ সাইট</h4>
              <ul className="space-y-4 text-white/50 font-bold">
                <li><a href="https://scouts.gov.bd" target="_blank" className="flex items-center gap-2 hover:text-white transition-all">বাংলাদেশ স্কাউটস <ExternalLink size={14} /></a></li>
                <li><a href="https://scout.org" target="_blank" className="flex items-center gap-2 hover:text-white transition-all">বিশ্ব স্কাউট সংস্থা <ExternalLink size={14} /></a></li>
                <li><a href="#" className="flex items-center gap-2 hover:text-white transition-all">সদস্য আবেদন ফরম <Download size={14} /></a></li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-white/5 text-center text-white/30 text-sm font-bold">
            <p>© ২০২৫ সেন্ট নিকোলাস স্কাউট গ্রুপ। সর্বস্বত্ব সংরক্ষিত।</p>
          </div>
        </div>
      </footer>

      <AuthModal type={authType} setType={setAuthType} onClose={() => setAuthType(null)} />
      
      {/* AI Chatbot */}
      <AIChatBot />

      {/* Scroll to top button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 p-4 bg-[#2D5A27] text-white rounded-2xl shadow-2xl transition-all duration-500 z-[40] ${scrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default App;
