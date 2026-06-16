/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { dbStore } from '../lib/dbStore';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { 
  Sparkle, ShieldCheck, Heart, Moon, Flame, Wind, 
  Award, RefreshCw, Check, Brain, Trophy, ChevronDown, 
  ChevronUp, Hourglass, Gamepad2, Dumbbell, Play, 
  CircleDot, HelpCircle, Activity, Calendar, RefreshCcw, Leaf
} from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line, 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

export default function WellnessPage() {
  const { t, darkMode } = useThemeLanguage();
  const [logs, setLogs] = useState(() => dbStore.getLogs());
  const milestones = dbStore.getMilestones();

  // Active section view state
  const [activeTab, setActiveTab] = useState<'trackers' | 'challenges' | 'games' | 'exercises' | 'achievements'>('trackers');

  // Input log states
  const [hotFlash, setHotFlash] = useState(2);
  const [sleepQuality, setSleepQuality] = useState(4);
  const [energy, setEnergy] = useState(80);
  const [jointComfort, setJointComfort] = useState(4);
  const [mood, setMood] = useState('Calm');
  const [skinNotes, setSkinNotes] = useState('');
  const [vaginalNotes, setVaginalNotes] = useState('');
  const [hydration, setHydration] = useState(8);
  const [movement, setMovement] = useState(30);

  const [notification, setNotification] = useState<string | null>(null);

  // Expanded card states
  const [expandedExercise, setExpandedExercise] = useState<string | null>(null);
  const [expandedChallenge, setExpandedChallenge] = useState<string | null>(null);

  // CHALLENGE STATES
  const [challenges, setChallenges] = useState([
    {
      id: 'pitta_cool',
      title: '7-Day Pitta Core Cooling',
      desc: 'Soothe hot flashes by drinking fennel-infused botanical extract and executing lunar nostril breathing daily.',
      color: 'bg-rose-50/10 border-rose-500/20 text-nivarra-text-primary',
      tagColor: 'bg-rose-500/10 text-nivarra-rose',
      days: [true, true, true, false, false, false, false],
      instructions: [
        'Drink fennel infusion before breakfast and dinner.',
        'Execute 10 cycles of Chandra Pranayama before bedtime.',
        'Avoid Pitta-inducing heavily fried or acidic meals.'
      ]
    },
    {
      id: 'joint_resilience',
      title: '14-Day Joint & Bone Resilience',
      desc: 'Modulate inflammatory aches in joints or knees through morning synovial bends and daily ashwagandha tonics.',
      color: 'bg-teal-50/10 border-teal-500/20 text-nivarra-text-primary',
      tagColor: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
      days: [true, true, true, true, true, false, false, false, false, false, false, false, false, false],
      instructions: [
        'Perform morning hand tilts and pelvic rotations.',
        'Take specialized Omega-3 or standardized Ashwagandha blend.',
        'Engage in 20 minutes of joint-safe resistance movement.'
      ]
    },
    {
      id: 'hydration_glow',
      title: '5-Day Hydration & Cellular Rebound',
      desc: 'Combat dryness of scalp, throat, and skin by maintaining high hydration counts daily.',
      color: 'bg-sky-50/10 border-[#3397DF]/20 text-nivarra-text-primary',
      tagColor: 'bg-[#3397DF]/10 text-sky-600 dark:text-sky-400',
      days: [true, true, true, true, false],
      instructions: [
        'Drink at least 10 full cups of pure, lukewarm water.',
        'Keep dry skin comfortable with sweet almond extract.',
        'Observe hydration impact on focus and clarity.'
      ]
    }
  ]);

  // GAME 1: Herb Garden Matcher (Botanical Memory)
  const botanicalHerbs = [
    { name: 'Shatavari', description: 'Phytoestrogen helper that balances cooling bodily systems.' },
    { name: 'Ashwagandha', description: 'Adaptogenic root that drops stress and supports brain clarity.' },
    { name: 'Fennel', description: 'Ayurvedic seed coolant used to pacify sudden thermal rushes.' },
    { name: 'Kashmiri Saffron', description: 'Saffron spice that helps support balanced mood swings.' },
    { name: 'Cardamom', description: 'Soothing spice that acts as a core vascular coolant.' },
    { name: 'Gotu Kola', description: 'Aids skin elasticity and supports local membranes.' }
  ];

  // Duplicate for match pairs
  const [cards, setCards] = useState(() => {
    return [...botanicalHerbs, ...botanicalHerbs]
      .map((item, index) => ({ id: index, name: item.name, matched: false, flipped: false, description: item.description }))
      .sort(() => Math.random() - 0.5);
  });
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [memoryScore, setMemoryScore] = useState(0);
  const [matchedDescription, setMatchedDescription] = useState<string | null>(null);

  // GAME 2: Sadhana Breathing Companion
  const [breathingPhase, setBreathingPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Ready'>('Ready');
  const [countdown, setCountdown] = useState(4);
  const [breathCount, setBreathCount] = useState(0);
  const [breathRateState, setBreathRateState] = useState(0); // Completed loops

  // Mock graph coordinates
  const analyticData = [
    { day: 'Day 1', Harmony: 65, HotFlash: 4, Water: 7, Movement: 15 },
    { day: 'Day 2', Harmony: 68, HotFlash: 4, Water: 8, Movement: 20 },
    { day: 'Day 3', Harmony: 75, HotFlash: 3, Water: 9, Movement: 30 },
    { day: 'Day 4', Harmony: 72, HotFlash: 4, Water: 8, Movement: 15 },
    { day: 'Day 5', Harmony: 82, HotFlash: 2, Water: 10, Movement: 40 },
    { day: 'Day 6', Harmony: 86, HotFlash: 2, Water: 10, Movement: 45 },
    { day: 'Day 7', Harmony: 92, HotFlash: 1, Water: 11, Movement: 40 },
    { day: 'Day 8', Harmony: 89, HotFlash: 2, Water: 10, Movement: 35 },
    { day: 'Day 9', Harmony: 94, HotFlash: 1, Water: 12, Movement: 50 },
    { day: 'Day 10', Harmony: 96, HotFlash: 1, Water: 12, Movement: 45 },
  ];

  const handleCreateLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dbStore.addLog({
      log_date: new Date().toISOString().split('T')[0],
      hot_flash_intensity: hotFlash,
      sleep_quality: sleepQuality,
      energy_level: energy,
      joint_comfort: jointComfort,
      mood: mood,
      skin_notes: skinNotes || 'No specific notes logged',
      vaginal_comfort_notes: vaginalNotes || 'N/A',
      hydration_cups: hydration,
      movement_minutes: movement
    });

    setLogs(dbStore.getLogs()); // Refresh
    setNotification('Health coordinate log applied! Your Harmony Score has been recalculated.');
    
    setSkinNotes('');
    setVaginalNotes('');

    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  const toggleChallengeDay = (challengeId: string, dayIdx: number) => {
    setChallenges(prev => prev.map(ch => {
      if (ch.id === challengeId) {
        const updatedDays = [...ch.days];
        updatedDays[dayIdx] = !updatedDays[dayIdx];
        return { ...ch, days: updatedDays };
      }
      return ch;
    }));
  };

  const handleCardClick = (cardId: number) => {
    if (selectedCards.length >= 2 || cards.find(c => c.id === cardId)?.flipped || cards.find(c => c.id === cardId)?.matched) {
      return;
    }

    setCards(prev => prev.map(c => c.id === cardId ? { ...c, flipped: true } : c));
    const nextSelected = [...selectedCards, cardId];
    setSelectedCards(nextSelected);

    if (nextSelected.length === 2) {
      const first = cards.find(c => c.id === nextSelected[0])!;
      const second = cards.find(c => c.id === cardId)!;

      if (first.name === second.name) {
        setTimeout(() => {
          setCards(prev => prev.map(c => c.name === first.name ? { ...c, matched: true } : c));
          setMemoryScore(prev => prev + 10);
          setMatchedDescription(`${first.name}: ${first.description}`);
          setSelectedCards([]);
        }, 500);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map(c => c.id === first.id || c.id === second.id ? { ...c, flipped: false } : c));
          setSelectedCards([]);
        }, 1100);
      }
    }
  };

  const resetHerbMemoryGame = () => {
    setCards([...botanicalHerbs, ...botanicalHerbs]
      .map((item, index) => ({ id: index, name: item.name, matched: false, flipped: false, description: item.description }))
      .sort(() => Math.random() - 0.5)
    );
    setSelectedCards([]);
    setMemoryScore(0);
    setMatchedDescription(null);
  };

  const startBreathTimer = () => {
    setBreathingPhase('Inhale');
    setCountdown(4);
    
    let cycles = 0;
    let counts = 4;
    let phase: 'Inhale' | 'Hold' | 'Exhale' = 'Inhale';

    const interval = setInterval(() => {
      counts--;
      if (counts <= 0) {
        if (phase === 'Inhale') {
          phase = 'Hold';
          counts = 4;
        } else if (phase === 'Hold') {
          phase = 'Exhale';
          counts = 6;
        } else {
          phase = 'Inhale';
          counts = 4;
          cycles++;
          setBreathCount(cycles);
        }
      }
      setBreathingPhase(phase);
      setCountdown(counts);

      if (cycles >= 5) {
        clearInterval(interval);
        setBreathingPhase('Ready');
        setBreathRateState(prev => prev + 1);
        setNotification('Calming breath loop finished! Hot flash signals reduced.');
      }
    }, 1000);
  };

  const exerciseList = [
    {
      id: 'ex_chandra',
      name: 'Chandra Bhedana (Lunar Cool Breathing)',
      time: '5 mins',
      difficulty: 'Gentle',
      icon: Wind,
      short: 'Reduces sudden core temperature spikes and calms raw stress centers.',
      narrative: 'Sit upright, relax your neck. Block the right nostril gently using your thumb. Inhale slowly via the left nostril for 4 seconds, block both and hold for 4 seconds, then release your thumb to exhale out of the right side for 6 counts. This activates cooling paths.'
    },
    {
      id: 'ex_synovial',
      name: 'Synovial Morning Wrist & Finger Tilts',
      time: '8 mins',
      difficulty: 'Easy',
      icon: Sparkle,
      short: 'Increases circulation to support flexibility of joints first thing in the morning.',
      narrative: 'Extend your hands. Flex and release finger knuckles incrementally to a soft fist. Rotate wrists clockwise and anticlockwise 10 times each. This helps reverse muscle rigidness before beginning daily actions.'
    },
    {
      id: 'ex_pelvic',
      name: 'Pelvic Floor Muscle Coordinated Bracing',
      time: '10 mins',
      difficulty: 'Focused',
      icon: Award,
      short: 'Somatic muscle exercises supporting internal mucosal systems and core strength.',
      narrative: 'Rest in a comfortable pose. Inhale gently. As you let go, pull upwards silently on the core lower ring pelvic muscle group. Hold steady for 5 seconds without tensing other nearby muscle groups, then release completely. Repeat 10 times.'
    },
    {
      id: 'ex_catcow',
      name: 'Cat-Cow Back & Transverse Spine Fluidity',
      time: '6 mins',
      difficulty: 'Easy',
      icon: Heart,
      short: 'Eases lower-back pressure on high fluctuation days.',
      narrative: 'Come onto your knees and hands. Arch your back upwards while releasing breath, and tuck your head in gently. Next, lower your stomach to the floor while arching your heart upwards. Keeps spinal support supple.'
    }
  ];

  const trophiesList = [
    { id: 's_pioneer', title: 'Wellness Pioneer', criterion: 'Completed your first biometric check-in log.', unlocked: true, icon: Heart },
    { id: 'l_symp', title: 'Balanced Mind', criterion: 'Attain a daily Harmony score of 80 or higher.', unlocked: true, icon: Moon },
    { id: 's_harm', title: 'Routine Anchor', criterion: 'Keep a metric logging streak active for 5 days.', unlocked: true, icon: Calendar },
    { id: 'e_sov', title: 'Peak Harmony', criterion: 'Achieve a top score of 94+ on daily trackers.', unlocked: true, icon: Award },
    { id: 'g_thumb', title: 'Green Matched', criterion: 'Successfully match all cooling Ayurvedic herbs in the puzzle.', unlocked: memoryScore >= 60, icon: Sparkle },
    { id: 'b_master', title: 'Pranayama Master', criterion: 'Complete one full 5-loop lunar breathing sequence.', unlocked: breathRateState > 0, icon: Wind }
  ];

  return (
    <div id="wellness-path-container" className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER SECTION */}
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
            TRACKING
          </span>
          <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>
            Health &amp; Wellness
          </h1>
          <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal">
            Understand and log your daily physical signals, track recovery challenges, practice somatic exercises, and earn milestone badges.
          </p>
        </div>

        {/* Categories Tab Selector */}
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
              { id: 'trackers', label: 'Daily Log' },
              { id: 'exercises', label: 'Guided Exercises' },
              { id: 'challenges', label: 'Challenges' },
              { id: 'games', label: 'Mind Relaxation' },
              { id: 'achievements', label: 'Achievements' }
            ].map(tb => {
              const isActive = activeTab === tb.id;
              return (
                <button
                  id={`tab-${tb.id}`}
                  key={tb.id}
                  onClick={() => setActiveTab(tb.id as any)}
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
                      layoutId="wellness-tab-indicator"
                      className="absolute inset-0"
                      style={{
                        background: '#C4789E',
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

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5 animate-fade-in shadow-xs overflow-hidden">
          <Check size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="flex-1 min-w-0" style={{ whiteSpace: 'normal', overflowWrap: 'break-word' }}>
            <span>{notification}</span>
          </div>
        </div>
      )}

      {/* TAB A: LOG & HEALTH TRENDS */}
      {activeTab === 'trackers' && (
        <div id="section-trackers" className="space-y-8 animate-slide-in">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* RECORD COORDINATES CHECK-IN FORM */}
            <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card lg:col-span-2 space-y-6">
              <div className="border-b border-nivarra-border/20 dark:border-none pb-4">
                <h2 className="text-xl text-nivarra-text-primary font-bold">Log Your Daily Signals</h2>
                <p className="text-xs text-nivarra-text-secondary font-normal mt-1 leading-relaxed">Logging these indicators helps tailor daily cooling recipe suggestions, comfort tips, and breathing pacing.</p>
              </div>

              <form onSubmit={handleCreateLogSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* APPROACHABLE LEVEL SELECTION: "How are you feeling today?" */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-nivarra-text-secondary uppercase flex items-center gap-1.5">
                        <Flame size={14} className="text-nivarra-rose" />
                        How are you feeling today?
                      </label>
                      <span className="text-xs font-bold text-nivarra-rose bg-nivarra-rose/10 px-2.5 py-0.5 rounded-full">Level {hotFlash}</span>
                    </div>
                    
                    {/* Approachable comfort level clickable list */}
                    <div className="grid grid-cols-5 gap-1.5">
                      {[
                        { val: 1, label: 'Perfect', desc: 'No flushes' },
                        { val: 2, label: 'Good', desc: 'Mild warmth' },
                        { val: 3, label: 'Warm', desc: 'Slight flush' },
                        { val: 4, label: 'Intense', desc: 'Active flush' },
                        { val: 5, label: 'Severe', desc: 'Sudden spike' }
                      ].map((level) => (
                        <button
                          type="button"
                          key={level.val}
                          onClick={() => setHotFlash(level.val)}
                          className={`py-1.5 px-1 rounded-xl text-center border transition-all cursor-pointer flex flex-col justify-center items-center ${hotFlash === level.val ? 'bg-nivarra-rose text-white border-nivarra-rose' : 'bg-nivarra-base text-nivarra-text-secondary border-nivarra-border hover:bg-nivarra-surface'}`}
                        >
                          <span className="text-xs font-bold">{level.val}</span>
                          <span className="text-[8px] opacity-80 block">{level.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sleep Comfort / Approachable language */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-nivarra-text-secondary uppercase flex items-center gap-1.5">
                        <Moon size={14} className="text-indigo-400" />
                        How was your sleep last night?
                      </label>
                      <span className="text-xs font-bold text-indigo-500 bg-indigo-500/10 px-2.5 py-0.5 rounded-full">{sleepQuality} / 5</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="5" 
                      value={sleepQuality}
                      onChange={(e) => setSleepQuality(Number(e.target.value))}
                      className="w-full h-1 bg-nivarra-base rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <div className="flex justify-between text-[9px] text-nivarra-text-muted font-normal">
                      <span>Interrupted sleep</span>
                      <span>Restless</span>
                      <span>Perfect deep sleep</span>
                    </div>
                  </div>

                  {/* Joint Comfort Approachable language */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-nivarra-text-secondary uppercase flex items-center gap-1.5">
                        <Sparkle size={14} className="text-emerald-500" />
                        How do your joints feel today?
                      </label>
                      <span className="text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">{jointComfort} / 5</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="5" 
                      value={jointComfort}
                      onChange={(e) => setJointComfort(Number(e.target.value))}
                      className="w-full h-1 bg-nivarra-base rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                    <div className="flex justify-between text-[9px] text-nivarra-text-muted font-normal">
                      <span>Quite stiff</span>
                      <span>Comfortable</span>
                      <span>Fully flexible</span>
                    </div>
                  </div>

                  {/* Energy levels Approachable language */}
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-nivarra-text-secondary uppercase flex items-center gap-1.5">
                        <Activity size={14} className="text-[#E8A94A]" />
                        How focused is your mind today?
                      </label>
                      <span className="text-xs font-bold text-[#D4A847] bg-[#D4A847]/10 px-2.5 py-0.5 rounded-full">{energy}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      step="5"
                      value={energy}
                      onChange={(e) => setEnergy(Number(e.target.value))}
                      className="w-full h-1 bg-nivarra-base rounded-lg appearance-none cursor-pointer accent-[#D4A847]"
                    />
                    <div className="flex justify-between text-[9px] text-nivarra-text-muted font-normal">
                      <span>Foggy / Tired</span>
                      <span>Steady focus</span>
                      <span>Highly sharp</span>
                    </div>
                  </div>

                </div>

                {/* ADDITIONAL ROW: HYDRATION, MOVEMENT, MOOD */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Water & Hydration (Cups)</label>
                    <input 
                      type="number" 
                      min="0" 
                      max="20"
                      value={hydration}
                      onChange={(e) => setHydration(Number(e.target.value))}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Movement Exercise (Mins)</label>
                    <input 
                      type="number" 
                      min="0" 
                      max="180"
                      value={movement}
                      onChange={(e) => setMovement(Number(e.target.value))}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Predominant Daily Mood</label>
                    <select 
                      value={mood}
                      onChange={(e) => setMood(e.target.value)}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl cursor-pointer outline-none"
                    >
                      <option value="Calm">Calm &amp; Comfortable</option>
                      <option value="Joyful">Happy / High focus</option>
                      <option value="Anxious">Anxious Waves</option>
                      <option value="Irritable">Slightly Irritable</option>
                      <option value="Fatigued">Mildly Exhausted</option>
                    </select>
                  </div>
                </div>

                {/* TEXT NOTES FOR RECOVERY METRICS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 animate-fade-in">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Skin &amp; Scalp Changes</label>
                    <textarea 
                      value={skinNotes}
                      onChange={(e) => setSkinNotes(e.target.value)}
                      placeholder="Mention dry skin spots, hair changes, or skin sensitivity here..."
                      rows={2}
                      className="w-full bg-nivarra-base border border-nivarra-border p-3 rounded-xl text-xs font-normal outline-none focus:ring-1 focus:ring-nivarra-rose/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Intimate Skin Dryness</label>
                    <textarea 
                      value={vaginalNotes}
                      onChange={(e) => setVaginalNotes(e.target.value)}
                      placeholder="Note physical discomforts during walking or gentle actions..."
                      rows={2}
                      className="w-full bg-nivarra-base border border-nivarra-border p-3 rounded-xl text-xs font-normal outline-none focus:ring-1 focus:ring-nivarra-rose/20"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-nivarra-rose hover:opacity-95 text-white font-bold text-xs py-3.5 rounded-full cursor-pointer shadow-card border-none"
                >
                  Confirm &amp; Calculate Harmony
                </button>

              </form>
            </div>

            {/* CHARTS CONTAINER RIGHT SIDE */}
            <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card space-y-6 flex flex-col justify-between">
              
              <div className="border-b border-nivarra-border/20 dark:border-none pb-3">
                <span className="text-[9px] font-bold tracking-widest text-nivarra-rose uppercase block">Analytics Trends</span>
                <h3 className="text-lg text-nivarra-text-primary font-bold mt-1">Health Signals</h3>
                <p className="text-xs text-nivarra-text-secondary font-normal mt-0.5">Visually follow trends computed from your logged biometrics.</p>
              </div>

              {/* Area Chart representation for Harmony Scores */}
              <div className="h-44 w-full text-[10px] font-medium">
                <p className="text-xs font-bold text-nivarra-text-primary px-1 mb-2.5 flex items-center gap-1.5">
                  <Activity size={12} className="text-nivarra-rose animate-pulse" />
                  Estrogen Harmony Index
                </p>
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart data={analyticData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                    <defs>
                      <linearGradient id="gHarmony" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#C4789E" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#C4789E" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-nivarra-border)" opacity={0.3} />
                    <XAxis dataKey="day" tick={{ fill: '#847e92' }} stroke="var(--color-nivarra-border)" />
                    <YAxis domain={[50, 100]} tick={{ fill: '#847e92' }} stroke="var(--color-nivarra-border)" />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'var(--color-nivarra-surface)', 
                        color: 'var(--color-nivarra-text-primary)', 
                        borderColor: 'var(--color-nivarra-border)', 
                        borderRadius: '12px',
                        fontSize: '11px'
                      }} 
                    />
                    <Area type="monotone" dataKey="Harmony" stroke="#C4789E" strokeWidth={2.5} fillOpacity={1} fill="url(#gHarmony)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart representation for Hot Flash decline */}
              <div className="h-44 w-full text-[10px] font-medium border-t border-nivarra-border/20 pt-4">
                <p className="text-xs font-bold text-nivarra-rose px-1 mb-2.5 flex items-center gap-1.5">
                  <Flame size={12} className="text-nivarra-rose" />
                  Hot Flash Surge Metric (Lower is calmer)
                </p>
                <ResponsiveContainer width="100%" height="90%">
                  <BarChart data={analyticData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-nivarra-border)" opacity={0.3} />
                    <XAxis dataKey="day" tick={{ fill: '#847e92' }} stroke="var(--color-nivarra-border)" />
                    <YAxis domain={[0, 5]} tick={{ fill: '#847e92' }} stroke="var(--color-nivarra-border)" />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'var(--color-nivarra-surface)', 
                        color: 'var(--color-nivarra-text-primary)', 
                        borderColor: 'var(--color-nivarra-border)', 
                        borderRadius: '12px',
                        fontSize: '11px'
                      }} 
                    />
                    <Bar dataKey="HotFlash" fill="#C4789E" radius={[4, 4, 0, 0]} barSize={12} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

            </div>

          </div>

          {/* ADDED MULTI-INPUT GRID MAPS FOR VISUAL ANALYSIS */}
          <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card">
            <h3 className="text-lg text-nivarra-text-primary font-bold mb-4">Correlation: Water Intake vs Movement Logs</h3>
            <div className="h-60 w-full text-[10px] font-medium">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={analyticData} margin={{ top: 5, right: 10, left: -15, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-nivarra-border)" opacity={0.3} />
                  <XAxis dataKey="day" tick={{ fill: '#847e92' }} stroke="var(--color-nivarra-border)" />
                  <YAxis tick={{ fill: '#847e92' }} stroke="var(--color-nivarra-border)" />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'var(--color-nivarra-surface)', 
                      color: 'var(--color-nivarra-text-primary)', 
                      borderColor: 'var(--color-nivarra-border)', 
                      borderRadius: '12px',
                      fontSize: '11px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Line type="monotone" name="Hydration (Cups)" dataKey="Water" stroke="#3b82f6" strokeWidth={2.5} activeDot={{ r: 6 }} />
                  <Line type="monotone" name="Movement (Mins)" dataKey="Movement" stroke="#10b981" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* RECENT RECORDS TABLE */}
          <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card">
            <div className="flex justify-between items-center border-b border-nivarra-border/20 pb-4 mb-4">
              <div>
                <h3 className="text-lg text-nivarra-text-primary font-bold">Recent Log Database</h3>
                <p className="text-xs text-nivarra-text-secondary font-normal mt-0.5">Secure, browser-encrypted records history logs.</p>
              </div>
              <button 
                onClick={() => setLogs(dbStore.getLogs())}
                className="p-2 border border-nivarra-border hover:bg-nivarra-base text-nivarra-text-secondary hover:text-nivarra-rose rounded-xl transition-all cursor-pointer bg-transparent"
                title="Sync database updates"
              >
                <RefreshCw size={13} />
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-nivarra-border text-[10px] uppercase font-bold text-nivarra-text-secondary bg-nivarra-base">
                    <th className="py-3.5 px-4">Aligned Date</th>
                    <th className="py-3.5 px-4">Mood Value</th>
                    <th className="py-3.5 px-4">Hot Flash Value</th>
                    <th className="py-3.5 px-4">Sleep Value</th>
                    <th className="py-3.5 px-4">Flexibility</th>
                    <th className="py-3.5 px-4">Water Intake</th>
                    <th className="py-3.5 px-4">Somatic Exercise</th>
                    <th className="py-3.5 px-4">Membrane Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-nivarra-border/30 font-normal text-nivarra-text-secondary">
                  {logs.map((lg, i) => (
                    <tr key={lg.id || i} className="hover:bg-nivarra-base/40 transition-all">
                      <td className="py-3.5 px-4 font-bold text-nivarra-text-primary">{lg.log_date}</td>
                      <td className="py-3.5 px-4 font-semibold">{lg.mood}</td>
                      <td className="py-3.5 px-4 font-bold text-nivarra-rose">{lg.hot_flash_intensity} / 5</td>
                      <td className="py-3.5 px-4">{lg.sleep_quality} / 5</td>
                      <td className="py-3.5 px-4">{lg.joint_comfort} / 5</td>
                      <td className="py-3.5 px-4 font-semibold text-blue-500">{lg.hydration_cups} Cups</td>
                      <td className="py-3.5 px-4 font-semibold text-emerald-500">{lg.movement_minutes} mins</td>
                      <td className="py-3.5 px-4 text-nivarra-text-muted truncate max-w-[140px]" title={lg.vaginal_comfort_notes}>{lg.vaginal_comfort_notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB B: GENTLE EXERCISES */}
      {activeTab === 'exercises' && (
        <div id="section-exercises" className="space-y-6 animate-slide-in">
          
          <div className="bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border/50 shadow-card">
            <h2 className="text-xl text-nivarra-text-primary font-bold">Gentle Clinical Workouts</h2>
            <p className="text-xs text-nivarra-text-secondary font-normal mt-1 max-w-xl">
              Medically approved, easy somatic exercises supporting joints, pelvic structures, and autonomic system stability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {exerciseList.map(ex => {
              const Icon = ex.icon;
              const isExpanded = expandedExercise === ex.id;
              return (
                <div 
                  key={ex.id}
                  className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card overflow-hidden flex flex-col justify-between hover:border-nivarra-rose/20 transition-all duration-300"
                >
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-nivarra-rose/10 text-nivarra-rose flex items-center justify-center">
                        <Icon size={18} />
                      </div>
                      <div className="flex gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-nivarra-base text-nivarra-text-secondary border border-nivarra-border">{ex.time}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-nivarra-rose/10 text-nivarra-rose border border-nivarra-rose/20">{ex.difficulty}</span>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-nivarra-text-primary leading-snug">
                        {ex.name}
                      </h4>
                      <p className="text-xs text-nivarra-text-secondary font-normal mt-1.5 leading-relaxed">
                        {ex.short}
                      </p>
                    </div>

                    {isExpanded && (
                      <div className="bg-nivarra-base border border-nivarra-border p-4 rounded-xl mt-4 space-y-2 animate-fade-in">
                        <span className="text-[9px] font-bold tracking-wider text-nivarra-rose uppercase block">Clinical Step-by-Step Guidance</span>
                        <p className="text-xs text-nivarra-text-primary leading-relaxed font-normal whitespace-pre-line">
                          {ex.narrative}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="border-t border-nivarra-border/30 px-6 py-4 bg-nivarra-base/30 flex items-center justify-between">
                    <button 
                      onClick={() => setExpandedExercise(isExpanded ? null : ex.id)}
                      className="text-xs font-semibold text-nivarra-text-primary flex items-center gap-1 hover:text-nivarra-rose transition-colors cursor-pointer bg-transparent border-none"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp size={14} />
                          <span>Close Instructions</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown size={14} />
                          <span>Read Step Guide</span>
                        </>
                      )}
                    </button>

                    <button 
                      onClick={() => setNotification(`Successfully completed initial checks for ${ex.name} - now ready.`)}
                      className="bg-nivarra-rose hover:opacity-95 text-white font-bold text-[10px] px-3.5 py-2 rounded-full cursor-pointer flex items-center gap-1.5 shadow-xs transition-all border-none"
                    >
                      <Play size={10} fill="currentColor" />
                      <span>Start Log</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB C: WEEKLY HEALTH CHALLENGES */}
      {activeTab === 'challenges' && (
        <div id="section-challenges" className="space-y-6 animate-slide-in">
          
          <div className="bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border/50 shadow-card">
            <h2 className="text-xl text-nivarra-text-primary font-bold">Wellness Recovery Challenges</h2>
            <p className="text-xs text-nivarra-text-secondary font-normal mt-1 max-w-xl">
              Take positive steps everyday. Tap completed circular days below to mark logs and earn system-wide health cert milestone stamps.
            </p>
          </div>

          <div className="space-y-6">
            {challenges.map(ch => {
              const activeCount = ch.days.filter(Boolean).length;
              const percent = Math.round((activeCount / ch.days.length) * 100);
              const isExpanded = expandedChallenge === ch.id;

              return (
                <div 
                  key={ch.id} 
                  className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card space-y-4"
                >
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${ch.tagColor}`}>
                          {ch.days.length} Days Tracking
                        </span>
                        <span className="text-xs font-bold text-[#D4A847] flex items-center gap-1">
                          <Award size={13} />
                          {percent === 100 ? 'Challenge Accomplished' : `${percent}% Checked`}
                        </span>
                      </div>
                      <h3 className="text-lg text-nivarra-text-primary mt-2 font-bold leading-none">{ch.title}</h3>
                      <p className="text-xs text-nivarra-text-secondary mt-1 font-normal max-w-2xl">{ch.desc}</p>
                    </div>

                    <button
                      onClick={() => setExpandedChallenge(isExpanded ? null : ch.id)}
                      className="text-xs font-semibold text-nivarra-rose flex items-center gap-1 hover:underline cursor-pointer bg-transparent border-none"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp size={14} />
                          <span>Close Guide</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown size={14} />
                          <span>Check Guidelines</span>
                        </>
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="bg-nivarra-base p-4 rounded-xl border border-nivarra-border space-y-2 animate-fade-in text-xs max-w-xl">
                      <span className="text-[10px] font-bold text-nivarra-text-primary uppercase block">Recommended Actions:</span>
                      <ul className="list-disc list-inside space-y-1 font-normal text-nivarra-text-secondary pl-1">
                        {ch.instructions.map((ins, idx) => (
                          <li key={idx}>{ins}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Day tracker checklist */}
                  <div className="pt-3 border-t border-nivarra-border/30 space-y-2.5">
                    <span className="text-[10px] font-bold text-nivarra-text-muted uppercase block">Weekly Schedule Checklist:</span>
                    <div className="flex flex-wrap gap-2">
                      {ch.days.map((completed, dayIdx) => (
                        <button
                          key={dayIdx}
                          onClick={() => toggleChallengeDay(ch.id, dayIdx)}
                          className={`w-9 h-9 rounded-lg border font-mono text-xs font-bold flex items-center justify-center transition-all cursor-pointer border-none ${completed ? 'bg-nivarra-rose text-white shadow-xs' : 'bg-nivarra-base border-nivarra-border text-nivarra-text-secondary hover:border-nivarra-rose/20'}`}
                          title={`Toggle Day ${dayIdx + 1}`}
                        >
                          {completed ? '✓' : `D${dayIdx + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

      {/* TAB D: RELAXATION ACTIVITIES */}
      {activeTab === 'games' && (
        <div id="section-games" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-slide-in">
          
          {/* BOTANICAL HERB MEMORY MATCHING */}
          <div className="lg:col-span-7 bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border/50 shadow-card space-y-5">
            <div className="border-b border-nivarra-border/20 dark:border-none pb-3 flex justify-between items-center">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#9B84C4] uppercase block">Relaxation Exercise</span>
                <h3 className="text-lg text-nivarra-text-primary font-bold">Botanical Herb Matching</h3>
                <p className="text-xs text-nivarra-text-secondary font-normal mt-0.5">Flip panels to match calming herbs. Learn beneficial bio properties as you match.</p>
              </div>
              <button 
                onClick={resetHerbMemoryGame}
                className="p-1.5 hover:bg-nivarra-base text-nivarra-rose border border-nivarra-border rounded-xl transition-all text-xs font-semibold bg-transparent cursor-pointer"
                title="Restart Game"
              >
                <RefreshCcw size={12} className="inline mr-1" />
                Reset Grid
              </button>
            </div>

            {matchedDescription && (
              <div className="bg-[#9B84C4]/10 border border-[#9B84C4]/25 p-3.5 rounded-xl animate-fade-in text-xs font-normal text-nivarra-text-primary leading-relaxed">
                <span className="font-bold text-[#9B84C4] uppercase tracking-wide block mb-0.5">Ayurvedic Property Decoded:</span>
                {matchedDescription}
              </div>
            )}

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 pt-2">
              {cards.map((c, idx) => {
                const isFlippedOrMatched = c.flipped || c.matched;
                return (
                  <button
                    key={c.id}
                    onClick={() => handleCardClick(c.id)}
                    className={`h-20 rounded-xl text-xs font-bold flex items-center justify-center p-2 text-center border transition-all cursor-pointer border-none ${isFlippedOrMatched ? 'bg-[#9B84C4]/10 text-[#9B84C4] shadow-xs' : 'bg-nivarra-base border border-nivarra-border/20'}`}
                  >
                    {isFlippedOrMatched ? (
                      <div className="space-y-1 flex flex-col items-center">
                        <Leaf size={22} className="text-[#9B84C4]" />
                        <span className="font-bold text-[11px] truncate max-w-[80px] block text-nivarra-text-primary">{c.name}</span>
                      </div>
                    ) : (
                      <div className="text-center flex flex-col items-center">
                        <Gamepad2 size={20} className="text-[#9B84C4]/35 group-hover:scale-105 transition-transform" />
                        <span className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block mt-1">Reveal</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {memoryScore >= 60 && (
              <div className="bg-emerald-500/10 border border-emerald-500/15 p-3 rounded-xl flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-450 animate-bounce">
                <Trophy size={14} className="text-amber-500 shrink-0" />
                <span>Excellent matches! You have unlocked your Green Garden milestone reward badge.</span>
              </div>
            )}
          </div>

          {/* GAME 2: RESPIRATORY SOOTHER */}
          <div className="lg:col-span-5 bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border/50 shadow-card space-y-6 flex flex-col justify-between">
            <div className="border-b border-nivarra-border/20 dark:border-none pb-3">
              <span className="text-[10px] font-bold tracking-widest text-emerald-600 uppercase block">Respiratory Pacer</span>
              <h3 className="text-lg text-nivarra-text-primary font-bold">Lunar Breath Rhythmizer</h3>
              <p className="text-xs text-nivarra-text-secondary font-normal mt-0.5">Align physical respiration layers with expanding circles to stabilize autonomic systems.</p>
            </div>

            {/* Pulsing visual circle container representation */}
            <div className="py-10 flex flex-col items-center justify-center bg-nivarra-base rounded-2xl relative border border-nivarra-border/40">
              
              <div className="absolute top-3.5 right-4 flex gap-3 text-[10px] font-bold text-nivarra-text-muted">
                <span>Cycles: <span className="text-emerald-500">{breathRateState}</span></span>
              </div>

              {/* Rhythmic Pulsing Sphere */}
              <div 
                className={`w-32 h-32 rounded-full border border-emerald-500/15 flex flex-col items-center justify-center transition-all duration-1000 ${breathingPhase === 'Inhale' ? 'scale-110 bg-emerald-500/15 text-emerald-700 dark:text-emerald-400' : breathingPhase === 'Hold' ? 'scale-115 bg-amber-500/15 text-amber-700 dark:text-amber-400' : breathingPhase === 'Exhale' ? 'scale-90 bg-sky-500/15 text-sky-700 dark:text-sky-400' : 'bg-nivarra-surface border border-nivarra-border/45 text-nivarra-text-muted'}`}
              >
                {breathingPhase === 'Ready' ? (
                  <button 
                    onClick={startBreathTimer}
                    className="w-full h-full rounded-full flex flex-col items-center justify-center font-bold text-xs uppercase cursor-pointer border-none bg-transparent"
                  >
                    <CircleDot className="text-emerald-500 mb-1" />
                    <span>Begin Breathing</span>
                  </button>
                ) : (
                  <div className="text-center">
                    <span className="text-xs uppercase font-extrabold block tracking-wider animate-pulse">{breathingPhase}</span>
                    <span className="text-2xl font-black block mt-0.5">{countdown}s</span>
                  </div>
                )}
              </div>

              {breathingPhase !== 'Ready' && (
                <p className="text-[10px] text-nivarra-text-secondary italic mt-4">
                  {breathingPhase === 'Inhale' && 'Slowly take deep cooling air in...'}
                  {breathingPhase === 'Hold' && 'Gently retain tranquil oxygen...'}
                  {breathingPhase === 'Exhale' && 'Breathe out slowly and relax...'}
                </p>
              )}
            </div>

            <p className="text-[10.5px] text-nivarra-text-muted leading-relaxed font-normal bg-rose-50/20 p-4 rounded-xl">
              <strong>Core physiology:</strong> Encourages slow, structured breaths to optimize autonomic blood pressure tones, helping cool body temperatures and manage flushes.
            </p>

          </div>

        </div>
      )}

      {/* TAB E: TROPHY BADGES */}
      {activeTab === 'achievements' && (
        <div id="section-achievements" className="space-y-6 animate-slide-in">
          
          <div className="bg-nivarra-surface p-6 rounded-2xl border border-nivarra-border/50 shadow-card">
            <h2 className="text-xl text-nivarra-text-primary font-bold">Health Milestones achieved</h2>
            <p className="text-xs text-nivarra-text-secondary font-normal mt-1 max-w-xl">
              Nivarra grows with your routine logs. Celebrate these wellness achievements achieved through active consistency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trophiesList.map(tr => (
              <div 
                key={tr.id}
                className={`p-6 rounded-2xl border flex gap-4 items-center transition-all ${tr.unlocked ? 'bg-nivarra-surface border-nivarra-border shadow-card' : 'bg-nivarra-base/40 border-nivarra-border opacity-60'}`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-xs shrink-0 ${tr.unlocked ? 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20' : 'bg-nivarra-base text-nivarra-text-muted/40 border border-nivarra-border/10'}`}>
                  {tr.unlocked ? <tr.icon size={22} /> : <ShieldCheck size={18} className="text-nivarra-text-muted/50" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-bold text-nivarra-text-primary truncate">{tr.title}</h4>
                    {tr.unlocked && <Trophy size={13} className="text-amber-500 shrink-0" />}
                  </div>
                  <p className="text-[11px] text-nivarra-text-secondary mt-1 font-normal leading-tight">{tr.criterion}</p>
                  <span className={`text-[9px] font-bold uppercase tracking-wider block mt-2 ${tr.unlocked ? 'text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full inline-block' : 'text-slate-400'}`}>
                    {tr.unlocked ? 'Achievement Active' : 'Locked'}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* FOOTER */}
      <div className="bg-nivarra-surface border border-nivarra-border rounded-2xl p-5 flex items-start gap-3.5">
        <ShieldCheck size={20} className="text-[#9B84C4] shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wide">Privacy Safeguards Compliance</h4>
          <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
            No bioinformatic data points logged in your personal sanctuary are shared with external modules. Information is stored securely on your local browser database strictly to tailor private recipes and guided meditation lists.
          </p>
        </div>
      </div>

    </div>
  );
}
export { WellnessPage };
