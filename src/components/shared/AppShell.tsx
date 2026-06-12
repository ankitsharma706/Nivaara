/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  House, Sparkle, Brain, Users, ShoppingBag, Leaf, BookOpen, 
  Gear, Phone, MagnifyingGlass, Bell, ArrowCircleUp,
  Smiley, ArrowRight, CaretDown, CaretUp, X, ChatCircle
} from 'phosphor-react';
import { useThemeLanguage } from '../../lib/ThemeLanguageContext';
import { dbStore } from '../../lib/dbStore';
import OnboardingWellness from './illustrations/OnboardingWellness';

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
  
  const [searchQuery, setSearchQuery] = useState('');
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

  // AI Floating companion states
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [aiInputMessage, setAiInputMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Welcome Ms. ${user.display_name}. I am Nivarra AI. Are you experiencing an abrupt hot flash, joint stiffness, or fatigue? I'm here to offer cooling tips or recipes.`
    }
  ]);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Unified Esc (Escape) Key Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowNotifications(false);
        setShowAccountMenu(false);
        setShowHelpline(false);
        setIsAiOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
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
    const query = searchQuery.trim().toLowerCase();
    if (query.includes('recipe') || query.includes('recipe') || query.includes('cook') || query.includes('kitchen') || query.includes('fennel')) {
      navigate('/kitchen');
    } else if (query.includes('doctor') || query.includes('specialist') || query.includes('gynecologist') || query.includes('community')) {
      navigate('/community');
    } else if (query.includes('shop') || query.includes('remedy') || query.includes('store') || query.includes('shatavari')) {
      navigate('/store');
    } else if (query.includes('exercise') || query.includes('progress') || query.includes('wellness') || query.includes('challenges')) {
      navigate('/wellness');
    } else {
      navigate('/education');
    }
  };

  // Chat with Nivarra AI representation
  const handleSendAiMessage = async (msgContent?: string) => {
    const textToSend = msgContent || aiInputMessage;
    if (!textToSend.trim()) return;

    if (!msgContent) {
      setAiInputMessage('');
    }

    const nextHistory = [...chatHistory, { role: 'user', content: textToSend } as ChatMessage];
    setChatHistory(nextHistory);
    setIsAiLoading(true);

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
      setChatHistory(prev => [
        ...prev,
        { 
          role: 'assistant', 
          content: `Thank you for sharing. For "${textToSend}", we suggest a soothing Shatavari tea or practicing deep cooling breathing (left-nostril). Let me know if you would like step-by-step instructions!` 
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
        className="fixed top-0 left-0 right-0 h-[120px] pointer-events-none -z-10 bg-gradient-to-r from-[#F4A98A]/5 via-[#C9B8F5]/5 to-[#FAD0DC]/5 dark:from-[#F4A98A]/3 dark:via-[#C9B8F5]/3 dark:to-[#FAD0DC]/3 backdrop-blur-[35px]"
      />

      {/* STICKY TOP NAVIGATION AREA */}
      <div className="sticky top-0 z-30 bg-nivarra-surface/90 backdrop-blur-md border-b border-nivarra-border transition-colors">
        
        {/* MAIN HEADER ROW */}
        <header className="w-full px-4 md:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          
          {/* Brand Logo and tagline */}
          <div 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer hover:opacity-90 select-none transition-all"
          >
            <OnboardingWellness className="w-8 h-8 shrink-0" />
            <div className="flex flex-col items-start justify-center leading-none">
              <span className="font-extrabold text-sm tracking-tight text-nivarra-rose uppercase">
                NIVARRA
              </span>
              <span className="text-[8px] tracking-wider uppercase text-[#C4789E] font-bold mt-1 whitespace-nowrap">
                Care Beyond The Pause
              </span>
            </div>
          </div>

          {/* Centered Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md mx-4">
            <MagnifyingGlass 
              size={18} 
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-nivarra-text-muted" 
            />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search health tracker, recipes, shop remedies..."
              className="w-full bg-nivarra-base border border-nivarra-border text-xs rounded-full pl-9.5 pr-4 py-2 focus:ring-0 focus:border-nivarra-rose focus:bg-nivarra-surface transition-all font-normal text-nivarra-text-primary placeholder-nivarra-text-muted"
            />
          </form>

          {/* Quick Icons (Notifications and Settings) */}
          <div className="flex items-center gap-2 md:gap-3 shrink-0">
            
            {/* Compassionate Support Quick Call */}
            <button 
              onClick={() => {
                setShowHelpline(true);
                setSupportStep('options');
                setShowNotifications(false);
                setShowAccountMenu(false);
              }}
              className="p-2 bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-900/40 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-950/50 rounded-full transition-colors cursor-pointer relative"
              title="Access helpline"
            >
              <Phone size={18} weight="fill" />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            </button>

            {/* Notification bell dropdown representation */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowAccountMenu(false);
                }}
                className="p-2 text-nivarra-text-secondary hover:text-nivarra-text-primary bg-nivarra-base border border-nivarra-border rounded-full transition-colors cursor-pointer relative"
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-nivarra-rose" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-72 bg-nivarra-surface rounded-2xl shadow-xl border border-nivarra-border p-4 z-50 animate-fade-in relative">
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
                    <div className="p-2.5 hover:bg-nivarra-base rounded-xl text-xs leading-normal border border-nivarra-border">
                      <p className="font-bold text-nivarra-text-primary">🧘‍♀️ Morning Check-in</p>
                      <p className="text-[10px] text-nivarra-text-secondary mt-0.5">Let's check in on your comfort and log how your body is doing today.</p>
                    </div>
                    <div className="p-2.5 hover:bg-nivarra-base rounded-xl text-xs leading-normal border border-nivarra-border">
                      <p className="font-bold text-emerald-600 dark:text-emerald-500">🌿 New Cooling Recipe</p>
                      <p className="text-[10px] text-nivarra-text-secondary mt-0.5">A new herbal remedy recipe is ready for you in the kitchen.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* System Preferences Gear */}
            <button 
              id="header-settings-gear"
              onClick={() => navigate('/settings')}
              className="p-2 text-nivarra-text-secondary hover:text-nivarra-text-primary bg-nivarra-base border border-nivarra-border rounded-full transition-all cursor-pointer shrink-0"
              title="Preferences & settings"
            >
              <Gear size={18} />
            </button>

            {/* Account Menu Dropdown */}
            <div className="relative shrink-0">
              <button 
                id="header-account-menu-trigger"
                onClick={() => {
                  setShowAccountMenu(!showAccountMenu);
                  setShowNotifications(false);
                }}
                className="flex items-center gap-2 p-1.5 px-3 bg-nivarra-base border border-nivarra-border rounded-full hover:text-nivarra-text-primary text-nivarra-text-secondary cursor-pointer transition-colors"
                title="Account menu"
              >
                <div className="w-5 h-5 rounded-full bg-nivarra-rose text-white text-[10px] font-bold flex items-center justify-center uppercase select-none">
                  {user.display_name ? user.display_name.slice(0, 2) : 'TN'}
                </div>
                <span className="text-xs font-bold hidden sm:inline">{user.display_name || 'Ms. Tanuja'}</span>
                <CaretDown size={10} className={`transition-transform duration-200 ${showAccountMenu ? 'rotate-180' : ''}`} />
              </button>

              {showAccountMenu && (
                <div className="absolute right-0 mt-3 w-56 bg-nivarra-surface rounded-2xl shadow-xl border border-nivarra-border p-4 z-50 animate-fade-in text-left relative">
                  <div className="flex justify-between items-start mb-2.5 pb-2 border-b border-nivarra-border text-left">
                    <div className="min-w-0 pr-2">
                      <span className="text-[9px] font-bold text-nivarra-rose uppercase block tracking-wider">ACTIVE PROTOCOL</span>
                      <p className="text-xs font-bold text-nivarra-text-primary mt-0.5 truncate">{user.salutation || 'Ms.'} {user.display_name || 'Tanuja'}</p>
                      <p className="text-[10px] text-nivarra-text-secondary truncate mt-0.5">{user.email || 'Demo@gmail.com'}</p>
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

        {/* SUB-HEADER ROW: HORIZONTAL CATEGORIES BAR */}
        <div className="border-t border-nivarra-border bg-nivarra-base/50">
          <div className="w-full px-4 md:px-8 lg:px-12 py-2 flex items-center justify-start md:justify-center gap-1.5 overflow-x-auto scrollbar-none">
            {categories.map((itm) => {
              const IconComponent = itm.icon;
              return (
                <NavLink
                  key={itm.path}
                  to={itm.path}
                  className={({ isActive }) => `
                    flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer select-none
                    ${isActive 
                      ? 'bg-nivarra-rose text-white shadow-xs' 
                      : 'text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-nivarra-surface/80'
                    }
                  `}
                >
                  <IconComponent size={14} />
                  <span>{itm.name}</span>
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

      {/* FLOATING INFORMATIVE COMPANION WIDGET */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
        <button
          id="btn-floating-ai-smile"
          onClick={() => setIsAiOpen(!isAiOpen)}
          className="bg-nivarra-rose hover:opacity-95 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-all active:scale-95 border border-white/20 animate-bounce"
          title="Nivarra Companion AI"
        >
          {isAiOpen ? <X size={20} /> : <Smiley size={24} weight="bold" />}
        </button>
      </div>

      {/* COMPANION INTERACTIVE OVERLAY */}
      {isAiOpen && (
        <div className="fixed bottom-20 right-6 w-full max-w-sm h-[440px] bg-nivarra-surface rounded-2xl shadow-2xl border border-nivarra-border flex flex-col justify-between overflow-hidden z-40 animate-slide-in">
          
          {/* Header */}
          <div className="bg-nivarra-rose text-white p-3.5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center">
                <Smiley size={18} weight="fill" />
              </div>
              <div>
                <h4 className="text-xs font-bold">Nivarra AI Companion</h4>
                <p className="text-[9px] text-white/80">Supportive &amp; Private Help</p>
              </div>
            </div>
            <button onClick={() => setIsAiOpen(false)} className="text-white/80 hover:text-white cursor-pointer bg-transparent border-none">
              <X size={15} />
            </button>
          </div>

          {/* Messages Loop */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-nivarra-base/55">
            {chatHistory.map((m, idx) => (
              <div 
                key={idx} 
                className={`p-3 max-w-[85%] rounded-2xl text-xs leading-relaxed font-normal ${
                  m.role === 'user' 
                    ? 'bg-nivarra-rose text-white ml-auto rounded-tr-none shadow-xs' 
                    : 'bg-nivarra-surface border border-nivarra-border text-nivarra-text-primary mr-auto rounded-tl-none shadow-xs'
                }`}
              >
                {m.content}
              </div>
            ))}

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

          {/* Quick Suggestion Prompts */}
          <div className="p-2 border-t border-nivarra-border bg-nivarra-surface flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {[
              { id: 'hd', label: 'Soothe Hot Flash' },
              { id: 'fennel', label: 'Cooling Recipes' },
              { id: 'bones', label: 'Joint Stiffness' }
            ].map(ch => (
              <button 
                key={ch.id}
                onClick={() => {
                  if (ch.id === 'hd') handleSendAiMessage('How can I soothe an intense hot flash flush right now?');
                  if (ch.id === 'fennel') handleSendAiMessage('What culinary recipes support cooling?');
                  if (ch.id === 'bones') handleSendAiMessage('What exercises support morning skeletal stiffness?');
                }}
                className="px-2.5 py-1 rounded-full border border-nivarra-border bg-nivarra-base text-[10px] text-nivarra-text-secondary hover:border-nivarra-rose hover:text-nivarra-rose whitespace-nowrap cursor-pointer transition-all shrink-0"
              >
                {ch.label}
              </button>
            ))}
          </div>

          {/* Prompt input row */}
          <div className="p-3 border-t border-nivarra-border bg-nivarra-surface flex gap-2 shrink-0">
            <input 
              type="text" 
              value={aiInputMessage}
              onChange={(e) => setAiInputMessage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendAiMessage()}
              placeholder="Ask about symptoms, cooling recipes..."
              className="flex-1 bg-nivarra-base border border-nivarra-border px-3.5 py-1.5 rounded-full text-xs text-nivarra-text-primary outline-none"
            />
            <button 
              onClick={() => handleSendAiMessage()}
              className="w-8.5 h-8.5 rounded-full bg-nivarra-rose text-white flex items-center justify-center shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
            >
              <ArrowRight size={14} weight="bold" />
            </button>
          </div>

          <div className="bg-nivarra-base text-center py-1 text-[8px] uppercase tracking-widest text-nivarra-text-muted font-bold block shrink-0 border-t border-nivarra-border">
            Support Advice &bull; Not doctor diagnosis
          </div>

        </div>
      )}

      {/* SECURE HELPLINE DIALOG (ASSISTANCE & SUPPORT) */}
      {showHelpline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 dark:bg-black/75 backdrop-blur-md">
          <div className="bg-nivarra-surface rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-nivarra-border relative animate-slide-in">
            
            {/* Close Button */}
            <button 
              onClick={() => {
                setShowHelpline(false);
                setSupportStep('options');
              }}
              className="absolute top-4 right-4 text-nivarra-text-secondary hover:text-nivarra-text-primary p-1.5 rounded-lg hover:bg-nivarra-base transition-colors focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer border-none bg-transparent"
              title="Close support helpline"
            >
              <X size={16} />
            </button>

            {/* OPTIONS VIEW */}
            {supportStep === 'options' && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <div className="w-14 h-14 bg-amber-100 dark:bg-amber-950/30 text-amber-500 rounded-2xl flex items-center justify-center mx-auto shadow-xs">
                    <Phone size={28} weight="fill" />
                  </div>
                  <h3 className="text-xl text-nivarra-text-primary font-extrabold tracking-tight">Support Helpline</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed max-w-xs mx-auto">
                    We are here to support you. Please select an option below to get advice or speak with someone.
                  </p>
                </div>

                <div className="space-y-2.5">
                  {/* Option 1: AI Chat Companion */}
                  <button
                    onClick={() => setSupportStep('chat_confirm')}
                    className="w-full text-left p-3.5 rounded-2xl bg-nivarra-base hover:bg-nivarra-surface border border-nivarra-border transition-colors flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-nivarra-rose/10 text-nivarra-rose flex items-center justify-center shrink-0">
                      <Smiley size={18} weight="bold" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-nivarra-text-primary block">Nivarra AI Chat</span>
                      <span className="text-[10px] text-nivarra-text-secondary font-normal">Get cooling tips and wellness suggestions instantly</span>
                    </div>
                  </button>

                  {/* Option 2: Help Center */}
                  <button
                    onClick={() => setSupportStep('center_confirm')}
                    className="w-full text-left p-3.5 rounded-2xl bg-nivarra-base hover:bg-nivarra-surface border border-nivarra-border transition-colors flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                      <BookOpen size={18} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-nivarra-text-primary block">Help Guides &amp; Articles</span>
                      <span className="text-[10px] text-nivarra-text-secondary font-normal">Read friendly articles, remedies, and healthy lifestyle tips</span>
                    </div>
                  </button>

                  {/* Option 3: Emergency Helpline Contact */}
                  <button
                    onClick={() => setSupportStep('emergency_confirm')}
                    className="w-full text-left p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/20 hover:bg-amber-100/50 dark:hover:bg-amber-950/40 border border-amber-200 dark:border-amber-900/40 transition-colors flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                      <Phone size={18} weight="bold" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-nivarra-text-primary block">Speak With a Health Advisor</span>
                      <span className="text-[10px] text-nivarra-text-secondary font-normal">Call our supportive care team at any time</span>
                    </div>
                  </button>

                  {/* Option 4: Caregiver Sync */}
                  <button
                    onClick={() => setSupportStep('caregiver_confirm')}
                    className="w-full text-left p-3.5 rounded-2xl bg-nivarra-base hover:bg-nivarra-surface border border-nivarra-border transition-colors flex items-center gap-3 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                      <Users size={18} />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-nivarra-text-primary block">Call Your Caregiver</span>
                      <span className="text-[10px] text-nivarra-text-secondary font-normal">Contact Dr. Priya Sen directly</span>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* CHAT COMPANION CONFIRM STATE */}
            {supportStep === 'chat_confirm' && (
              <div className="space-y-6 text-center">
                <div className="w-14 h-14 bg-nivarra-rose/10 text-nivarra-rose rounded-xl flex items-center justify-center mx-auto">
                  <Smiley size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Open AI Companion Chat?</h3>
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
                    Open AI Chat
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            )}

            {/* HELP CENTER CONFIRM STATE */}
            {supportStep === 'center_confirm' && (
              <div className="space-y-6 text-center border-none">
                <div className="w-14 h-14 bg-emerald-100 dark:bg-emerald-950/20 text-emerald-50 rounded-xl flex items-center justify-center mx-auto">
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
                    className="flex-1 bg-emerald-500 text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Open Guides
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Go Back
                  </button>
                </div>
              </div>
            )}

            {/* EMERGENCY CONFIRM STATE */}
            {supportStep === 'emergency_confirm' && (
              <div className="space-y-6 text-center">
                <div className="w-14 h-14 bg-amber-100 dark:bg-amber-950/30 text-amber-500 rounded-xl flex items-center justify-center mx-auto">
                  <Phone size={28} weight="fill" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Call Supportive Care Team?</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                    We will help connect you with our confidential toll-free counseling line: <strong className="text-amber-500 block text-sm mt-1">1800-419-5524</strong>
                  </p>
                </div>
                <div className="bg-amber-50 dark:bg-amber-950/10 p-3 rounded-xl border border-amber-200 dark:border-amber-900/10 text-[10px] text-amber-700 dark:text-amber-400 font-semibold leading-relaxed">
                  🔒 This call is private and entirely free.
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
                    className="flex-1 bg-nivarra-base text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* CAREGIVER CONFIRM STATE */}
            {supportStep === 'caregiver_confirm' && (
              <div className="space-y-6 text-center">
                <div className="w-14 h-14 bg-indigo-100 dark:bg-indigo-950/30 text-indigo-500 rounded-xl flex items-center justify-center mx-auto">
                  <Users size={28} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Send Check-in to Caregiver?</h3>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed">
                    This sends a safe, private update containing your recent logging history to your healthcare contact:
                    <strong className="text-indigo-400 block font-bold text-xs mt-1">Dr. Priya Sen (priya@womenclinic.in)</strong>
                  </p>
                </div>
                <div className="flex gap-2.5">
                  <button 
                    onClick={() => setSupportStep('calling')}
                    className="flex-1 bg-[#9B84C4] text-white text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
                  >
                    Send Update
                  </button>
                  <button 
                    onClick={() => setSupportStep('options')}
                    className="flex-1 bg-nivarra-base text-nivarra-text-secondary text-xs font-bold py-3.5 rounded-xl cursor-pointer border-none"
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
                  <h3 className="text-md text-nivarra-text-primary font-bold">Calling...</h3>
                  <p className="text-xs text-amber-500 font-mono tracking-widest animate-pulse font-extrabold flex justify-center items-center gap-1">📞 1800-419-5524</p>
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
            
          </div>
        </div>
      )}
    </div>
  );
}
export { AppShell };
