/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { 
  House, Sparkle, Brain, Users, ShoppingBag, Leaf, BookOpen, 
  Gear, Phone, MagnifyingGlass, Bell, ArrowCircleUp,
  Smiley, ArrowRight, CaretDown, CaretUp, X, ChatCircle, Shield,
  Sun, Moon, Plus, Heart, Globe, Crown, SmileyWink, PhoneCall, UsersThree
} from 'phosphor-react';
import { motion, AnimatePresence } from 'motion/react';
import { useThemeLanguage } from '../../lib/ThemeLanguageContext';
import { dbStore } from '../../lib/dbStore';
import OnboardingWellness from './illustrations/OnboardingWellness';
import GradientBackground from './GradientBackground';

interface AppShellProps {
  onLogout: () => void;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function AppShell({ onLogout }: AppShellProps) {
  const { themeAccent, language, setLanguage, darkMode, setDarkMode, t } = useThemeLanguage();
  const user = dbStore.getUser();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isPremiumActive, setIsPremiumActive] = useState(() => {
    return localStorage.getItem('nivarra_plus_premium_active') === 'true';
  });

  useEffect(() => {
    const checkPremium = () => {
      setIsPremiumActive(localStorage.getItem('nivarra_plus_premium_active') === 'true');
    };
    checkPremium();
    window.addEventListener('storage', checkPremium);
    return () => {
      window.removeEventListener('storage', checkPremium);
    };
  }, [location.pathname]);
  
  const [searchParams, setSearchParams] = useSearchParams();
  const qParam = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(qParam);

  useEffect(() => {
    setSearchQuery(qParam);
  }, [qParam]);

  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [showHelpline, setShowHelpline] = useState(false);
  const [supportStep, setSupportStep] = useState<'options' | 'chat_confirm' | 'center_confirm' | 'caregiver_confirm' | 'emergency_confirm' | 'calling' | 'done'>('options');

  const handleSignOutWipe = () => {
    // 1. Securely clear simulated user keys & Clerk tags
    localStorage.removeItem('nivarra_unlocked');
    localStorage.removeItem('clerk-db-session');

    // 2. Wipe temporary sandboxed data
    localStorage.removeItem('niv_user');
    localStorage.removeItem('niv_logs');
    localStorage.removeItem('niv_harmony');
    localStorage.removeItem('niv_labs');
    localStorage.removeItem('niv_journal');
    localStorage.removeItem('niv_companion_msg');
    localStorage.removeItem('niv_posts');
    localStorage.removeItem('niv_reactions');
    localStorage.removeItem('niv_bookings');
    localStorage.removeItem('niv_prefs');
    localStorage.removeItem('niv_milestones');
    localStorage.removeItem('niv_experiences');

    // 3. Clear application lock state
    onLogout();

    // 4. Force query redirection triggers
    window.location.href = '/?signedout=true';
    if (window.location.search || window.location.hash.includes('#/')) {
      window.location.hash = '#/?signedout=true';
    }
  };

