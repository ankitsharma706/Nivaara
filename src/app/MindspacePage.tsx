/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { 
  Trash2, Play, StopCircle, ArrowRight, Video, Clapperboard, 
  Volume2, Music, PenTool, Brain, X, ArrowLeft, Heart
} from 'lucide-react';

interface SavedJournal {
  id: string;
  prompt: string;
  text: string;
  date: string;
}

export default function MindspacePage() {
  const { t } = useThemeLanguage();
  
  // Clean, progressive Tab layout
  const [activeSubTab, setActiveSubTab] = useState<'journal' | 'media' | 'movies' | 'sounds'>('journal');

  // Journaling Prompts
  const [journalPrompts] = useState([
    { id: 'p1', title: 'Reflecting on Body Changes', text: 'What is my body feeling today? How can I support myself during this natural cycle?' },
    { id: 'p2', title: 'Tracking Flashes and Warmth', text: 'When did I feel temperature changes today? What cooling techniques or calm breathing helped me?' },
    { id: 'p3', title: 'Sleep and Energy', text: 'How is my sleep and morning energy? What does my body need to feel fully rested?' }
  ]);
  const [selectedPrompt, setSelectedPrompt] = useState(journalPrompts[0]);
  const [journalText, setJournalText] = useState('');
  const [journalSavedList, setJournalSavedList] = useState<SavedJournal[]>(() => {
    const saved = localStorage.getItem('nivarra_journals');
    return saved ? JSON.parse(saved) : [
      {
        id: 'j1',
        prompt: 'Reflecting on Body Changes',
        text: 'Had a warm flash during my team meeting today. Instead of feeling stressed, I took dynamic slow regular breaths. The flush settled very quickly, and I felt immediately back in control.',
        date: '2026-06-06'
      }
    ];
  });

  // Sound loops play simulation states
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioVolume, setAudioVolume] = useState(60);

  // Detailed Modal Overlay states for User Request 3
  const [selectedJournal, setSelectedJournal] = useState<SavedJournal | null>(null);
  const [playingVideo, setPlayingVideo] = useState<any>(null);

  // Esc keydown key event listener
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedJournal(null);
        setPlayingVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const relaxAudios = [
    { id: 'sn_rain', name: 'Gentle Monsoon Rain', desc: 'Soothes sensory pathways and promotes deeper restorative rest.', duration: 'Continuous', category: 'Ambient Rain' },
    { id: 'sn_flute', name: 'Calming Flute and Sitar', desc: 'Soft acoustic music to quieten an overactive or warm mind.', duration: 'Continuous', category: 'Instrumental' },
    { id: 'sn_ocean', name: 'Slow Ocean Waves', desc: 'Rhythmic sea waves that align with slow, steady breathing.', duration: 'Continuous', category: 'Nature' },
    { id: 'sn_nidra', name: 'Guided Relaxation', desc: 'Vocal guidance to ease body tension and fall asleep comfortably.', duration: '15:20', category: 'Voice Guide' }
  ];

  // Curated comforting movies list
  const movieSuggestions = [
    { 
      id: 'mv_1', 
      title: 'The Great Indian Kitchen', 
      recommendationWhy: 'A comforting, direct insight into family and home. Wonderful to watch while sipping warm chamomile tea.', 
      image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=300&auto=format&fit=crop',
      genre: 'Drama',
      tag: 'Relaxing Story'
    },
    { 
      id: 'mv_2', 
      title: 'Dear Zindagi', 
      recommendationWhy: 'A gentle look at emotional wellness, healing, life transitions, and talking through your feelings.', 
      image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=300&auto=format&fit=crop',
      genre: 'Warm Drama',
      tag: 'Stress Relief'
    },
    { 
      id: 'mv_3', 
      title: 'Life in Colour with David Attenborough', 
      recommendationWhy: 'Rich, restful wildlife visuals showing the earth’s natural beauty. Great for lowering cognitive strain.', 
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=300&auto=format&fit=crop',
      genre: 'Documentary',
      tag: 'Restful Visuals'
    },
    { 
      id: 'mv_4', 
      title: 'Queen', 
      recommendationWhy: 'An empowering, joyful story of discovering self-worth, making friends, and embracing new chapters.', 
      image: 'https://images.unsplash.com/photo-1524712245354-2c4e5e7134cd?q=80&w=300&auto=format&fit=crop',
      genre: 'Comedy',
      tag: 'Lighthearted'
    }
  ];

  // Educational videos list
  const educationalVideos = [
    { 
      id: 'vd_1', 
      title: 'Understanding Hormonal Transitions', 
      author: 'Dr. Anjali Deshmukh',
      duration: '12:40 Min',
      benefit: 'Expert Medical Guidance',
      desc: 'Understand how changing hormone pathways affect body temperature, rest patterns, and daily energy levels.',
      url: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=300&auto=format&fit=crop'
    },
    { 
      id: 'vd_2', 
      title: 'Ayurvedic Heat Cooling Practices', 
      author: 'Suman Rao',
      duration: '18:15 Min',
      benefit: 'Holistic Nutrition',
      desc: 'Learn how to blend cooling spices, brew herbal teas, and plan healthy menus to soothe internal heat.',
      url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=300&auto=format&fit=crop'
    },
    { 
      id: 'vd_3', 
      title: 'Guided Relaxation for Restful Sleep', 
      author: 'Dr. Meera Vasudevan',
      duration: '22:30 Min',
      benefit: 'Relaxation Practice',
      desc: 'A physical body relaxation guide designed to calm your central nervous system for uninterrupted sleep.',
      url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=300&auto=format&fit=crop'
    }
  ];

  const handleSaveJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const newJournal: SavedJournal = {
      id: Date.now().toString(),
      prompt: selectedPrompt.title,
      text: journalText,
      date: new Date().toISOString().split('T')[0]
    };

    const updated = [newJournal, ...journalSavedList];
    setJournalSavedList(updated);
    localStorage.setItem('nivarra_journals', JSON.stringify(updated));
    setJournalText('');
  };

  const handleDeleteJournal = (id: string) => {
    const updated = journalSavedList.filter(j => j.id !== id);
    setJournalSavedList(updated);
    localStorage.setItem('nivarra_journals', JSON.stringify(updated));
  };

  const handleToggleSound = (id: string) => {
    if (playingAudioId === id) {
      setPlayingAudioId(null);
    } else {
      setPlayingAudioId(id);
    }
  };

  return (
    <div id="mindspace-container" className="w-full pb-12 space-y-8 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-nivarra-border dark:border-[#2C283A] pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#9B84C4] font-bold bg-[#9B84C4]/10 px-3 py-1 rounded-full">Mental &amp; Emotional Wellness</span>
          <h1 className="text-3xl font-bold mt-2 text-nivarra-text-primary tracking-tight">Mindspace</h1>
          <p className="text-sm text-nivarra-text-secondary leading-relaxed mt-1.5 max-w-2xl">
            A quiet, comfortable space to help calm your thoughts. Save your journal notes, play soothing background sounds, watch helpful guide videos, or find a comforting movie.
          </p>
        </div>

        {/* Tab selection toggles */}
        <div className="w-full lg:w-auto overflow-x-auto scrollbar-none shrink-0" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          <div 
            className="inline-flex items-center"
            style={{
              background: 'var(--surface, #FFFFFF)',
              border: '1px solid rgba(155, 132, 196, 0.2)',
              borderRadius: '9999px',
              padding: '4px',
              gap: '2px',
              whiteSpace: 'nowrap'
            }}
          >
            {[
              { id: 'journal', label: 'Journal' },
              { id: 'sounds', label: 'Relax Sounds' },
              { id: 'media', label: 'Videos' },
              { id: 'movies', label: 'Movies' }
            ].map(tb => {
              const isActive = activeSubTab === tb.id;
              return (
                <button
                  id={`mindspace-tab-${tb.id}`}
                  key={tb.id}
                  onClick={() => setActiveSubTab(tb.id as any)}
                  className="relative flex items-center justify-center cursor-pointer border-none select-none"
                  style={{
                    padding: '8px 20px',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: isActive ? 500 : 400,
                    color: isActive ? '#FFFFFF' : 'var(--nivarra-text-secondary, #6B6578)',
                    transition: 'color 200ms ease',
                    background: 'transparent',
                    outline: 'none'
                  }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="mindspace-tab-indicator"
                      className="absolute inset-0"
                      style={{
                        background: '#9B84C4',
                        borderRadius: '9999px',
                        zIndex: 0
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 35
                      }}
                    />
                  )}
                  <span className="relative z-10">{tb.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* DYNAMIC PROGRESSIVE VIEWS */}

      {/* SUB-VIEW A: PRIVATE JOURNAL */}
      {activeSubTab === 'journal' && (
        <div id="view-journal" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-slide-in">
          
          {/* Selected prompt logging card */}
          <div className="lg:col-span-7 bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
            <div className="border-b border-nivarra-border dark:border-[#2C283A]/30 pb-3 flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#9B84C4]/15 text-[#9B84C4] flex items-center justify-center">
                <PenTool size={18} />
              </div>
              <div>
                <h3 className="text-lg text-nivarra-text-primary font-bold">Write in Your Journal</h3>
                <p className="text-xs text-nivarra-text-secondary">Choose a reflection guideline below and write your thoughts.</p>
              </div>
            </div>
            
            <div className="space-y-4 mt-2">
              
              {/* Select prompt selection slider control */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-nivarra-text-muted uppercase tracking-wider">CHOOSE A JOURNAL PROMPT</label>
                <div className="grid grid-cols-1 gap-2.5">
                  {journalPrompts.map(p => (
                    <button 
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedPrompt(p)}
                      className={`text-left text-xs p-4 rounded-xl border leading-relaxed transition-all cursor-pointer ${selectedPrompt.id === p.id ? 'bg-[#9B84C4]/10 border-[#9B84C4]/40 text-nivarra-text-primary font-semibold' : 'bg-nivarra-base border-nivarra-border hover:border-[#9B84C4]/30 text-nivarra-text-secondary'}`}
                    >
                      <span className="font-bold text-nivarra-text-primary block">{p.title}</span>
                      <span className="text-[11px] text-nivarra-text-secondary mt-1 block font-normal">{p.text}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input area to save logs */}
              <form onSubmit={handleSaveJournal} className="space-y-4 pt-2">
                <textarea 
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                  placeholder="Type your notes and thoughts here dynamically..."
                  rows={4}
                  className="w-full bg-nivarra-base border border-nivarra-border rounded-xl p-4 text-xs font-normal text-nivarra-text-primary focus:border-[#9B84C4]"
                  required
                />

                <button 
                  type="submit"
                  className="w-full bg-[#9B84C4] hover:opacity-95 text-white py-3 rounded-full font-bold text-xs shadow-sm transition-all border-none cursor-pointer"
                >
                  Save Entry to Saved Archive
                </button>
              </form>

            </div>
          </div>

          {/* HISTORICAL JOURNAL ENTRIES LIST */}
          <div className="lg:col-span-5 bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
            <div className="border-b border-nivarra-border dark:border-[#2C283A]/30 pb-3">
              <h4 className="text-base font-bold text-nivarra-text-primary">Saved Journal Entries</h4>
              <p className="text-xs text-nivarra-text-secondary">Your journals are saved in your local workspace memory safely.</p>
            </div>
            
            <div className="space-y-4 max-h-[380px] overflow-y-auto scrollbar-thin pr-1">
              {journalSavedList.map(j => (
                <div 
                  key={j.id} 
                  onClick={() => setSelectedJournal(j)}
                  className="p-4 bg-nivarra-base rounded-xl border border-nivarra-border/35 relative group cursor-pointer hover:border-[#9B84C4]/50 hover:bg-nivarra-base/80 transition-all duration-300"
                  title="Click to view full entry detailed text"
                >
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteJournal(j.id);
                    }}
                    className="absolute top-4 right-4 text-nivarra-text-muted hover:text-nivarra-rose transition-colors opacity-0 group-hover:opacity-100 cursor-pointer bg-transparent border-none"
                    title="Delete entry safely"
                  >
                    <Trash2 size={13} />
                  </button>
                  <div className="flex justify-between items-center pr-6">
                    <span className="text-xs font-bold text-[#9B84C4] tracking-wide">{j.prompt}</span>
                    <span className="text-[10px] text-nivarra-text-muted font-mono">{j.date}</span>
                  </div>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed mt-2.5 font-normal">
                    {j.text}
                  </p>
                </div>
              ))}

              {journalSavedList.length === 0 && (
                <div className="text-center py-12 border-2 border-dashed border-nivarra-border rounded-xl text-nivarra-text-muted text-xs">
                  No journals stored yet. Take a moment to write down your thoughts.
                </div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* SUB-VIEW B: RELAX SOUNDS */}
      {activeSubTab === 'sounds' && (
        <div id="view-sounds" className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-slide-in">
          
          <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card space-y-5">
            <h3 className="text-lg text-nivarra-text-primary font-bold">Calming Relaxation Sounds</h3>
            <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
              Acoustic audio patterns that help calm your system. Select a sound track to play in the background while you relax.
            </p>

            {/* Simulated sound mixer panel */}
            <div className="bg-nivarra-base border border-nivarra-border/40 p-5 rounded-xl space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-extrabold text-nivarra-text-secondary uppercase tracking-wider">SOUND LEVEL MIXER</span>
                <span className="text-xs text-[#9B84C4] font-bold flex items-center gap-1">
                  <Volume2 size={14} />
                  {audioVolume}% Output
                </span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={audioVolume}
                onChange={(e) => setAudioVolume(Number(e.target.value))}
                className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#9B84C4]"
              />
              <div className="flex justify-between text-[9px] text-nivarra-text-muted font-normal uppercase tracking-wider">
                <span>Quiet</span>
                <span>Moderate Level</span>
                <span>Maximum Out</span>
              </div>
            </div>

            <div className="space-y-3.5">
              {relaxAudios.map(aud => {
                const isPlaying = playingAudioId === aud.id;
                return (
                  <div 
                    key={aud.id}
                    className={`p-4 rounded-xl border flex items-center justify-between transition-all duration-300 ${isPlaying ? 'bg-nivarra-surface dark:bg-[#252130] border-[#9B84C4] shadow-sm' : 'bg-nivarra-base/50 border-nivarra-border/40 hover:border-nivarra-rose/25'}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${isPlaying ? 'bg-[#9B84C4]/15 text-[#9B84C4]' : 'bg-nivarra-base text-nivarra-text-muted border border-nivarra-border/20'}`}>
                        <Music size={18} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-bold text-nivarra-text-primary">{aud.name}</h4>
                          <span className="text-[9px] font-bold bg-[#FAF8FF] dark:bg-[#1C1A24] text-[#9B84C4] border border-[#9B84C4]/20 px-2 py-0.5 rounded-full">{aud.category}</span>
                        </div>
                        <p className="text-[10px] text-nivarra-text-secondary mt-0.5 font-normal leading-relaxed">{aud.desc}</p>
                      </div>
                    </div>

                    <button 
                      onClick={() => handleToggleSound(aud.id)}
                      className={`p-2.5 rounded-full shadow-xs transition-all cursor-pointer border-none ${isPlaying ? 'bg-[#9B84C4] text-white hover:opacity-90' : 'bg-nivarra-base text-nivarra-text-primary hover:text-nivarra-rose border border-nivarra-border'}`}
                    >
                      {isPlaying ? <StopCircle size={15} /> : <Play size={15} />}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-nivarra-base border border-nivarra-border rounded-2xl p-6 space-y-3 text-xs text-nivarra-text-secondary">
              <h4 className="text-base font-bold text-nivarra-text-primary flex items-center gap-2">
                <Brain size={18} className="text-[#9B84C4]" />
                Sound Relaxation Therapy
              </h4>
              <p className="leading-relaxed font-normal">
                Hormonal changes can sometimes make you more sensitive to ambient noise, temperature variations, or sudden stress flushes.
              </p>
              <p className="leading-relaxed font-normal">
                Playing soft sound tracks while sitting calmly or practicing deep breathing serves to calm your mind, ease physical discomfort, and promote quick temperature management.
              </p>
            </div>
            
            <div className="p-6 bg-nivarra-rose/5 border border-nivarra-rose/15 rounded-2xl space-y-2">
              <span className="text-[10px] font-extrabold text-nivarra-rose uppercase tracking-widest block">DAILY MEDITATION TIP</span>
              <p className="text-xs text-nivarra-text-primary font-bold">5-Minutes Breathing + Ocean Waves sound</p>
              <p className="text-xs text-nivarra-text-secondary leading-normal font-normal">Play the Ocean Waves track while you sit quietly and work on your breathing in the Wellness page.</p>
            </div>
          </div>

        </div>
      )}

      {/* SUB-VIEW C: EDUCATIONAL VIDEOS */}
      {activeSubTab === 'media' && (
        <div id="view-media" className="space-y-6 animate-slide-in">
          
          <div className="bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border shadow-card">
            <h2 className="text-xl text-nivarra-text-primary font-semibold">Educational Videos</h2>
            <p className="text-xs text-nivarra-text-secondary font-normal mt-1 max-w-xl">
              Medically supported educational guides to help explain biological changes, body temperature regulation, and sleep patterns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationalVideos.map(vd => (
              <div 
                key={vd.id}
                className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card overflow-hidden flex flex-col justify-between hover:border-[#9B84C4]/30 transition-all group"
              >
                <div className="relative h-44 overflow-hidden bg-nivarra-base">
                  <img 
                    src={vd.url} 
                    alt={vd.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-900/35 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-white text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Video size={18} className="ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 right-3 bg-slate-950/80 text-white text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                    {vd.duration}
                  </span>
                </div>

                <div className="p-5 space-y-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center text-[10px] font-bold text-[#9B84C4] uppercase">
                      <span>{vd.author}</span>
                      <span className="text-[9px] bg-nivarra-base px-2 py-0.5 rounded-full border border-nivarra-border">{vd.benefit}</span>
                    </div>
                    <h4 className="text-base font-bold text-nivarra-text-primary mt-2 leading-snug">
                      {vd.title}
                    </h4>
                    <p className="text-xs text-nivarra-text-secondary font-normal leading-relaxed mt-2">
                      {vd.desc}
                    </p>
                  </div>

                  <button 
                    type="button"
                    onClick={() => setPlayingVideo(vd)}
                    className="w-full mt-2 bg-[#9B84C4]/10 hover:bg-[#9B84C4]/15 border-none text-[#9B84C4] text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-[#9B84C4]"
                  >
                    <span>Play Guide Video</span>
                    <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* SUB-VIEW D: CURATED MOVIES */}
      {activeSubTab === 'movies' && (
        <div id="view-movies" className="space-y-6 animate-slide-in">
          
          <div className="bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border shadow-card">
            <h2 className="text-xl text-nivarra-text-primary font-semibold">Curated Movie Suggestions</h2>
            <p className="text-xs text-nivarra-text-secondary font-normal mt-1 max-w-xl">
              Curated uplifting, comfort-heavy cinema designed to bring laughter, stress relief, and a peaceful mood to your evening.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {movieSuggestions.map(mv => (
              <div 
                key={mv.id}
                className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img 
                    src={mv.image} 
                    alt={mv.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <span className="absolute top-3 left-3 bg-nivarra-surface/95 text-[9px] font-extrabold text-[#9B84C4] uppercase tracking-wide px-2.5 py-1 rounded-full border border-nivarra-border/20 shadow-sm">
                    {mv.genre}
                  </span>
                </div>

                <div className="p-4.5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[9px] font-bold text-[#E8A94A] uppercase tracking-wider block">{mv.tag}</span>
                    <h4 className="text-sm font-bold text-nivarra-text-primary mt-1 leading-snug">
                      {mv.title}
                    </h4>
                    <p className="text-[11px] text-nivarra-text-secondary font-normal leading-relaxed mt-2">
                      {mv.recommendationWhy}
                    </p>
                  </div>

                  <div className="border-t border-nivarra-border dark:border-[#2C283A]/30 pt-3 flex items-center justify-between text-xs font-bold mt-2">
                    <span className="text-xs text-nivarra-text-secondary">Watch: Netflix, Prime</span>
                    <span className="text-[#9B84C4] cursor-pointer hover:underline flex items-center gap-0.5">
                      Stream
                      <Clapperboard size={12} />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ======================================= */}
      {/* JOURNAL DETAIL POPUP VIEW MODAL */}
      {/* ======================================= */}
      {selectedJournal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-sm animate-fade-in text-left">
          <div className="bg-nivarra-surface rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-nivarra-border relative animate-slide-in">
            {/* Upper Right Close X */}
            <button 
              onClick={() => setSelectedJournal(null)}
              className="absolute top-4 right-4 text-nivarra-text-secondary hover:text-[#9B84C4] p-1.5 rounded-lg hover:bg-[#9B84C4]/10 transition-colors focus:outline-none focus:ring-1 focus:ring-[#9B84C4] cursor-pointer border-none bg-transparent"
              title="Close journal viewer"
            >
              <X size={16} />
            </button>

            <div className="space-y-4">
              <div className="border-b border-nivarra-border dark:border-slate-800 pb-3">
                <span className="text-[10px] font-bold text-[#9B84C4] uppercase block tracking-wider">Saved Entry Overview</span>
                <h3 className="text-base font-bold text-nivarra-text-primary mt-0.5">{selectedJournal.prompt}</h3>
                <span className="text-[10px] text-nivarra-text-muted font-mono block mt-1">Logged: {selectedJournal.date}</span>
              </div>

              <div className="p-4 bg-nivarra-base/60 rounded-xl border border-nivarra-border dark:border-slate-800 max-h-[300px] overflow-y-auto text-xs md:text-sm leading-relaxed text-nivarra-text-primary italic whitespace-pre-wrap">
                "{selectedJournal.text}"
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedJournal(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-white bg-[#9B84C4] hover:opacity-95 px-4 py-2 rounded-xl cursor-pointer transition-all focus:outline-none focus:ring-1 focus:ring-[#9B84C4] border-none"
                >
                  <ArrowLeft size={13} />
                  <span>Back to journal log</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================= */}
      {/* CINEMATIC GUIDE VIDEO POPUP PLAYER MODAL */}
      {/* ======================================= */}
      {playingVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in text-left">
          <div className="bg-[#120F1D] text-white rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl border border-slate-800 relative animate-slide-in">
            {/* Close Upper Right X */}
            <button 
              onClick={() => setPlayingVideo(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors focus:outline-none focus:ring-1 focus:ring-[#9B84C4] cursor-pointer border-none bg-transparent"
              title="Close guide stream player"
            >
              <X size={16} />
            </button>

            <div className="space-y-4">
              {/* Animated Cinematic Player Container */}
              <div className="relative h-56 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center">
                <img 
                  src={playingVideo.url} 
                  alt={playingVideo.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-45 pointer-events-none"
                />
                
                {/* Visual pulse indicator overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#9B84C4] text-white flex items-center justify-center shadow-lg animate-pulse">
                    <Video size={18} className="ml-0.5" />
                  </div>
                  <span className="text-[10px] tracking-widest text-[#9B84C4]/90 font-bold uppercase animate-bounce">STREAMING LAB VIDEO GUIDE</span>
                </div>

                {/* Simulated Seekbar */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-slate-950 to-transparent space-y-1.5">
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#9B84C4] w-1/3 rounded-full" />
                  </div>
                  <div className="flex justify-between text-[8px] text-gray-400">
                    <span>01:42</span>
                    <span>{playingVideo.duration}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <div className="flex justify-between items-center text-[9px] font-bold text-[#9B84C4] uppercase">
                  <span>Author: {playingVideo.author}</span>
                  <span>Impact: {playingVideo.benefit}</span>
                </div>
                <h3 className="text-base font-black text-slate-100">{playingVideo.title}</h3>
                <p className="text-xs text-gray-400 font-normal leading-relaxed">{playingVideo.desc}</p>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setPlayingVideo(null)}
                  className="text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-100 px-4 py-2 rounded-xl cursor-pointer transition-all focus:outline-none focus:ring-1 focus:ring-slate-500 border-none"
                >
                  Close Player
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
export { MindspacePage };
