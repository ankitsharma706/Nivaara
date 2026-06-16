/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { dbStore } from '../lib/dbStore';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { 
  Sparkles, Coffee, Heart, Hourglass, 
  ArrowRight, ShieldCheck, CheckCircle,
  Calendar, MessageSquare, Headphones, Video, CalendarCheck
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer 
} from 'recharts';
import { useNavigate } from 'react-router-dom';

export default function DashboardPage() {
  const { t, themeAccent, darkMode } = useThemeLanguage();
  const navigate = useNavigate();
  const user = dbStore.getUser();
  const logs = dbStore.getLogs();
  const harmonyScores = dbStore.getHarmonyScores();
  const bookings = dbStore.getBookings();

  const upcomingBookings = bookings.filter(b => b.status === 'booked');

  // Selected state for local interactive features
  const [hydrationCups, setHydrationCups] = useState(6);
  const [isRitualModalOpen, setIsRitualModalOpen] = useState(false);
  const [completedRituals, setCompletedRituals] = useState<string[]>([]);

  const handleUpdateHydration = (amount: number) => {
    setHydrationCups(prev => Math.max(0, Math.min(10, prev + amount)));
  };

  const rituals = [
    { id: 'breathe', name: 'Lunar Breath Exercise', duration: '5 min', desc: 'Left-nostril cooling breath to dissipate active body heat surges.' },
    { id: 'stretch', name: 'Pelvic Alignment Stretch', duration: '8 min', desc: 'Gentle positions to nourish joint lubrication and strengthen the lower back.' },
    { id: 'infusion', name: 'Cardamom Seed Brew', duration: '2 min', desc: 'A quick drink to settle heat imbalance before evening.' }
  ];

  const handleToggleRitual = (id: string) => {
    if (completedRituals.includes(id)) {
      setCompletedRituals(prev => prev.filter(r => r !== id));
    } else {
      setCompletedRituals(prev => [...prev, id]);
    }
  };

  // Format data for Recharts area representation
  const chartData = harmonyScores.map(score => ({
    date: score.score_date,
    value: score.score_value
  }));

  const latestScore = harmonyScores[harmonyScores.length - 1]?.score_value || 84;

  return (
    <div className="space-y-6 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER CARD - greeting and ritual CTA */}
      <div 
        className="bg-nivarra-surface dark:bg-[#231F2E] border border-nivarra-border/50 dark:border-white/5 rounded-[20px] shadow-card dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)] p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden transition-all duration-300"
        style={{
          background: darkMode
            ? 'linear-gradient(to right, rgba(196, 120, 158, 0.10) 0%, rgba(196, 120, 158, 0) 100%)'
            : 'linear-gradient(to right, rgba(196, 120, 158, 0.06) 0%, rgba(196, 120, 158, 0) 100%)'
        }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full pointer-events-none" />
        
        <div className="max-w-2xl text-left space-y-3 relative z-10">
          <span className="inline-block select-none px-3 py-1 text-[#C4789E] font-semibold text-[11px] uppercase tracking-[0.06em] rounded-full border border-[#C4789E]/20 bg-[#C4789E]/10 dark:bg-[#C4789E]/15 dark:border-[#C4789E]/25">
            Tailored Health Insights
          </span>
          <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>
            Welcome, {user.display_name}
          </h1>
          <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal">
            Your Harmony Score has improved by 12% this week. You rested well last night (7.8 hours), and your tailored physical and dietary rituals are waiting.
          </p>
        </div>
        <button 
          onClick={() => setIsRitualModalOpen(true)}
          className="relative overflow-hidden bg-[#C4789E] hover:bg-[#b06087] text-white font-bold text-xs h-11 px-6 rounded-full transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 shrink-0 self-stretch md:self-auto text-center shadow-md border-none outline-none"
        >
          <span className="text-white">{t('dashboard.ritual.btn')}</span>
          <ArrowRight size={16} className="text-white" />
        </button>
      </div>

      {/* QUICK SUPPORT SHORTCUTS & UPCOMING SESSIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left widget (Upcoming Sessions / My Sessions) */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-md font-bold text-nivarra-text-primary flex items-center gap-2">
                <CalendarCheck size={16} className="text-[#5BAF97]" />
                <span>My Specialist Sessions</span>
              </h2>
              <span className="text-[10px] font-bold text-[#5BAF97] bg-[#5BAF97]/10 px-2.5 py-1 rounded-md">
                TELEHEALTH PORTAL
              </span>
            </div>

            {upcomingBookings.length === 0 ? (
              <div className="py-6 flex flex-col items-center text-center justify-center space-y-3">
                <div className="w-10 h-10 rounded-full bg-[#5BAF97]/10 dark:bg-nivarra-surface-raised flex items-center justify-center text-[#5BAF97]">
                  <Video size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-nivarra-text-primary">No Scheduled Sessions</h3>
                  <p className="text-[11px] text-nivarra-text-secondary mt-1 max-w-sm font-normal">
                    Schedule a private, covered, 1-on-1 discussion with our certified gynecologists or nutrition coaches.
                  </p>
                </div>
                <button 
                  onClick={() => navigate('/community?tab=expert')}
                  className="bg-[#5BAF97] hover:opacity-95 text-white font-bold text-[10px] px-4 py-2 rounded-full cursor-pointer transition-opacity border-none"
                >
                  Schedule Your First Session
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {upcomingBookings.slice(0, 2).map((b) => {
                  return (
                    <div key={b.id} className="bg-nivarra-base p-3.5 rounded-2xl border border-nivarra-border flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex gap-2.5 items-center font-sans">
                          <div className="w-8 h-8 rounded-full bg-[#5BAF97]/15 flex items-center justify-center text-[#5BAF97] font-bold text-xs shrink-0">
                            MD
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-nivarra-text-primary truncate">Active Appointment</h4>
                            <p className="text-[10px] text-nivarra-text-secondary truncate font-semibold">{b.session_date} &bull; {b.session_time}</p>
                          </div>
                        </div>
                        <p className="text-[10px] text-nivarra-text-muted mt-2 truncate bg-nivarra-surface px-2 py-1.5 rounded border border-nivarra-border/25 leading-normal font-normal">
                          {b.notes}
                        </p>
                      </div>

                      <a 
                        href={b.video_room_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="bg-[#5BAF97] text-white hover:opacity-95 text-center font-bold text-[10px] py-2 rounded-xl transition-opacity border-none cursor-pointer block"
                      >
                        Join Video Call
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right widget (Supportive Care Contacts / Quick Shortcuts) */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card lg:col-span-5 flex flex-col justify-between font-sans">
          <div>
            <h2 className="text-md font-bold text-nivarra-text-primary flex items-center gap-2 mb-4">
              <Headphones size={16} className="text-[#C4789E]" />
              <span>Expert Care Shortcuts</span>
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => navigate('/community?tab=expert')}
                className="bg-nivarra-base hover:border-[#5BAF97]/25 border border-nivarra-border p-3 rounded-2xl flex flex-col items-center text-center justify-center transition-all cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-[#5BAF97]/10 dark:bg-nivarra-surface-raised flex items-center justify-center text-[#5BAF97] mb-2 group-hover:scale-105 transition-transform">
                  <Calendar size={14} />
                </div>
                <span className="text-xs font-bold text-nivarra-text-primary">Book Session</span>
                <span className="text-[9px] text-nivarra-text-secondary mt-0.5 font-normal">Connect 1-on-1</span>
              </button>

              <button 
                onClick={() => navigate('/community?tab=expert&action=ask')}
                className="bg-nivarra-base hover:border-nivarra-rose/25 border border-nivarra-border p-3 rounded-2xl flex flex-col items-center text-center justify-center transition-all cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-nivarra-rose/10 dark:bg-nivarra-surface-raised flex items-center justify-center text-nivarra-rose mb-2 group-hover:scale-105 transition-transform">
                  <MessageSquare size={14} />
                </div>
                <span className="text-xs font-bold text-nivarra-text-primary">Ask Expert</span>
                <span className="text-[9px] text-nivarra-text-secondary mt-0.5 font-normal">Private Q&amp;A</span>
              </button>

              <button 
                onClick={() => navigate('/community?tab=expert&action=history')}
                className="bg-nivarra-base hover:border-[#5BAF97]/25 border border-nivarra-border p-3 rounded-2xl flex flex-col items-center text-center justify-center transition-all cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-500/10 dark:bg-nivarra-surface-raised flex items-center justify-center text-indigo-500 mb-2 group-hover:scale-105 transition-transform">
                  <Video size={14} />
                </div>
                <span className="text-xs font-bold text-nivarra-text-primary">My Schedule</span>
                <span className="text-[9px] text-nivarra-text-secondary mt-0.5 font-normal">Check calendar</span>
              </button>

              <button 
                onClick={() => navigate('/community?tab=expert&action=ask')}
                className="bg-nivarra-base hover:border-nivarra-rose/25 border border-nivarra-border p-3 rounded-2xl flex flex-col items-center text-center justify-center transition-all cursor-pointer group"
              >
                <div className="w-8 h-8 rounded-full bg-amber-500/10 dark:bg-nivarra-surface-raised flex items-center justify-center text-amber-500 mb-2 group-hover:scale-105 transition-transform">
                  <Headphones size={14} />
                </div>
                <span className="text-xs font-bold text-nivarra-text-primary">Contact Support</span>
                <span className="text-[9px] text-nivarra-text-secondary mt-0.5 font-normal">Private Help</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* METRICS ROW (4 Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* HARMONY SCORE CARD */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card hover:border-nivarra-rose/20 transition-all flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-[#C4789E] uppercase block mb-4">
              {t('dashboard.tracker.harmony')}
            </span>
            <div className="flex justify-center items-center h-28 my-2">
              <div className="relative flex items-center justify-center">
                <svg className="w-24 h-24" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="var(--color-nivarra-base)" strokeWidth="6" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    fill="none" 
                    stroke="var(--accent)" 
                    strokeWidth="6" 
                    strokeDasharray="263.8" 
                    strokeDashoffset={263.8 - (263.8 * latestScore) / 100}
                    strokeLinecap="round" 
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center font-sans">
                  <span className="font-sans text-3xl font-bold text-nivarra-text-primary">{latestScore}</span>
                  <span className="text-[9px] uppercase tracking-widest text-nivarra-text-muted">SCORE</span>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center pt-2">
            <span className="text-xs font-semibold text-nivarra-teal bg-nivarra-teal/10 px-3 py-1 rounded-full">
              Optimal State
            </span>
          </div>
        </div>

        {/* REST AVERAGE CARD */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card hover:border-nivarra-rose/20 transition-all flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-nivarra-text-secondary uppercase block mb-4">
              {t('dashboard.tracker.rest')}
            </span>
            <div className="my-3 font-sans">
              <div className="text-4xl font-semibold text-nivarra-text-primary">
                7.8<span className="text-lg text-nivarra-text-muted font-normal ml-1">hours</span>
              </div>
              <div className="w-full bg-[#F4F2F8] h-1.5 rounded-full mt-4">
                <div className="bg-nivarra-periwinkle h-full rounded-full" style={{ width: '78%' }} />
              </div>
            </div>
          </div>
          <p className="text-xs text-nivarra-text-secondary font-normal pt-2">
            Deep restorative sleep averaged <span className="font-semibold text-nivarra-text-primary">2.4 hours</span>. Sleep continuity improved.
          </p>
        </div>

        {/* HYDRATION DRINK CARD */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card hover:border-nivarra-rose/20 transition-all flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-nivarra-text-secondary uppercase block mb-4">
              {t('dashboard.tracker.hydration')}
            </span>
            <div className="my-3">
              <div className="text-4xl font-semibold text-nivarra-text-primary">
                {hydrationCups}<span className="text-lg text-nivarra-text-muted font-normal ml-1">/10 Cups</span>
              </div>
              
              {/* Cup indicator blocks */}
              <div className="flex gap-1.5 mt-4">
                {[...Array(10)].map((_, i) => (
                  <div 
                    key={i} 
                    className={`flex-1 h-6 rounded-md transition-all duration-300 ${i < hydrationCups ? 'bg-[#7B9DD4]' : 'bg-[#EAE7F0]'}`}
                  />
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 pt-2">
            <button 
              onClick={() => handleUpdateHydration(-1)}
              className="flex-1 bg-nivarra-base hover:opacity-80 border border-nivarra-border text-nivarra-text-secondary font-bold text-xs py-1.5 rounded-xl cursor-pointer"
            >
              - Remove
            </button>
            <button 
              onClick={() => handleUpdateHydration(1)}
              className="flex-1 bg-nivarra-periwinkle/15 hover:opacity-85 text-[#7B9DD4] font-bold text-xs py-1.5 rounded-xl cursor-pointer"
            >
              + Log Cup
            </button>
          </div>
        </div>

        {/* MOVEMENT TRACKER */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card hover:border-nivarra-rose/20 transition-all flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold tracking-widest text-nivarra-text-secondary uppercase block mb-4">
              {t('dashboard.tracker.movement')}
            </span>
            <div className="my-3">
              <div className="text-4xl font-semibold text-nivarra-text-primary">
                42<span className="text-lg text-nivarra-text-muted font-normal ml-1">minutes</span>
              </div>
              <p className="text-xs text-nivarra-text-secondary font-normal mt-4">
                Structured restorative pacing reached 105% of target standard.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-nivarra-border/30">
            <span className="w-2 h-2 rounded-full bg-nivarra-teal animate-pulse" />
            <span className="text-xs font-semibold text-nivarra-teal">Daily Target Reached</span>
          </div>
        </div>

      </div>

      {/* TREND GRAPH AND POTENTIAL COOKING CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recharts Area Curve mapping Harmony Score changes */}
        <div className="bg-nivarra-surface border border-nivarra-border dark:border-transparent backdrop-blur-md rounded-3xl p-6 shadow-card lg:col-span-2 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <span className="text-[10px] font-bold tracking-widest text-[#C4789E] uppercase">
              Harmony Score Trend
            </span>
            <span className="text-[11px] font-semibold text-nivarra-text-secondary bg-nivarra-base px-3 py-1 rounded-full border border-nivarra-border/30">
              LAST 7 DAYS
            </span>
          </div>

          <div className="h-64 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHarmony" x1="0" y1="0" x2="0" y2="100%">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-nivarra-border)" />
                <XAxis 
                  dataKey="date" 
                  stroke="var(--color-nivarra-text-muted)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="var(--color-nivarra-text-muted)" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  ticks={[50, 60, 70, 80, 90, 100]}
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'var(--color-nivarra-surface)', 
                    borderRadius: '8px', 
                    border: '1px solid var(--color-nivarra-border)', 
                    color: 'var(--color-nivarra-text-primary)',
                    fontSize: '12px' 
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="var(--accent)" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorHarmony)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Highlight Banner Style */}
        <div className="bg-nivarra-teal rounded-3xl p-6 text-white flex flex-col justify-between shadow-card relative overflow-hidden">
          {/* Subtle decoration circles */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full translate-x-12 -translate-y-12" />
          
          <div>
            <span className="text-[9px] font-bold tracking-widest text-white/70 uppercase">
              Featured Recipe
            </span>
            <div className="inline-block bg-white/20 text-white text-[10px] font-semibold px-2 py-0.5 rounded-[4px] mt-4 mb-2">
              COOLING FLAVORS
            </div>
            <h3 className="font-sans text-2xl leading-snug font-bold mt-1 text-white">
              Ash Gourd & Mint Juice
            </h3>
            <p className="text-xs text-white/95 mt-3 leading-relaxed font-normal">
              Ideal for cooling body temperatures and calming active flushes during warm weather. Made in less than 10 minutes.
            </p>
          </div>

          <button 
            onClick={() => navigate('/kitchen')}
            className="text-left font-semibold text-xs border-b border-white inline-flex self-start pb-1 hover:text-white/80 transition-colors cursor-pointer mt-8 bg-transparent"
          >
            Read Recipes Guide
          </button>
        </div>

      </div>

      {/* SUPPORTIVE COMMUNITY SHARE BANNER */}
      <div className="bg-gradient-to-r from-nivarra-rose/5 via-[#9B84C4]/5 to-nivarra-rose/5 border border-nivarra-border/50 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xs animate-fade-in">
        <div className="space-y-1.5 flex-1 max-w-3xl">
          <div className="flex items-center gap-2 text-nivarra-rose text-xs font-semibold">
            <Heart size={14} className="fill-nivarra-rose text-nivarra-rose animate-pulse" />
            <span className="uppercase tracking-widest font-bold">NIVARRA SISTERHOOD</span>
          </div>
          <h2 className="text-xl font-bold text-nivarra-text-primary tracking-tight">Share Your Journey With Us</h2>
          <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
            Your menopause path is unique, but you do not navigate it alone. Submit anonymous system feedback, suggest a herbal tracking recipe, or write your recovery story to inspire others.
          </p>
        </div>
        <button
          onClick={() => navigate('/share-experience')}
          className="bg-[#C4789E] hover:opacity-95 text-white font-bold text-xs px-6 py-3.5 rounded-xl cursor-pointer shadow-xs border-none transition-all flex items-center gap-2 shrink-0 md:self-auto h-11"
        >
          <span>Share Your Experience</span>
          <ArrowRight size={14} />
        </button>
      </div>

      {/* RITUAL MODAL CONTROL */}
      {isRitualModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in"
          style={{ backgroundColor: darkMode ? 'rgba(15, 13, 20, 0.75)' : 'rgba(26, 21, 35, 0.5)' }}
        >
          <div 
            className="bg-white dark:bg-[#1A1723] border border-[#EAE7F0] dark:border-white/10 rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl relative"
            style={{ backgroundColor: 'var(--surface)', color: 'var(--text-primary)' }}
          >
            <button 
              onClick={() => setIsRitualModalOpen(false)}
              className="absolute top-4 right-4 text-nivarra-text-muted hover:text-nivarra-text-primary text-xl font-bold cursor-pointer bg-transparent border-none focus:outline-none"
              style={{ color: 'var(--text-muted)' }}
            >
              &times;
            </button>
            <div className="mb-6 text-center">
              <span className="text-[10px] font-bold tracking-widest text-[#C4789E] uppercase block mb-1">ALIGNMENT GUIDE</span>
              <h3 className="font-sans text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Today's Ritual</h3>
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Simple physical and herbal steps to balance core temperature.</p>
            </div>

            <div className="space-y-3.5">
              {rituals.map(rit => {
                const isCompleted = completedRituals.includes(rit.id);
                return (
                  <div 
                    key={rit.id}
                    onClick={() => handleToggleRitual(rit.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-3 ${
                      isCompleted 
                        ? 'bg-[#C4789E]/10 dark:bg-[#C4789E]/15 border-[#C4789E]/40 dark:border-[#C4789E]/50' 
                        : 'bg-[#F4F2FB] dark:bg-[#231F2E] border-[#EAE7F0] dark:border-white/10 hover:bg-[#EAE7F2] dark:hover:bg-[#2C273A]'
                    }`}
                  >
                    <div className="pt-0.5 shrink-0">
                      <CheckCircle size={18} className={isCompleted ? 'text-[#C4789E]' : 'text-nivarra-text-muted'} />
                    </div>
                    <div>
                      <div className="flex justify-between items-center">
                        <h4 
                          className={`text-xs font-bold ${isCompleted ? 'text-[#C4789E] line-through opacity-85' : 'text-[#1A1523] dark:text-[#F3F1F5]'}`}
                        >
                          {rit.name}
                        </h4>
                        <span className="text-[10px] font-semibold text-nivarra-text-muted whitespace-nowrap ml-2" style={{ color: 'var(--text-muted)' }}>{rit.duration}</span>
                      </div>
                      <p className="text-[11px] mt-1 leading-relaxed text-[#6B6578] dark:text-[#ADA8B6]">
                        {rit.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex gap-4">
              <button 
                onClick={() => setIsRitualModalOpen(false)}
                className="flex-1 bg-[#F4F2FB] dark:bg-[#231F2E] hover:opacity-90 border border-[#EAE7F0] dark:border-white/10 text-[#6B6578] dark:text-[#ADA8B6] text-xs font-semibold py-3 rounded-full transition-colors cursor-pointer"
              >
                Close
              </button>
              <button 
                onClick={() => {
                  setCompletedRituals(rituals.map(r => r.id));
                  dbStore.addLog({
                    log_date: new Date().toISOString().split('T')[0],
                    hot_flash_intensity: 2,
                    sleep_quality: 5,
                    energy_level: 90,
                    joint_comfort: 5,
                    mood: 'Calm',
                    skin_notes: 'Hydrated after cooling drinks',
                    vaginal_comfort_notes: 'None',
                    hydration_cups: hydrationCups,
                    movement_minutes: 42
                  });
                  setIsRitualModalOpen(false);
                }}
                className="flex-1 bg-nivarra-rose hover:opacity-95 text-white text-xs font-semibold py-3 rounded-full shadow-card transition-all border-none cursor-pointer"
              >
                Complete All & Log
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
export { DashboardPage };