  // Floating companion states
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInputMessage, setAiInputMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Welcome Ms. ${user.display_name}. I am Nivarra. Are you experiencing an abrupt hot flash, joint stiffness, or fatigue? I'm here to offer cooling tips or recipes.`
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Interactive attachment states
  const [attachedImage, setAttachedImage] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  useEffect(() => {
    let timer: any;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  // Unified Esc (Escape) Key and click outside Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setShowAccountMenu(false);
        setShowHelpline(false);
        setIsAiOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#header-bell-trigger') && !target.closest('#header-bell-dropdown')) {
        setShowNotifications(false);
      }
      if (!target.closest('#header-account-menu-trigger') && !target.closest('#header-account-menu-dropdown')) {
        setShowAccountMenu(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('click', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const categories = [
    { name: 'Dashboard', path: '/dashboard', icon: House },
    { name: 'Wellness', path: '/wellness', icon: Sparkle },
    { name: 'Store', path: '/store', icon: ShoppingBag },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Recipes', path: '/kitchen', icon: Leaf },
    { name: 'Learning', path: '/education', icon: BookOpen },
    { name: 'Mindspace', path: '/mindspace', icon: Brain },
    { name: 'Premium', path: '/plus', icon: ArrowCircleUp }
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      setSearchParams(prev => {
        prev.delete('q');
        return prev;
      }, { replace: true });
      return;
    }
    const lowerQuery = query.toLowerCase();
    
    let path = '/education';
    if (lowerQuery.includes('recipe') || lowerQuery.includes('cook') || lowerQuery.includes('kitchen') || lowerQuery.includes('fennel')) {
      path = '/kitchen';
    } else if (lowerQuery.includes('doctor') || lowerQuery.includes('specialist') || lowerQuery.includes('gynecologist') || lowerQuery.includes('community')) {
      path = '/community';
    } else if (lowerQuery.includes('shop') || lowerQuery.includes('remedy') || lowerQuery.includes('store') || lowerQuery.includes('shatavari') || lowerQuery.includes('menopause store') || lowerQuery.includes('oil') || lowerQuery.includes('supplement') || lowerQuery.includes('pillow') || lowerQuery.includes('pcm')) {
      path = '/store';
    } else if (lowerQuery.includes('exercise') || lowerQuery.includes('progress') || lowerQuery.includes('wellness') || lowerQuery.includes('challenges')) {
      path = '/wellness';
    }
    
    navigate(`${path}?q=${encodeURIComponent(query)}`);
  };

  // Chat with Nivarra representation
  const handleSendAiMessage = async (msgContent?: string) => {
    const textToSend = msgContent || aiInputMessage;
    if (!textToSend.trim() && !attachedImage) return;

    if (!msgContent) {
      setAiInputMessage('');
    }

    // Capture image if any
    let finalUserMessage = textToSend;
    if (attachedImage) {
      finalUserMessage = `[Image visual indicator attached] ${textToSend || 'Analyzing this comfort visual health indicator.'}`;
    }

    const nextHistory = [...chatHistory, { role: 'user', content: finalUserMessage } as ChatMessage];
    setChatHistory(nextHistory);
    setIsAiLoading(true);
    setAttachedImage(null);

    try {
      const response = await fetch('/api/companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextHistory.map(m => ({ role: m.role, content: m.content })) })
      });

      if (response.ok) {
        const data = await response.json();
        setChatHistory(prev => [...prev, { role: 'assistant', content: data.text }]);
      } else {
        throw new Error('Sandbox model fallback');
      }
    } catch (err) {
      // Intelligent mock responses based on input
      const lowered = finalUserMessage.toLowerCase();
      let responseText = `Thank you for sharing with Nivarra Companion. To soothe hormonal surges, we highly recommend a warm Shatavari root infusion or left-nostril cooling breath loops. Please check in with Dr. Priya Sen as needed.`;
      
      if (lowered.includes('image') || lowered.includes('analyzing')) {
        responseText = `I have reviewed the attached diagnostic visual. This appears to be a healthy dermal feedback indicator. Applying cooling organic gotu kola mist or sea buckthorn oils locally will soothe the local barrier and restore skin flexibility.`;
      } else if (lowered.includes('cooling') || lowered.includes('remedy') || lowered.includes('ayurvedic')) {
        responseText = `Traditional cooling remedies seek to quieten pituary feedback loops. We recommend warm herbal infusions with Shatavari root, spritzing vetiver mist on face borders, and avoiding inflammatory carbs.`;
      } else if (lowered.includes('evening') || lowered.includes('sweat') || lowered.includes('flash')) {
        responseText = `Night heat flushes are strongly tied to pituitary sleep patterns. Try inserting a phase-change cooling pad into your cushion stack, and take dual chamomile doses 35 minutes before resting.`;
      } else if (lowered.includes('joint') || lowered.includes('stiff') || lowered.includes('physical')) {
        responseText = `Physical stiffness is very common as endocrine lubrication adjusts. We advocate localized gentle wrists circles, warm almond oil massages, and incorporating nutrient adaptogens.`;
      }

      setChatHistory(prev => [
        ...prev,
        { 
          role: 'assistant', 
          content: responseText
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-nivarra-base text-nivarra-text-primary antialiased font-sans transition-colors duration-300 relative pb-12">
      
      {/* Background soft ambient glowing decoration */}
      <div 
        className="fixed top-0 left-0 right-0 h-[120px] pointer-events-none -z-10 bg-gradient-to-r from-[#F4A98A]/25 via-[#C9B8F5]/25 to-[#FAD0DC]/25 dark:from-[#F4A98A]/25 dark:via-[#C9B8F5]/25 dark:to-[#FAD0DC]/25 backdrop-blur-[35px]"
      />

      {/* STICKY TOP NAVIGATION AREA */}
      <div className="sticky top-0 z-30 bg-transparent border-none">
        
        {/* Absolutely positioned fixed tint band behind the navbar */}
        <div 
          id="navbar-tint-band"
          className="fixed top-0 left-0 right-0 pointer-events-none"
          style={{
            height: '64px',
            zIndex: 39,
            backgroundColor: darkMode ? 'rgba(15, 13, 20, 0.12)' : 'rgba(250, 251, 255, 0.10)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}
        />

        {/* MAIN HEADER ROW */}
        <header 
          id="main-navbar-header"
          className="fixed top-0 left-0 right-0 flex items-center justify-between"
          style={{
            height: '64px',
            zIndex: 40,
            padding: '0 24px',
            overflow: 'visible',
            background: 'transparent',
            border: 'none'
          }}
        >
          
          {/* Left section: Brand Logo and wordmark group */}
          <div 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-[10px] shrink-0 cursor-pointer select-none"
            style={{ marginTop: 0, transform: 'none', overflow: 'visible' }}
          >
            <OnboardingWellness className="w-[36px] h-[36px] rounded-full shrink-0" />
            <div className="flex flex-col items-start justify-center leading-none" style={{ marginTop: 0 }}>
              <span 
                className="font-black uppercase leading-none" 
                style={{ 
                  fontFamily: "'Plus Jakarta Sans', sans-serif", 
                  fontWeight: 700, 
                  fontSize: '18px',
                  color: darkMode ? '#FFFFFF' : '#111110'
                }}
              >
                NIVARRA
              </span>
              <span 
                className="leading-none mt-1 uppercase" 
                style={{ 
                  fontSize: '10px', 
                  fontWeight: 700, 
                  letterSpacing: '0.06em', 
                  color: '#E8A94A' 
                }}
              >
                CARE BEYOND THE PAUSE
              </span>
            </div>
          </div>

          {/* Center section: global search bar only (desktop-only >= 1024px) */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="hidden lg:block relative"
            style={{ 
              flex: 1, 
              maxWidth: '480px', 
              margin: '0 auto', 
              minWidth: 0, 
              marginTop: 0, 
              transform: 'none', 
              overflow: 'visible' 
            }}
          >
            <MagnifyingGlass 
              size={16} 
              className="absolute left-[16px] top-1/2 -translate-y-1/2 text-nivarra-text-muted cursor-pointer" 
            />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search remedies..."
              className="w-full bg-nivarra-surface-raised border border-nivarra-border text-[13px] font-[400] rounded-full h-[40px] pl-[40px] pr-[16px] focus:outline-none focus:border-nivarra-rose text-nivarra-text-primary placeholder-nivarra-text-muted transition-colors"
              style={{ width: '100%' }}
            />
          </form>

          {/* Right section: exactly four elements (plus mobile search toggle below 1024px) */}
          <div 
            className="flex items-center gap-[8px] shrink-0 select-none"
            style={{ 
              flexShrink: 0, 
              whiteSpace: 'nowrap', 
              marginTop: 0, 
              transform: 'none', 
              overflow: 'visible' 
            }}
          >
            {/* Mobile-only Search Button (triggers the collapsible full-width search bar below navbar) */}
            <button 
              type="button"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="lg:hidden flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary transition-colors cursor-pointer border-none bg-transparent"
              style={{ 
                width: '40px', 
                height: '40px', 
                padding: 0,
                marginTop: 0,
                transform: 'none'
              }}
              title="Toggle mobile search"
            >
              <MagnifyingGlass size={20} />
            </button>

            {/* Item 1: quick-action circular support helpline button (Always Phone icon) */}
            <button 
              type="button"
              onClick={() => {
                setShowHelpline(true);
                setSupportStep('options');
                setShowNotifications(false);
                setShowAccountMenu(false);
              }}
              className="flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary transition-colors cursor-pointer relative border-none bg-transparent shrink-0"
              style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                padding: 0,
                marginTop: 0,
                transform: 'none'
              }}
              title="Support Helpline"
            >
              <Phone size={18} />
              <span 
                className="absolute" 
                style={{ 
                  top: '2px', 
                  right: '2px', 
                  width: '8px', 
                  height: '8px', 
                  borderRadius: '50%', 
                  backgroundColor: '#E8896A',
                  border: '1.5px solid white',
                  zIndex: 1 
                }} 
              />
            </button>

            {/* Item 2: notification and bell dropdown representation */}
            <div className="relative shrink-0" style={{ overflow: 'visible', marginTop: 0, transform: 'none' }}>
              <button 
                type="button"
                id="header-bell-trigger"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowAccountMenu(false);
                }}
                className="flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary transition-colors cursor-pointer relative border-none bg-transparent shrink-0"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  padding: 0,
                  marginTop: 0,
                  transform: 'none'
                }}
                title="Notifications"
              >
                <Bell size={20} />
                <span 
                  className="absolute bg-nivarra-rose" 
                  style={{ 
                    top: '2px', 
                    right: '2px', 
                    width: '8px', 
                    height: '8px', 
                    borderRadius: '50%', 
                    zIndex: 1 
                  }} 
                />
              </button>

              {showNotifications && (
                <div 
                  id="header-bell-dropdown" 
                  className="absolute right-0 mt-2 w-72 max-w-[320px] bg-nivarra-surface rounded-2xl shadow-xl border border-nivarra-border p-4 z-50 animate-fade-in animate-scale-up text-left overflow-hidden"
                  style={{ top: '100%' }}
                >
                  <div className="flex justify-between items-center mb-2.5 pb-1.5 border-b border-nivarra-border/40">
                    <h4 className="text-[10px] font-bold text-nivarra-text-secondary tracking-wider uppercase">Notifications</h4>
                    <button
                      type="button"
                      onClick={() => setShowNotifications(false)}
                      className="text-nivarra-text-muted hover:text-nivarra-text-primary hover:bg-nivarra-base p-1 rounded-lg transition-all focus:outline-none focus:ring-1 focus:ring-nivarra-rose cursor-pointer border-none bg-transparent"
                      title="Close notification menu"
                    >
                      <X size={14} className="text-nivarra-text-secondary hover:text-nivarra-text-primary" />
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2.5 hover:bg-nivarra-base rounded-xl text-xs leading-normal border border-nivarra-border flex gap-2 items-start">
                      <div className="shrink-0 mt-0.5">
                        <Smiley size={14} className="text-nivarra-rose shrink-0" />
                      </div>
                      <div className="flex-1 min-w-0 overflow-hidden">
                        <p className="font-bold text-nivarra-text-primary">Morning Check-in</p>
                        <p 
                          className="text-[10px] text-nivarra-text-secondary mt-0.5"
                          style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}
                        >
                          Let's check in on your comfort and log how your body is doing today.
                        </p>
                      </div>
                    </div>
                    <div className="p-2.5 hover:bg-nivarra-base rounded-xl text-xs leading-normal border border-nivarra-border flex gap-2 items-start">
                      <div className="shrink-0 mt-0.5">
                        <Leaf size={14} className="text-emerald-500 shrink-0" />
                      </div>
                      <div className="flex-1 min-w-0 overflow-hidden">
                        <p className="font-bold text-emerald-600 dark:text-emerald-500">New Cooling Recipe</p>
                        <p 
                          className="text-[10px] text-nivarra-text-secondary mt-0.5"
                          style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}
                        >
                          A new herbal remedy recipe is ready for you in the kitchen.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

                        {/* Global Cart Button */}
            <button 
              type="button"
              id="header-global-cart"
              onClick={() => navigate('/cart')}
              className="flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary rounded-full transition-all cursor-pointer border-none bg-transparent shrink-0 relative"
              style={{ 
                width: '40px', 
                height: '40px', 
                padding: 0,
                marginTop: 0,
                transform: 'none'
              }}
              title="Your Cart"
            >
              <ShoppingBag size={20} />
            </button>

{/* Item 3: Preferences / Settings Gear */}
            <button 
              type="button"
              id="header-settings-gear"
              onClick={() => navigate('/settings')}
              className="flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary rounded-full transition-all cursor-pointer border-none bg-transparent shrink-0"
              style={{ 
                width: '40px', 
                height: '40px', 
                padding: 0,
                marginTop: 0,
                transform: 'none'
              }}
              title="Preferences & settings"
            >
              <Gear size={20} />
            </button>

            {/* Item 4: User avatar chip (32px initials circle + name + chevron down) */}
            <div className="relative shrink-0 select-none" style={{ overflow: 'visible', marginTop: 0, transform: 'none' }}>
              <button 
                type="button"
                id="header-account-menu-trigger"
                onClick={() => {
                  setShowAccountMenu(!showAccountMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 bg-nivarra-surface-raised border-none text-nivarra-text-secondary cursor-pointer transition-colors"
                style={{ 
                  background: 'var(--surface-raised)',
                  borderRadius: '9999px',
                  padding: '4px 12px 4px 4px',
                  boxShadow: 'none',
                  marginTop: 0,
                  transform: 'none'
                }}
                title="Account menu"
              >
                <div 
                  className="bg-nivarra-rose text-white text-[10px] font-bold flex items-center justify-center uppercase select-none shrink-0 animate-fade-in"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%'
                  }}
                >
                  {user.display_name ? user.display_name.slice(0, 2) : 'DE'}
                </div>
                <span className="text-xs font-bold shrink-0">{user.display_name || 'Demo User'}</span>
                <CaretDown size={10} className={`transition-transform duration-200 shrink-0 ${showAccountMenu ? 'rotate-180' : ''}`} />
              </button>

              {showAccountMenu && (
                <div 
                  id="header-account-menu-dropdown" 
                  className="absolute right-0 mt-3 w-56 bg-nivarra-surface rounded-2xl shadow-xl border border-nivarra-border p-4 z-50 animate-fade-in text-left"
                  style={{ top: '100%', overflow: 'visible' }}
                >
                  <div className="flex justify-between items-start mb-2.5 pb-2 border-b border-nivarra-border text-left">
                    <div className="min-w-0 pr-2">
                       <span className="text-[9px] font-bold text-nivarra-rose uppercase block tracking-wider">ACTIVE SESSION</span>
                      <p className="text-xs font-bold text-[#2c283a] dark:text-white mt-0.5 truncate">{user.salutation || 'Ms.'} {user.display_name || 'Demo User'}</p>
                      <p className="text-[10px] text-nivarra-text-secondary truncate mt-0.5">{user.email || 'demo@nivarra.com'}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAccountMenu(false)}
                      className="text-nivarra-text-muted hover:text-nivarra-text-primary hover:bg-nivarra-base p-1 rounded-lg transition-all focus:outline-none focus:ring-1 focus:ring-nivarra-rose shrink-0 cursor-pointer border-none bg-transparent"
                      title="Close profile menu"
                    >
                      <X size={14} className="text-nivarra-text-secondary hover:text-nivarra-text-primary" />
                    </button>
                  </div>
                  
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAccountMenu(false);
                        navigate('/settings');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-nivarra-base rounded-xl transition-all block border-none bg-transparent cursor-pointer"
                    >
                      {t('settings.menu.account')}
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        setShowAccountMenu(false);
                        navigate('/settings');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-nivarra-base rounded-xl transition-all block border-none bg-transparent cursor-pointer"
                    >
                      {t('settings.menu.language')}
                    </button>

                    <div className="border-t border-nivarra-border my-2" />

                    <button
                      type="button"
                      onClick={() => {
                        setShowAccountMenu(false);
                        handleSignOutWipe();
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/5 hover:text-rose-700 rounded-xl transition-all block border-none bg-transparent cursor-pointer"
                    >
                      {t('nav.logout')}
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        {/* SPACER FOR FIXED NAVBAR */}
        <div style={{ height: '64px' }} className="w-full shrink-0" />

        {/* Expanded Mobile Search Bar - shown below 1024px when toggled */}
        {showMobileSearch && (
          <div className="lg:hidden w-full px-6 py-3 bg-nivarra-surface border-b border-nivarra-border animate-fade-in relative z-20">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <MagnifyingGlass 
                size={16} 
                className="absolute left-[16px] top-1/2 -translate-y-1/2 text-nivarra-text-muted cursor-pointer" 
              />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search remedies..."
                className="w-full bg-nivarra-surface-raised border border-nivarra-border text-[13px] font-[400] rounded-full h-[40px] pl-[40px] pr-[16px] focus:outline-none focus:border-nivarra-rose text-nivarra-text-primary placeholder-nivarra-text-muted transition-colors"
                style={{ width: '100%' }}
              />
            </form>
          </div>
        )}

        {/* SUB-HEADER ROW: HORIZONTAL CATEGORIES BAR */}
        <div className="border-t border-white/20 dark:border-white/5 bg-white/20 dark:bg-black/10 backdrop-blur-md h-[52px] flex items-center">
          <div className="w-full px-4 md:px-8 lg:px-12 flex items-center justify-start md:justify-center gap-[4px] overflow-x-auto scrollbar-none h-full">
            {categories.map((itm) => {
              const isPlusTab = itm.path === '/plus';
              return (
                <NavLink
                  key={itm.path}
                  to={itm.path}
                  className={({ isActive }) => `
                    flex items-center gap-[6px] px-[16px] h-[36px] text-[14px] font-[500] whitespace-nowrap transition-all cursor-pointer select-none relative rounded-full self-center z-10
                    ${isActive 
                      ? 'text-white' 
                      : 'text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-black/5 dark:hover:bg-white/5 bg-transparent'
                    }
                  `}
                >
                  {({ isActive }) => {
                    const IconComponent = isPlusTab ? Crown : itm.icon;
                    return (
                      <>
                        {isActive && (
                          <motion.div
                            layoutId="active-nav-bg"
                            className="absolute inset-0 bg-[#9B84C4] rounded-full -z-10"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className="relative flex items-center justify-center z-10">
                          <IconComponent 
                            size={16} 
                            style={{ 
                              color: isActive ? '#FFFFFF' : '#E8A94A',
                              fill: (isPlusTab && (isPremiumActive || isActive)) ? (isActive ? '#FFFFFF' : '#E8A94A') : 'none'
                            }}
                          />
                          {isPlusTab && isPremiumActive && (
                            <span className="absolute -top-[3px] -right-[3px] w-1.5 h-1.5 rounded-full bg-[#E8A94A]" />
                          )}
                        </span>
                        <span className="z-10 relative">{itm.name}</span>
                      </>
                    );
                  }}
                </NavLink>
              );
            })}
          </div>
        </div>

      </div>

      {/* CORE OUTLET VIEWPORTS - Beautiful spacing, fluid width scaling */}
      <main className="w-full px-4 md:px-8 lg:px-12 py-6 min-h-[calc(100vh-160px)] animate-fade-in relative z-10 select-text">
        <Outlet />
      </main>

      {/* FLOATING ACTION BUTTON (SMILEY FAB) */}
      <style>{`
        @keyframes idle-pulse {
          0%, 100% { transform: scale(1); box-shadow: var(--shadow-float); }
          50% { transform: scale(1.04); box-shadow: 0 8px 32px rgba(196, 120, 158, 0.6); }
        }
        .animate-idle-pulse {
          animation: idle-pulse 3s infinite ease-in-out;
        }
      `}</style>
      <button
        id="btn-floating-ai-smile"
        onClick={() => {
          setIsAiOpen(!isAiOpen);
        }}
        className="fixed bottom-[24px] right-[24px] z-50 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95 border-none p-0 animate-idle-pulse"
        style={{
          background: 'linear-gradient(135deg, var(--accent) 0%, #E8A0B4 100%)',
          width: '64px',
          height: '64px',
          boxShadow: 'var(--shadow-float)'
        }}
        title="Nivarra Companion"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
      </button>

      {/* COMPANION INTERACTIVE OVERLAY */}
      {isAiOpen && (
        <div 
          className="fixed inset-0 xs:inset-auto xs:bottom-[96px] xs:right-[24px] w-full xs:w-[380px] h-full xs:h-[560px] bg-nivarra-surface rounded-none xs:rounded-[24px] shadow-2xl border-0 xs:border border-nivarra-border flex flex-col justify-between overflow-hidden z-40 animate-slide-in"
        >
          {/* Header */}
          <div className="h-16 shrink-0 border-b border-nivarra-border bg-nivarra-surface px-5 flex justify-between items-center z-10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-nivarra-rose/10 text-nivarra-rose flex items-center justify-center shrink-0">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                  <line x1="9" y1="9" x2="9.01" y2="9" />
                  <line x1="15" y1="9" x2="15.01" y2="9" />
                </svg>
              </div>
              <div>
                <h4 className="text-[14px] font-bold text-nivarra-text-primary tracking-tight leading-none text-left">Nivarra Companion</h4>
                <p className="text-[10px] text-nivarra-text-secondary mt-1 font-normal text-left">Private Wellness Companion</p>
              </div>
            </div>
            <button 
              onClick={() => setIsAiOpen(false)} 
              className="text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-nivarra-surface-raised p-1.5 rounded-lg cursor-pointer bg-transparent border-none transition-colors"
              title="Close chat guide"
            >
              <X size={18} />
            </button>
          </div>

          {/* Central Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-nivarra-surface-raised flex flex-col justify-start">
            
            {chatHistory.map((m, idx) => (
              <div 
                key={idx} 
                className={`p-3 max-w-[85%] rounded-[16px] text-xs leading-relaxed font-normal text-left shadow-xs ${
                  m.role === 'user' 
                    ? 'bg-nivarra-surface-raised border border-nivarra-border text-nivarra-text-primary ml-auto rounded-tr-none' 
                    : 'bg-nivarra-surface border border-nivarra-border text-nivarra-text-primary mr-auto rounded-tl-none'
                }`}
                style={{ padding: '12px', borderRadius: '16px' }}
              >
                {m.content}
              </div>
            ))}

            {/* Empty state & Watermark with helper tiles */}
            {chatHistory.length <= 1 && (
              <div className="flex flex-col items-center justify-center py-6 text-center space-y-5 flex-1 select-none">
                {/* Big Smiley watermark */}
                <div className="text-nivarra-border transition-colors">
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-35">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                    <line x1="9" y1="9" x2="9.01" y2="9" />
                    <line x1="15" y1="9" x2="15.01" y2="9" />
                  </svg>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-nivarra-text-secondary">How can Nivarra assist you today?</p>
                  <p className="text-[10px] text-nivarra-text-muted">Private, offline-persistent hormonal guidance dashboard.</p>
                </div>
                
                {/* Action tiles */}
                <div className="grid grid-cols-1 gap-2 w-full max-w-xs pt-1">
                  {[
                    { id: 'remedies', label: 'Cooling Remedies', prompt: 'What traditional ayurvedic and raw medical remedies can provide immediate body cooling?' },
                    { id: 'evening', label: 'Evening Flashes', prompt: 'I experience intense evening sweat flashes that wake me up. What can I do?' },
                    { id: 'joint', label: 'Joint Comfort Practice', prompt: 'What daily physical practice or herb combination relieves knee and morning hand stiffness?' }
                  ].map(tile => (
                    <button
                      key={tile.id}
                      onClick={() => handleSendAiMessage(tile.prompt)}
                      className="w-full text-left bg-nivarra-surface hover:bg-nivarra-surface-raised border border-nivarra-border transition-all cursor-pointer shadow-xs text-xs block"
                      style={{ padding: '12px', borderRadius: '12px' }}
                    >
                      <span className="font-bold text-nivarra-rose block text-[9px] uppercase tracking-wider mb-0.5">TAP TO SUGGEST</span>
                      <span className="text-nivarra-text-primary text-[11px] font-bold block">{tile.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isAiLoading && (
              <div className="p-3 bg-nivarra-surface border border-nivarra-border text-nivarra-text-secondary mr-auto rounded-2xl rounded-tl-none shadow-xs text-xs flex items-center gap-1.5">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-nivarra-rose animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-nivarra-rose animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-nivarra-rose animate-bounce [animation-delay:0.4s]" />
                </div>
                <span>Finding comfort tips...</span>
              </div>
            )}
          </div>

          {/* Attached image preview */}
          {attachedImage && (
            <div className="px-4 py-2 border-t border-nivarra-border bg-nivarra-surface flex items-center gap-2">
              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-nivarra-border">
                <img src={attachedImage} alt="Attachment preview" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setAttachedImage(null)}
                  className="absolute top-0 right-0 bg-black/60 hover:bg-black/80 text-white rounded-bl p-0.5 border-none cursor-pointer"
                  title="Remove image"
                >
                  <X size={10} />
                </button>
              </div>
              <span className="text-[10px] text-nivarra-text-secondary font-medium">Image attached</span>
            </div>
          )}

          {/* Recording active banner */}
          {isRecording && (
            <div className="px-4 py-2 border-t border-nivarra-border bg-rose-500/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-xs font-bold text-red-500 font-mono">REC {Math.floor(recordSeconds / 60)}:{(recordSeconds % 60).toString().padStart(2, '0')}</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setIsRecording(false);
                    setRecordSeconds(0);
                  }}
                  className="text-[10px] text-nivarra-text-secondary hover:text-nivarra-text-primary px-2 py-1 rounded bg-nivarra-surface-raised cursor-pointer border-none"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    setIsRecording(false);
                    const promptText = `Recorded private voice log (${recordSeconds}s duration)`;
                    handleSendAiMessage(promptText);
                    setRecordSeconds(0);
                  }}
                  className="text-[10px] bg-nivarra-rose text-white px-2 py-1 rounded cursor-pointer border-none"
                >
                  Attach Audio
                </button>
              </div>
            </div>
          )}

          {/* Bottom input toolbar section */}
          <div className="p-3.5 border-t border-nivarra-border bg-nivarra-surface flex items-center gap-2 shrink-0 z-10">
            <input 
              type="file"
              id="chat-image-uploader"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => {
                    setAttachedImage(reader.result as string);
                  };
                  reader.readAsDataURL(file);
                }
              }}
            />
            {/* Image Attachment Button */}
            <button 
              type="button"
              onClick={() => document.getElementById('chat-image-uploader')?.click()}
              className="w-10 h-10 text-nivarra-text-secondary hover:text-nivarra-text-primary flex items-center justify-center cursor-pointer hover:bg-neutral-100 dark:hover:bg-white/5 bg-transparent border-none rounded-xl shrink-0"
              title="Attach image"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </button>

            {/* Voice record mic button */}
            <button 
              type="button"
              onClick={() => {
                if (isRecording) {
                  setIsRecording(false);
                  setRecordSeconds(0);
                } else {
                  setIsRecording(true);
                  setRecordSeconds(0);
                }
              }}
              className={`w-10 h-10 flex items-center justify-center cursor-pointer transition-colors shrink-0 border-none rounded-xl ${
                isRecording 
                  ? 'bg-rose-500/10 text-red-500 animate-pulse' 
                  : 'bg-transparent text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-neutral-100 dark:hover:bg-white/5'
              }`}
              title="Record voice note"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </button>

            <div className="flex-1 relative">
              <input 
                type="text" 
                value={aiInputMessage}
                onChange={(e) => setAiInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    handleSendAiMessage();
                  }
                }}
                disabled={isRecording}
                placeholder={isRecording ? "Listening state..." : "Type comfortable prompt..."}
                className="w-full bg-nivarra-surface-raised border border-nivarra-border px-4 py-2.5 rounded-xl text-xs text-nivarra-text-primary placeholder:text-nivarra-text-muted focus:outline-none transition-all disabled:opacity-50"
                style={{ height: '40px', borderRadius: '12px' }}
              />
            </div>

            <button 
              onClick={() => handleSendAiMessage()}
              disabled={!aiInputMessage.trim() && !attachedImage}
              className="w-10 h-10 rounded-xl bg-nivarra-rose text-white flex items-center justify-center shadow-md cursor-pointer hover:bg-nivarra-rose/90 transition-opacity border-none disabled:opacity-40 shrink-0"
            >
              <ArrowRight size={18} weight="bold" />
            </button>
          </div>

          {/* Advice disclaimer badge */}
          <div className="bg-nivarra-base text-center py-1.5 text-[8px] uppercase tracking-widest text-nivarra-text-muted font-bold block shrink-0 border-t border-nivarra-border">
            Support Advice &bull; Not doctor diagnosis
          </div>

        </div>
      )}

      {/* SECURE HELPLINE DIALOG (ASSISTANCE & SUPPORT) */}
      {showHelpline && (
        <div 
          onClick={() => {
            setShowHelpline(false);
            setSupportStep('options');
          }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-4 backdrop-blur-md"
          style={{ backgroundColor: darkMode ? 'rgba(15, 13, 20, 0.75)' : 'rgba(26, 21, 35, 0.5)' }}
        >
          {/* Custom dot-pulse CSS animations */}
          <style>{`
            @keyframes dot-pulse {
              0%, 100% { transform: scale(1); opacity: 1; }
              50% { transform: scale(1.3); opacity: 0.8; }
            }
            .animate-dot-pulse {
              animation: dot-pulse 1.5s infinite ease-in-out;
            }
          `}</style>

          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-[#1A1723] rounded-[28px] p-8 max-w-full md:max-w-[420px] w-full relative"
            style={{
              backgroundColor: 'var(--surface)',
              color: 'var(--text-primary)',
              boxShadow: darkMode ? '0 8px 40px rgba(0, 0, 0, 0.4)' : 'var(--nivarra-shadow-modal)'
            }}
          >
            
            {/* Close Button */}
            <button 
              onClick={() => {
                setShowHelpline(false);
                setSupportStep('options');
              }}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F4F2FB] dark:bg-[#231F2E] text-[#6B6578] dark:text-[#ADA8B6] border border-[#EAE7F0] dark:border-white/10 focus:outline-none hover:opacity-90 transition-colors flex items-center justify-center cursor-pointer"
              title="Close support helpline"
            >
              <X size={16} />
            </button>

            {/* OPTIONS VIEW */}
            {supportStep === 'options' && (
              <div className="space-y-6">
                
                {/* Header */}
                <div className="text-center">
                  <div className="w-[72px] h-[72px] rounded-full bg-[radial-gradient(circle,_rgba(232,169,74,0.2)_0%,_transparent_70%)] flex items-center justify-center mx-auto mb-4">
                    <Phone size={32} weight="fill" className="text-[#E8A94A]" />
                  </div>
                  <h3 className="text-[22px] font-bold font-sans text-nivarra-text-primary text-center">Support Helpline</h3>
                  <p className="text-sm font-normal font-sans text-nivarra-text-secondary leading-[1.6] text-center max-w-[280px] mx-auto mt-2">
                    We are here for you. Choose how you would like to connect right now.
                  </p>
                </div>

                {/* Vertical Stack of Cards */}
                <div className="flex flex-col gap-3">
                  
                  {/* Card 1: Nivarra Chat Companion */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    onClick={() => setSupportStep('chat_confirm')}
                    className="w-full text-left p-[18px_20px] h-[88px] rounded-2xl bg-[#C4789E]/[0.06] dark:bg-[#C4789E]/[0.12] border-[1.5px] border-[#C4789E]/25 dark:border-[#C4789E]/30 hover:bg-[#C4789E]/[0.12] dark:hover:bg-[#C4789E]/[0.18] hover:border-[#C4789E]/40 dark:hover:border-[#C4789E]/50 transition-all duration-150 ease-in-out flex items-center gap-3.5 cursor-pointer outline-none"
                  >
                    <div className="w-[52px] h-[52px] rounded-full bg-nivarra-rose/15 text-nivarra-rose flex items-center justify-center shrink-0">
                      <SmileyWink size={24} weight="bold" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[15px] font-semibold text-nivarra-text-primary block font-sans truncate">Nivarra Chat Companion</span>
                      <span className="text-xs text-nivarra-text-secondary font-normal font-sans leading-relaxed block mt-0.5 truncate">Get wellness tips and cooling suggestions instantly</span>
                    </div>
                  </motion.button>

                  {/* Card 2: Help Guides and Articles */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    onClick={() => setSupportStep('center_confirm')}
                    className="w-full text-left p-[18px_20px] h-[88px] rounded-2xl bg-[#5BAF97]/[0.06] dark:bg-[#5BAF97]/[0.12] border-[1.5px] border-[#5BAF97]/25 dark:border-[#5BAF97]/30 hover:bg-[#5BAF97]/[0.12] dark:hover:bg-[#5BAF97]/[0.15] hover:border-[#5BAF97]/40 dark:hover:border-[#5BAF97]/50 transition-all duration-150 ease-in-out flex items-center gap-3.5 cursor-pointer outline-none"
                  >
                    <div className="w-[52px] h-[52px] rounded-full bg-[#5BAF97]/15 text-[#5BAF97] flex items-center justify-center shrink-0">
                      <BookOpen size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[15px] font-semibold text-nivarra-text-primary block font-sans truncate">Help Guides and Articles</span>
                      <span className="text-xs text-nivarra-text-secondary font-normal font-sans leading-relaxed block mt-0.5 truncate">Read articles, natural remedies, and lifestyle tips</span>
                    </div>
                  </motion.button>

                  {/* Card 3: Speak with a Specialist */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    onClick={() => setSupportStep('emergency_confirm')}
                    className="w-full text-left p-[18px_20px] h-[88px] rounded-2xl bg-gradient-to-br from-[#C4789E]/[0.06] to-[#E8A0B4]/[0.06] dark:from-[#C4789E]/[0.12] dark:to-[#E8A0B4]/[0.12] border-[1.5px] border-[#C4789E]/30 dark:border-[#C4789E]/40 hover:from-[#C4789E]/[0.10] hover:to-[#E8A0B4]/[0.10] dark:hover:from-[#C4789E]/[0.18] dark:hover:to-[#E8A0B4]/[0.18] hover:border-[#C4789E]/50 dark:hover:border-[#C4789E]/60 relative overflow-hidden transition-all duration-150 ease-in-out flex items-center gap-3.5 cursor-pointer outline-none"
                  >
                    <div className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-[#C4789E] to-[#E8A0B4] text-white flex items-center justify-center shrink-0 shadow-sm">
                      <PhoneCall size={24} weight="fill" className="text-white" />
                    </div>
                    <div className="flex-1">
                      <span className="text-[15px] font-semibold text-nivarra-text-primary block font-sans">Speak with a Specialist</span>
                      <span className="text-xs text-nivarra-text-secondary font-normal font-sans leading-relaxed block mt-0.5 truncate">Instant support, cooling advice, and professional assistance</span>
                    </div>

                    {/* LIVE Status Badge */}
                    <div className="h-[28px] flex items-center shrink-0 bg-[#5BAF97]/15 px-2.5 rounded-full select-none gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5BAF97] shrink-0 animate-dot-pulse" />
                      <span className="text-[11px] font-semibold text-[#5BAF97] tracking-[0.06em]">LIVE</span>
                    </div>
                  </motion.button>

                  {/* Card 4: Call Your Caregiver */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    onClick={() => {
                      const cgName = localStorage.getItem('nivarra_caregiver_name') || 'Dr. Priya Sen';
                      const cgPhone = localStorage.getItem('nivarra_caregiver_phone') || '+91 98765 43210';
                      if (localStorage.getItem('nivarra_caregiver_name')) {
                        window.location.href = `tel:${cgPhone}`;
                      } else {
                        setShowHelpline(false);
                        navigate('/settings?tab=caregiver');
                      }
                    }}
                    className="w-full text-left p-[18px_20px] h-[88px] rounded-2xl bg-[#7B9DD4]/[0.06] dark:bg-[#7B9DD4]/[0.12] border-[1.5px] border-[#7B9DD4]/25 dark:border-[#7B9DD4]/30 hover:bg-[#7B9DD4]/[0.12] dark:hover:bg-[#7B9DD4]/[0.18] hover:border-[#7B9DD4]/40 dark:hover:border-[#7B9DD4]/50 transition-all duration-150 ease-in-out flex items-center gap-3.5 cursor-pointer outline-none"
                  >
                    <div className="w-[52px] h-[52px] rounded-full bg-[#7B9DD4]/15 text-[#7B9DD4] flex items-center justify-center shrink-0">
                      <UsersThree size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[15px] font-semibold text-nivarra-text-primary block font-sans truncate">Call Your Caregiver</span>
                      <span className="text-xs text-nivarra-text-secondary font-normal font-sans leading-relaxed block mt-0.5 truncate">
                        {localStorage.getItem('nivarra_caregiver_name') 
                          ? `Contact ${localStorage.getItem('nivarra_caregiver_name')} directly`
                          : 'Set up a care partner in Settings'
                        }
                      </span>
                    </div>
                  </motion.button>

                </div>

                {/* Footer line */}
                <p className="text-[12px] text-nivarra-text-muted font-normal text-center mt-4">
                  All support options are confidential and available without charge.
                </p>
              </div>
            )}

            {/* CHAT COMPANION CONFIRM STATE */}
            {supportStep === 'chat_confirm' && (
              <div className="space-y-6 text-center">
                <div className="w-14 h-14 bg-nivarra-rose/10 text-nivarra-rose rounded-full flex items-center justify-center mx-auto">
                  <Smiley size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Open Companion Chat?</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                    This opens a friendly, safe chat window with our wellness assistant on your screen.
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => {
                      setIsAiOpen(true);
                      setShowHelpline(false);
                    }}
                    className="flex-1 bg-nivarra-rose text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Open Chat Companion
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base dark:bg-nivarra-surface-raised text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            )}

            {/* HELP CENTER CONFIRM STATE */}
            {supportStep === 'center_confirm' && (
              <div className="space-y-6 text-center border-none">
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/20 text-[#5BAF97] rounded-full flex items-center justify-center mx-auto">
                  <BookOpen size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Open Guides &amp; Tips?</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                    Would you like to browse our collection of lifestyle tip files, cooling recipes, and expert-reviewed articles?
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => {
                      navigate('/education');
                      setShowHelpline(false);
                    }}
                    className="flex-1 bg-[#5BAF97] text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Open Guides
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base dark:bg-nivarra-surface-raised text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            )}

            {/* EMERGENCY CONFIRM STATE */}
            {supportStep === 'emergency_confirm' && (
              <div className="space-y-6 text-center">
                <div className="w-14 h-14 bg-amber-100 dark:bg-amber-950/30 text-amber-500 rounded-full flex items-center justify-center mx-auto">
                  <Phone size={28} weight="fill" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Call Supportive Care Team?</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                    We will help connect you with our confidential toll-free counseling line: <strong className="text-amber-500 block text-sm mt-1">1800-419-5524</strong>
                  </p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950/10 p-3 rounded-xl border border-amber-200 dark:border-amber-900/10 text-[10px] text-amber-700 dark:text-amber-400 font-semibold leading-relaxed flex items-center justify-center gap-1.5">
                  <Shield size={14} className="text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>This call is private and entirely free.</span>
                </div>
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => setSupportStep('calling')}
                    className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none shadow-xs"
                  >
                    Place Call
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base dark:bg-nivarra-surface-raised text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* CAREGIVER CONFIRM STATE */}
            {supportStep === 'caregiver_confirm' && (
              <div className="space-y-6 text-center">
                <div className="w-14 h-14 bg-[#7B9DD4]/15 text-[#7B9DD4] rounded-full flex items-center justify-center mx-auto">
                  <Users size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Send Check-in to Caregiver?</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                    This sends a safe, private update containing your recent logging history to your healthcare contact:
                    <strong className="text-[#7B9DD4] dark:text-[#7B9DD4] block font-bold text-xs mt-1">Dr. Priya Sen (priya@womenclinic.in)</strong>
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => setSupportStep('calling')}
                    className="flex-1 bg-[#C4789E] hover:bg-[#b06087] text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Send Update
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base dark:bg-nivarra-surface-raised text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* CALLING LOGICAL STATE */}
            {supportStep === 'calling' && (
              <div className="space-y-6 text-center py-4">
                <div className="relative w-16 h-16 bg-amber-500 text-white rounded-full flex items-center justify-center mx-auto animate-pulse">
                  <Phone size={32} weight="fill" className="animate-bounce" />
                  <span className="absolute inset-0 rounded-full border-4 border-amber-400 animate-ping" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-md text-nivarra-text-primary font-bold font-sans">Calling...</h3>
                  <p className="text-xs text-amber-500 font-mono tracking-widest animate-pulse font-extrabold flex justify-center items-center gap-1">
                    <Phone size={14} weight="fill" className="inline shrink-0" />
                    <span>1800-419-5524</span>
                  </p>
                  <p className="text-[10px] text-nivarra-text-secondary">Connecting your private safe line...</p>
                </div>
                <button 
                  onClick={() => setSupportStep('options')}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs font-extrabold px-6 py-2.5 rounded-xl cursor-pointer border-none transition-colors"
                >
                  End Call
                </button>
              </div>
            )}
            
          </motion.div>
        </div>
      )}
    </div>
  );
}
export { AppShell };
