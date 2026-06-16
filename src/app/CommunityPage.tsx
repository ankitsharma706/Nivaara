/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { dbStore } from '../lib/dbStore';
import { 
  Users, Calendar, Heart, ShieldAlert, Sparkles, MessageSquare, 
  MapPin, Clock, Check, Star, Mail, Send, ChevronRight, Video, 
  Phone, MessageSquareCode, BadgeAlert, Paperclip, CheckCircle2,
  CalendarCheck, UserCheck, Stethoscope, Sparkle, ArrowLeft, X
} from 'lucide-react';
import { SpecialistProfile, SessionBooking } from '../types';

interface ExtendedSpecialist extends SpecialistProfile {
  qualifications: string;
  consultationModes: ('Video' | 'Audio' | 'Chat')[];
  durationMinutes: number;
}

export default function CommunityPage() {
  const { t, darkMode } = useThemeLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Tabs: 'circles' | 'expert'
  const [activeTab, setActiveTab] = useState<'circles' | 'expert'>(() => {
    return searchParams.get('tab') === 'expert' ? 'expert' : 'circles';
  });

  // Expert inner sub-tabs: 'book' | 'ask' | 'history'
  const [expertSubTab, setExpertSubTab] = useState<'book' | 'ask' | 'history'>('book');

  // Load persistent circle posts from dbStore
  const [posts, setPosts] = useState(() => dbStore.getCirclePosts());
  const [newPostContent, setNewPostContent] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Cooling Oasis');

  // Bookings state
  const [bookings, setBookings] = useState<SessionBooking[]>(() => dbStore.getBookings());

  // Booking Flow States
  const [selectedSpec, setSelectedSpec] = useState<ExtendedSpecialist | null>(null);
  const [bookingMode, setBookingMode] = useState<'Video' | 'Audio' | 'Chat'>('Video');
  const [bookingDate, setBookingDate] = useState('2026-06-08');
  const [bookingTime, setBookingTime] = useState('11:00 AM');
  const [bookingNotes, setBookingNotes] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Ask/Email Specialist States
  const [emailSubject, setEmailSubject] = useState('');
  const [emailCategory, setEmailCategory] = useState('Gynecology');
  const [emailMessage, setEmailMessage] = useState('');
  const [emailResponseMethod, setEmailResponseMethod] = useState('In-App Notification & Email');
  const [attachmentName, setAttachmentName] = useState<string | null>(null);
  const [emailSuccess, setEmailSuccess] = useState(false);

  // Sync tab status with search parameters
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'expert') {
      setActiveTab('expert');
      const action = searchParams.get('action');
      if (action === 'ask') {
        setExpertSubTab('ask');
      } else if (action === 'history') {
        setExpertSubTab('history');
      } else {
        setExpertSubTab('book');
      }
    } else {
      setActiveTab('circles');
    }
  }, [searchParams]);

  // Support Keyboard Esc key to close specialist detail panel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedSpec(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Enhanced Specialist Directory (all required categories represented)
  const expandedSpecialists: ExtendedSpecialist[] = [
    {
      id: 's1',
      name: 'Dr. Anjali Deshmukh',
      designation: 'Senior Consultant Gynecologist',
      specialisation: 'Obstetrics & Gynecology, Hormonal Balances',
      languages: ['English', 'Hindi', 'Marathi'],
      fee_inr: 1200,
      bio: 'With over 22 years of supportive experience, Dr. Deshmukh specializes in guiding women through perimenopause and active menopause transitions.',
      intro_video_url: '',
      is_verified: true,
      rating: 4.9,
      availability: 'Mon - Fri (10:00 AM - 4:00 PM)',
      qualifications: 'MD, DNB (Obstetrics & Gynecology) - Certified Menopause Specialist',
      consultationModes: ['Video', 'Audio', 'Chat'],
      durationMinutes: 45
    },
    {
      id: 's2',
      name: 'Mrs. Suman Rao',
      designation: 'Certified Nutritionist & Wellness Coach',
      specialisation: 'Satvik Dietetics, Botanical Cooling Herbs',
      languages: ['English', 'Hindi', 'Telugu'],
      fee_inr: 800,
      bio: 'Suman focuses on cooling nutritional guides, seed cycle menus, and herbal botanical remedies to relieve hot flashes and joint stiffness.',
      intro_video_url: '',
      is_verified: true,
      rating: 4.8,
      availability: 'Tue, Thu, Sat (11:00 AM - 6:00 PM)',
      qualifications: 'MSc in Food Science - Registered Dietitian & Ayurvedic Practitioner',
      consultationModes: ['Video', 'Chat'],
      durationMinutes: 30
    },
    {
      id: 's3',
      name: 'Dr. Meera Vasudevan',
      designation: 'Mental Wellness & Sleep Specialist',
      specialisation: 'Somatic Mindfulness, CBT for Insomnia, Anxiety Relief',
      languages: ['English', 'Hindi', 'Tamil'],
      fee_inr: 1000,
      bio: 'Dr. Vasudevan helps women manage the emotional transitions of menopause — brain fog, mood fluctuations, and disrupted sleep patterns.',
      intro_video_url: '',
      is_verified: true,
      rating: 5.0,
      availability: 'Wed, Sat (2:00 PM - 8:00 PM)',
      qualifications: 'PhD in Cognitive Psychology - Somatic Therapist & CBT Specialist',
      consultationModes: ['Video', 'Audio'],
      durationMinutes: 45
    },
    {
      id: 's4',
      name: 'Dr. Rohan Saxena',
      designation: 'Physiotherapist & Movement Coach',
      specialisation: 'Pelvic Resiliency, Join Comfort, Gentle Stretches',
      languages: ['English', 'Hindi'],
      fee_inr: 900,
      bio: 'Dr. Saxena designs simple somatic posture routines and pelvic floor exercises to improve joint lubrication and counter skeletal fatigue.',
      intro_video_url: '',
      is_verified: true,
      rating: 4.7,
      availability: 'Mon, Wed, Fri (9:00 AM - 3:00 PM)',
      qualifications: 'BPT, MPT (Orthopedic Rehabilitation) - Pelvic Floor Specialist',
      consultationModes: ['Video', 'Audio'],
      durationMinutes: 40
    },
    {
      id: 's5',
      name: 'Dr. Priyadarshini Sen',
      designation: 'Hormone Health Specialist',
      specialisation: 'Endocrine Care, Integrative Medicine',
      languages: ['English', 'Hindi', 'Bengali'],
      fee_inr: 1400,
      bio: 'An expert in endocrinology supporting safe transition routines. Dr. Sen offers hormone metrics assessments and personalized balance solutions.',
      intro_video_url: '',
      is_verified: true,
      rating: 4.9,
      availability: 'Mon - Thu (1:00 PM - 5:00 PM)',
      qualifications: 'MD (Endocrinology) - AIIMS Graduate',
      consultationModes: ['Video', 'Chat'],
      durationMinutes: 30
    },
    {
      id: 's6',
      name: 'Mrs. Minu Nair',
      designation: 'Lifestyle Coach & Care Partner',
      specialisation: 'Mindful Sleep Routines, Stress Alleviation',
      languages: ['English', 'Kannada', 'Malayalam'],
      fee_inr: 750,
      bio: 'Specializing in daily habit pacing and caregiver sync. Minu provides warm, helpful counseling to balance work, family, and self-care.',
      intro_video_url: '',
      is_verified: true,
      rating: 4.8,
      availability: 'Mon - Sat (8:00 AM - 12:00 PM)',
      qualifications: 'Certified Lifestyle Medicine Coach - Somatics Specialist',
      consultationModes: ['Video', 'Audio', 'Chat'],
      durationMinutes: 45
    }
  ];

  // Forums - Create a Post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    
    dbStore.addCirclePost(newPostContent, true, selectedCategory === 'Cool Oasis' ? 'cooling_oasis' : 'somatic_post');
    setPosts(dbStore.getCirclePosts());
    setNewPostContent('');
  };

  // Forums - Like Post
  const handleLikePost = (postId: string) => {
    dbStore.addReaction(postId, 'Heart');
    setPosts(dbStore.getCirclePosts());
  };

  // Session Booking - Book appointment
  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSpec) return;

    dbStore.addBooking(
      selectedSpec.id,
      bookingDate,
      bookingTime,
      `Mode: ${bookingMode}. Duration: ${selectedSpec.durationMinutes} mins. Note: ${bookingNotes || 'Regular wellness advice check.'}`
    );

    setBookings(dbStore.getBookings());
    setBookingSuccess(true);
    
    // Simulate short timeout to clear confirmation
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedSpec(null);
      setBookingNotes('');
      // Switch subtab to history to inspect the booked session
      setExpertSubTab('history');
    }, 2000);
  };

  // Email Specialist - Ask expert Advice Form
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailMessage.trim()) return;

    // Simulate safe API dispatch or storage
    setEmailSuccess(true);
    setTimeout(() => {
      setEmailSuccess(false);
      setEmailSubject('');
      setEmailMessage('');
      setAttachmentName(null);
    }, 3000);
  };

  // Handle file attachment simulation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachmentName(e.target.files[0].name);
    }
  };

  return (
    <div className="space-y-6 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* PAGE HEADER */}
      <div 
        className="bg-nivarra-surface dark:bg-[#231F2E] border border-nivarra-border/50 dark:border-white/5 rounded-[20px] shadow-card dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)] p-6 md:p-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative overflow-hidden transition-all duration-300"
        style={{
          background: darkMode
            ? 'linear-gradient(to right, rgba(196, 120, 158, 0.10) 0%, rgba(196, 120, 158, 0) 100%)'
            : 'linear-gradient(to right, rgba(196, 120, 158, 0.06) 0%, rgba(196, 120, 158, 0) 100%)'
        }}
      >
        {/* Concentric premium circular designs */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full pointer-events-none border border-[#C4789E]/10" />
        <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#C4789E]/3 rounded-full pointer-events-none border border-[#C4789E]/5" />
        
        <div className="space-y-3.5 max-w-2xl text-left relative z-10">
          <span className="inline-block select-none px-3 py-1 text-[#C4789E] font-semibold text-[11px] uppercase tracking-[0.06em] rounded-full border border-[#C4789E]/20 bg-[#C4789E]/10 dark:bg-[#C4789E]/15 dark:border-[#C4789E]/25">
            SISTERHOOD &amp; SPECIALISTS
          </span>
          <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>
            Community &amp; Support
          </h1>
          <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal">
            Take part in helpful anonymous discussions in our circles, or book safe remote sessions with verified coaches and specialists.
          </p>
        </div>

        {/* Dynamic Tab Switchers */}
        <div className="w-full lg:w-auto overflow-x-auto scrollbar-none shrink-0" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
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
              { id: 'circles', label: 'Sister Circles Forum', icon: Users },
              { id: 'expert', label: 'Expert Support', icon: Stethoscope }
            ].map(tb => {
              const isActive = activeTab === tb.id;
              const IconComponent = tb.icon;
              return (
                <button
                  id={`community-tab-${tb.id}`}
                  key={tb.id}
                  onClick={() => {
                    setActiveTab(tb.id as any);
                    if (tb.id === 'circles') {
                      setSearchParams({});
                    } else {
                      setSearchParams({ tab: 'expert' });
                    }
                  }}
                  className="relative flex items-center justify-center gap-1.5 cursor-pointer border-none select-none"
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
                      layoutId="community-tab-indicator"
                      className="absolute inset-0"
                      style={{
                        background: '#5BAF97',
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
                  <IconComponent size={14} className="relative z-10" />
                  <span className="relative z-10">{tb.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* RENDER FORUM SCREEN */}
      {activeTab === 'circles' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Post Submission & Discussion Feed (8 columns) */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-nivarra-rose">
                <Sparkle size={16} className="fill-nivarra-rose" />
                <h2 className="text-md font-bold">Share Your Menopause Guide or Question</h2>
              </div>
              <form onSubmit={handleCreatePost} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-semibold text-nivarra-text-muted uppercase block mb-1">Pick a Sister Circle</label>
                    <select 
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2.5 rounded-xl text-xs font-semibold text-nivarra-text-primary outline-none focus:border-nivarra-rose cursor-pointer"
                    >
                      <option value="Cooling Oasis">Cooling Oasis (Temperature Comfort)</option>
                      <option value="Somatic &amp; Joints">Somatic &amp; Joints (Joint Restorations)</option>
                      <option value="Mental Balance">Mental Balance (Focus &amp; Mood)</option>
                    </select>
                  </div>
                  <div className="flex flex-col justify-end">
                    <span className="text-[9px] uppercase font-bold text-nivarra-text-muted select-none">Secure Privacy Badge</span>
                    <span className="text-xs bg-[#5BAF97]/10 text-nivarra-teal px-3 py-2 rounded-xl inline-block mt-0.5 font-bold text-center">
                      ✓ Posted Anonymously to Sisterhood
                    </span>
                  </div>
                </div>

                <textarea 
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  placeholder="Share comforting tips, cooling cardamom recipes, or post a supportive question for other sisters..."
                  rows={3}
                  className="w-full bg-nivarra-base border border-nivarra-border rounded-xl p-3 text-xs font-normal text-nivarra-text-primary focus:border-nivarra-rose outline-none resize-none leading-relaxed"
                  required
                />

                <div className="flex justify-end">
                  <button 
                    type="submit"
                    className="bg-[#5BAF97] hover:opacity-95 text-white font-bold text-xs px-6 py-2.5 rounded-full cursor-pointer transition-all border-none flex items-center gap-1.5"
                  >
                    <Send size={12} />
                    <span>Post Anonymously</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Discussions Stream */}
            <div className="space-y-4">
              {posts.map(post => (
                <div key={post.id} className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-5 space-y-4 hover:border-[#5BAF97]/20 transition-all">
                  
                  <div className="flex justify-between items-center bg-nivarra-base p-2.5 rounded-xl border border-nivarra-border">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#5BAF97]/15 flex items-center justify-center shrink-0 text-nivarra-teal">
                        <Users size={14} />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-nivarra-text-primary block">{post.user_display_name || 'Anonymous Sister'}</span>
                        <span className="text-[9px] uppercase font-bold text-nivarra-text-muted">{post.user_menopause_stage || 'Active Menopause'}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-nivarra-teal bg-[#5BAF97]/10 px-2.5 py-1 rounded-md">
                      {post.circle_id === 'cooling_oasis' ? 'Cooling Oasis' : 'Somatic Care'}
                    </span>
                  </div>

                  <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal whitespace-pre-wrap">
                    {post.content}
                  </p>

                  <div className="flex gap-4 items-center border-t border-nivarra-border/20 pt-3 text-xs font-semibold">
                    <button 
                      onClick={() => handleLikePost(post.id)}
                      className="flex items-center gap-1.5 text-nivarra-text-secondary hover:text-nivarra-rose transition-colors cursor-pointer border-none bg-transparent font-bold"
                    >
                      <Heart size={14} className="text-nivarra-rose shrink-0 fill-nivarra-rose" />
                      <span>{post.reactions?.Heart || 0} Support</span>
                    </button>
                    <span className="text-nivarra-text-muted flex items-center gap-1 font-normal text-[11px] ml-auto">
                      <Clock size={12} />
                      <span>Posted Recently</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Secure Community Sidebar Info (4 columns) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
              <span className="text-[10px] font-bold tracking-widest text-[#5BAF97] uppercase block">GUIDE MANUAL</span>
              <h3 className="text-lg text-nivarra-text-primary font-bold">Our Safety Guarantee</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                Your personal journey and privacy always come first. All circle threads protect sensitive identities.
              </p>
              
              <div className="space-y-3 pt-2 text-xs text-nivarra-text-secondary font-normal">
                <div className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-nivarra-teal mt-1.5 shrink-0" />
                  <span><strong>Total Privacy:</strong> Personal user profiles are fully masked in public circles.</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-nivarra-teal mt-1.5 shrink-0" />
                  <span><strong>Supportive Care:</strong> Share recipes, tips, and exercises with zero judgment.</span>
                </div>
              </div>
            </div>

            <div className="bg-[#5BAF97]/10 border border-[#5BAF97]/25 rounded-2xl p-5 space-y-2">
              <h4 className="text-xs font-bold text-nivarra-teal uppercase tracking-wide flex items-center gap-1.5">
                <ShieldAlert size={14} />
                Need Personalized Help?
              </h4>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                You can easily consult a certified gynecologist or lifestyle coach. Click options on the top right to start a secure remote session today.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* RENDER EXPERT SUPPORT SCREEN */}
      {activeTab === 'expert' && (
        <div className="space-y-6">
          
          {/* Sub Navigation for expert support section */}
          <div className="flex border-b border-nivarra-border overflow-x-auto scrollbar-none gap-6 pb-0.5">
            {[
              { id: 'book', label: 'Book a Session', icon: CalendarCheck },
              { id: 'ask', label: 'Get Expert Advice', icon: Mail },
              { id: 'history', label: 'My Sessions & History', icon: Clock }
            ].map((sub) => {
              const SubIcon = sub.icon;
              return (
                <button
                  key={sub.id}
                  onClick={() => setExpertSubTab(sub.id as any)}
                  className={`flex items-center gap-2 pb-3.5 text-xs font-bold whitespace-nowrap transition-all cursor-pointer relative bg-transparent border-none ${expertSubTab === sub.id ? 'text-[#5BAF97]' : 'text-nivarra-text-secondary hover:text-nivarra-text-primary'}`}
                >
                  <SubIcon size={14} />
                  <span>{sub.label}</span>
                  {expertSubTab === sub.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5BAF97]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* SUBTAB 1: BOOK A SESSION & DIRECTORY */}
          {expertSubTab === 'book' && (
            <div className="space-y-6">
              <div className="bg-[#5BAF97]/10 border border-[#5BAF97]/20 p-4 rounded-xl text-xs text-nivarra-teal font-bold flex items-center gap-2">
                <Sparkle size={14} className="fill-nivarra-teal animate-pulse" />
                <span>Verified Specialist Program: Consult privately with certified gynecologists, sleep coaches, and nutrition specialists.</span>
              </div>

              {/* Specialists Grid Grid Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {expandedSpecialists.map(spec => (
                  <div key={spec.id} className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card overflow-hidden flex flex-col justify-between hover:border-[#5BAF97]/30 transition-all">
                    
                    <div className="p-6 space-y-4">
                      <div className="flex gap-4 items-center">
                        <div className="relative">
                          <img 
                            src={spec.id === 's1' ? 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=150&auto=format&fit=crop' :
                                 spec.id === 's2' ? 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=150&auto=format&fit=crop' :
                                 spec.id === 's3' ? 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=150&auto=format&fit=crop' :
                                 spec.id === 's4' ? 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&auto=format&fit=crop' :
                                 spec.id === 's5' ? 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&auto=format&fit=crop' :
                                 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'} 
                            alt={spec.name} 
                            referrerPolicy="no-referrer"
                            className="w-16 h-16 rounded-full object-cover border border-nivarra-border/40 shrink-0"
                          />
                          {spec.is_verified && (
                            <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 border border-white" title="Verified Expert">
                              <CheckCircle2 size={12} className="fill-emerald-500 text-white" />
                            </span>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-md font-bold text-nivarra-text-primary truncate">{spec.name}</h3>
                          </div>
                          <p className="text-xs text-[#5BAF97] font-bold">{spec.designation}</p>
                          <p className="text-[10px] text-nivarra-text-secondary truncate mt-0.5">{spec.qualifications}</p>
                        </div>
                      </div>

                      <p className="text-xs text-nivarra-text-secondary font-normal leading-relaxed">
                        {spec.bio}
                      </p>

                      <div className="border-t border-nivarra-border/30 pt-3 space-y-2">
                        <div className="flex justify-between text-[11px] text-nivarra-text-secondary font-normal">
                          <span>Focus Area:</span>
                          <span className="font-semibold text-nivarra-text-primary">{spec.specialisation}</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-nivarra-text-secondary font-normal">
                          <span>Languages:</span>
                          <span className="font-semibold text-nivarra-text-primary">{spec.languages.join(', ')}</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-nivarra-text-secondary font-normal">
                          <span>Session Mode:</span>
                          <span className="font-semibold text-nivarra-text-primary flex items-center gap-1">
                            <Video size={11} className="text-nivarra-teal" /> Video, Chat, Call
                          </span>
                        </div>
                        <div className="flex justify-between text-[11px] text-nivarra-text-secondary font-normal">
                          <span>Consultation Fee:</span>
                          <span className="font-bold text-nivarra-rose">₹{spec.fee_inr} <span className="text-[9px] font-semibold text-nivarra-text-muted">(Nivarra Plus Covered)</span></span>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-nivarra-base/50 border-t border-nivarra-border flex justify-between items-center">
                      <div className="flex items-center gap-1">
                        <Star size={13} className="text-amber-500 fill-amber-500 shrink-0" />
                        <span className="text-xs font-bold text-nivarra-text-primary">{spec.rating}</span>
                        <span className="text-[10px] text-nivarra-text-muted font-normal">(98+ reviews)</span>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedSpec(spec);
                          setBookingSuccess(false);
                        }}
                        className="bg-[#5BAF97] hover:opacity-95 text-white font-bold text-xs px-4 py-2 rounded-full cursor-pointer transition-opacity border-none flex items-center gap-1"
                      >
                        <span>Schedule Call</span>
                        <ChevronRight size={12} />
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SUBTAB 2: ASK SPECIALIST FORM */}
          {expertSubTab === 'ask' && (
            <div className="max-w-2xl mx-auto bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
              
              <div className="text-center space-y-1">
                <span className="text-[10px] font-bold text-[#5BAF97] uppercase tracking-widest block">PRIVATE ADVICE PORTAL</span>
                <h2 className="text-2xl font-bold text-nivarra-text-primary tracking-tight">Get Expert Advice</h2>
                <p className="text-xs text-nivarra-text-secondary max-w-md mx-auto">
                  Submit a question privately regarding symptoms, cooling advice, or general comfort. A response from our health team will arrive in 24 hours.
                </p>
              </div>

              {emailSuccess ? (
                <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-center space-y-3 animate-fade-in">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-md font-bold text-emerald-800 dark:text-emerald-400">Message Sent Safely</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed max-w-sm mx-auto">
                    Your query has been securely locked and routed. We will notify you in your dashboard inbox as soon as a specialist reviews your details.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Question Topic</label>
                      <select 
                        value={emailCategory}
                        onChange={(e) => setEmailCategory(e.target.value)}
                        className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-2.5 text-xs font-semibold text-nivarra-text-primary outline-none focus:border-nivarra-rose cursor-pointer"
                      >
                        <option value="Gynecology">Reproductive / Gynaecology</option>
                        <option value="Nutrition">Satvik Nutrition &amp; Herbs</option>
                        <option value="Mindspace">Sleep, Brain Fog &amp; Somatics</option>
                        <option value="Joints">Pelvic Floor &amp; Joints Comfort</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Preferred Response Mode</label>
                      <select 
                        value={emailResponseMethod}
                        onChange={(e) => setEmailResponseMethod(e.target.value)}
                        className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-2.5 text-xs font-semibold text-nivarra-text-primary outline-none focus:border-nivarra-rose cursor-pointer"
                      >
                        <option value="In-App Notification &amp; Email">Secure In-App Message &amp; Email</option>
                        <option value="Phone Call Call">Confidential Phone Call Callback</option>
                        <option value="Short SMS">Secure text advice (SMS)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Short Subject</label>
                    <input 
                      type="text" 
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      placeholder="e.g. Inquiring about Shatavari cooling effects during night sweeps"
                      className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-2.5 text-xs font-semibold text-nivarra-text-primary focus:border-nivarra-rose outline-none"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Your Question</label>
                    <textarea 
                      value={emailMessage}
                      onChange={(e) => setEmailMessage(e.target.value)}
                      placeholder="Type your question or list symptoms you are experiencing. Be as generic or specific as you wish — your identity remains hidden from external servers."
                      rows={4}
                      className="w-full bg-nivarra-base border border-nivarra-border rounded-xl p-3 text-xs font-normal text-nivarra-text-primary focus:border-nivarra-rose outline-none"
                      required
                    />
                  </div>

                  {/* Attachment simulation */}
                  <div className="bg-nivarra-base p-3.5 rounded-xl border border-nivarra-border flex items-center justify-between">
                    <div className="flex items-center gap-2 text-nivarra-text-secondary text-xs font-normal">
                      <Paperclip size={14} className="text-nivarra-text-muted shrink-0" />
                      <span>{attachmentName || "Attach files or records (Optional)"}</span>
                    </div>
                    <label className="bg-nivarra-surface border border-nivarra-border hover:border-nivarra-rose text-nivarra-text-primary font-bold text-[10px] px-3 py-1.5 rounded-lg cursor-pointer select-none">
                      Browse Files
                      <input 
                        type="file" 
                        onChange={handleFileChange}
                        className="hidden" 
                      />
                    </label>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full bg-[#5BAF97] hover:opacity-95 text-white font-extrabold text-xs py-3.5 rounded-xl cursor-pointer transition-all border-none shadow-md flex items-center justify-center gap-2"
                    >
                      <Send size={13} />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* SUBTAB 3: MY SESSIONS & SCHEDULING HISTORY */}
          {expertSubTab === 'history' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Upcoming sessions widget */}
                <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
                  <h3 className="text-md font-bold text-nivarra-text-primary flex items-center gap-2">
                    <CalendarCheck size={16} className="text-[#5BAF97]" />
                    <span>Upcoming Active Sessions</span>
                  </h3>

                  {bookings.filter(b => b.status === 'booked').length === 0 ? (
                    <div className="py-8 text-center text-nivarra-text-secondary leading-relaxed text-xs">
                      <p>You have no scheduled virtual sessions.</p>
                      <button 
                        onClick={() => setExpertSubTab('book')}
                        className="mt-3 bg-[#5BAF97]/10 text-[#5BAF97] hover:bg-[#5BAF97]/20 font-bold block mx-auto px-4 py-1.5 rounded-full text-[11px] cursor-pointer"
                      >
                        Schedule a Session
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      {bookings.filter(b => b.status === 'booked').map(b => {
                        const specObj = expandedSpecialists.find(s => s.id === b.specialist_id) || expandedSpecialists[0];
                        return (
                          <div key={b.id} className="p-3.5 bg-nivarra-base rounded-2xl border border-nivarra-border space-y-3">
                            <div className="flex gap-3 items-center">
                              <img 
                                src="https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=150&auto=format&fit=crop" 
                                alt={specObj.name} 
                                referrerPolicy="no-referrer"
                                className="w-10 h-10 rounded-full object-cover border border-nivarra-border"
                              />
                              <div>
                                <h4 className="text-xs font-bold text-nivarra-text-primary">{specObj.name}</h4>
                                <p className="text-[10px] text-nivarra-text-muted font-bold block">{specObj.designation}</p>
                              </div>
                            </div>

                            <div className="border-t border-nivarra-border/30 pt-2 flex items-center justify-between text-[11px]">
                              <span className="font-semibold text-nivarra-text-muted">Date &amp; Time:</span>
                              <span className="font-bold text-nivarra-text-primary">{b.session_date} &bull; {b.session_time}</span>
                            </div>

                            <div className="text-[10px] text-nivarra-text-secondary font-normal bg-nivarra-surface/50 p-2 rounded-lg border border-nivarra-border/30">
                              {b.notes}
                            </div>

                            <div className="flex gap-2">
                              <a 
                                href={b.video_room_url} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex-1 bg-[#5BAF97] hover:opacity-95 text-white font-extrabold text-[11px] py-2 rounded-xl text-center shadow-xs cursor-pointer block text-xs border-none"
                              >
                                Join Video Chat
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Simulated Previous History consultations */}
                <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 space-y-4">
                  <h3 className="text-md font-bold text-nivarra-text-primary flex items-center gap-2">
                    <UserCheck size={16} className="text-[#5BAF97]" />
                    <span>Previous Consultations</span>
                  </h3>

                  <div className="space-y-3">
                    <div className="p-3.5 bg-nivarra-base/40 rounded-xl border border-nivarra-border/40 space-y-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-nivarra-text-primary">Consulted: Mrs. Suman Rao</span>
                        <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded">Completed</span>
                      </div>
                      <p className="text-[10px] text-nivarra-text-secondary font-normal">
                        <strong>Date:</strong> May 12, 2026 &bull; <strong>Goal:</strong> Satvik diet changes and warm almond herbal remedies.
                      </p>
                      <p className="text-[10px] text-nivarra-text-muted leading-relaxed font-normal bg-nivarra-surface/50 p-2 rounded-lg">
                        Recommend seed cycles and cooling coriander herbal tea during sudden perspiration. Restored hydration level target.
                      </p>
                    </div>

                    <div className="p-3.5 bg-nivarra-base/40 rounded-xl border border-nivarra-border/40 space-y-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-nivarra-text-primary">Consulted: Dr. Anjali Deshmukh</span>
                        <span className="text-[9px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded">Completed</span>
                      </div>
                      <p className="text-[10px] text-nivarra-text-secondary font-normal">
                        <strong>Date:</strong> May 03, 2026 &bull; <strong>Goal:</strong> Hormone health index analysis.
                      </p>
                      <p className="text-[10px] text-nivarra-text-muted leading-relaxed font-normal bg-nivarra-surface/50 p-2 rounded-lg">
                        Discussed wellness hormone thresholds. Verified baseline values. Body is adapting smoothly.
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}

        </div>
      )}

      {/* DETAILED SPECIALIST PROFILE & BOOKING WORKSPACE */}
      {selectedSpec && (
        <div id="specialist-detail-workspace" className="space-y-6 animate-fade-in">
          
          {/* Universal Breadcrumb Trial */}
          <nav className="text-[11px] text-nivarra-text-secondary select-none flex items-center gap-1.5 pt-1">
            <span className="hover:text-nivarra-rose cursor-pointer transition-colors" onClick={() => navigate('/dashboard')}>Dashboard</span>
            <ChevronRight size={10} className="text-nivarra-text-muted" />
            <span className="hover:text-nivarra-[#5BAF97] cursor-pointer transition-colors" onClick={() => setSelectedSpec(null)}>Community &amp; Support</span>
            <ChevronRight size={10} className="text-nivarra-text-muted" />
            <span className="hover:text-nivarra-[#5BAF97] cursor-pointer transition-colors" onClick={() => setSelectedSpec(null)}>Expert Support</span>
            <ChevronRight size={10} className="text-nivarra-text-muted" />
            <span className="text-nivarra-text-primary font-bold">{selectedSpec.name}</span>
          </nav>

          {/* Left Hand Back Button and Right Hand Close Button Action Row */}
          <div className="flex items-center justify-between gap-4">
            <button 
              type="button"
              onClick={() => setSelectedSpec(null)}
              className="flex items-center gap-1.5 text-xs font-bold text-nivarra-teal hover:opacity-85 transition-opacity border border-[#5BAF97]/20 hover:border-[#5BAF97]/40 px-4 py-2 rounded-xl bg-nivarra-surface/85 shadow-xs cursor-pointer tracking-wider"
            >
              <ArrowLeft size={14} className="text-[#5BAF97]" />
              <span>BACK TO EXPERTS DIRECTORY</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedSpec(null)}
              className="p-2 text-nivarra-text-secondary hover:text-[#5BAF97] hover:bg-[#5BAF97]/10 rounded-xl transition-all focus:outline-none focus:ring-1 focus:ring-[#5BAF97] cursor-pointer border-none bg-transparent"
              title="Close specialist details"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Specialist Profile Details card */}
            <div className="md:col-span-5 bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-5 text-left">
              <div className="flex gap-4 items-center">
                <div className="relative">
                  <img 
                    src={selectedSpec.id === 's1' ? 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=150&auto=format&fit=crop' :
                         selectedSpec.id === 's2' ? 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=150&auto=format&fit=crop' :
                         selectedSpec.id === 's3' ? 'https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=150&auto=format&fit=crop' :
                         selectedSpec.id === 's4' ? 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&auto=format&fit=crop' :
                         selectedSpec.id === 's5' ? 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=150&auto=format&fit=crop' :
                         'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop'} 
                    alt={selectedSpec.name} 
                    className="w-20 h-20 rounded-full object-cover border border-nivarra-border"
                  />
                  {selectedSpec.is_verified && (
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-1 border-2 border-white" title="Verified Professional">
                      <CheckCircle2 size={10} className="fill-emerald-500 text-white" />
                    </span>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-nivarra-text-primary">{selectedSpec.name}</h2>
                  <p className="text-xs text-[#5BAF97] font-bold mt-0.5">{selectedSpec.designation}</p>
                  <p className="text-[10px] text-nivarra-text-secondary font-medium leading-normal mt-0.5">{selectedSpec.qualifications}</p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-nivarra-border/20 text-xs">
                <span className="text-[10px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Bio Summary</span>
                <p className="text-nivarra-text-secondary leading-relaxed font-normal">
                  {selectedSpec.bio}
                </p>
              </div>

              <div className="space-y-2 border-t border-nivarra-border/20 pt-3 text-xs leading-normal font-normal">
                <div className="flex justify-between">
                  <span className="text-nivarra-text-muted">Clinical Focus:</span>
                  <span className="font-bold text-nivarra-text-primary text-right">{selectedSpec.specialisation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-nivarra-text-muted">Languages:</span>
                  <span className="font-bold text-nivarra-text-primary">{selectedSpec.languages.join(', ')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-nivarra-text-muted">Availability Hours:</span>
                  <span className="font-bold text-nivarra-text-primary text-right">{selectedSpec.availability}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-nivarra-text-muted">NHM Status:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">Government Covered / Subsidized</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center gap-2">
                <ShieldAlert size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span className="text-[11px] text-nivarra-text-secondary font-medium leading-relaxed">
                  Your session is 100% covered under your government subsidy budget. No charge.
                </span>
              </div>
            </div>

            {/* Booking Flow Forms Card */}
            <div className="md:col-span-7 bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 md:p-8 shadow-card text-left">
              
              {bookingSuccess ? (
                <div className="text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-16 h-16 bg-[#5BAF97]/20 text-[#5BAF97] rounded-full flex items-center justify-center mx-auto mb-2 animate-bounce">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl text-nivarra-text-primary font-extrabold animate-pulse">Appointment Confirmed!</h3>
                  <p className="text-xs text-nivarra-text-secondary max-w-sm mx-auto leading-relaxed font-normal">
                    Your confidential remote consultation with <strong>{selectedSpec.name}</strong> has been booked for <strong>{bookingDate} at {bookingTime}</strong>. A private telehealth video link is sent to you securely.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedSpec(null)}
                    className="bg-[#5BAF97] text-white text-xs font-bold px-6 py-2.5 rounded-full border-none cursor-pointer mt-4"
                  >
                    Return to Directory
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookSession} className="space-y-5">
                  <div className="border-b border-nivarra-border/40 pb-4">
                    <span className="text-[9px] font-black text-[#5BAF97] uppercase tracking-widest block mb-1">SECURE WELLNESS CALENDAR</span>
                    <h3 className="text-lg text-nivarra-text-primary font-bold">Schedule Confidential Appointment</h3>
                    <p className="text-xs text-nivarra-text-secondary font-normal mt-0.5">Please specify your target media, date and notes below.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Session Media Channel</label>
                      <select 
                        value={bookingMode}
                        onChange={(e) => setBookingMode(e.target.value as any)}
                        className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-3 text-xs font-bold text-nivarra-text-primary outline-none cursor-pointer"
                      >
                        {selectedSpec.consultationModes.map(cm => (
                          <option key={cm} value={cm}>{cm} Session</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Specified Duration</label>
                      <input 
                        type="text" 
                        value={`${selectedSpec.durationMinutes} Minutes Session`}
                        className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-3 text-xs font-bold text-nivarra-text-secondary outline-none opacity-80"
                        disabled
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Target Appointment Date</label>
                      <input 
                        type="date" 
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-3 text-xs font-bold text-nivarra-text-primary outline-none"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Time Slot Range</label>
                      <select 
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3.5 py-3 text-xs font-bold text-nivarra-text-primary focus:border-nivarra-rose outline-none cursor-pointer"
                      >
                        <option value="10:00 AM">10:00 AM &bull; Morning Shift</option>
                        <option value="11:30 AM">11:30 AM &bull; Noon Shift</option>
                        <option value="03:00 PM">03:00 PM &bull; Afternoon Shift</option>
                        <option value="05:30 PM">05:30 PM &bull; Evening Session</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Goals &amp; Biological symptoms description (Optional)</label>
                    <textarea 
                      value={bookingNotes}
                      onChange={(e) => setBookingNotes(e.target.value)}
                      placeholder="e.g., experiential notes regarding hot flash episodes, night sweats frequencies, or botanical remedy questions."
                      rows={3}
                      className="w-full bg-nivarra-base border border-nivarra-border rounded-xl p-3.5 text-xs font-normal text-nivarra-text-primary focus:border-[#5BAF97] outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div className="pt-2 flex gap-3">
                    <button 
                      type="button" 
                      onClick={() => setSelectedSpec(null)}
                      className="flex-1 bg-nivarra-base hover:bg-nivarra-border/40 text-nivarra-text-secondary border border-nivarra-border text-xs font-bold py-3.5 rounded-full transition-all cursor-pointer"
                    >
                      Return to Directory
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 bg-[#5BAF97] hover:opacity-95 text-white text-xs font-bold py-3.5 rounded-full shadow-card transition-opacity cursor-pointer border-none"
                    >
                      Confirm Covered Booking
                    </button>
                  </div>
                </form>
              )}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
export { CommunityPage };
