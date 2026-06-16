/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, MusicNotes, SpeakerHigh, CaretLeft, CaretRight, Trash, Plus, Heart, Lock, Check, X, ArrowLeft, 
  Play as PPlay, Stop as PStop, Star, VideoCamera, CheckCircle, Warning, Clock, Playlist, HardDrives,
  SkipBack, SkipForward, PlayCircle, PauseCircle, Sun, Leaf, CloudRain, Shuffle,
  Timer, Lightning, BookmarkSimple
} from 'phosphor-react';

import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { dbStore } from '../lib/dbStore';
import { curatedPrompts, WarmPrompt } from '../data/prompts';
import bcrypt from 'bcryptjs';
import { JournalEntry } from '../types';

export function MindspacePage() {
  const { darkMode, t } = useThemeLanguage();
  
  const editorRef = useRef<HTMLDivElement>(null);
  const [activeVideoId, setActiveVideoId] = useState<string>('vd_1');
  const [activeMovieId, setActiveMovieId] = useState<string>('mv_1');
  const [videoSearchQuery, setVideoSearchQuery] = useState('');
  const [movieSearchQuery, setMovieSearchQuery] = useState('');
  
  // Clean, progressive Tab layout
  const [activeSubTab, setActiveSubTab] = useState<'journal' | 'sounds' | 'media' | 'movies'>('journal');
  const [isShuffleActive, setIsShuffleActive] = useState(false);

  // --- PRIVATE JOURNAL WORKFLOWS ---

  // Curated prompts bank integration
  const [currentPrompt, setCurrentPrompt] = useState<WarmPrompt>(() => {
    return curatedPrompts.find(p => p.id === 'p_body_1') || curatedPrompts[0];
  });
  const [journalText, setJournalText] = useState('');
  const [selectedMood, setSelectedMood] = useState<string>('Steady'); // Default mood

  // Choose a random helper placeholder choice
  const [placeholderText] = useState(() => {
    const choices = [
      "Pour your thoughts onto this quiet page...",
      "How did your physical temple feel today? Speak gently to it...",
      "What did your heart carry today? This paper holds it safely...",
      "Write down the small, soft wonders of your day...",
      "Let the words flow, as warm as cardamom in warm milk..."
    ];
    return choices[Math.floor(Math.random() * choices.length)];
  });
  
  const [isPromptPanelOpen, setIsPromptPanelOpen] = useState(false);
  const [alternativePrompts, setAlternativePrompts] = useState<WarmPrompt[]>([]);

  // Locks and security parameters
  const [isJournalLocked, setIsJournalLocked] = useState(() => {
    const prefs = dbStore.getPreferences();
    return !!prefs.journal_pin_hash;
  });
  const [pinInput, setPinInput] = useState<string[]>(['', '', '', '']);
  const [setupPinInput, setSetupPinInput] = useState<string[]>(['', '', '', '']);
  const [setupPinConfirmInput, setSetupPinConfirmInput] = useState<string[]>(['', '', '', '']);
  const [showSetupPinOverlay, setShowSetupPinOverlay] = useState(false);
  const [pinError, setPinError] = useState('');

  // Draft Autosaving
  const [autosaveStatus, setAutosaveStatus] = useState<'idle' | 'saving' | 'saved'>('saved');

  // Bloom animation trigger
  const [isLotusBlooming, setIsLotusBlooming] = useState(false);

  // History Detail view overlays
  const [selectedHistoryJournal, setSelectedHistoryJournal] = useState<JournalEntry | null>(null);

  // Loaded journal entries state
  const [journalSavedList, setJournalSavedList] = useState<JournalEntry[]>(() => {
    return dbStore.getJournalEntries();
  });

  // Load draft on mount if applicable
  useEffect(() => {
    const draft = dbStore.getJournalDraft();
    if (draft && draft.prompt_text === currentPrompt.text) {
      setJournalText(draft.entry_text);
      if (editorRef.current) {
        editorRef.current.innerText = draft.entry_text;
      }
      if (draft.mood) setSelectedMood(draft.mood);
    } else {
      setJournalText('');
      if (editorRef.current) {
        editorRef.current.innerText = '';
      }
    }
  }, [currentPrompt]);

  // Debouncing autosave effect (800ms spacing check)
  useEffect(() => {
    if (!journalText.trim()) {
      setAutosaveStatus('idle');
      return;
    }
    setAutosaveStatus('saving');
    const timer = setTimeout(() => {
      dbStore.saveJournalDraft({
        prompt_text: currentPrompt.text,
        entry_text: journalText,
        updated_at: new Date().toISOString(),
        mood: selectedMood
      });
      setAutosaveStatus('saved');
    }, 800);
    return () => clearTimeout(timer);
  }, [journalText, selectedMood, currentPrompt]);

  // Sound loops play simulation states
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioVolume, setAudioVolume] = useState(60);

  // Detailed Modal overlay for videos
  const [playingVideo, setPlayingVideo] = useState<any>(null);

  // Esc keydown listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedHistoryJournal(null);
        setPlayingVideo(null);
        setIsPromptPanelOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // --- ACTIONS HANDLERS ---

  const handleNextPrompt = () => {
    const currentIndex = curatedPrompts.findIndex(p => p.id === currentPrompt.id);
    const nextIndex = (currentIndex + 1) % curatedPrompts.length;
    setCurrentPrompt(curatedPrompts[nextIndex]);
  };

  const handlePrevPrompt = () => {
    const currentIndex = curatedPrompts.findIndex(p => p.id === currentPrompt.id);
    const prevIndex = (currentIndex - 1 + curatedPrompts.length) % curatedPrompts.length;
    setCurrentPrompt(curatedPrompts[prevIndex]);
  };

  const handleKeyboardPinInput = (val: string, index: number, scope: 'login' | 'setup' | 'setupConfirm') => {
    if (!/^\d*$/.test(val)) return;
    const targetArr = scope === 'login' ? pinInput : scope === 'setup' ? setupPinInput : setupPinConfirmInput;
    const setterArr = scope === 'login' ? setPinInput : scope === 'setup' ? setSetupPinInput : setSetupPinConfirmInput;

    const updated = [...targetArr];
    updated[index] = val.substring(val.length - 1);
    setterArr(updated);

    // Focus next on input
    if (val && index < 3) {
      const nextInput = document.getElementById(`pin-${scope}-${index + 1}`);
      nextInput?.focus();
    }

    // Verify if completed
    const pinStr = updated.join('');
    if (pinStr.length === 4) {
      if (scope === 'login') {
        handleVerifyPin(pinStr);
      }
    }
  };

  const handleVerifyPin = (enteredPin: string) => {
    const prefs = dbStore.getPreferences();
    if (!prefs.journal_pin_hash) return;
    try {
      const match = bcrypt.compareSync(enteredPin, prefs.journal_pin_hash);
      if (match) {
        setIsJournalLocked(false);
        setPinError('');
        setPinInput(['', '', '', '']);
      } else {
        setPinError('Incorrect PIN. Speak gently to your memory, try again.');
        setPinInput(['', '', '', '']);
        document.getElementById('pin-login-0')?.focus();
      }
    } catch (e) {
      console.error(e);
      setPinError('Security check faulted.');
    }
  };

  const handleSavePinSetup = () => {
    const pin1 = setupPinInput.join('');
    const pin2 = setupPinConfirmInput.join('');

    if (pin1.length !== 4) {
      setPinError('Please enter a complete 4-digit PIN first.');
      return;
    }
    if (pin1 !== pin2) {
      setPinError('PIN entries do not match. Try again.');
      return;
    }

    try {
      const hashedPin = bcrypt.hashSync(pin1, 8);
      dbStore.updatePreferences({ journal_pin_hash: hashedPin });
      setIsJournalLocked(false);
      setShowSetupPinOverlay(false);
      setPinError('');
      setSetupPinInput(['', '', '', '']);
      setSetupPinConfirmInput(['', '', '', '']);
      triggerToast('PIN lock set successfully. This space is now sealed.');
    } catch (e) {
      console.error(e);
      setPinError('Failed to hash PIN.');
    }
  };

  const handleDisablePin = () => {
    dbStore.updatePreferences({ journal_pin_hash: undefined });
    setIsJournalLocked(false);
    setShowSetupPinOverlay(false);
    triggerToast('Journal Lock disabled completely.');
  };

  const handleDeleteJournal = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = journalSavedList.filter(j => j.id !== id);
    localStorage.setItem('niv_journal', JSON.stringify(updated));
    setJournalSavedList(updated);
    triggerToast('Reflection deleted safely.');
  };

  const triggerToast = (msg: string) => {
    const toast = document.createElement('div');
    toast.className = "fixed bottom-5 right-5 z-[200] bg-emerald-600 text-white px-5 py-3 rounded-full text-xs font-bold shadow-lg flex items-center gap-2 animate-fade-in";
    toast.style.fontFamily = "Plus Jakarta Sans, sans-serif";
    toast.innerHTML = `✓ <span>${msg}</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('animate-fade-out');
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  };

  const [sleepTimer, setSleepTimer] = useState<string>('Always On');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [trackProgress, setTrackProgress] = useState(35);
  const [isTimerPopoverOpen, setIsTimerPopoverOpen] = useState(false);
  const [favTracks, setFavTracks] = useState<string[]>(['sn_rain']);
  const [videoWatchlist, setVideoWatchlist] = useState<string[]>(['vd_1', 'vd_2']);
  const [movieWatchlist, setMovieWatchlist] = useState<string[]>(['mv_2', 'mv_3']);
  const [videoCategory, setVideoCategory] = useState<string>('All');

  useEffect(() => {
    if (playingAudioId) {
      const interval = setInterval(() => {
        setTrackProgress(prev => (prev >= 100 ? 0 : prev + 0.5));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [playingAudioId]);

  const relaxAudios = [
    { id: 'sn_rain', name: 'Gentle Monsoon Canopy', desc: 'Rhythmic, slow-tempo raindrops cooling the mental atmosphere.', duration: 'Continuous', category: 'Rain and Water' },
    { id: 'sn_flute', name: 'Bhairavi Morning Flute', desc: 'Soothes body thermoregulation via peaceful sitar and flute vibrations.', duration: 'Continuous', category: 'Indian Classical' },
    { id: 'sn_ocean', name: 'Midnight Forest Whispers', desc: 'Symphonies of evening crickets and cooling rustling leaves.', duration: 'Continuous', category: 'Ambient Nature' },
    { id: 'sn_nidra', name: 'Deep Delta Somatic Bell', desc: 'Healing frequencies to align breathing rhythms and slow down heat loops.', duration: 'Continuous', category: 'Healing Tones' },
    { id: 'sn_waves', name: 'Ethereal Space Waves', desc: 'Ocean tide harmonics coupled with resting delta waves.', duration: 'Continuous', category: 'Sleep Waves' },
    { id: 'sn_binaural', name: 'Theta Brain Synchronic', desc: 'Precision entrainment pulses matching deep therapeutic sleep cycles.', duration: 'Continuous', category: 'Healing Tones' },
    { id: 'sn_wind', name: 'Himalayan Whispering Wind', desc: 'Soft wind chime acoustics that release cranial tension.', duration: 'Continuous', category: 'Ambient Nature' },
    { id: 'sn_focus', name: 'Alpine Stream Resonance', desc: 'Pure brook stream murmurs that ground creative focusing loops.', duration: 'Continuous', category: 'Focus Flow' },
    { id: 'sn_healing', name: 'Cosmic Solfeggio Tone', desc: '528Hz alignment vibrations to soothe hypothalamic thermal spikes.', duration: 'Continuous', category: 'Healing Tones' }
  ];

  const handleNextTrack = () => {
    const currentIndex = relaxAudios.findIndex(a => a.id === playingAudioId);
    let nextIndex = 0;
    if (currentIndex !== -1) {
      nextIndex = (currentIndex + 1) % relaxAudios.length;
    }
    setPlayingAudioId(relaxAudios[nextIndex].id);
    setTrackProgress(0);
  };

  const handlePrevTrack = () => {
    const currentIndex = relaxAudios.findIndex(a => a.id === playingAudioId);
    let prevIndex = 0;
    if (currentIndex !== -1) {
      prevIndex = (currentIndex - 1 + relaxAudios.length) % relaxAudios.length;
    }
    setPlayingAudioId(relaxAudios[prevIndex].id);
    setTrackProgress(0);
  };

  const movieSuggestions = [
    { 
      id: 'mv_1', 
      title: 'The Great Indian Kitchen', 
      recommendationWhy: 'A comforting, direct insight into family and home. Wonderful to watch while sipping warm chamomile tea.', 
      image: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=300&auto=format&fit=crop',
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
    },
    {
      id: 'mv_5',
      title: 'Taare Zameen Par',
      recommendationWhy: 'An emotionally resonant masterpiece showcasing love, understanding, and personal growth. Therapeutic and uplifting.',
      image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=300&auto=format&fit=crop',
      genre: 'Drama',
      tag: 'Emotional Resonance'
    },
    {
      id: 'mv_6',
      title: 'Amélie',
      recommendationWhy: 'A whimsical, color-saturated escape celebrating solitary kindnesses, human connections, and life’s small, quiet wonders.',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=300&auto=format&fit=crop',
      genre: 'Rom-com',
      tag: 'Whimsical Escape'
    },
    {
      id: 'mv_7',
      title: 'English Vinglish',
      recommendationWhy: 'A beautifully tender portrait of mid-life self-discovery, resilience, soft empowerment, and the pursuit of respect.',
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=300&auto=format&fit=crop',
      genre: 'Uplifting Family',
      tag: 'Self-Discovery'
    },
    {
      id: 'mv_8',
      title: 'My Neighbor Totoro',
      recommendationWhy: 'A soothing masterpiece of magical realism showing the serene countryside. Ultimate cognitive decompression.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=300&auto=format&fit=crop',
      genre: 'Classic Animation',
      tag: 'Warm Nostalgia'
    }
  ];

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
    },
    {
      id: 'vd_4',
      title: 'Cooling Pranayama & Breath Control',
      author: 'Acharya Vignesh',
      duration: '15:20 Min',
      benefit: 'Breath Practice',
      desc: 'Master cooling breathing techniques like Sheetali and Seetkari to rapidly vent core heat.',
      url: 'https://images.unsplash.com/photo-1536640712244-3c1bb0281ea4?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 'vd_5',
      title: 'Vagus Nerve Regulation & Calm',
      author: 'Dr. Shrinidhi Roy',
      duration: '10:45 Min',
      benefit: 'Neurological Wellness',
      desc: 'Simple physical exercises to stimulate your parasympathetic nervous system and restore thermal steady-state.',
      url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 'vd_6',
      title: 'Estrogen Cycles & Circadian Rhythms',
      author: 'Dr. Katherine Paul',
      duration: '14:30 Min',
      benefit: 'Sleep Science',
      desc: 'A clinical breakdown of how neurochemical surges reset your hypothalamus thermostat at night.',
      url: 'https://images.unsplash.com/photo-1511630104113-683ccd66397c?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 'vd_7',
      title: 'Gentle Joint Somatics & Rest',
      author: 'Yash Vardhan',
      duration: '19:10 Min',
      benefit: 'Somatic Healing',
      desc: 'Highly supportive joint release movements optimal for active cooling, swelling relief, and heavy body states.',
      url: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2adb?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 'vd_8',
      title: 'Hydration Science & Thermal Balancers',
      author: 'Nisha Aggarwal',
      duration: '11:15 Min',
      benefit: 'Dietary Mapping',
      desc: 'A scientific analysis of essential minerals, electrolytes, and cooling organic infusions.',
      url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=300&auto=format&fit=crop'
    }
  ];

  const filteredVideos = educationalVideos.filter(vd => 
    vd.title.toLowerCase().includes(videoSearchQuery.toLowerCase()) || 
    vd.author.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
    vd.desc.toLowerCase().includes(videoSearchQuery.toLowerCase()) ||
    vd.benefit.toLowerCase().includes(videoSearchQuery.toLowerCase())
  );

  const filteredMovies = movieSuggestions.filter(mv => 
    mv.title.toLowerCase().includes(movieSearchQuery.toLowerCase()) ||
    mv.recommendationWhy.toLowerCase().includes(movieSearchQuery.toLowerCase()) ||
    mv.genre.toLowerCase().includes(movieSearchQuery.toLowerCase()) ||
    mv.tag.toLowerCase().includes(movieSearchQuery.toLowerCase())
  );

  const pageBgColor = darkMode ? '#1A1723' : '#FAFBFF';
  const pageGradient = darkMode
    ? 'linear-gradient(180deg, rgba(244, 169, 138, 0.25) 0%, rgba(226, 232, 223, 0.25) 50%, rgba(124, 163, 156, 0.25) 100%)'
    : 'linear-gradient(180deg, rgba(244, 169, 138, 0.60) 0%, rgba(226, 232, 223, 0.40) 50%, rgba(124, 163, 156, 0.30) 100%)';

  return (
    <div 
      id="mindspace-page-wrapper"
      className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary relative border-none rounded-none shadow-none"
      style={{
        background: `${pageGradient}, ${pageBgColor}`,
        backgroundAttachment: 'fixed'
      }}
    >

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes gradientFlow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes eqBar1 { 0%, 100% { transform: scaleY(0.25); } 50% { transform: scaleY(1); } }
        @keyframes eqBar2 { 0%, 100% { transform: scaleY(0.8); } 50% { transform: scaleY(0.3); } }
        @keyframes eqBar3 { 0%, 100% { transform: scaleY(0.5); } 50% { transform: scaleY(0.9); } }
        .eq-bar-1 { animation: eqBar1 0.8s ease-in-out infinite; transform-origin: bottom; }
        .eq-bar-2 { animation: eqBar2 0.7s ease-in-out infinite; transform-origin: bottom; }
        .eq-bar-3 { animation: eqBar3 0.9s ease-in-out infinite; transform-origin: bottom; }
        .hide-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />

      {/* HEADER SECTION WITH NAVIGATION */}
      <div 
        className="bg-nivarra-surface dark:bg-[#231F2E] border border-nivarra-border/50 dark:border-white/5 rounded-[20px] shadow-card dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)] p-6 md:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative overflow-hidden transition-all duration-300"
        style={{
          background: darkMode
            ? 'linear-gradient(to right, rgba(196, 120, 158, 0.10) 0%, rgba(196, 120, 158, 0) 100%)'
            : 'linear-gradient(to right, rgba(196, 120, 158, 0.06) 0%, rgba(196, 120, 158, 0) 100%)'
        }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full pointer-events-none" />
        
        <div className="max-w-2xl text-left space-y-2 relative z-10">
          <span className="inline-block select-none px-3 py-1 text-[#C4789E] font-semibold text-[11px] uppercase tracking-[0.06em] rounded-full border border-[#C4789E]/20 bg-[#C4789E]/10 dark:bg-[#C4789E]/15 dark:border-[#C4789E]/25">
            Mental &amp; Emotional Wellness
          </span>
          <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>Mindspace</h1>
          <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal mt-1.5 max-w-2xl">
            Find emotional solace, track your private thoughts, listen to cooling natural sounds, and explore tranquil films.
          </p>
        </div>

        {/* Tab Selection Toggles */}
        <div className="w-full lg:w-auto overflow-x-auto scrollbar-none shrink-0 relative z-10" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          <div 
            className="inline-flex items-center"
            style={{
              background: darkMode ? '#231F2E' : '#F4F2FB',
              border: darkMode ? '1px solid #24222E' : '1px solid #EAE7F0',
              borderRadius: '9999px',
              padding: '4px',
              gap: '2px',
              whiteSpace: 'nowrap'
            }}
          >
            {[
              { id: 'journal', label: 'Journal' },
              { id: 'sounds', label: 'Music' },
              { id: 'media', label: 'Videos' },
              { id: 'movies', label: 'Movies' }
            ].map(tb => {
              const isActive = activeSubTab === tb.id;
              return (
                <button
                  key={tb.id}
                  onClick={() => setActiveSubTab(tb.id as any)}
                  className="relative flex items-center justify-center cursor-pointer border-none select-none"
                  style={{
                    padding: '8px 20px',
                    borderRadius: '9999px',
                    fontSize: '14px',
                    fontWeight: isActive ? 600 : 400,
                    color: isActive 
                      ? '#FFFFFF' 
                      : (darkMode ? '#A09AAD' : '#6B6578'),
                    transition: 'all 200ms ease',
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

      {/* CORE ALIGNED VIEWPORT GRID WITH REDESIGNED BACKGROUND CURVES AND SPACING */}
      <div className="w-full select-text bg-transparent border-none p-0 relative transition-all duration-300">
        
        {activeSubTab === 'journal' && (
          <div className="flex lg:flex-row flex-col gap-6 items-stretch w-full bg-transparent border-none shadow-none p-0 animate-slide-in">
            {/* CARD 1: WRITING WORKSPACE */}
            <div 
              className="w-full lg:w-[62%] shrink-0 bg-white dark:bg-[#231F2E] rounded-[20px] p-6 flex flex-col relative"
              style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
            >
              {isJournalLocked ? (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-transparent">
                  <div className="max-w-xs bg-nivarra-surface-raised border border-nivarra-border rounded-3xl p-6 shadow-xl space-y-4 flex flex-col items-center text-nivarra-text-primary font-sans w-full">
                    <div className="w-12 h-12 bg-[#9B84C4]/15 rounded-full flex items-center justify-center text-[#9B84C4] border border-[#9B84C4]/10">
                      <Lock size={20} />
                    </div>
                    
                    <div>
                      <h3 className="text-base font-bold text-nivarra-text-primary tracking-tight">Journal Protected</h3>
                      <p className="text-[11px] text-nivarra-text-secondary leading-relaxed mt-1">
                        Your personal thoughts are locked inside Nivarra's local memory space. Enter your 4-digit security PIN to unlock.
                      </p>
                    </div>

                    <div className="space-y-3 w-full">
                      {pinError && (
                        <div className="text-[10px] text-red-500 font-bold bg-red-50 border border-red-100 px-3 py-1.5 rounded-xl">
                          {pinError}
                        </div>
                      )}

                      {/* PIN inputs */}
                      <div className="flex gap-2.5 justify-center">
                        {pinInput.map((val, idx) => (
                          <input 
                            key={idx}
                            id={`pin-login-${idx}`}
                            type="password"
                            maxLength={1}
                            pattern="\d*"
                            inputMode="numeric"
                            value={val}
                            onChange={(e) => handleKeyboardPinInput(e.target.value, idx, 'login')}
                            className="w-10 h-10 bg-nivarra-base border border-nivarra-border rounded-xl text-center text-base font-bold text-nivarra-text-primary focus:border-[#9B84C4] outline-none"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {/* Date Strip & Prompt turn arrows */}
                  <div className="flex justify-between items-center select-none border-b border-nivarra-border pb-3">
                    <div className="text-[11px] uppercase tracking-wider font-bold text-[#9B84C4] bg-[#9B84C4]/10 px-3 py-1 rounded-full font-sans">
                      {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          const others = curatedPrompts.filter(p => p.id !== currentPrompt.id);
                          const randomP = others[Math.floor(Math.random() * others.length)];
                          setCurrentPrompt(randomP);
                          triggerToast("Daily prompt changed");
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#9B84C4]/10 hover:bg-[#9B84C4]/20 text-[#9B84C4] text-[10px] font-bold transition-all cursor-pointer border-none"
                        title="Draft a different daily self-reflection prompt"
                      >
                        <Shuffle size={11} weight="bold" />
                        <span>Change Question</span>
                      </button>
                      <button 
                        type="button" 
                        onClick={handlePrevPrompt}
                        className="p-1.5 rounded-full hover:bg-nivarra-base transition-colors border-none bg-transparent cursor-pointer text-nivarra-text-secondary"
                        title="Previous Prompt"
                      >
                        <CaretLeft size={16} weight="bold" />
                      </button>
                      <button 
                        type="button" 
                        onClick={handleNextPrompt}
                        className="p-1.5 rounded-full hover:bg-nivarra-base transition-colors border-none bg-transparent cursor-pointer text-nivarra-text-secondary"
                        title="Next Prompt"
                      >
                        <CaretRight size={16} weight="bold" />
                      </button>
                    </div>
                  </div>

                  {/* Prompt display (Prompt Zone - min-height 64px) */}
                  <div className="shrink-0 flex flex-col justify-center select-none" style={{ height: 'auto', minHeight: '64px' }}>
                    <span className="text-[9px] font-bold text-[#9B84C4] uppercase tracking-widest block mb-0.5 font-sans">DAILY DIARY PROMPT</span>
                    <h3 className="text-base font-bold text-nivarra-text-primary leading-relaxed tracking-tight font-sans">
                      "{currentPrompt.text}"
                    </h3>
                  </div>

                  {/* Ruled Notebook Paper writing block (Writing Zone - min-height 260px) */}
                  <div 
                    className="relative bg-[#FAFAF7] rounded-[20px] border border-slate-200 p-6 flex flex-col overflow-hidden shadow-[inset_0_2px_8px_rgba(0,0,0,0.03),_0_1px_3px_rgba(0,0,0,0.02)] select-text"
                    style={{
                      minHeight: '280px',
                      height: 'auto',
                      backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 31px, #E5EAF3 31px, #E5EAF3 32px)',
                      backgroundSize: '100% 32px',
                      backgroundPosition: '0 12px',
                    }}
                  >
                    {/* Left red margin line */}
                    <div 
                      className="absolute top-0 bottom-0 pointer-events-none" 
                      style={{
                        left: '42px',
                        width: '1px',
                        backgroundColor: 'rgba(239, 68, 68, 0.4)',
                      }}
                    />

                    {/* Content editable editor container with pristine ink style */}
                    <div 
                      ref={editorRef}
                      contentEditable
                      onInput={(e) => setJournalText(e.currentTarget.innerText || '')}
                      className="w-full h-full min-h-[220px] outline-none text-[15px] text-slate-800 leading-[32px] break-words whitespace-pre-wrap pl-9 pr-1 z-10 font-sans"
                      placeholder="Begin typing your reflections here..."
                      style={{ caretColor: '#7B9DD4' }}
                    />
                  </div>

                  {/* Mood Selectors (Mood Zone - height 64px) */}
                  <div className="flex-shrink-0 flex items-center justify-between" style={{ height: '64px' }}>
                    <div className="flex items-center gap-3 w-full">
                      <span className="text-[10px] sm:text-xs font-bold text-[#9B84C4] uppercase tracking-wider shrink-0 select-none">My Vessel is Feeling:</span>
                      <div className="flex gap-[14px] items-center overflow-x-auto hide-scrollbar">
                        {[
                          { id: 'Bright', icon: Sun, color: '#E8A94A', label: 'Bright' },
                          { id: 'Steady', icon: Leaf, color: '#5BAF97', label: 'Steady' },
                          { id: 'Heavy', icon: CloudRain, color: '#7B9DD4', label: 'Heavy' },
                          { id: 'Mixed', icon: Shuffle, color: '#9B84C4', label: 'Mixed' },
                          { id: 'Tender', icon: Heart, color: '#C4789E', label: 'Tender' },
                        ].map(m => {
                          const isSelected = selectedMood === m.id;
                          return (
                            <div key={m.id} className="flex flex-col items-center shrink-0">
                               <button
                                type="button"
                                onClick={() => setSelectedMood(m.id)}
                                className="w-11 h-11 rounded-full flex items-center justify-center transition-all cursor-pointer border-none bg-transparent"
                                style={{
                                  backgroundColor: isSelected ? `${m.color}1F` : 'transparent',
                                }}
                              >
                                <m.icon 
                                  size={22} 
                                  style={{ 
                                    color: m.color,
                                    opacity: isSelected ? 1 : (darkMode ? 0.55 : 0.40)
                                  }} 
                                />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Action row (Action Bar - height 56px) */}
                  <div className="flex-shrink-0 flex items-center justify-between border-t border-nivarra-border pt-2" style={{ height: '56px' }}>
                    <div className="flex items-center gap-2 select-none font-sans">
                      {autosaveStatus === 'saving' && <span className="text-[10px] text-amber-500 font-bold block animate-pulse">Draft saving...</span>}
                      {autosaveStatus === 'saved' && <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block font-sans">✓ Saved draft</span>}
                      {autosaveStatus === 'idle' && <span className="text-[10px] text-nivarra-text-muted block font-sans">Draft clean</span>}
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        if (!journalText.trim()) return;
                        
                        dbStore.addJournalEntry({
                          prompt_text: currentPrompt.text,
                          entry_text: journalText,
                          mood: selectedMood
                        });

                        dbStore.saveJournalDraft(null);
                        setJournalSavedList(dbStore.getJournalEntries());
                        setIsLotusBlooming(true);
                      }}
                      disabled={!journalText.trim()}
                      className="h-8 px-3.5 bg-[#9B84C4] hover:bg-[#866fae] disabled:opacity-55 text-white text-[11px] font-bold rounded-full cursor-pointer transition-all flex items-center gap-1 border-none shadow-xs font-sans"
                    >
                      <CheckCircle size={12} weight="bold" />
                      <span>Save</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* CARD 2: JOURNAL HISTORY BACKLOG */}
            <div 
              className="w-full lg:w-[35%] shrink-0 bg-white dark:bg-[#231F2E] rounded-[20px] p-6 flex flex-col justify-between overflow-hidden"
              style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
            >
              <div className="flex justify-between items-center pb-3 border-b border-nivarra-border select-none shrink-0 mb-4">
                <div>
                  <h3 className="text-sm font-bold text-nivarra-text-primary tracking-tight">Reflections Archive</h3>
                  <p className="text-[10px] text-nivarra-text-secondary">Explore secure, fully locked historical memory records.</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const prefs = dbStore.getPreferences();
                      if (prefs.journal_pin_hash) {
                        setIsJournalLocked(true);
                      } else {
                        setShowSetupPinOverlay(true);
                      }
                    }}
                    className="p-1.5 rounded-full hover:bg-nivarra-surface-raised text-[#9B84C4] transition-colors cursor-pointer border-none bg-transparent"
                    title="Toggle Journal Security Vault Key"
                  >
                    <Lock size={15} />
                  </button>
                  <BookOpen size={16} className="text-[#9B84C4]" />
                </div>
              </div>

              {/* Scroll list */}
              <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar space-y-3">
                {journalSavedList.map(j => (
                  <div 
                    key={j.id}
                    onClick={() => setSelectedHistoryJournal(j)}
                    className="p-4 rounded-2xl bg-nivarra-surface-raised border border-nivarra-border transition-all cursor-pointer text-left hover:scale-[1.01] relative group"
                  >
                    <div className="flex justify-between items-center select-none pb-1">
                      <span className="text-[9px] font-mono text-nivarra-text-muted">{j.entry_date}</span>
                      {j.mood && (
                        <span className="text-[8px] font-extrabold uppercase bg-[#9B84C4]/15 text-[#9B84C4] px-2 py-0.5 rounded-md">
                          {j.mood}
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-nivarra-text-primary line-clamp-1 mt-1 pr-6">"{j.prompt_text}"</h4>
                    <p className="text-[11px] text-nivarra-text-secondary line-clamp-2 mt-1 font-normal leading-relaxed">{j.entry_text}</p>

                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteJournal(j.id);
                      }}
                      className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 text-nivarra-text-muted hover:text-red-500 transition-opacity cursor-pointer border-none bg-transparent p-1 rounded-full hover:bg-nivarra-base"
                      title="Delete Entry"
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                ))}

                {journalSavedList.length === 0 && (
                  <div className="text-center py-10 border border-dashed border-nivarra-border rounded-xl text-nivarra-text-muted text-xs select-none">
                    Archive reflections repository is empty. Complete and save a journal note today safely.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'sounds' && (
          <div className="flex lg:flex-row flex-col gap-6 items-stretch w-full bg-transparent border-none shadow-none p-0 animate-slide-in">
            {/* COLUMN 1: NOW PLAYING DECK (REDESIGNED PREMIUM DARK MODE INTEGRATION) */}
            {(() => {
              const currentTrackDetails = relaxAudios.find(a => a.id === (playingAudioId || 'sn_rain')) || relaxAudios[0];
              const isPlayingActive = playingAudioId !== null;
              
              const trackArtworks: Record<string, string> = {
                sn_rain: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=500&auto=format&fit=crop',
                sn_flute: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=500&auto=format&fit=crop',
                sn_ocean: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=500&auto=format&fit=crop',
                sn_nidra: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=500&auto=format&fit=crop',
                sn_waves: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=500&auto=format&fit=crop',
                sn_binaural: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=500&auto=format&fit=crop',
                sn_wind: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=500&auto=format&fit=crop',
                sn_focus: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=500&auto=format&fit=crop',
                sn_healing: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=500&auto=format&fit=crop'
              };

              const activeArtwork = trackArtworks[currentTrackDetails.id] || trackArtworks.sn_rain;

              return (
                <div 
                  className="w-full lg:w-[62%] shrink-0 bg-[#1A2E2B] rounded-[20px] p-6 flex flex-col justify-between text-white relative overflow-hidden"
                  style={{ minHeight: '520px' }}
                >
                  {/* Backdrop glowing art cover mapping (underlayer) */}
                  <div className="absolute inset-x-0 top-0 h-40 -z-10 bg-no-repeat bg-cover bg-center opacity-10 blur-2xl pointer-events-none" style={{ backgroundImage: `url(${activeArtwork})` }} />

                  {/* Header metadata tag & tools bar */}
                  <div className="flex justify-between items-center select-none shrink-0 mb-4">
                    <span 
                      className="px-2.5 py-1 text-white font-medium rounded-full uppercase"
                      style={{
                        background: 'rgba(255, 255, 255, 0.12)',
                        fontSize: '10px',
                        letterSpacing: '0.08em',
                        fontFamily: '"Plus Jakarta Sans", sans-serif'
                      }}
                    >
                      Active Sensory Stream
                    </span>
                    <span 
                      className="px-2.5 py-1 text-white font-medium rounded-full uppercase shrink-0"
                      style={{
                        background: 'rgba(255, 255, 255, 0.12)',
                        fontSize: '10px',
                        letterSpacing: '0.08em',
                        fontFamily: '"Plus Jakarta Sans", sans-serif'
                      }}
                    >
                      Lossless
                    </span>
                  </div>

                  {/* Artwork centered compact viewport block */}
                  <div className="flex-1 flex flex-col items-center justify-center gap-6 py-4">
                    <div 
                      className="relative w-[180px] h-[180px] rounded-2xl overflow-hidden group shrink-0"
                      style={{
                        boxShadow: 'inset 0px 0px 20px rgba(255, 255, 255, 0.06), 0px 12px 32px rgba(0, 0, 0, 0.4)'
                      }}
                    >
                      <img 
                        src={activeArtwork} 
                        alt={currentTrackDetails.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-[8000ms] ease-out group-hover:scale-110" 
                      />
                    </div>

                    {/* Metadata details */}
                    <div className="text-center select-none w-full max-w-sm">
                      <h3 className="font-sans font-semibold text-xl leading-tight text-white mb-1.5 px-2">
                        {currentTrackDetails.name}
                      </h3>
                      <p className="font-sans font-normal text-[13px] text-white/65 truncate max-w-xs mx-auto">
                        {currentTrackDetails.desc}
                      </p>
                    </div>
                  </div>

                  {/* Track progress linear slider controller bar */}
                  <div className="w-full flex flex-col gap-1.5 select-none mt-2">
                    <div 
                      className="w-full h-1 bg-white/25 rounded-full relative cursor-pointer"
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const clickX = e.clientX - rect.left;
                        const pct = Math.min(Math.max(0, (clickX / rect.width) * 100), 100);
                        setTrackProgress(pct);
                      }}
                    >
                      {/* Filled track path */}
                      <div 
                        className="h-full bg-white rounded-full relative flex items-center justify-end"
                        style={{ width: `${trackProgress}%` }}
                      >
                        <div className="absolute right-0 w-3.5 h-3.5 bg-white border border-slate-300 rounded-full translate-x-1/2 shadow-lg cursor-pointer scale-100 hover:scale-110 transition-transform" />
                      </div>
                    </div>
                    {/* Time counters */}
                    <div className="flex justify-between text-[11px] text-white/60 mt-1 font-sans">
                      <span>{(() => {
                        const totalSec = 180;
                        const elapsed = Math.round((trackProgress / 100) * totalSec);
                        const m = Math.floor(elapsed / 60);
                        const s = String(elapsed % 60).padStart(2, '0');
                        return `${m}:${s}`;
                      })()}</span>
                      <span>{(() => {
                        const totalSec = 180;
                        const remaining = totalSec - Math.round((trackProgress / 100) * totalSec);
                        const m = Math.floor(remaining / 60);
                        const s = String(remaining % 60).padStart(2, '0');
                        return `-${m}:${s}`;
                      })()}</span>
                    </div>
                  </div>

                  {/* Playback Control Deck interface */}
                  <div className="flex items-center justify-center gap-6 select-none my-4">
                    {/* Shuffling mode controller */}
                    <button
                      type="button"
                      onClick={() => {
                        setIsShuffleActive(!isShuffleActive);
                        triggerToast(isShuffleActive ? "Shuffling disabled" : "Shuffling enabled");
                      }}
                      className="p-2 bg-transparent border-none transition-all cursor-pointer rounded-full hover:bg-white/5 text-white/55 hover:text-white"
                      style={{
                        opacity: isShuffleActive ? 1 : 0.55,
                      }}
                      title="Shuffle playlist"
                    >
                      <Shuffle size={22} weight="regular" />
                    </button>

                    <button 
                      type="button"
                      onClick={handlePrevTrack}
                      className="p-2 bg-transparent border-none text-white/80 hover:text-white transition-all cursor-pointer rounded-full hover:bg-white/5"
                      title="Previous Track"
                    >
                      <SkipBack size={26} weight="fill" />
                    </button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.92, transition: { type: 'spring', stiffness: 500, damping: 30 } }}
                      onClick={() => {
                        if (playingAudioId) {
                          setPlayingAudioId(null);
                        } else {
                          setPlayingAudioId(currentTrackDetails.id);
                        }
                      }}
                      className="w-14 h-14 rounded-full bg-white text-[#1A2E2B] shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-105 border-none outline-none shrink-0"
                      title={isPlayingActive ? 'Pause track' : 'Play track'}
                    >
                      {isPlayingActive ? (
                        <PStop size={24} weight="fill" className="text-[#1A2E2B]" />
                      ) : (
                        <PPlay size={24} weight="fill" className="text-[#1A2E2B] ml-1" />
                      )}
                    </motion.button>

                    <button 
                      type="button"
                      onClick={handleNextTrack}
                      className="p-2 bg-transparent border-none text-white/80 hover:text-white transition-all cursor-pointer rounded-full hover:bg-white/5"
                      title="Next Track"
                    >
                      <SkipForward size={26} weight="fill" />
                    </button>

                    {/* Sleep Timer popover */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsTimerPopoverOpen(!isTimerPopoverOpen)}
                        className="p-2 bg-transparent border-none text-white/55 hover:text-white transition-all cursor-pointer rounded-full"
                        title="Set Sleep Timer"
                      >
                        <Timer size={22} />
                      </button>
                      <AnimatePresence>
                        {isTimerPopoverOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute bottom-full right-0 mb-2 bg-[#1A2E2B] border border-white/10 p-3 rounded-2xl flex flex-col gap-1.5 shadow-2xl z-[50] min-w-[120px] select-none text-white"
                          >
                            <span className="text-[9px] font-bold text-white/50 mb-1 block uppercase font-sans">Timer Options</span>
                            {['5 min', '10 min', '20 min', 'Always On'].map(t => {
                              const isAct = sleepTimer === t;
                              return (
                                <button
                                  key={t}
                                  onClick={() => {
                                    setSleepTimer(t);
                                    setIsTimerPopoverOpen(false);
                                    triggerToast(`Sleep timer set: ${t}`);
                                  }}
                                  className={`px-3 py-1 rounded-full text-[10px] font-medium border-none cursor-pointer text-left transition-all ${isAct ? 'bg-[#9B84C4] text-white' : 'bg-white/5 hover:bg-white/10 text-white/80'}`}
                                >
                                  {t}
                                </button>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Stylized linear Volume track progress control */}
                  <div className="flex flex-col gap-2 w-full mt-2 select-none">
                    <div className="flex justify-between items-center text-[10px] font-sans font-medium text-white/55 tracking-wider uppercase">
                      <span>STREAM VOLUME</span>
                      <span>{audioVolume}%</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <SpeakerHigh size={16} className="text-white/55 shrink-0" />
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={audioVolume}
                        onChange={(e) => setAudioVolume(Number(e.target.value))}
                        className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                        style={{ accentColor: '#FFFFFF' }}
                      />
                    </div>
                    {/* Somatic body wellness warning suggestion tip text */}
                    <div className="flex items-start gap-1.5 mt-2 text-white/45">
                      <Lightning size={12} className="shrink-0 mt-0.5" />
                      <p className="text-[11px] font-light text-left leading-normal font-sans">
                        Low-decibel therapy frequencies assist physical thermoregulation, hypothalamus reset, and physical calming.
                      </p>
                    </div>
                  </div>

                </div>
              );
            })()}

            {/* COLUMN 2: SOUND LIBRARIES SELECTION (SPACIOUS SIDEBAR BLOCK WITH THREE STACKED SECTIONS) */}
            <div 
              className="w-full lg:w-[35%] shrink-0 bg-white dark:bg-[#231F2E] rounded-[20px] p-6 flex flex-col justify-between overflow-hidden"
              style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
            >
              
              <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar space-y-6">
                
                {/* SECTION 1: SOUND LOOP LIBRARY */}
                <div className="flex flex-col">
                  <div className="pb-3 border-b border-nivarra-border select-none mb-4">
                    <h3 className="font-sans font-semibold text-base text-[var(--text-primary)]">Sound Loop Library</h3>
                    <p className="font-sans font-normal text-[13px] text-nivarra-text-secondary mt-0.5">Tactile brain cooling &amp; relaxation soundscapes.</p>
                  </div>

                  {/* Genre scroll list */}
                  <div className="flex gap-1.5 overflow-x-auto hide-scrollbar select-none py-1 mb-4 w-full">
                    {['All', 'Rain and Water', 'Indian Classical', 'Ambient Nature', 'Healing Tones', 'Sleep Waves', 'Focus Flow'].map(cat => {
                      const isAct = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 text-[11px] font-semibold rounded-full cursor-pointer whitespace-nowrap border-none transition-all ${
                            isAct 
                              ? 'bg-[#9B84C4] text-white shadow-xs' 
                              : 'bg-nivarra-surface-raised dark:bg-white/5 text-nivarra-text-secondary hover:text-nivarra-text-primary'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>

                  {/* Scrollable grid capped at 200px list container with fade-out mask */}
                  <div className="relative">
                    <div className="max-h-[200px] overflow-y-auto pr-1 hide-scrollbar space-y-2.5 pb-2">
                      {relaxAudios
                        .filter(aud => selectedCategory === 'All' || aud.category === selectedCategory)
                        .map(aud => {
                          const isSelected = playingAudioId === aud.id;
                          const isFavorited = favTracks.includes(aud.id);

                          const trackListArtworks: Record<string, string> = {
                            sn_rain: 'https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=200&auto=format&fit=crop',
                            sn_flute: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=200&auto=format&fit=crop',
                            sn_ocean: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=200&auto=format&fit=crop',
                            sn_nidra: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=200&auto=format&fit=crop',
                            sn_waves: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=200&auto=format&fit=crop',
                            sn_binaural: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=200&auto=format&fit=crop',
                            sn_wind: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=200&auto=format&fit=crop',
                            sn_focus: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=200&auto=format&fit=crop',
                            sn_healing: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=200&auto=format&fit=crop'
                          };

                          return (
                            <div 
                              key={aud.id}
                              onClick={() => {
                                if (isSelected) {
                                  setPlayingAudioId(null);
                                } else {
                                  setPlayingAudioId(aud.id);
                                }
                              }}
                              className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-all border border-transparent ${isSelected ? 'bg-[#9B84C4]/8 border-[#9B84C4]/20' : 'hover:bg-nivarra-surface-raised dark:hover:bg-white/5'}`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div 
                                  className="w-12 h-12 rounded-[10px] shrink-0 shadow-sm overflow-hidden bg-cover bg-center"
                                  style={{ backgroundImage: `url(${trackListArtworks[aud.id] || trackListArtworks.sn_rain})` }}
                                />
                                <div className="text-left min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <h4 className="font-sans font-semibold text-[13px] text-[var(--text-primary)] truncate">{aud.name}</h4>
                                    {isSelected && (
                                      <div className="flex items-end gap-[1.5px] h-3 pr-1 text-[#9B84C4] select-none shrink-0">
                                        <span className="w-[2px] bg-[#9B84C4] eq-bar-1 h-full rounded-[0.5px]" />
                                        <span className="w-[2px] bg-[#9B84C4] eq-bar-2 h-full rounded-[0.5px]" />
                                        <span className="w-[2px] bg-[#9B84C4] eq-bar-3 h-full rounded-[0.5px]" />
                                      </div>
                                    )}
                                  </div>
                                  <span className="font-sans font-normal text-[11px] text-[#8C8797] truncate block">{aud.category}</span>
                                </div>
                              </div>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isFavorited) {
                                    setFavTracks(favTracks.filter(id => id !== aud.id));
                                  } else {
                                    setFavTracks([...favTracks, aud.id]);
                                  }
                                }}
                                className="p-1.5 bg-transparent border-none text-slate-400 hover:text-rose-500 rounded-full transition-transform hover:scale-110"
                              >
                                <Heart size={16} weight={isFavorited ? 'fill' : 'regular'} className={isFavorited ? 'text-rose-500' : 'text-[#8C8797]'} />
                              </button>
                            </div>
                          );
                        })}
                    </div>
                    {/* Fade-out bottom gradient */}
                    <div className="absolute bottom-0 left-0 right-0 h-6 pointer-events-none bg-gradient-to-t from-white dark:from-[#231F2E] to-transparent" />
                  </div>
                </div>

                {/* SECTION 2: SLEEP TIMER CONTROLS */}
                <div className="pt-4 border-t border-nivarra-border flex flex-col gap-2">
                  <span className="text-[11px] font-sans font-medium uppercase tracking-wider text-[#8C8797]">Sleep Timer Controls</span>
                  <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar py-0.5 animate-fade-in">
                    {['5 min', '10 min', '20 min', 'Always On'].map(t => {
                      const isAct = sleepTimer === t;
                      return (
                        <button
                          key={t}
                          onClick={() => {
                            setSleepTimer(t);
                            triggerToast(`Timer set: ${t}`);
                          }}
                          className={`px-4 py-1.5 text-[11px] font-semibold rounded-full border border-solid cursor-pointer transition-all whitespace-nowrap ${isAct ? 'bg-[#9B84C4] text-white border-[#9B84C4]' : 'bg-transparent border-nivarra-border text-nivarra-text-secondary hover:text-nivarra-text-primary'}`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SECTION 3: NOW PLAYING QUEUE */}
                <div className="pt-4 border-t border-nivarra-border flex flex-col gap-2">
                  <span className="text-[11px] font-sans font-medium uppercase tracking-wider text-[#8C8797]">Now Playing Queue</span>
                  <div className="space-y-2 mt-1">
                    {relaxAudios
                      .filter(aud => aud.id !== playingAudioId)
                      .slice(0, 3)
                      .map(aud => (
                        <div key={aud.id} className="flex items-center justify-between text-left text-xs bg-nivarra-surface-raised dark:bg-white/5 py-2 px-3 rounded-xl border border-nivarra-border/30">
                          <span className="font-sans font-medium text-[13px] text-[var(--text-primary)] truncate max-w-[170px]">{aud.name}</span>
                          <span className="font-sans font-normal text-[11px] text-[#8C8797] shrink-0">Up Next</span>
                        </div>
                      ))}
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

        {activeSubTab === 'media' && (
          <div className="flex lg:flex-row flex-col gap-6 items-stretch w-full bg-transparent border-none shadow-none p-0 animate-slide-in">
            {/* COLUMN 1: ACTIVE VIDEO PLAYER CENTER */}
            {(() => {
              const activeVideo = educationalVideos.find(v => v.id === activeVideoId) || educationalVideos[0];
              const getTagsForVideo = (vId: string) => {
                if (vId === 'vd_1') return ['Hormones', 'Endocrinology', 'Homeostasis'];
                if (vId === 'vd_2') return ['Ayurveda/Soma', 'Cooling Diet', 'Gut Health'];
                if (vId === 'vd_3') return ['Somatic Relax', 'CNS Calm', 'Deep Sleep'];
                if (vId === 'vd_4') return ['Pranayama', 'Sheetali', 'Breathwork'];
                if (vId === 'vd_5') return ['Vagus Nerve', 'Parasympathetic', 'Verve Stimulation'];
                if (vId === 'vd_6') return ['Circadian', 'Thermoregulation', 'Estrogen Cycle'];
                if (vId === 'vd_7') return ['Somatic Release', 'Joint Ease', 'Swell Calming'];
                return ['Mineral Hydrations', 'Thermals', 'Electrolytes'];
              };

              const getCategoryForVideo = (vId: string) => {
                if (vId === 'vd_1') return 'Menopause Explained';
                if (vId === 'vd_2') return 'Cooking and Nutrition';
                if (vId === 'vd_3') return 'Guided Relax';
                if (vId === 'vd_4') return 'Breathing Sessions';
                if (vId === 'vd_5') return 'Mind and Mood';
                if (vId === 'vd_6') return 'Wellness Talks';
                if (vId === 'vd_7') return 'Guided Yoga';
                return 'Cooking and Nutrition';
              };

              return (
                <div 
                  className="w-full lg:w-[62%] shrink-0 bg-white dark:bg-[#231F2E] rounded-[20px] p-6 flex flex-col gap-5 text-nivarra-text-primary"
                  style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
                >
                  {/* Category filter chip row at the very top of left panel */}
                  <div className="flex gap-1.5 overflow-x-auto hide-scrollbar select-none py-1 w-full border-b border-nivarra-border pb-3">
                    {['All', 'Wellness Talks', 'Guided Yoga', 'Menopause Explained', 'Cooking and Nutrition', 'Mind and Mood', 'Expert Interviews', 'Breathing Sessions'].map(cat => {
                      const isAct = videoCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setVideoCategory(cat);
                            // Set first matching video as active if current active is filtered out
                            const matchVideoCategory = (vd: any, category: string) => {
                              if (category === 'All') return true;
                              if (category === 'Wellness Talks' && (vd.id === 'vd_1' || vd.id === 'vd_6')) return true;
                              if (category === 'Guided Yoga' && vd.id === 'vd_7') return true;
                              if (category === 'Menopause Explained' && (vd.id === 'vd_1' || vd.id === 'vd_6')) return true;
                              if (category === 'Cooking and Nutrition' && (vd.id === 'vd_2' || vd.id === 'vd_8')) return true;
                              if (category === 'Mind and Mood' && (vd.id === 'vd_3' || vd.id === 'vd_5')) return true;
                              if (category === 'Expert Interviews' && (vd.id === 'vd_1' || vd.id === 'vd_6')) return true;
                              if (category === 'Breathing Sessions' && vd.id === 'vd_4') return true;
                              return false;
                            };
                            const match = educationalVideos.find(vd => matchVideoCategory(vd, cat));
                            if (match) {
                              setActiveVideoId(match.id);
                            }
                          }}
                          className={`px-3 py-1.5 text-[11px] font-semibold rounded-full cursor-pointer whitespace-nowrap border-none transition-all ${
                            isAct 
                              ? 'bg-[#9B84C4] text-white shadow-xs' 
                              : 'bg-nivarra-surface-raised dark:bg-white/5 text-nivarra-text-secondary hover:text-nivarra-text-primary'
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>

                  {/* Main Video Player container with custom aspect ratios */}
                  <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center group shadow-md select-none">
                    <img 
                      src={activeVideo.url} 
                      alt={activeVideo.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80 pointer-events-none absolute inset-0"
                    />
                    
                    {/* Dark gradient overlay on bottom for high text accessibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    <div className="relative z-10 flex flex-col items-center justify-center">
                      <button 
                        type="button"
                        onClick={() => {
                          setPlayingVideo(activeVideo);
                          triggerToast(`Playing video: ${activeVideo.title}`);
                        }}
                        className="w-14 h-14 rounded-full bg-white/95 text-slate-800 shadow-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-110 border-none outline-none"
                      >
                        <PPlay size={24} className="ml-1 text-[#1A2E2B]" />
                      </button>
                    </div>

                    {/* Left overlay speaker label, Right overlay category tag */}
                    <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center z-10 pointer-events-none">
                      <span className="font-sans font-medium text-[11px] uppercase tracking-wider text-white/85">
                        Speaker: {activeVideo.author}
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-white/20 hover:bg-white/30 backdrop-blur-md text-[10px] text-white font-medium">
                        {getCategoryForVideo(activeVideo.id)}
                      </span>
                    </div>

                    {/* Tiny video progress linear track bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10 z-20 overflow-hidden">
                      <div className="h-full bg-[#9B84C4] rounded-r-sm w-1/3" />
                    </div>
                  </div>

                  {/* Duration controller & Action workflow buttons */}
                  <div className="flex items-center justify-between mt-1">
                    <span className="font-sans font-medium text-xs text-nivarra-text-secondary">
                      Length: {activeVideo.duration}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setPlayingVideo(activeVideo);
                        }}
                        className="h-9 px-4 rounded-full bg-[#9B84C4] hover:bg-[#8C76B3] text-white text-[12px] font-semibold border-none flex items-center gap-1.5 cursor-pointer shadow-xs transition-colors"
                      >
                        <PlayCircle size={16} />
                        Play Video Guide
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (videoWatchlist.includes(activeVideo.id)) {
                            setVideoWatchlist(videoWatchlist.filter(id => id !== activeVideo.id));
                            triggerToast("Removed from saved library");
                          } else {
                            setVideoWatchlist([...videoWatchlist, activeVideo.id]);
                            triggerToast("Saved to library");
                          }
                        }}
                        className={`h-9 px-4 rounded-full text-[12px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors border ${
                          videoWatchlist.includes(activeVideo.id)
                            ? 'bg-[#9B84C4]/15 border-[#9B84C4] text-[#9B84C4]'
                            : 'bg-transparent border-nivarra-border text-nivarra-text-primary hover:bg-nivarra-surface-raised'
                        }`}
                      >
                        <BookmarkSimple size={16} />
                        {videoWatchlist.includes(activeVideo.id) ? "Saved" : "Save Guide"}
                      </button>
                    </div>
                  </div>

                  {/* Metadata display details area */}
                  <div className="text-left space-y-3 pt-2">
                    <h3 className="font-sans font-semibold text-xl text-nivarra-text-primary leading-snug">
                      {activeVideo.title}
                    </h3>
                    <p className="font-sans font-normal text-sm text-nivarra-text-secondary leading-relaxed">
                      {activeVideo.desc}
                    </p>

                    {/* Tag row with outlined beautiful chips */}
                    <div className="flex flex-wrap gap-1.5 pt-1.5">
                      {getTagsForVideo(activeVideo.id).map(tagStr => (
                        <span 
                          key={tagStr} 
                          className="px-2.5 py-0.5 text-[10px] font-semibold rounded-full border border-[#7CA39C]/30 text-[#7CA39C] bg-[#7CA39C]/5 uppercase tracking-wider"
                        >
                          {tagStr}
                        </span>
                      ))}
                    </div>

                    {/* Aligned details bar metadata row info */}
                    <div className="flex items-center gap-3 pt-3 border-t border-nivarra-border/50 text-[12px] text-nivarra-text-muted font-sans font-normal">
                      <span>{activeVideo.duration}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-nivarra-border" />
                      <span className="flex items-center gap-1 font-semibold text-nivarra-text-secondary">
                        {activeVideo.author}
                        <CheckCircle size={14} className="text-[#9B84C4] inline-block mb-0.5 ml-0.5" />
                      </span>
                    </div>
                  </div>

                </div>
              );
            })()}

            {/* COLUMN 2: PLAYLIST SECTIONS SIDEBAR */}
            <div 
              className="w-full lg:w-[35%] shrink-0 bg-white dark:bg-[#231F2E] rounded-[20px] p-6 flex flex-col justify-between overflow-hidden"
              style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
            >
              <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar space-y-6">

                {/* SECTION 1: SEARCH & EDUCATIONAL GUIDES */}
                <div className="flex flex-col">
                  <div className="pb-3 border-b border-nivarra-border select-none mb-4">
                    <h3 className="font-sans font-semibold text-base text-[var(--text-primary)]">Educational Guides</h3>
                    <p className="font-sans font-normal text-[13px] text-nivarra-text-secondary mt-0.5">Clinical guides and health transition maps.</p>
                  </div>

                  {/* Search input field */}
                  <div className="mb-4 relative shrink-0">
                    <input
                      type="text"
                      placeholder="Search educational guides..."
                      value={videoSearchQuery}
                      onChange={(e) => setVideoSearchQuery(e.target.value)}
                      className="w-full h-10 pl-8 pr-4 bg-nivarra-surface-raised dark:bg-white/5 border border-nivarra-border rounded-xl text-xs font-sans text-nivarra-text-primary focus:outline-none focus:border-[#9B84C4] transition-all"
                    />
                    <span className="absolute left-2.5 top-[13px] text-xs opacity-70">
                      🔍
                    </span>
                  </div>

                  {/* Vertical list of curated educational guides */}
                  <div className="space-y-2.5 h-[240px] overflow-y-auto pr-1 hide-scrollbar">
                    {filteredVideos
                      .filter(vd => {
                        if (videoCategory === 'All') return true;
                        if (videoCategory === 'Wellness Talks' && (vd.id === 'vd_1' || vd.id === 'vd_6')) return true;
                        if (videoCategory === 'Guided Yoga' && vd.id === 'vd_7') return true;
                        if (videoCategory === 'Menopause Explained' && (vd.id === 'vd_1' || vd.id === 'vd_6')) return true;
                        if (videoCategory === 'Cooking and Nutrition' && (vd.id === 'vd_2' || vd.id === 'vd_8')) return true;
                        if (videoCategory === 'Mind and Mood' && (vd.id === 'vd_3' || vd.id === 'vd_5')) return true;
                        if (videoCategory === 'Expert Interviews' && (vd.id === 'vd_1' || vd.id === 'vd_6')) return true;
                        if (videoCategory === 'Breathing Sessions' && vd.id === 'vd_4') return true;
                        return false;
                      })
                      .map(vd => {
                        const isFeatured = activeVideoId === vd.id;
                        return (
                          <div 
                            key={vd.id}
                            onClick={() => setActiveVideoId(vd.id as any)}
                            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col items-start gap-1 text-left ${isFeatured ? 'bg-nivarra-surface-raised dark:bg-white/5 border-[#9B84C4] shadow-xs' : 'bg-transparent border-nivarra-border hover:bg-nivarra-surface-raised/45'}`}
                          >
                            <div className="flex justify-between items-center w-full select-none">
                              <span className="text-[10px] font-mono text-nivarra-text-muted font-normal">{vd.duration}</span>
                              <span className="text-[9px] font-bold text-[#9B84C4] bg-[#9B84C4]/10 px-2 py-0.5 rounded-md">{vd.benefit}</span>
                            </div>
                            <h4 className="text-xs font-bold text-nivarra-text-primary mt-1 line-clamp-1">{vd.title}</h4>
                            <p className="text-[10px] text-nivarra-text-secondary font-normal">{vd.author}</p>
                          </div>
                        );
                      })}

                    {filteredVideos.length === 0 && (
                      <div className="text-center py-10 text-nivarra-text-muted text-xs select-none">
                        No matching guides found.
                      </div>
                    )}
                  </div>
                </div>

                {/* SECTION 2: RECOMMENDED FOR YOU */}
                <div className="pt-4 border-t border-nivarra-border flex flex-col gap-3">
                  <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)]">Recommended For You</h3>
                  <div className="space-y-3">
                    {[
                      { id: 'vd_5', title: 'Vagus Nerve Regulation', duration: '10:45', author: 'Dr. Shrinidhi Roy', category: 'Neurology', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=150&auto=format&fit=crop' },
                      { id: 'vd_7', title: 'Gentle Joint Somatics', duration: '19:10', author: 'Yash Vardhan', category: 'Yoga/Somatic', url: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2adb?q=80&w=150&auto=format&fit=crop' },
                      { id: 'vd_8', title: 'Hydration Science Map', duration: '11:15', author: 'Nisha Aggarwal', category: 'Nutrition', url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=150&auto=format&fit=crop' }
                    ].map(rec => (
                      <div 
                        key={rec.id}
                        onClick={() => setActiveVideoId(rec.id)}
                        className="flex items-center gap-3 p-1.5 rounded-xl cursor-pointer hover:bg-nivarra-surface-raised dark:hover:bg-white/5 transition-all text-left"
                      >
                        <div 
                          className="w-14 h-14 rounded-[10px] bg-cover bg-center shrink-0 border border-nivarra-border"
                          style={{ backgroundImage: `url(${rec.url})` }}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-sans font-semibold text-[13px] text-[var(--text-primary)] leading-snug line-clamp-2">{rec.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-sans font-normal text-[11px] text-[#8C8797]">{rec.duration}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                            <span className="px-1.5 py-0.5 rounded bg-[#9B84C4]/10 text-[#9B84C4] font-medium text-[9px]">{rec.category}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SECTION 3: RECENTLY WATCHED */}
                <div className="pt-4 border-t border-nivarra-border flex flex-col gap-3">
                  <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)]">Recently Watched</h3>
                  <div className="space-y-3">
                    {[
                      { id: 'vd_3', title: 'Guided Relaxation for Restful Sleep', duration: '22:30', progress: 85, category: 'Soma', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=150&auto=format&fit=crop' },
                      { id: 'vd_4', title: 'Cooling Pranayama & Breath Control', duration: '15:20', progress: 40, category: 'Breath', url: 'https://images.unsplash.com/photo-1536640712244-3c1bb0281ea4?q=80&w=150&auto=format&fit=crop' }
                    ].map(rc => (
                      <div 
                        key={rc.id}
                        onClick={() => setActiveVideoId(rc.id)}
                        className="flex items-center gap-3 p-1.5 rounded-xl cursor-pointer hover:bg-nivarra-surface-raised dark:hover:bg-white/5 transition-all text-left"
                      >
                        <div 
                          className="w-14 h-14 rounded-[10px] bg-cover bg-center shrink-0 relative overflow-hidden border border-nivarra-border"
                          style={{ backgroundImage: `url(${rc.url})` }}
                        >
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200">
                            <div className="h-full bg-[#9B84C4]" style={{ width: `${rc.progress}%` }} />
                          </div>
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-sans font-semibold text-[13px] text-[var(--text-primary)] leading-snug line-clamp-2">{rc.title}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="font-sans font-normal text-[11px] text-[#8C8797]">{rc.duration}</span>
                            <span className="w-1 h-1 rounded-full bg-slate-300" />
                            <span className="font-sans font-normal text-[10px] text-emerald-600">{rc.progress}% Watched</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'movies' && (
          <div className="flex lg:flex-row flex-col gap-6 items-stretch w-full bg-transparent border-none shadow-none p-0 animate-slide-in">
            {/* COLUMN 1: COMFORT MOVIE DETAILED DISPLAY */}
            {(() => {
              const activeMovie = movieSuggestions.find(m => m.id === activeMovieId) || movieSuggestions[0];
              const getStreamingPlatform = (mId: string) => {
                if (mId === 'mv_1' || mId === 'mv_4') return 'Available on Prime Video';
                if (mId === 'mv_2' || mId === 'mv_7') return 'Available on Netflix';
                if (mId === 'mv_3') return 'Available on BBC / Apple TV';
                return 'Available on Disney+ Premium';
              };
              return (
                <div 
                  className="w-full lg:w-[62%] shrink-0 bg-white dark:bg-[#231F2E] rounded-[20px] shadow-sm flex flex-col overflow-hidden text-nivarra-text-primary border border-nivarra-border"
                  style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
                >
                  
                  {/* Unsplash cinematic element preview frame with bleed-to-edge */}
                  <div className="relative w-full h-[200px] overflow-hidden select-none">
                    <img 
                      src={activeMovie.image} 
                      alt={activeMovie.title} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Seamless fading gradient overlay from transparent to card background color */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#231F2E] via-white/20 dark:via-[#231F2E]/20 to-transparent pointer-events-none" />

                    <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-[11px] font-sans font-medium px-3 py-1 rounded-full shadow-sm">
                      {activeMovie.genre}
                    </span>
                  </div>

                  {/* Spotlight padding content area */}
                  <div className="p-6 text-left flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center select-none">
                        <span className="text-[11px] font-semibold text-amber-500 uppercase tracking-wider font-sans">
                          Comfort Theme: {activeMovie.tag}
                        </span>
                        <span className="text-nivarra-text-muted font-sans font-normal text-[11px] text-right">
                          {getStreamingPlatform(activeMovie.id)}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-nivarra-text-primary leading-tight font-sans tracking-tight">
                        {activeMovie.title}
                      </h3>

                      <p className="font-sans font-normal text-[14px] text-nivarra-text-secondary leading-relaxed line-clamp-3">
                        {activeMovie.recommendationWhy}
                      </p>

                      {/* Decent rating stars row with 5 stars */}
                      <div className="flex items-center gap-1 select-none pt-1">
                        {[1, 2, 3, 4, 5].map((_, starIndex) => (
                          <Star key={starIndex} size={14} weight="fill" className="text-amber-400" />
                        ))}
                        <span className="text-[11px] text-[#8C8797] font-semibold ml-1.5">(4.9/5 Therapeutic Score)</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-nivarra-border/50">
                      <button
                        type="button"
                        onClick={() => {
                          triggerToast(`Now loading streaming interface for: ${activeMovie.title}`);
                        }}
                        className="w-full h-11 bg-[#9B84C4] hover:bg-[#8C76B3] text-white text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 border-none shadow-xs"
                      >
                        <VideoCamera size={16} />
                        Stream Comfort Cinema Now
                      </button>
                    </div>

                  </div>

                </div>
              );
            })()}

            {/* COLUMN 2: COMFORT MOVIES SELECTION PLAYLIST */}
            <div 
              className="w-full lg:w-[35%] shrink-0 bg-white dark:bg-[#231F2E] border border-nivarra-border rounded-[20px] p-6 flex flex-col justify-between overflow-hidden"
              style={{ boxShadow: '0px 2px 16px rgba(26, 21, 35, 0.06)' }}
            >
              <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar space-y-6">

                {/* SEARCH & PLAYLIST LIST */}
                <div className="flex flex-col">
                  <div className="flex justify-between items-center pb-3 border-b border-nivarra-border select-none shrink-0 mb-4">
                    <div>
                      <h3 className="text-base font-semibold text-nivarra-text-primary tracking-tight font-sans">Uplifting Theater</h3>
                      <p className="text-[11px] text-nivarra-text-secondary font-sans mt-0.5">Support-heavy cozy cinema playlists.</p>
                    </div>
                    <VideoCamera size={16} className="text-[#9B84C4]" />
                  </div>

                  {/* Search input field */}
                  <div className="mb-4 relative shrink-0">
                    <input
                      type="text"
                      placeholder="Search uplifting cinema..."
                      value={movieSearchQuery}
                      onChange={(e) => setMovieSearchQuery(e.target.value)}
                      className="w-full h-10 pl-8 pr-4 bg-nivarra-surface-raised dark:bg-white/5 border border-nivarra-border rounded-xl text-xs font-sans text-nivarra-text-primary focus:outline-none focus:border-[#9B84C4] transition-all"
                    />
                    <span className="absolute left-2.5 top-[13px] text-xs opacity-70">
                      🔍
                    </span>
                  </div>

                  {/* Vertical scroll movie playlist */}
                  <div className="space-y-2.5 h-[230px] overflow-y-auto pr-1 hide-scrollbar">
                    {filteredMovies.map(mv => {
                      const isFeatured = activeMovieId === mv.id;
                      return (
                        <div 
                          key={mv.id}
                          onClick={() => setActiveMovieId(mv.id as any)}
                          className={isFeatured ? "p-3 rounded-xl border transition-all cursor-pointer flex flex-col items-start gap-1 text-left bg-nivarra-surface-raised dark:bg-white/5 border-purple-400 shadow-sm" : "p-3 rounded-xl border transition-all cursor-pointer flex flex-col items-start gap-1 text-left bg-transparent border-nivarra-border hover:bg-nivarra-surface-raised/45"}
                        >
                          <div className="flex justify-between items-center w-full select-none">
                            <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded">{mv.genre}</span>
                            <span className="text-xs text-nivarra-text-secondary font-medium tracking-wide">{mv.tag}</span>
                          </div>
                          <h4 className="text-xs font-bold text-nivarra-text-primary mt-1 line-clamp-1">{mv.title}</h4>
                        </div>
                      );
                    })}

                    {filteredMovies.length === 0 && (
                      <div className="text-center py-10 text-nivarra-text-muted text-xs select-none">
                        No matching comfort movies found.
                      </div>
                    )}
                  </div>
                </div>

                {/* SECONDARY: SEED CINEMA RECOMMENDATIONS SECTION */}
                <div className="pt-4 border-t border-nivarra-border flex flex-col gap-3">
                  <h3 className="font-sans font-semibold text-sm text-[var(--text-primary)]">Trending Calm Movies</h3>
                  <div className="space-y-3">
                    {[
                      { id: 'mv_8', title: 'My Neighbor Totoro', description: 'Serene Japanese countryside, pure cognitive calm', rating: '5.0', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=150&auto=format&fit=crop' },
                      { id: 'mv_6', title: 'Amélie', description: 'Celebration of small miracles and warm connections', rating: '4.8', url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=150&auto=format&fit=crop' }
                    ].map(rec => (
                      <div 
                        key={rec.id}
                        onClick={() => setActiveMovieId(rec.id)}
                        className="flex items-center gap-3 p-1.5 rounded-xl cursor-pointer hover:bg-nivarra-surface-raised dark:hover:bg-white/5 transition-all text-left"
                      >
                        <div 
                          className="w-12 h-12 rounded-[10px] bg-cover bg-center shrink-0 border border-nivarra-border"
                          style={{ backgroundImage: `url(${rec.url})` }}
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="font-sans font-semibold text-[13px] text-[var(--text-primary)] leading-snug line-clamp-1">{rec.title}</h4>
                          <p className="font-sans font-normal text-[11px] text-[#8C8797] line-clamp-1 mt-0.5">{rec.description}</p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <Star size={11} weight="fill" className="text-amber-400" />
                            <span className="font-sans font-semibold text-[10px] text-amber-500">{rec.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>

      {/* ======================================= */}
      {/* DIARY ARCHIVAL READ OVERLAY LIGHTBOX OVERLAY */}
      {/* ======================================= */}
      <AnimatePresence>
        {selectedHistoryJournal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 text-left font-sans"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white border border-slate-100 max-w-lg w-full rounded-3xl p-6 relative shadow-2xl flex flex-col max-h-[85vh] text-slate-800"
            >
              <button 
                onClick={() => setSelectedHistoryJournal(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1.5 rounded-full transition-colors cursor-pointer border-none bg-transparent"
                title="Close"
              >
                <X size={18} />
              </button>

              <div className="border-b border-slate-100 pb-3">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Historical Reflection Log</span>
                <h3 className="text-base font-bold text-slate-800 leading-snug tracking-tight">"{selectedHistoryJournal.prompt_text}"</h3>
                <div className="flex gap-2 items-center mt-2 font-sans">
                  <span className="text-[10px] text-slate-400 font-mono">Date: {selectedHistoryJournal.entry_date}</span>
                  {selectedHistoryJournal.mood && (
                    <span className="text-[8px] font-bold uppercase tracking-wider py-0.5 px-2 bg-[#9B84C4]/15 text-[#9B84C4] rounded">
                      {selectedHistoryJournal.mood}
                    </span>
                  )}
                </div>
              </div>

              {/* Lined Notebook display preview lines */}
              <div 
                style={{
                  fontFamily: 'Plus Jakarta Sans, sans-serif',
                  fontSize: '14px',
                  backgroundAttachment: 'local',
                  backgroundImage: 'linear-gradient(rgba(155, 132, 196, 0.08) 1px, transparent 1px)',
                  backgroundSize: '100% 28px',
                  lineHeight: '28px',
                  paddingTop: '10px'
                }}
                className="text-slate-700 leading-relaxed overflow-y-auto mt-4 flex-1 whitespace-pre-wrap min-h-[140px]"
              >
                {selectedHistoryJournal.entry_text}
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-100 gap-2 shrink-0">
                <button 
                  onClick={() => {
                    handleDeleteJournal(selectedHistoryJournal.id);
                    setSelectedHistoryJournal(null);
                  }}
                  className="px-4 py-2 border border-red-100 hover:bg-red-50 text-red-500 text-xs font-bold rounded-full cursor-pointer bg-transparent transition-colors"
                >
                  Delete Log
                </button>
                <button 
                  onClick={() => setSelectedHistoryJournal(null)}
                  className="bg-[#9B84C4] hover:bg-[#866fae] text-white text-xs font-bold px-5 py-2 rounded-full cursor-pointer border-none flex items-center gap-1 transition-colors"
                >
                  Close Note
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* SETUP DIARY LOCK PIN POPUP OVERLAY */}
      {/* ======================================= */}
      <AnimatePresence>
        {showSetupPinOverlay && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm text-left font-sans">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 space-y-5 text-slate-800">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <Lock size={16} className="text-[#9B84C4]" />
                  Secure Reflection PIN
                </h3>
                <button 
                  onClick={() => setShowSetupPinOverlay(false)}
                  className="text-slate-400 hover:text-red-500 cursor-pointer border-none bg-transparent"
                >
                  <X size={16} />
                </button>
              </div>

              {pinError && (
                <div className="text-[10px] text-red-500 font-bold bg-red-50 border border-red-100 px-3 py-1.5 rounded-xl">
                  {pinError}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 block">1. Set secure 4-digit PIN:</label>
                  <div className="flex gap-2">
                    {setupPinInput.map((val, idx) => (
                      <input 
                        key={idx}
                        id={`pin-setup-${idx}`}
                        type="password"
                        maxLength={1}
                        pattern="\d*"
                        inputMode="numeric"
                        value={val}
                        onChange={(e) => handleKeyboardPinInput(e.target.value, idx, 'setup')}
                        className="w-10 h-11 bg-slate-50 border border-slate-200 rounded-xl text-center text-base font-bold text-slate-800 focus:border-[#9B84C4] outline-none"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 block">2. Confirm PIN:</label>
                  <div className="flex gap-2">
                    {setupPinConfirmInput.map((val, idx) => (
                      <input 
                        key={idx}
                        id={`pin-setupConfirm-${idx}`}
                        type="password"
                        maxLength={1}
                        pattern="\d*"
                        inputMode="numeric"
                        value={val}
                        onChange={(e) => handleKeyboardPinInput(e.target.value, idx, 'setupConfirm')}
                        className="w-10 h-11 bg-slate-50 border border-slate-200 rounded-xl text-center text-base font-bold text-slate-800 focus:border-[#9B84C4] outline-none"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-1 border-t border-slate-100">
                {dbStore.getPreferences().journal_pin_hash && (
                  <button
                    type="button"
                    onClick={handleDisablePin}
                    className="text-xs font-bold text-red-500 hover:underline border-none bg-transparent cursor-pointer"
                  >
                    Remove Lock
                  </button>
                )}
                <button 
                  onClick={handleSavePinSetup}
                  className="bg-[#9B84C4] hover:bg-[#866fae] text-white font-bold text-xs h-9 px-4 rounded-full cursor-pointer transition-colors border-none"
                >
                  Verify & Lock
                </button>
              </div>

            </div>
          </div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* LOTUS FLOWER BLOOM SAVING SUCCESS MODAL */}
      {/* ======================================= */}
      <AnimatePresence>
        {isLotusBlooming && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/60 backdrop-blur-md text-center p-6 font-sans"
          >
            <motion.div 
              initial={{ scale: 0.9, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.9 }}
              className="max-w-xs bg-white rounded-3xl p-6 border border-slate-100 flex flex-col items-center space-y-4 shadow-2xl text-slate-800"
            >
              <div className="relative">
                <motion.div 
                  animate={{ scale: [1, 1.15, 1] }} 
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                  className="absolute inset-0 bg-[#9B84C4]/15 rounded-full blur-xl"
                />
                
                {/* Beautiful custom vectors crown leaf bloom */}
                <span className="text-5xl leading-none select-none relative block">🌸</span>
              </div>
              
              <div className="space-y-1 text-center font-sans">
                <h3 className="text-base font-bold text-slate-800">Reflection Saved</h3>
                <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                  Every whisper of your thoughts is safely kept in your local browser memory database now.
                </p>
              </div>
              
              <button
                onClick={() => {
                  setIsLotusBlooming(false);
                  setJournalText('');
                  if (editorRef.current) {
                    editorRef.current.innerText = '';
                  }
                }}
                className="w-full bg-[#9B84C4] hover:bg-[#866fae] text-white font-bold text-xs h-9 px-5 rounded-full transition-colors border-none cursor-pointer"
              >
                Return to Mindspace
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======================================= */}
      {/* DETAILED DIARY EDUCATIONAL VIDEO LIGHTBOX PLAYER */}
      {/* ======================================= */}
      <AnimatePresence>
        {playingVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md text-left font-sans">
            <div className="bg-[#120F1D] text-white rounded-3xl p-6 max-w-lg w-full shadow-2xl border border-white/10 relative">
              <button 
                onClick={() => setPlayingVideo(null)}
                className="absolute top-4 right-4 text-white/40 hover:text-white p-1 rounded-full cursor-pointer bg-transparent border-none"
                title="Close"
              >
                <X size={18} />
              </button>

              <div className="space-y-4">
                {/* Cinematic Player */}
                <div className="relative h-52 rounded-2xl overflow-hidden bg-black border border-white/5 flex items-center justify-center">
                  <img 
                    src={playingVideo.url} 
                    alt={playingVideo.title} 
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 select-none">
                    <div className="w-12 h-12 rounded-full bg-[#9B84C4] text-white flex items-center justify-center shadow-lg animate-pulse">
                      <VideoCamera size={20} weight="fill" />
                    </div>
                    <span className="text-[8px] tracking-widest text-white/60 font-bold uppercase">STREAMING CLINICAL BROADCAST</span>
                  </div>

                  {/* Simulated Seekbar */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent space-y-1 text-xs select-none pointer-events-none">
                    <div className="h-1 w-full bg-slate-800 rounded-full">
                      <div className="h-full bg-[#9B84C4] w-1/3 rounded-full" />
                    </div>
                    <div className="flex justify-between text-[8px] text-white/40">
                      <span>01:15</span>
                      <span>{playingVideo.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 text-left select-none font-sans">
                  <div className="flex justify-between items-center text-[9px] font-bold text-[#9B84C4] uppercase">
                    <span>Author: {playingVideo.author}</span>
                    <span>Benefit: {playingVideo.benefit}</span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-tight">{playingVideo.title}</h3>
                  <p className="text-xs text-white/60 leading-relaxed font-normal">{playingVideo.desc}</p>
                </div>

                <div className="flex justify-end pt-1 font-sans">
                  <button
                    onClick={() => setPlayingVideo(null)}
                    className="text-xs font-bold bg-white/10 hover:bg-white/20 text-white px-4 h-9 rounded-xl cursor-pointer border-none"
                  >
                    Close Player
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default MindspacePage;
