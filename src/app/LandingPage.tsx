/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Phone, Heart, Leaf, Sun,
  Brain, Sparkles, Smile, Eye, EyeOff, ShieldCheck, Thermometer, Flame, Moon, Compass,
  CheckCircle2, Mail, MapPin, MessageCircle, Info, HelpCircle, FileText, Lock, Globe, ChevronDown, Check, User, ArrowLeft
} from 'lucide-react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import GradientBackground from '../components/shared/GradientBackground';
import OnboardingWellness from '../components/shared/illustrations/OnboardingWellness';

interface LandingPageProps {
  onUnlock: () => void;
}

export default function LandingPage({ onUnlock }: LandingPageProps) {
  const { t, language, setLanguage, darkMode, setDarkMode } = useThemeLanguage();
  
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showHelpline, setShowHelpline] = useState(false);
  const [email, setEmail] = useState('user@gmail.com');
  const [name, setName] = useState('Tanuja');

  // Interactive Authentication States
  const [loginIdentifier, setLoginIdentifier] = useState('user@gmail.com');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'forgot'>('signin');
  const [forgotIdentifier, setForgotIdentifier] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);
  const [googlePopup, setGooglePopup] = useState(false);

  // Mobile Menu Toggle State
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Active Legal Document Modal State
  // Values: 'terms' | 'privacy' | 'about' | 'support' | 'legal' | null
  const [activeOverlayDoc, setActiveOverlayDoc] = useState<'terms' | 'privacy' | 'about' | 'support' | 'legal' | null>(null);

  // FAQ Expandable State Keys
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Pre-Login Experience Sharing Form State
  const [storyName, setStoryName] = useState('');
  const [storyEmail, setStoryEmail] = useState('');
  const [storyAgeGroup, setStoryAgeGroup] = useState('40-45');
  const [storyCategory, setStoryCategory] = useState('Hot Flashes & Night Sweats');
  const [storyContent, setStoryContent] = useState('');
  const [permissionCheck, setPermissionCheck] = useState(true);
  const [spamAnswer, setSpamAnswer] = useState('');
  const [spamError, setSpamError] = useState('');
  const [storySubmitted, setStorySubmitted] = useState(false);
  const [emailResent, setEmailResent] = useState(false);
  const [resendingEmail, setResendingEmail] = useState(false);

  // Parse signedout state from query parameters in hash router safely
  const [showSignedOutAlert, setShowSignedOutAlert] = useState(() => {
    const search = window.location.search || window.location.hash.split('?')[1] || '';
    const params = new URLSearchParams(search);
    return params.get('signedout') === 'true';
  });

  // Force dark mode to be disabled for pre-login pages to guarantee cohesive light luxury feel
  useEffect(() => {
    const hasDarkClass = document.documentElement.classList.contains('dark');
    document.documentElement.classList.remove('dark');
    
    return () => {
      // Re-enable dark theme block post-login if user selected it
      if (darkMode) {
        document.documentElement.classList.add('dark');
      }
    };
  }, [darkMode]);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    
    if (!loginIdentifier.trim()) {
      setAuthError("Please enter your email or mobile number.");
      return;
    }
    if (!loginPassword) {
      setAuthError("Please enter your password.");
      return;
    }
    
    setAuthLoading(true);
    
    setTimeout(() => {
      setAuthLoading(false);
      const identifier = loginIdentifier.trim().toLowerCase();
      
      // Validation scenarios demonstrating user's customized input errors
      if (identifier.includes('unknown') || identifier.includes('wrong') || identifier === 'error') {
        setAuthError("We couldn't find that account. Please check your details.");
        return;
      }
      
      if (loginPassword.length < 5) {
        setAuthError("Incorrect email or password. Please try again.");
        return;
      }
      
      localStorage.setItem('clerk-db-session', 'active_clerk_user_session');
      onUnlock();
    }, 1200);
  };

  const handleGoogleSignInClick = () => {
    setGooglePopup(true);
  };

  const handleSelectGoogleAccount = (selectedEmail: string) => {
    setGooglePopup(false);
    setAuthLoading(true);
    
    setTimeout(() => {
      setAuthLoading(false);
      localStorage.setItem('clerk-db-session', 'clerk_oauth_google_active');
      onUnlock();
    }, 1500);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!forgotIdentifier.trim()) {
      setAuthError("Please enter your email or mobile number.");
      return;
    }
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      setForgotSuccess(true);
    }, 1000);
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setTimeout(() => {
      setAuthLoading(false);
      localStorage.setItem('clerk-db-session', 'active_clerk_registered_session');
      onUnlock();
    }, 1200);
  };

  // Submit Experience Form handler
  const handleStorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate spam protection: 6 + 5 = 11
    if (spamAnswer.trim() !== '11') {
      setSpamError(language === 'EN' ? 'Spam check failed. Please enter the correct mathematical sum (11).' : 'स्पैम जांच विफल। कृपया सही गणितीय योग (11) दर्ज करें।');
      return;
    }

    setSpamError('');
    setStorySubmitted(true);
  };

  // Resend / Email Integration handler
  const handleResendReceipt = () => {
    setResendingEmail(true);
    setTimeout(() => {
      setResendingEmail(false);
      setEmailResent(true);
    }, 1500);
  };

  // Reset Experience Form
  const resetStoryForm = () => {
    setStoryName('');
    setStoryEmail('');
    setStoryAgeGroup('40-45');
    setStoryCategory('Hot Flashes & Night Sweats');
    setStoryContent('');
    setPermissionCheck(true);
    setSpamAnswer('');
    setStorySubmitted(false);
    setEmailResent(false);
  };

  const symptomCards = [
    { name: t('landing.signals') + ' 1: Hot Flashes', icon: Flame, text: 'Hormonal thermometer swings that feel like sudden physical flushes of heat.', reassurance: 'Calmed naturally via cool breathing.' },
    { name: t('landing.signals') + ' 2: Night Sweats', icon: Moon, text: 'Sudden temperature surges interrupting peaceful slumber cycles.', reassurance: 'Cool pillow sheets restoral aid.' },
    { name: t('landing.signals') + ' 3: Brain Fog', icon: Brain, text: 'Temporary cognitive retrieval pauses during focus hours.', reassurance: 'Shatavari root infusers clarify focus.' },
    { name: t('landing.signals') + ' 4: Joint Stiffness', icon: Sparkles, text: 'Rigidness in wrists or knee joints stemming from low lubrication.', reassurance: 'Gentle exercise coordinates flexible range.' },
    { name: t('landing.signals') + ' 5: Mood Shifts', icon: Sun, text: 'Waves between tranquility, anxiety, and mild fatigue.', reassurance: 'Sympathetic companion coaching supports.' }
  ];

  const stories = [
    {
      category: 'COMMUNITY STORY',
      title: t('testimonials.1.quote'),
      author: t('testimonials.1.author'),
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop',
      cols: 'md:col-span-2'
    },
    {
      category: 'CLINICAL DIET',
      title: 'How Cardamom and Plant-Based Milks Cool Your Overnight Systems.',
      author: 'Mrs. Suman Rao, Clinical Nutritionist',
      textOnly: true,
      cols: 'md:col-span-1 bg-white text-nivarra-text-primary p-6 rounded-2xl shadow-md border border-nivarra-border/40'
    },
    {
      category: 'GYNAECOLOGICAL LECTURE',
      title: 'Demystifying the FSH Surge inside our 40s.',
      author: 'Dr. Anjali Deshmukh',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=600&auto=format&fit=crop',
      cols: 'md:col-span-1'
    },
    {
      category: 'BREATH ALIGNMENT',
      title: 'The Neurological Path Of Chandra Bhedana Lunar Breathing.',
      author: 'Minu Nair, Yoga Specialist',
      textOnly: true,
      cols: 'md:col-span-1 bg-white text-nivarra-text-primary p-6 rounded-2xl shadow-md border border-nivarra-border/40'
    },
    {
      category: 'RESEARCH INSIGHT',
      title: 'Surveying 12,000 Menopause Trajectories Across India.',
      author: 'Nivarra Research Team',
      textOnly: true,
      cols: 'md:col-span-1 bg-white text-nivarra-text-primary p-6 rounded-2xl shadow-md border border-nivarra-border/40'
    },
    {
      category: 'MEDICAL INSIGHT',
      title: 'Reclaiming Intimate Membranes: Estrogen-Free Relief Solutions.',
      author: 'Dr. Meera Vasudevan',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
      cols: 'md:col-span-2'
    }
  ];

  const faqItems = [
    {
      q: language === 'EN' ? "What is perimenopause, and how do I know if I've entered it?" : "पेरिमेनोपॉज़ क्या है, और मुझे कैसे पता चलेगा कि मैंने इसमें प्रवेश किया है?",
      a: language === 'EN' ? "Perimenopause stands for the hormonal landing transition preceding menopause. Typical signals include fluctuating periods, dynamic night sweats, active hot flash surges, fatigue, and memory fog. Log your daily details in Nivarra to map your indicators." : "पेरिमेनोपॉज़ रजोनिवृत्ति से पहले हार्मोनल बदलाव का समय है। सामान्य संकेतों में अनियमित मासिक धर्म, रात में पसीना आना, अचानक गर्मी का अहसास, थकान और भूलने की बीमारी शामिल हैं। निवार्रा में लॉग इन कर अपने लक्षणों को ट्रैक करें।"
    },
    {
      q: language === 'EN' ? "Are the diagnostic claims and telehealth covered under government schemes?" : "क्या परीक्षण के दावे और टेलीहेल्थ सरकारी योजनाओं के तहत कवर हैं?",
      a: language === 'EN' ? "Yes. Nivarra has integrated NHM (National Health Mission) synchronization. Under Ayushman Bharat, eligible perimenopausal diagnostics and gynecologist support packages are 100% subsidized (₹0 payable)." : "हाँ। निवार्रा में राष्ट्रीय स्वास्थ्य मिशन (NHM) सिंक्रोनाइज़ेशन है। आयुष्मान भारत योजना के तहत, पात्र महिलाओं के लिए रजोनिवृत्ति परामर्श और विशेषज्ञ स्त्री रोग सहायता 100% सब्सिडी (₹0 भुगतान) के अंतर्गत आती है।"
    },
    {
      q: language === 'EN' ? "How does Nivarra safeguard my intimate biological data?" : "निवार्रा मेरे अति संवेदनशील चिकित्सा डेटा की सुरक्षा कैसे करता है?",
      a: language === 'EN' ? "Your records are secured utilizing military-grade double local encryption vaults. We never expose your personal medical profile. If you choose to share your experience with the community circle, your identity is fully masked to 'Anonymous Sister'." : "आपके रिकॉर्ड सैन्य-ग्रेड डबल लोकल एन्क्रिप्शन के साथ पूरी तरह सुरक्षित हैं। हम कभी भी आपकी व्यक्तिगत जानकारी साझा नहीं करते हैं। यदि आप समुदाय में अपनी कहानी साझा करती हैं, तो आपकी पहचान 'गुमनाम बहन' के रूप में पूरी तरह सुरक्षित रखी जाती है।"
    },
    {
      q: language === 'EN' ? "What Ayurvedic components support nighttime thermo-regulation?" : "रात के तापमान संतुलन के लिए कौन से आयुर्वेदिक उपाय सहायक हैं?",
      a: language === 'EN' ? "Traditional satvik culinary practices recognize Shatavari root, इलायची (Cardamom), fennel infusers, and almond-based herbal milk as premium cooling systems. These support structural estrogen cycles and mitigate nocturnal heat flashes." : "पारंपरिक सात्विक रसोई में शतावरी, इलायची, सौंफ़ और अखरोट/बादाम से बने हर्बल पेय को सर्वोत्तम शीतल कारक माना गया है। ये घटक एस्ट्रोजन संतुलन और रात में अचानक होने वाली गर्मी को नियंत्रित करते हैं।"
    },
    {
      q: language === 'EN' ? "Can I schedule appointments on mobile, and what modes are supported?" : "क्या मैं मोबाइल पर विशेषज्ञ अपॉइंटमेंट ले सकती हूँ और कौन से माध्यम उपलब्ध हैं?",
      a: language === 'EN' ? "Nivarra is designed to be mobile-first. In our specialized telehealth workstation, you can schedule secured live consultations over Telehealth Live Video, secure Phone lines, or text thread consultations." : "निवार्रा मोबाइल-फर्स्ट डिज़ाइन है। हमारे विशेष टेलीहेल्थ वर्कस्टेशन के जरिए आप लाइव टेलीहेल्थ वीडियो कॉल, सुरक्षित फोन लाइन या गोपनीय संदेशों के माध्यम से सत्र आयोजित कर सकती हैं।"
    }
  ];

  return (
    <div className="relative min-h-screen text-nivarra-text-primary font-sans select-none overflow-x-hidden bg-slate-50 pb-32">
      {/* 5-State Living Background underlay */}
      <GradientBackground />

      {/* CONFIRMATION SIGN-OUT FLOATING BANNER */}
      {showSignedOutAlert && (
        <div id="signout-banner" className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4 animate-fade-in">
          <div className="bg-emerald-500/15 backdrop-blur-md border border-emerald-500/30 text-emerald-800 p-4 rounded-2xl text-xs font-semibold flex items-center justify-between gap-3 shadow-lg">
            <div className="flex items-center gap-2.5 text-left">
              <ShieldCheck size={18} className="text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-nivarra-text-primary text-xs">{t('general.signout_confirm')}</p>
                <p className="text-[10px] text-nivarra-text-secondary mt-0.5">{t('general.signout_desc')}</p>
              </div>
            </div>
            <button 
              onClick={() => {
                const url = new URL(window.location.href);
                url.searchParams.delete('signedout');
                if (window.location.hash.includes('?signedout=true')) {
                  window.location.hash = window.location.hash.split('?')[0];
                }
                window.history.replaceState({}, '', url);
                setShowSignedOutAlert(false);
              }}
              className="text-nivarra-text-muted hover:text-nivarra-text-primary font-extrabold text-base bg-transparent border-none cursor-pointer px-1 outline-none"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* FIXED TOP NAVIGATION WITH LOGO & TAGLINE STACK */}
      <nav id="landing-navbar" className="fixed top-0 left-0 right-0 h-20 bg-nivarra-surface/90 backdrop-blur-lg border-b border-nivarra-border/40 z-40 flex items-center justify-between px-6 md:px-16 transition-all shadow-sm">
        <div className="flex items-center gap-2.5 shrink-0 select-none">
          <OnboardingWellness className="w-8 h-8 shrink-0" />
          <div className="flex flex-col items-start justify-center leading-none">
            <span 
              className="font-extrabold text-sm tracking-tight uppercase"
              style={{ color: darkMode ? '#FFFFFF' : '#111110' }}
            >
              NIVARRA
            </span>
            <span 
              className="text-[8px] tracking-wider uppercase font-bold mt-1 whitespace-nowrap"
              style={{ color: '#E8A94A' }}
            >
              Care Beyond The Pause
            </span>
          </div>
        </div>

        {/* Desktop Menu Links - Minimal core navigation only */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#about" className="text-xs font-bold uppercase tracking-wider text-nivarra-text-secondary hover:text-nivarra-rose transition-colors">About</a>
          <a href="#features" className="text-xs font-bold uppercase tracking-wider text-nivarra-text-secondary hover:text-nivarra-rose transition-colors">Features</a>
          <a href="#experts-preview" className="text-xs font-bold uppercase tracking-wider text-nivarra-text-secondary hover:text-nivarra-rose transition-colors">Community</a>
          <a href="#stories" className="text-xs font-bold uppercase tracking-wider text-nivarra-text-secondary hover:text-nivarra-rose transition-colors">Stories</a>
          <a href="#faq" className="text-xs font-bold uppercase tracking-wider text-nivarra-text-secondary hover:text-nivarra-rose transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-3">
          {/* Sign In with soft blush pink (#D68BB0) background for gentle visual separation */}
          <button 
            type="button"
            onClick={() => setShowSignIn(true)}
            className="text-xs font-bold uppercase tracking-wider text-white bg-[#D68BB0] hover:bg-[#c67ca1] transition-all border-none rounded-full cursor-pointer px-4 py-2 outline-none font-mono shadow-xs hover:shadow-sm"
          >
            Sign In
          </button>

          {/* Mobile Hamburguer */}
          <button
            type="button"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden p-2 text-nivarra-text-primary hover:text-nivarra-rose focus:outline-none transition-colors ml-1"
          >
            <div className="space-y-1.5 w-5 h-4 flex flex-col justify-between">
              <span className={`block h-0.5 bg-current transition-all ${showMobileMenu ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${showMobileMenu ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all ${showMobileMenu ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* MOBILE NAV MENU */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 left-0 right-0 bg-white border-b border-nivarra-border z-30 lg:hidden flex flex-col p-5 gap-4 shadow-xl text-left"
          >
            <a href="#about" onClick={() => setShowMobileMenu(false)} className="text-xs font-extrabold uppercase tracking-widest text-nivarra-text-primary hover:text-nivarra-rose">About</a>
            <a href="#features" onClick={() => setShowMobileMenu(false)} className="text-xs font-extrabold uppercase tracking-widest text-nivarra-text-primary hover:text-nivarra-rose">Features</a>
            <a href="#experts-preview" onClick={() => setShowMobileMenu(false)} className="text-xs font-extrabold uppercase tracking-widest text-nivarra-text-primary hover:text-nivarra-rose">Community</a>
            <a href="#stories" onClick={() => setShowMobileMenu(false)} className="text-xs font-extrabold uppercase tracking-widest text-nivarra-text-primary hover:text-nivarra-rose">Stories</a>
            <a href="#faq" onClick={() => setShowMobileMenu(false)} className="text-xs font-extrabold uppercase tracking-widest text-nivarra-text-primary hover:text-nivarra-rose">FAQ</a>
            <hr className="border-nivarra-border/40" />
            <div className="flex gap-4">
              <button 
                onClick={() => { setShowMobileMenu(false); setShowSignIn(true); }}
                className="flex-1 text-center bg-[#D68BB0] hover:bg-[#c67ca1] text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-full transition-colors font-mono"
              >
                Sign In
              </button>
              <button 
                onClick={() => { setShowMobileMenu(false); setShowSignUp(true); }}
                className="flex-1 text-center bg-nivarra-rose text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-full"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO / WELCOME SECTION */}
      <section id="about" className="min-h-screen flex flex-col justify-center items-center text-center px-4 pt-28 pb-16 transition-colors">
        
        <span className="text-xs font-bold tracking-widest uppercase text-[#C4789E] bg-[#C4789E]/10 dark:bg-[#C4789E]/15 px-3 py-1.5 rounded-full mb-4 inline-block">
          {t('landing.welcome')}
        </span>

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-nivarra-text-primary leading-tight max-w-4xl tracking-tight text-center">
          {t('landing.hero').split('.')[0]}.<br />
          <span className="text-nivarra-rose font-black">{t('landing.hero').split('.')[1] || "You are changing."}</span>
        </h1>

        <p className="text-nivarra-text-secondary text-sm sm:text-base md:text-lg max-w-2xl mt-6 leading-relaxed font-normal px-2">
          {t('landing.sub')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center mt-8 w-full sm:w-auto px-4">
          <button 
            type="button"
            onClick={() => setShowSignUp(true)}
            className="w-full sm:w-auto bg-nivarra-rose hover:bg-opacity-95 text-white font-bold text-xs uppercase tracking-wider px-10 py-4 rounded-full transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 border-none text-center"
          >
            Get Started <ArrowRight size={15} />
          </button>
        </div>

        {/* Credibility Metrics Row */}
        <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-6 mt-16 py-3.5 px-6 bg-white border border-slate-200 max-w-4xl shadow-xs text-xs font-bold text-nivarra-text-secondary mx-4 rounded-xl">
          <span>12,400+ Sister Journeys</span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span>100+ Satvik Recipes</span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span>48 Active Specialists</span>
          <span className="text-slate-300 hidden sm:inline">/</span>
          <span>Survey-Backed Design</span>
        </div>
      </section>

      {/* HEALTH BENEFIT SPECIFICATIONS SECTION */}
      <section id="benefits" className="py-20 bg-slate-50 border-t border-slate-200 px-4 md:px-16 scroll-mt-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-[#9B84C4] font-semibold bg-[#9B84C4]/10 px-3.5 py-1.5 rounded-full">
              {t('benefits.title')}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
              {t('benefits.title')}
            </h2>
            <p className="text-nivarra-text-secondary max-w-xl mx-auto text-xs sm:text-sm mt-3 font-normal leading-relaxed">
              {t('benefits.sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-[#C4789E]/25 hover:shadow-sm transition-all duration-300">
              <div className="text-nivarra-rose mb-4 bg-nivarra-rose/10 w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                <Leaf size={20} />
              </div>
              <h3 className="font-bold text-sm mb-2 text-nivarra-text-primary">{t('benefits.1.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('benefits.1.desc')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-[#5BAF97]/25 hover:shadow-sm transition-all duration-300">
              <div className="text-[#5BAF97] mb-4 bg-[#5BAF97]/10 w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                <Compass size={20} />
              </div>
              <h3 className="font-bold text-sm mb-2 text-nivarra-text-primary">{t('benefits.2.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('benefits.2.desc')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-[#9B84C4]/25 hover:shadow-sm transition-all duration-300">
              <div className="text-[#9B84C4] mb-4 bg-[#9B84C4]/10 w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                <Brain size={20} />
              </div>
              <h3 className="font-bold text-sm mb-2 text-nivarra-text-primary">{t('benefits.3.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('benefits.3.desc')}</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:border-[#D4A847]/25 hover:shadow-sm transition-all duration-300">
              <div className="text-[#D4A847] mb-4 bg-[#D4A847]/10 w-10 h-10 rounded-xl flex items-center justify-center font-bold">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-bold text-sm mb-2 text-nivarra-text-primary">{t('benefits.4.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('benefits.4.desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES OVERVIEW SECTION */}
      <section id="features" className="py-20 bg-white border-t border-slate-100 px-4 md:px-16 scroll-mt-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-widest text-[#5BAF97] font-semibold bg-[#5BAF97]/10 px-3.5 py-1.5 rounded-full">
              CORE INNOVATIONS
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
              {t('features.title')}
            </h2>
            <p className="text-nivarra-text-secondary max-w-xl mx-auto text-xs sm:text-sm mt-3 font-normal leading-relaxed">
              {t('features.sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* feature 1 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-nivarra-rose/30 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="w-12 h-12 bg-rose-500/10 text-nivarra-rose rounded-xl flex items-center justify-center mb-6">
                <Thermometer size={24} />
              </div>
              <h3 className="text-md font-bold text-nivarra-text-primary mb-3">{t('features.f1.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('features.f1.desc')}</p>
              <div className="w-1 h-12 bg-nivarra-rose absolute left-0 top-1/4 rounded-r-md" />
            </div>

            {/* feature 2 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-emerald-500/30 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="w-12 h-12 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                <Leaf size={24} />
              </div>
              <h3 className="text-md font-bold text-nivarra-text-primary mb-3">{t('features.f2.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('features.f2.desc')}</p>
              <div className="w-1 h-12 bg-emerald-500 absolute left-0 top-1/4 rounded-r-md" />
            </div>

            {/* feature 3 */}
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:border-[#9B84C4]/30 hover:shadow-md transition-all duration-300 relative overflow-hidden group">
              <div className="w-12 h-12 bg-indigo-500/10 text-[#9B84C4] rounded-xl flex items-center justify-center mb-6">
                <Compass size={24} />
              </div>
              <h3 className="text-md font-bold text-nivarra-text-primary mb-3">{t('features.f3.title')}</h3>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{t('features.f3.desc')}</p>
              <div className="w-1 h-12 bg-[#9B84C4] absolute left-0 top-1/4 rounded-r-md" />
            </div>
          </div>
        </div>
      </section>

      {/* SYMPTOM MAP SECTION */}
      <section id="symptoms" className="py-20 bg-slate-50 px-4 md:px-16 border-t border-b border-slate-200 scroll-mt-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#C4789E] font-semibold bg-[#C4789E]/10 px-3.5 py-1.5 rounded-full font-mono">
              {t('landing.signals')}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
              Your Signals Are Turning Points
            </h2>
            <p className="text-nivarra-text-secondary max-w-xl mx-auto text-xs sm:text-sm mt-3 font-normal leading-relaxed">
              Menopause is a systemic endocrine shift. Here is a supportive map of bodily flaring indicators accompanied by reassuring guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 text-left">
            {symptomCards.map((sym, idx) => {
              const Icon = sym.icon;
              return (
                <div 
                  key={idx} 
                  className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200 hover:border-nivarra-rose/30 hover:shadow-sm transition-all duration-300 text-left"
                >
                  <div className="text-[#C4789E] mb-3"><Icon size={24} /></div>
                  <h3 className="font-bold text-sm mb-1.5 text-nivarra-text-primary">{sym.name}</h3>
                  <p className="text-xs text-nivarra-text-secondary mb-3 leading-relaxed font-normal">{sym.text}</p>
                  <p className="text-xs text-[#C4789E] font-bold">{sym.reassurance}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLINCAL EXPERT SUPPORT PANEL INTRODUCTION */}
      <section id="experts-preview" className="py-20 bg-white px-4 md:px-16 scroll-mt-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[10px] uppercase tracking-widest text-[#5BAF97] font-extrabold bg-[#5BAF97]/10 px-3.5 py-1.5 rounded-full font-mono">
              CLINICAL INTEGRITY
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
              Meet Our Specialist Panel
            </h2>
            <p className="text-nivarra-text-secondary max-w-xl mx-auto text-xs sm:text-sm mt-3 font-normal leading-relaxed">
              Connect privately with certified menopause counselors, gynecologists, and traditional nutritionists dedicated to guiding your transition under 100% NHM subsidies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xs hover:border-[#5BAF97]/25 transition-all">
              <div className="flex gap-4 items-center">
                <img 
                  src="https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=120&auto=format&fit=crop" 
                  alt="Dr. Anjali Deshmukh" 
                  className="w-16 h-16 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <h4 className="text-sm font-bold text-nivarra-text-primary">Dr. Anjali Deshmukh</h4>
                  <p className="text-xs text-[#5BAF97] font-semibold">Consultant Gynaecologist</p>
                  <p className="text-[10px] text-nivarra-text-muted mt-0.5">22 Yrs Experience / MD, OBGYN</p>
                </div>
              </div>
              <p className="text-xs text-nivarra-text-secondary mt-4 leading-relaxed font-normal">
                Specializes in hormone replacement structures, ovarian reserve mapping, and thermal flash stabilization frameworks for Indian women inside their 40s.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xs hover:border-[#9B84C4]/25 transition-all">
              <div className="flex gap-4 items-center">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=120&auto=format&fit=crop" 
                  alt="Mrs. Suman Rao" 
                  className="w-16 h-16 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <h4 className="text-sm font-bold text-nivarra-text-primary">Mrs. Suman Rao</h4>
                  <p className="text-xs text-[#9B84C4] font-semibold">Menopause Diet Consultant</p>
                  <p className="text-[10px] text-nivarra-text-muted mt-0.5">14 Yrs Experience / M.Sc. Clinical Nutrition</p>
                </div>
              </div>
              <p className="text-xs text-nivarra-text-secondary mt-4 leading-relaxed font-normal">
                Formulates adaptive cooling recipes utilizing cardamoms, fennel adapters, and traditional satvik herbs to coordinate nighttime circadian rest.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xs hover:border-nivarra-rose/25 transition-all sm:col-span-2 lg:col-span-1">
              <div className="flex gap-4 items-center">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=120&auto=format&fit=crop" 
                  alt="Dr. Meera Vasudevan" 
                  className="w-16 h-16 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <h4 className="text-sm font-bold text-nivarra-text-primary">Dr. Meera Vasudevan</h4>
                  <p className="text-xs text-nivarra-rose font-semibold">Integrated Ayurveda Expert</p>
                  <p className="text-[10px] text-nivarra-text-muted mt-0.5">18 Yrs Experience / BAMS, Ayurveda Medicine</p>
                </div>
              </div>
              <p className="text-xs text-nivarra-text-secondary mt-4 leading-relaxed font-normal">
                Bridges modern gynecologic research with localized adaptogen botanical remedies (Shatavari kheer) to lubricate drying membranes and joints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SISTER STORIES & COMMUNITY HIGHLIGHTS SECTION */}
      <section id="stories" className="py-20 px-4 md:px-16 scroll-mt-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#5BAF97] font-semibold bg-[#5BAF97]/10 px-3.5 py-1.5 rounded-full select-none">
                SISTER STORIES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
                {t('testimonials.title')}
              </h2>
            </div>
            <button 
              type="button"
              onClick={() => setShowSignUp(true)}
              className="text-xs font-bold uppercase tracking-wider text-nivarra-rose hover:underline border-none bg-transparent cursor-pointer px-0 outline-none"
            >
              Explore All Stories &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stories.map((itm, idx) => (
              <div 
                key={idx} 
                className={`${itm.cols} rounded-2xl overflow-hidden relative shadow-xs border border-slate-200 bg-white group transition-all duration-300 min-h-[225px]`}
              >
                {itm.textOnly ? (
                  <div className="h-full flex flex-col justify-between p-6">
                    <div className="text-left">
                      <span className="text-[10px] font-bold tracking-widest text-nivarra-rose block mb-2">{itm.category}</span>
                      <h3 className="font-extrabold text-base text-nivarra-text-primary mb-2 leading-snug">{itm.title}</h3>
                    </div>
                    <p className="text-xs text-nivarra-text-secondary font-bold text-left pt-4 border-t border-slate-100">By {itm.author}</p>
                  </div>
                ) : (
                  <>
                    <img 
                      src={itm.image} 
                      alt={itm.title} 
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent flex flex-col justify-end p-6 text-left">
                      <span className="text-[10px] font-bold tracking-widest text-white/85 block mb-1">{itm.category}</span>
                      <h3 className="font-bold text-base text-white md:max-w-md leading-snug mb-2">{itm.title}</h3>
                      <p className="text-[11px] text-white/80 font-semibold">By {itm.author}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHARE YOUR WELLNESS JOURNEY - INTERACTIVE EXPERIENCE FORM */}
      <section id="share-journey" className="py-20 px-4 md:px-16 bg-white border-b border-slate-200 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-50/50 border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-xs transition-all text-left">
            
            {!storySubmitted ? (
              <form onSubmit={handleStorySubmit} className="space-y-6">
                <div>
                  <span className="text-[10px] font-black text-[#5BAF97] uppercase tracking-widest bg-[#5BAF97]/10 px-3 py-1.5 rounded-full inline-block mb-3">
                    Inspire Others
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-nivarra-text-primary tracking-tight">
                    Share Your Wellness Journey
                  </h2>
                  <p className="text-xs sm:text-sm text-nivarra-text-secondary leading-relaxed font-normal mt-2">
                    We would love to hear about your journey. Your experience may help others feel supported and understood. Describe how you are pacing your menopause journey.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="story-name" className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Your Name (Optional)</label>
                    <input 
                      id="story-name"
                      type="text"
                      value={storyName}
                      onChange={(e) => setStoryName(e.target.value)}
                      placeholder="e.g. Tanuja (or leave blank for anonymous)"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-nivarra-text-primary focus:border-[#5BAF97] outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="story-email" className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Email Address (Optional)</label>
                    <input 
                      id="story-email"
                      type="email"
                      value={storyEmail}
                      onChange={(e) => setStoryEmail(e.target.value)}
                      placeholder="e.g. tanuja@gmail.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-nivarra-text-primary focus:border-[#5BAF97] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="story-age-group" className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Age Group Range</label>
                    <select
                      id="story-age-group"
                      value={storyAgeGroup}
                      onChange={(e) => setStoryAgeGroup(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-bold text-nivarra-text-primary outline-none focus:border-[#5BAF97] cursor-pointer"
                    >
                      <option value="Under 40">Under 40 &bull; Early Symptoms</option>
                      <option value="40-45">40 to 45 &bull; Perimenopausal Start</option>
                      <option value="46-50">46 to 50 &bull; Hormonal Shifts</option>
                      <option value="51-55">51 to 55 &bull; Active Menopausal</option>
                      <option value="Over 55">Over 55 &bull; Post-Menopause Phase</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="story-category" className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Experience Focus Area</label>
                    <select
                      id="story-category"
                      value={storyCategory}
                      onChange={(e) => setStoryCategory(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-xs font-bold text-nivarra-text-primary outline-none focus:border-[#5BAF97] cursor-pointer"
                    >
                      <option value="Hot Flashes & Night Sweats">Hot Flashes &amp; Night Sweats</option>
                      <option value="Brain Fog & Focus font-bold">Brain Fog &amp; Focus</option>
                      <option value="Joint & Physical Well-being">Joint &amp; Physical Well-being</option>
                      <option value="Mood & Sleep Cycles">Mood &amp; Sleep Cycles</option>
                      <option value="Other">Other Biological Symptoms</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label htmlFor="story-content" className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block">Your Story / Experience (Max 1000 chars)</label>
                    <span className="text-[10px] font-mono text-nivarra-text-secondary">
                      {storyContent.length} / 1000
                    </span>
                  </div>
                  <textarea
                    id="story-content"
                    rows={5}
                    maxLength={1000}
                    value={storyContent}
                    onChange={(e) => setStoryContent(e.target.value)}
                    placeholder="Describe your biological changes, cooling remedies that worked, and how you reclaimed balance..."
                    className="w-full p-4 rounded-xl border border-slate-200 bg-white text-xs font-normal text-nivarra-text-primary focus:border-[#5BAF97] outline-none resize-none leading-relaxed"
                    required
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <label htmlFor="featurecheck" className="relative flex items-center cursor-pointer select-none mt-0.5 shrink-0">
                    <input 
                      type="checkbox"
                      id="featurecheck"
                      checked={permissionCheck}
                      onChange={(e) => setPermissionCheck(e.target.checked)}
                      className="sr-only"
                    />
                    <div 
                      className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                      style={{
                        borderRadius: '6px',
                        border: permissionCheck ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                        backgroundColor: permissionCheck ? '#5BAF97' : 'transparent',
                      }}
                    >
                      {permissionCheck && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5l10 -10" />
                        </svg>
                      )}
                    </div>
                  </label>
                  <label htmlFor="featurecheck" className="text-xs text-nivarra-text-secondary select-none font-normal cursor-pointer leading-relaxed">
                    Permission to Feature Story: I authorize Nivarra to share my story anonymously inside the Sister Circle to inspire other women.
                  </label>
                </div>

                {/* Spam Protection Check */}
                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <div className="bg-[#6EC4A7]/5 border border-[#6EC4A7]/20 rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="text-left">
                      <span className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-wider block font-mono">Spam Protection Verification</span>
                      <p className="text-[11px] text-nivarra-text-secondary leading-normal font-normal">Please solve this arithmetic check: <strong>What is 6 + 5?</strong></p>
                    </div>
                    <input 
                      type="text"
                      value={spamAnswer}
                      onChange={(e) => setSpamAnswer(e.target.value)}
                      placeholder="Type number"
                      className="w-full sm:w-28 px-3.5 py-1.5 text-center text-xs font-bold border border-slate-300 rounded-lg outline-none bg-white focus:border-[#5BAF97]"
                      required
                    />
                  </div>
                  {spamError && (
                    <p className="text-xs text-rose-500 font-bold tracking-tight text-left">{spamError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#5BAF97] hover:bg-[#489d85] text-white text-xs font-extrabold uppercase tracking-widest py-3.5 rounded-full select-none cursor-pointer border-none shadow-sm transition-all"
                >
                  Submit Story Securely
                </button>
              </form>
            ) : (
              /* Success Confirmation Card View */
              <div id="story-submission-success" className="py-8 text-center space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-[#5BAF97]/20 text-[#5BAF97] rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 size={36} />
                </div>
                
                <div className="space-y-2 max-w-lg mx-auto">
                  <h3 className="text-2xl font-black text-nivarra-text-primary tracking-tight">Your Story Sanctum is Registered!</h3>
                  <p className="text-xs sm:text-sm text-nivarra-text-secondary leading-relaxed font-normal">
                    Thank you, {storyName || 'Anonymous Sister'}. Your biological transition experiences have been processed securely and saved inside our encrypted peer vault. Your words offer guidance to sisterhood searchers.
                  </p>
                </div>

                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 max-w-md mx-auto space-y-1.5 text-left text-xs font-semibold">
                  <div className="flex gap-2 items-center text-emerald-800 font-bold mb-1">
                    <ShieldCheck size={14} className="shrink-0" />
                    <span>Clinical Support Triage Status</span>
                  </div>
                  <p className="text-[10px] text-nivarra-text-secondary font-normal block leading-normal font-mono">
                    <strong>Admin Dispatch:</strong> End-to-end encrypted notification dispatched under standard SSL protocol to the central clinical administrator.
                  </p>
                  <p className="text-[10px] text-nivarra-text-secondary font-normal block leading-normal font-mono">
                    <strong>Triage Category:</strong> Mensuration / Endocrine Stream Logged.
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 max-w-sm mx-auto space-y-4">
                  {/* Resend Email Integration */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-nivarra-text-secondary block uppercase tracking-wider">Email Integration Sync</span>
                    
                    {emailResent ? (
                      <div className="text-xs text-[#5BAF97] font-bold flex items-center justify-center gap-1">
                        <Check size={14} />
                        <span>Resend Email Dispatched (Simulated Successfully)</span>
                      </div>
                    ) : (
                      <button 
                        type="button"
                        onClick={handleResendReceipt}
                        disabled={resendingEmail}
                        className="text-xs font-bold px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-nivarra-text-primary hover:bg-slate-200 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {resendingEmail ? 'Simulating Dispatch...' : 'Email Me My Submission Receipt'}
                      </button>
                    )}
                  </div>

                  <button 
                    type="button"
                    onClick={resetStoryForm}
                    className="text-xs text-nivarra-rose font-bold hover:underline bg-transparent border-none cursor-pointer p-1"
                  >
                    Share Another Journey Record &rarr;
                  </button>
                </div>

              </div>
            )}

          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <section id="faq" className="py-20 bg-white px-4 md:px-16 scroll-mt-14">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#9B84C4] font-semibold bg-[#9B84C4]/10 px-3.5 py-1.5 rounded-full font-mono">
              COMMON INQUIRIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
              Menopause Transition FAQs
            </h2>
            <p className="text-nivarra-text-secondary max-w-md mx-auto text-xs sm:text-sm mt-3 font-normal leading-relaxed">
              Clear, scientifically grounded answers to help decode hormonal surges and navigation capabilities.
            </p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = expandedFaq === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-xl border border-slate-200 shadow-xs hover:border-nivarra-rose/20 transition-all duration-300 overflow-hidden text-left"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4.5 flex justify-between items-center text-left gap-4 hover:bg-slate-50/60 cursor-pointer transition-colors"
                  >
                    <span className="text-xs sm:text-sm font-bold text-nivarra-text-primary leading-normal">{item.q}</span>
                    <ChestArrow isOpen={isOpen} />
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-5 pt-3.5 text-xs text-nivarra-text-secondary leading-relaxed font-normal border-t border-slate-100 bg-slate-50/20">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CONTACT & SUPPORT INFORMATION SECTION */}
      <section id="contact" className="py-20 border-t border-slate-200 px-4 md:px-16 bg-slate-50 scroll-mt-14">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#9B84C4] font-semibold bg-[#9B84C4]/10 px-3.5 py-1.5 rounded-full font-mono">
              SUPPORT HUB
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-4 text-nivarra-text-primary tracking-tight">
              {t('contact.title')}
            </h2>
            <p className="text-xs sm:text-sm text-nivarra-text-secondary max-w-sm mx-auto mt-2 font-normal leading-relaxed">
              {t('contact.sub')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 flex gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-orange-400/10 text-orange-500 flex items-center justify-center shrink-0">
                <Mail size={18} />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-nivarra-text-primary font-mono">{t('contact.email')}</h4>
                <p className="text-xs text-nivarra-text-secondary font-semibold">support@nivarra-care.com</p>
                <p className="text-[10px] text-nivarra-text-muted font-normal leading-relaxed">Expect private responses from a counselor within two hours.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 flex gap-4 shadow-xs">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-[#9B84C4] flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div className="space-y-1 text-left">
                <h4 className="text-xs font-bold text-nivarra-text-primary font-mono">{t('contact.location')}</h4>
                <p className="text-xs text-nivarra-text-secondary font-semibold whitespace-pre-line leading-relaxed">
                  Registered Office:
                  Panchasakha Nagar,
                  Dumduma Housing Colony,
                  Bhubaneswar,
                  Odisha, India
                </p>
                <p className="text-[10px] text-nivarra-text-muted font-normal leading-relaxed text-left">Centrally coordinated menopause healthcare operations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NHM SYNC INSURANCE BANNER */}
      <section id="schemes" className="py-14 bg-slate-50 px-4 md:px-16 border-t border-slate-200 text-center">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-[9px] uppercase tracking-widest font-extrabold text-[#E8A94A] bg-[#E8A94A]/10 px-3 py-1.5 rounded inline-block font-mono">
            GOVERNMENT ALLOWANCE SUBSIDIES
          </span>
          <h3 className="text-lg font-extrabold text-nivarra-text-primary">{t('landing.insurance')} National Health Mission Sync</h3>
          <p className="text-xs text-nivarra-text-secondary font-normal leading-relaxed max-w-2xl mx-auto px-2">
            Ayushman Bharat PM-JAY and National Health Mission policy structures co-coordinate menopausal check-ins and clinical diagnostic consultations automatically for women above 40. Full ₹0 remote claim support syncs instantly upon registration.
          </p>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer id="landing-footer" className="bg-slate-50 text-nivarra-text-secondary py-14 px-4 md:px-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-10 text-left">
          
          <div className="space-y-3">
            <span 
              className="font-extrabold text-lg tracking-tight select-none uppercase"
              style={{ color: darkMode ? '#FFFFFF' : '#111110' }}
            >
              NIVARRA
            </span>
            <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
              A clinical, traditional Ayurvedic menopause recovery companion built securely for the Indian woman.
            </p>
            <p className="text-[10px] text-nivarra-text-muted font-bold tracking-widest leading-none">
              ISO 27001 &bull; ABHA PARTNER
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider">Quick Links</h4>
            <div className="flex flex-col gap-2 text-xs">
              <a href="#about" className="hover:text-nivarra-rose transition-colors">About Journey</a>
              <a href="#benefits" className="hover:text-nivarra-rose transition-colors">Benefits Chart</a>
              <a href="#features" className="hover:text-nivarra-rose transition-colors">Features List</a>
              <a href="#symptoms" className="hover:text-nivarra-rose transition-colors">Symptom Blueprint</a>
              <a href="#stories" className="hover:text-nivarra-rose transition-colors">Sister Testimonials</a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider">Legal Documents</h4>
            <div className="flex flex-col gap-2 text-xs text-left align-left">
              <button type="button" onClick={() => setActiveOverlayDoc('terms')} className="text-left hover:text-nivarra-rose cursor-pointer transition-colors border-none bg-transparent p-0 outline-none">Terms &amp; Conditions</button>
              <button type="button" onClick={() => setActiveOverlayDoc('privacy')} className="text-left hover:text-nivarra-rose cursor-pointer transition-colors border-none bg-transparent p-0 outline-none">Privacy Policy</button>
              <button type="button" onClick={() => setActiveOverlayDoc('about')} className="text-left hover:text-nivarra-rose cursor-pointer transition-colors border-none bg-transparent p-0 outline-none">About Us</button>
              <button type="button" onClick={() => setActiveOverlayDoc('support')} className="text-left hover:text-nivarra-rose cursor-pointer transition-colors border-none bg-transparent p-0 outline-none">Support Policy</button>
              <button type="button" onClick={() => setActiveOverlayDoc('legal')} className="text-left hover:text-nivarra-rose cursor-pointer transition-colors border-none bg-transparent p-0 outline-none">Legal Information &amp; Compliance</button>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider">Registered Office</h4>
            <p className="text-xs text-nivarra-text-secondary leading-relaxed font-semibold whitespace-pre-line">
              Panchasakha Nagar,
              Dumduma Housing Colony,
              Bhubaneswar,
              Odisha, India
            </p>
            <p className="text-[10px] text-nivarra-text-muted mt-1 leading-normal font-normal">
              Corporate Identity No: U85300OR2026PTC045811. Dispatched under clinical regulatory compliance.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-normal">
          <p className="text-nivarra-text-muted text-center md:text-left select-none leading-relaxed">
            &copy; 2026 Nivarra Healthcare Private Limited. All Rights Reserved. 
            Registered Office Address: Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha, India.
          </p>
          <div className="flex gap-4 select-none">
            <span className="text-[10px] text-nivarra-text-muted font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded">
              SSL SECURED
            </span>
            <span className="text-[10px] text-nivarra-text-muted font-bold uppercase tracking-widest bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded">
              NHM APPROVED
            </span>
          </div>
        </div>
      </footer>

      {/* FIXED BOTTOM GLASSMORPHIC HELPLINE BANNER */}
      <div className="fixed bottom-0 left-0 right-0 py-2.5 px-4 md:px-12 backdrop-blur-xl bg-white/95 border-t border-slate-200 z-30 flex flex-row justify-between items-center gap-4 shadow-[0_-12px_40px_rgba(0,0,0,0.03)] transition-all">
        <div className="flex items-center gap-2.5 text-xs font-bold text-nivarra-text-primary">
          <div className="w-8 h-8 bg-[#E8A94A]/10 text-[#E8A94A] rounded-full flex items-center justify-center animate-pulse shrink-0">
            <Phone size={14} className="shrink-0" />
          </div>
          <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-3 leading-tight md:leading-none">
            <span className="text-xs font-semibold text-nivarra-text-primary">
              {t("helpline.contact")}: <strong className="text-amber-600 font-bold font-mono tracking-wide">{t('helpline.ph')}</strong>
            </span>
            <div className="hidden sm:flex items-center gap-2 text-[10px] text-nivarra-text-secondary font-medium font-mono">
              <span className="hidden md:inline text-slate-300">/</span>
              <span>Available 24/7</span>
              <span className="text-slate-300">/</span>
              <span className="text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">Absolute Privacy</span>
            </div>
          </div>
        </div>
        <div className="flex shrink-0">
          <button 
            type="button"
            onClick={() => setShowHelpline(true)}
            className="bg-[#E8A94A] hover:bg-[#d8973b] text-[#121019] font-bold text-[10px] sm:text-xs uppercase tracking-wider px-4 py-2 rounded-full border-none cursor-pointer shadow-xs transition-colors shrink-0"
          >
            {t("helpline.cta")}
          </button>
        </div>
      </div>
                {/* SIGN IN MODAL */}
      {showSignIn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-lg border border-slate-200 text-center relative text-left">
            <button 
              type="button"
              onClick={() => setShowSignIn(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xl font-bold cursor-pointer border-none bg-transparent outline-none p-1"
            >
              &times;
            </button>
            <span className="font-extrabold text-2xl uppercase tracking-widest text-nivarra-rose mb-2 block text-center">Nivarra</span>
            <p className="text-[10px] font-bold mb-6 text-nivarra-text-secondary uppercase tracking-widest text-center">{t('landing.tagline')}</p>
            
            <form onSubmit={handleSignInSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-nivarra-text-secondary block">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-nivarra-text-primary outline-none focus:border-nivarra-rose focus:bg-white transition-colors"
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-nivarra-text-secondary block">PASSWORD</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-xs outline-none focus:border-nivarra-rose focus:bg-white text-nivarra-text-primary transition-colors"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-nivarra-rose hover:bg-[#b05c8c] text-white font-bold py-3.5 rounded-full text-xs uppercase tracking-wider shadow-sm cursor-pointer border-none mt-2 transition-colors"
              >
                Sign In Securely
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SIGN UP / ONBOARDING MODAL */}
      {showSignUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-lg border border-slate-200 text-left relative">
            <button 
              type="button"
              onClick={() => setShowSignUp(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 text-xl font-bold cursor-pointer border-none bg-transparent outline-none p-1"
            >
              &times;
            </button>
            <div className="text-center mb-6">
              <span className="font-extrabold text-[#5BAF97] text-2xl uppercase tracking-widest mb-1 block">Nivarra</span>
              <p className="text-base font-extrabold text-nivarra-text-primary">Transition Support Registration</p>
              <p className="text-[10px] text-nivarra-teal bg-[#5BAF97]/10 py-1.5 px-3 rounded-md inline-block mt-2 font-bold uppercase tracking-wider font-mono">
                Secure SSL Protected Health Registry
              </p>
            </div>

            <form onSubmit={handleSignUpSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-nivarra-text-secondary block">FIRST NAME</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tanuja"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-nivarra-text-primary font-bold outline-none focus:border-nivarra-rose focus:bg-white transition-colors"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-nivarra-text-secondary block">BIRTH YEAR</label>
                  <input 
                    type="number" 
                    placeholder="1978"
                    min="1960"
                    max="1995"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-nivarra-text-primary font-bold outline-none focus:border-nivarra-rose focus:bg-white transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-nivarra-text-secondary block">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs text-nivarra-text-primary font-bold outline-none focus:border-nivarra-rose focus:bg-white transition-colors"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-nivarra-text-secondary block">YOUR CURRENT STAGE</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-nivarra-text-primary outline-none focus:border-nivarra-rose cursor-pointer">
                  <option value="Perimenopause">Perimenopause (Skipping periods/changes)</option>
                  <option value="Active Menopause">Active Menopause (No periods for months)</option>
                  <option value="Post-Menopause">Post-Menopause (Fully transition completed)</option>
                </select>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-nivarra-text-secondary leading-snug font-normal text-left">
                <strong>Why we ask:</strong> Daily cooling menus, adaptogens, sleep logs, and pelvic muscle timers are personalized strictly to your biological coordinates.
              </div>

              <button 
                type="submit"
                className="w-full bg-nivarra-rose hover:bg-[#b05c8c] text-white font-bold py-3 rounded-full text-xs uppercase tracking-wider shadow-sm border-none cursor-pointer transition-colors"
              >
                Create My Secure Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* AMBER SUPPORT HELPLINE DIALOG */}
      {showHelpline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-xs animate-fade-in">
          <div className="bg-white dark:bg-[#1A1723] rounded-2xl p-8 max-w-sm w-full shadow-lg border border-slate-200 dark:border-slate-800 text-center relative text-left">
            <button 
              type="button"
              onClick={() => setShowHelpline(false)}
              className="absolute top-4 right-4 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 text-xl font-bold cursor-pointer border-none bg-transparent outline-none p-1"
            >
              &times;
            </button>
            <div className="w-16 h-16 bg-[#E8A94A]/10 text-[#E8A94A] rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
              <Phone size={26} />
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2 text-center">Connecting Support</h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal text-center">
              Our support helpline bridges you to a certified warm healthcare companion instantly. Safe space, confidential support.
            </p>
            <div className="bg-[#E8A94A]/10 border border-[#E8A94A]/20 text-amber-600 dark:text-amber-400 p-4 rounded-xl font-black text-xl mb-4 text-center font-mono">
              {t('helpline.ph')}
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none font-bold text-center">
              TOLL-FREE &bull; AVAILABLE 24/7 &bull; ABSOLUTE PRIVACY
            </p>
          </div>
        </div>
      )}

      {/* ACTIVE LEGAL DOCUMENT OVERLAYS (FULL PAGE MODAL ON LANDING) */}
      <AnimatePresence>
        {activeOverlayDoc && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/30 backdrop-blur-md p-4 sm:p-10 flex items-center justify-center"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white text-nivarra-text-primary text-left max-w-3xl w-full rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 max-h-[90vh] overflow-y-auto relative space-y-6"
            >
              {/* Back Button */}
              <button 
                onClick={() => setActiveOverlayDoc(null)}
                className="absolute top-6 right-6 p-2 bg-slate-55 text-nivarra-text-secondary hover:text-nivarra-rose rounded-full transition-colors font-bold cursor-pointer border-none outline-none"
                aria-label="Close document"
              >
                &times;
              </button>

              {/* TERMS AND CONDITIONS */}
              {activeOverlayDoc === 'terms' && (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-[#C4789E] tracking-widest uppercase bg-[#C4789E]/10 px-3 py-1.5 rounded-full inline-block">Nivarra Care</span>
                  <h3 className="text-2xl font-black tracking-tight">Terms &amp; Conditions of Service</h3>
                  <p className="text-[10px] text-nivarra-text-secondary font-bold">LAST UPDATED: JUNE 2026</p>
                  
                  <div className="space-y-3 text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    <p>
                      Welcome to Nivarra. By accessing or utilizing our secure endocrine tracking portal, Satvik kitchen recommendations, telehealth scheduling workspaces, or lunar breathing trainer systems, you agree to comply with our localized terms and regulatory protocols.
                    </p>
                    <p>
                      Our system synchronizes with NHM (National Health Mission) guidelines to deliver subsidised healthcare access, remote diagnostics, and partner allowances. We do not provide acute clinical emergency responses. For physical distress or emergency hormonal surges, always coordinate with immediate physical care centers.
                    </p>
                    <p>
                      Your health logs and subscription details must coordinate with real birth years and identities to validate subsidies.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                    <span className="font-bold text-nivarra-text-primary block mb-1">Corporate Registration Status:</span>
                    <p className="text-nivarra-text-secondary font-medium leading-relaxed">
                      Nivarra Healthcare Private Limited<br />
                      <strong>Registered Office:</strong> Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha, India.<br />
                      Corporate Legal Entity ID: U85300OR2026PTC045811
                    </p>
                  </div>
                </div>
              )}

              {/* PRIVACY POLICY */}
              {activeOverlayDoc === 'privacy' && (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-nivarra-teal tracking-widest uppercase bg-[#5BAF97]/10 px-3 py-1.5 rounded-full inline-block">ISO 27001</span>
                  <h3 className="text-2xl font-black tracking-tight">Privacy &amp; Local Encryption Policy</h3>
                  <p className="text-[10px] text-nivarra-text-secondary font-bold">LAST UPDATED: JUNE 2026</p>
                  
                  <div className="space-y-3 text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    <p>
                      At Nivarra, we recognize that your biological trajectory logs, hot flash registers, sleep averages, and intimate gynecological details are highly confidential. Our infrastructure is engineered to enforce total end-to-end data privacy automatically.
                    </p>
                    <p>
                      All logged biometric data is encrypted using client-side double local vaults. When you schedule remote telehealth consultant video matches, your details are fully masked and locked.
                    </p>
                    <p>
                      We do not sell, rent, or distribute personal health trajectories to telemetry analytics trackers or marketing channels. All statistics are aggregated anonymously under ABHA guidelines.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                    <span className="font-bold text-nivarra-text-primary block mb-1">Privacy Compliance &amp; Operations Center:</span>
                    <p className="text-nivarra-text-secondary font-medium leading-relaxed">
                      Nivarra Compliance Sanctuary<br />
                      <strong>Registered Office:</strong> Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha, India.
                    </p>
                  </div>
                </div>
              )}

              {/* ABOUT US */}
              {activeOverlayDoc === 'about' && (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-nivarra-lavender tracking-widest uppercase bg-[#9B84C4]/10 px-3 py-1.5 rounded-full inline-block">Sisterhood Circle</span>
                  <h3 className="text-2xl font-black tracking-tight">About Nivarra Healthcare</h3>
                  
                  <div className="space-y-3 text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    <p>
                      Nivarra was founded with a singular, respectful focus: to provide a secure, clinical, and traditional transition sanctuary for the 120 million perimenopausal and active menopausal women in India.
                    </p>
                    <p>
                      Recognizing that menopause is a systemic endocrine revolution, we coordinate Ayurvedic wisdom ( Satvik cardamom recipes, Shatavari botanical remedies ) with state-of-the-art telehealth gynecologists and digital cooling logs. Our design balances internal warm cycles with grace, community, and comfort.
                    </p>
                    <p>
                      Our active specialist team has supported over 12,400 sisters across Bhubaneswar, New Delhi, Bangalore, and distant locations across India.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                    <span className="font-bold text-nivarra-text-primary block mb-1">Corporate Headquarters &amp; Operations:</span>
                    <p className="text-nivarra-text-secondary font-medium leading-relaxed">
                      Nivarra Healthcare Private Limited<br />
                      <strong>Registered Office Address:</strong> Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha, India
                    </p>
                  </div>
                </div>
              )}

              {/* SUPPORT POLICY */}
              {activeOverlayDoc === 'support' && (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-[#E8A94A] tracking-widest uppercase bg-[#E8A94A]/10 px-3 py-1.5 rounded-full inline-block">Support Desk</span>
                  <h3 className="text-2xl font-black tracking-tight">Support &amp; Assistance Policy</h3>
                  
                  <div className="space-y-3 text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    <p>
                      Our support ecosystem guarantees warm, responsive care. If you experience challenges scheduling consultations, accessing telemetry logs, configuring dark themes, or syncronizing Ayushman Bharat NHM claims, please submit your query securely.
                    </p>
                    <p>
                      We promise response logs from certified female customer care team leads within two hours. Absolute privacy.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                    <span className="font-bold text-nivarra-text-primary block mb-1">Escalations and Direct Mail Address:</span>
                    <p className="text-nivarra-text-secondary font-medium leading-relaxed">
                      Clinical Support Hub<br />
                      <strong>E-Mail:</strong> support@nivarra-care.com<br />
                      <strong>Registered Office:</strong> Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha, India
                    </p>
                  </div>
                </div>
              )}

              {/* LEGAL INFORMATION & COMPLIANCE */}
              {activeOverlayDoc === 'legal' && (
                <div className="space-y-4">
                  <span className="text-[10px] font-bold text-rose-500 tracking-widest uppercase bg-rose-500/10 px-3 py-1.5 rounded-full inline-block">Legal Compliance</span>
                  <h3 className="text-2xl font-black tracking-tight">Legal &amp; Clinical Compliance</h3>
                  
                  <div className="space-y-3 text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    <p>
                      Nivarra Care operates under strict healthcare guidelines, ensuring proper corporate compliance under the Companies Act of India and clinical oversight under relevant Ayushman Bharat registers.
                    </p>
                    <p>
                      Our platform is validated periodically to prevent mixed themes, broken headers, and accessibility blockages. All consultations provided by Dr. Anjali Deshmukh and Dr. Meera Vasudevan are licensed under national telehealth medical codes.
                    </p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-left">
                    <span className="font-bold text-nivarra-text-primary block mb-1">Corporate Registration Credentials:</span>
                    <p className="text-nivarra-text-secondary font-medium leading-relaxed">
                      Corporate Identity Document: <strong>U85300OR2026PTC045811</strong><br />
                      Registered Healthcare Provider Register: <strong>OD/BH/2026/8941</strong><br />
                      <strong>Registered Office Location:</strong> Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha, India
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveOverlayDoc(null)}
                  className="bg-nivarra-rose hover:bg-[#b05c8c] text-white text-xs font-bold uppercase tracking-widest px-6 py-2.5 rounded-full border-none cursor-pointer transition-colors inline-block"
                >
                  Return to Main Website
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Arrow helper component for Chest faq expander
function ChestArrow({ isOpen }: { isOpen: boolean }) {
  return (
    <ChevronDown 
      size={16} 
      className={`text-nivarra-text-secondary transition-transform duration-300 ${isOpen ? 'rotate-180 text-nivarra-rose' : ''}`} 
    />
  );
}

export { LandingPage };
