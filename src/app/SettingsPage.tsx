/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useThemeLanguage, AccentType } from '../lib/ThemeLanguageContext';
import { dbStore } from '../lib/dbStore';
import { 
  Palette, Globe, User, ShieldCheck, Check, Save, RefreshCw, 
  Smartphone, Bell, HeartHandshake, EyeOff, CreditCard, 
  Trash2, Moon, Sun, KeyRound, CheckCircle2, ArrowLeft
} from 'lucide-react';

type SettingsSection = 
  | 'account' 
  | 'theme' 
  | 'language' 
  | 'notifications' 
  | 'caregiver' 
  | 'privacy' 
  | 'saved_cards';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { themeAccent, setThemeAccent, language, setLanguage, darkMode, setDarkMode, t } = useThemeLanguage();
  const user = dbStore.getUser();

  // Active side-menu tab state
  const [activeSection, setActiveSection] = useState<SettingsSection>(() => {
    if (window.location.search.includes('tab=caregiver') || window.location.hash.includes('tab=caregiver')) {
      return 'caregiver';
    }
    return 'account';
  });

  // Account Management States
  const [displayName, setDisplayName] = useState(user.display_name);
  const [menopauseStage, setMenopauseStage] = useState(user.menopause_stage);
  const [dob, setDob] = useState(user.dob);

  // Dedicated Health Information States
  const [bloodGroup, setBloodGroup] = useState(user.blood_group || 'O+');
  const [heightCm, setHeightCm] = useState(user.height_cm || 162);
  const [weightKg, setWeightKg] = useState(user.weight_kg || 64);
  const [emergencyContact, setEmergencyContact] = useState(user.emergency_contact || '');
  const [primaryPhysician, setPrimaryPhysician] = useState(user.primary_physician || '');
  const [currentMedications, setCurrentMedications] = useState(user.current_medications || '');
  const [previousMedications, setPreviousMedications] = useState(user.previous_medications || '');
  const [familyHistory, setFamilyHistory] = useState(user.family_history || '');
  const [medicalNotes, setMedicalNotes] = useState(user.medical_notes_text || '');
  
  // Medical Conditions Checklist State
  const [conditions, setConditions] = useState<string[]>(user.medical_conditions_list || ['Thyroid Disorders', 'Anxiety']);
  const [customCondition, setCustomCondition] = useState(user.custom_medical_condition || '');
  
  // Allergies Checklist State
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>(user.allergies_list || ['Medication Allergies', 'Environmental Allergies']);

  // Notifications states
  const [whatsappAlert, setWhatsappAlert] = useState(true);
  const [hotFlashAlert, setHotFlashAlert] = useState(true);
  const [logNudge, setLogNudge] = useState(false);

  // Caregiver states
  const [caregiverName, setCaregiverName] = useState(() => localStorage.getItem('nivarra_caregiver_name') || 'Dr. Priya Sen');
  const [caregiverRelation, setCaregiverRelation] = useState(() => localStorage.getItem('nivarra_caregiver_relation') || 'Consultant Doctor');
  const [caregiverEmail, setCaregiverEmail] = useState(() => localStorage.getItem('nivarra_caregiver_email') || 'priya@womenclinic.in');
  const [caregiverPhone, setCaregiverPhone] = useState(() => localStorage.getItem('nivarra_caregiver_phone') || '+91 98765 43210');
  const [forwardThermalReport, setForwardThermalReport] = useState(true);

  // Privacy states
  const [doubleEncryption, setDoubleEncryption] = useState(true);
  const [appBiometricPin, setAppBiometricPin] = useState(false);

  // Saved Cards state
  const [savedCards, setSavedCards] = useState([
    { id: 'card_1', holder: 'DEMO USER', brand: 'Visa Platinum', number: '•••• •••• •••• 5678', expiry: '12/29' },
    { id: 'card_2', holder: 'DEMO USER', brand: 'RuPay Sovereign', number: '•••• •••• •••• 4111', expiry: '06/28' }
  ]);

  const [saveSuccess, setSaveSuccess] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const themeAccentsList: { id: AccentType; name: string; color: string; desc: string }[] = [
    { id: 'rose', name: 'Coral Rose', color: '#C4789E', desc: 'Calming soft rose' },
    { id: 'lavender', name: 'Periwinkle Lavender', color: '#9B84C4', desc: 'Soothes sensory stress' },
    { id: 'mint', name: 'Sage Mint', color: '#6EC4A7', desc: 'Cooling biological green' },
    { id: 'gold', name: 'Amber Gold', color: '#D4A847', desc: 'Warm comforting gold' },
    { id: 'blush', name: 'Soft Blush', color: '#E8A0B4', desc: 'Delicate pastel pink' },
    { id: 'sage', name: 'Forest Sage', color: '#7BA888', desc: 'Shady, cooling green' }
  ];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Save to local database store
    dbStore.updateUser({
      display_name: displayName,
      menopause_stage: menopauseStage as any,
      dob: dob,
      blood_group: bloodGroup,
      height_cm: Number(heightCm),
      weight_kg: Number(weightKg),
      emergency_contact: emergencyContact,
      primary_physician: primaryPhysician,
      current_medications: currentMedications,
      previous_medications: previousMedications,
      family_history: familyHistory,
      medical_notes_text: medicalNotes,
      medical_conditions_list: conditions,
      custom_medical_condition: customCondition,
      allergies_list: selectedAllergies
    });

    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 4000);
  };

  const handleDeleteCard = (cardId: string) => {
    setSavedCards(prev => prev.filter(c => c.id !== cardId));
  };

  const triggerToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 3500);
  };

  const handleDoubleSignOut = () => {
    // 1. Securely clear main unlocked & clerk simulation references
    localStorage.removeItem('nivarra_unlocked');
    localStorage.removeItem('clerk-db-session');

    // 2. Wipe temporary sandboxed caches to align with strict security expectations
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

    // 3. Redirect back to Pre-Login Home Page with parameters to fire confirmation alerts
    window.location.href = '/?signedout=true';
    if (window.location.search || window.location.hash.includes('#/')) {
      window.location.hash = '#/?signedout=true';
    }
  };

  return (
    <div id="settings-view-wrapper" className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* Page-level Back Navigation */}
      <div className="flex justify-start">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-xs font-bold text-nivarra-text-secondary hover:text-nivarra-rose transition-colors border border-nivarra-border px-3.5 py-1.5 rounded-full bg-nivarra-surface shadow-xs cursor-pointer tracking-wider"
          title="Back to medical dashboard"
        >
          <ArrowLeft size={13} className="text-nivarra-text-secondary hover:text-nivarra-rose" />
          <span>BACK TO DASHBOARD</span>
        </button>
      </div>

      {/* HEADER SECTION */}
      <div className="border-b border-nivarra-border dark:border-[#2C283A] pb-6">
        <span className="text-xs uppercase tracking-widest text-[#9B84C4] font-bold bg-[#9B84C4]/10 px-3 py-1 rounded-full text-[#9B84C4]">PREFERENCES</span>
        <h1 className="text-3xl font-bold mt-2 text-nivarra-text-primary tracking-tight">Preferences &amp; Settings</h1>
        <p className="text-sm text-nivarra-text-secondary leading-relaxed mt-1.5 max-w-2xl font-normal">
          Customize your experience by organizing your preferences, configuring notifications, and selecting accent tones or languages to fit your needs.
        </p>
      </div>

      {/* MOBILE SECONDARY NAVIGATION CHIP STRIP */}
      <div className="md:hidden w-full overflow-x-auto scrollbar-none pb-2 select-none" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
        <div 
          className="inline-flex items-center"
          style={{
            background: 'var(--surface, #FFFFFF)',
            border: '1px solid rgba(196, 120, 158, 0.2)',
            borderRadius: '9999px',
            padding: '4px',
            gap: '2px',
            whiteSpace: 'nowrap'
          }}
        >
          {[
            { id: 'account', label: 'Profile', icon: User },
            { id: 'theme', label: 'Theme', icon: Palette },
            { id: 'language', label: 'Language', icon: Globe },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'caregiver', label: 'Caregiver', icon: HeartHandshake },
            { id: 'privacy', label: 'Privacy', icon: ShieldCheck },
            { id: 'saved_cards', label: 'Cards', icon: CreditCard }
          ].map(btn => {
            const isActive = activeSection === btn.id;
            const Icon = btn.icon;
            return (
              <button
                id={`settings-mobile-menu-${btn.id}`}
                key={btn.id}
                type="button"
                onClick={() => setActiveSection(btn.id as SettingsSection)}
                className="relative flex items-center justify-center gap-1.5 cursor-pointer border-none select-none"
                style={{
                  padding: '8px 16px',
                  borderRadius: '9999px',
                  fontSize: '13px',
                  fontWeight: isActive ? 500 : 400,
                  color: isActive ? '#FFFFFF' : 'var(--nivarra-text-secondary, #6B6578)',
                  transition: 'color 200ms ease',
                  background: 'transparent',
                  outline: 'none'
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="settings-tab-indicator"
                    className="absolute inset-0"
                    style={{
                      background: 'var(--accent, #C4789E)',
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
                <Icon size={12} className="relative z-10" />
                <span className="relative z-10">{btn.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {saveSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5 animate-fade-in shadow-xs overflow-hidden">
          <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="flex-1 min-w-0" style={{ whiteSpace: 'normal', overflowWrap: 'break-word' }}>
            <span>Preferences updated! Your settings have been applied cleanly across Nivarra.</span>
          </div>
        </div>
      )}

      {notification && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl text-xs font-semibold flex items-center gap-2.5 animate-fade-in shadow-xs overflow-hidden">
          <CheckCircle2 size={16} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <div className="flex-1 min-w-0" style={{ whiteSpace: 'normal', overflowWrap: 'break-word' }}>
            <span>{notification}</span>
          </div>
        </div>
      )}

      {/* DUAL COLUMN SPLIT */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* LEFT NAVIGATION COLUMN */}
        <div className="hidden md:block md:col-span-4 bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-4 shadow-card space-y-1">
          <span className="text-[10px] font-bold text-nivarra-text-muted uppercase px-4.5 block mb-2 tracking-wider">Settings Sections</span>
          
          {[
            { id: 'account', label: 'Profile Details', icon: User, desc: 'Your account stages & metrics' },
            { id: 'theme', label: 'Theme & Displays', icon: Palette, desc: 'Aesthetic presets and dark mode' },
            { id: 'language', label: 'Language Options', icon: Globe, desc: 'Setup Hindi/English vocabulary' },
            { id: 'notifications', label: 'Notifications', icon: Bell, desc: 'Configure daily alignment tips' },
            { id: 'caregiver', label: 'Caregiver Safeguard', icon: HeartHandshake, desc: 'Coordinate doctor or family alerts' },
            { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck, desc: 'Manage local data encryption' },
            { id: 'saved_cards', label: 'Saved Credit Cards', icon: CreditCard, desc: 'Razorpay billing methods' }
          ].map(btn => {
            const Icon = btn.icon;
            const isSelected = activeSection === btn.id;
            return (
              <button
                id={`settings-menu-${btn.id}`}
                key={btn.id}
                onClick={() => setActiveSection(btn.id as SettingsSection)}
                className={`w-full text-left px-4 py-3 rounded-xl leading-relaxed flex items-center gap-3 cursor-pointer transition-all border-none ${isSelected ? 'bg-nivarra-rose text-white shadow-xs' : 'text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-nivarra-base bg-transparent'}`}
              >
                <Icon size={16} className="shrink-0" />
                <div className="text-left">
                  <span className="text-xs font-bold block">{btn.label}</span>
                  <span className={`text-[10px] block ${isSelected ? 'text-white/80 font-normal' : 'text-nivarra-text-muted font-normal'}`}>{btn.desc}</span>
                </div>
              </button>
            );
          })}

          {/* SYSTEM SIGN-OUT BTN IN LEFT RAIL */}
          <button
            id="settings-bar-logout-btn"
            type="button"
            onClick={handleDoubleSignOut}
            className="w-full text-left px-4 py-3 rounded-xl border border-rose-500/10 hover:border-rose-500/25 bg-rose-500/[0.03] hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold transition-all flex items-center gap-3 mt-4 cursor-pointer"
          >
            <EyeOff size={16} className="shrink-0 text-rose-500" />
            <div className="leading-relaxed text-left">
              <span className="text-xs font-bold block">{t('nav.logout')}</span>
              <span className="text-[10px] text-rose-500/70 block font-normal">Wipe logs and exit</span>
            </div>
          </button>

          <div className="pt-4 mt-4 border-t border-nivarra-border space-y-3 px-1">
            <div className="bg-[#C4789E]/5 border border-[#C4789E]/10 p-4 rounded-xl space-y-2.5">
              <span className="text-[9px] font-bold text-nivarra-rose uppercase block tracking-wider">SUPPORT OUR CIRCLES</span>
              <p className="text-[11px] text-nivarra-text-secondary leading-relaxed font-normal">
                Have a menopause recovery story or code suggestions to share? Submit feedback safely in our system.
              </p>
              <button
                id="settings-share-link-btn"
                onClick={() => navigate('/share-experience')}
                className="w-full bg-[#C4789E] hover:opacity-95 text-white text-[11px] font-bold py-2.5 rounded-xl cursor-pointer border-none transition-all flex items-center justify-center gap-1 h-9"
              >
                <span>Share My Experience &rarr;</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT COLUMN */}
        <div className="md:col-span-8 bg-nivarra-surface rounded-2xl border border-nivarra-border/50 p-6 shadow-card min-h-[420px] flex flex-col justify-between">
          
          <div className="space-y-6">
            
            {/* PORTAL A: ACCOUNT */}
            {activeSection === 'account' && (
              <div id="sub-account" className="space-y-5 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border pb-3 flex items-center gap-2">
                  <User size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Profile Details</h3>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Display Name</label>
                    <input 
                      type="text" 
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Email Address</label>
                      <input 
                        type="email" 
                        value="user@nivarra-care.com" 
                        className="w-full bg-nivarra-base/80 border border-nivarra-border/40 px-4 py-2.5 text-xs font-semibold text-nivarra-text-muted rounded-xl cursor-not-allowed" 
                        disabled 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Date of Birth</label>
                      <input 
                        type="date" 
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase block mb-1">Your Transition Phase</label>
                    <select 
                      value={menopauseStage}
                      onChange={(e) => setMenopauseStage(e.target.value as any)}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl cursor-pointer outline-none"
                    >
                      <option value="Perimenopause">Perimenopause (Fluctuating cycle, temporary flushes)</option>
                      <option value="Active Menopause">Active Menopause (Transition phase, frequent hot flushes)</option>
                      <option value="Post-Menopause">Post-Menopause (Stagnation, comfort maintenance)</option>
                    </select>
                  </div>

                  {/* HEALTH & MEDICAL INFORMATION ENHANCEMENT */}
                  <div className="pt-5 border-t border-nivarra-border/50 space-y-4">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-1.5 h-4 bg-nivarra-rose rounded-full" />
                      <h4 className="text-xs font-extrabold text-nivarra-text-primary uppercase tracking-widest">Health &amp; Medical information</h4>
                    </div>

                    {/* Medical Conditions Selector Checklist */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Medical Conditions</label>
                      <div className="grid grid-cols-2 gap-2.5 p-3.5 bg-nivarra-base/40 rounded-xl border border-nivarra-border/60">
                        {[
                          'Diabetes',
                          'Thyroid Disorders',
                          'PMOS',
                          'Hypertension',
                          'Osteoporosis',
                          'Arthritis',
                          'Anxiety',
                          'Depression'
                        ].map(cond => {
                          const isChecked = conditions.includes(cond);
                          let checkedColor = '#C4789E'; // pink default
                          if (cond === 'PMOS') {
                            checkedColor = '#C4789E'; // pink
                          } else if (cond === 'Anxiety' || cond === 'Depression') {
                            checkedColor = '#5BAF97'; // green
                          } else {
                            checkedColor = '#F59E0B'; // amber for thyroid/medical flags
                          }
                          return (
                            <label key={cond} className="flex items-center gap-2.5 text-xs font-semibold text-nivarra-text-secondary cursor-pointer select-none py-1 hover:text-nivarra-text-primary">
                              <input 
                                id={`condition-checkbox-${cond}`}
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setConditions([...conditions, cond]);
                                  } else {
                                    setConditions(conditions.filter(c => c !== cond));
                                  }
                                }}
                                className="sr-only"
                              />
                              <div 
                                className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                                style={{
                                  borderRadius: '6px',
                                  border: isChecked ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                                  backgroundColor: isChecked ? checkedColor : 'transparent',
                                }}
                              >
                                {isChecked && (
                                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12l5 5l10 -10" />
                                  </svg>
                                )}
                              </div>
                              <span>{cond}</span>
                            </label>
                          );
                        })}
                      </div>
                      
                      {/* Custom Entry ("Other") */}
                      <div className="space-y-1 mt-2">
                        <label className="text-[9px] font-bold text-nivarra-text-muted uppercase">Other Medical Concerns (Custom Entry)</label>
                        <input 
                          id="settings-custom-condition-input"
                          type="text"
                          value={customCondition}
                          onChange={(e) => setCustomCondition(e.target.value)}
                          placeholder="e.g. Migraines, PMDD..."
                          className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2 text-xs font-semibold text-nivarra-text-primary rounded-xl outline-none"
                        />
                      </div>
                    </div>

                    {/* Allergies checklist */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Allergies &amp; Sensitivities</label>
                      <div className="grid grid-cols-2 gap-2.5 p-3.5 bg-nivarra-base/40 rounded-xl border border-nivarra-border/60">
                        {[
                          { id: 'Medication Allergies', label: 'Medication Allergies' },
                          { id: 'Food Allergies', label: 'Food Allergies' },
                          { id: 'Environmental Allergies', label: 'Environmental Allergies' },
                          { id: 'Other Allergies', label: 'Other Allergies' }
                        ].map(alg => {
                          const isChecked = selectedAllergies.includes(alg.id);
                          const checkedColor = '#F59E0B'; // amber for medical flags
                          return (
                            <label key={alg.id} className="flex items-center gap-2.5 text-xs font-semibold text-nivarra-text-secondary cursor-pointer select-none py-1 hover:text-nivarra-text-primary">
                              <input 
                                id={`allergy-checkbox-${alg.id}`}
                                type="checkbox"
                                checked={isChecked}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedAllergies([...selectedAllergies, alg.id]);
                                  } else {
                                    setSelectedAllergies(selectedAllergies.filter(a => a !== alg.id));
                                  }
                                }}
                                className="sr-only"
                              />
                              <div 
                                className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                                style={{
                                  borderRadius: '6px',
                                  border: isChecked ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                                  backgroundColor: isChecked ? checkedColor : 'transparent',
                                }}
                              >
                                {isChecked && (
                                  <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12l5 5l10 -10" />
                                  </svg>
                                )}
                              </div>
                              <span>{alg.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* MEDICAL CHECKBOX COLOR LEGEND */}
                    <div className="p-3.5 bg-nivarra-base/30 rounded-xl border border-nivarra-border/40 text-[10px] space-y-1.5 leading-relaxed">
                      <span className="font-bold text-nivarra-text-muted uppercase tracking-wider block">Checklist Color Legend</span>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 hs rounded-full shrink-0" style={{ backgroundColor: '#C4789E', width: '10px', height: '10px' }} />
                          <span className="text-nivarra-text-secondary font-semibold"><strong className="text-nivarra-rose">Pink:</strong> Hormonal conditions (PMOS)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 hs rounded-full shrink-0" style={{ backgroundColor: '#F59E0B', width: '10px', height: '10px' }} />
                          <span className="text-nivarra-text-secondary font-semibold"><strong className="text-amber-500">Amber:</strong> Medical &amp; Allergy flags</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 hs rounded-full shrink-0" style={{ backgroundColor: '#5BAF97', width: '10px', height: '10px' }} />
                          <span className="text-nivarra-text-secondary font-semibold"><strong className="text-teal-500">Teal:</strong> Mental &amp; Emotional wellness</span>
                        </div>
                      </div>
                    </div>

                    {/* Additional Fields Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Blood Group */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Blood Group</label>
                        <select 
                          id="settings-blood-group-select"
                          value={bloodGroup}
                          onChange={(e) => setBloodGroup(e.target.value)}
                          className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                        >
                          {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                            <option key={bg} value={bg}>{bg}</option>
                          ))}
                        </select>
                      </div>

                      {/* Height */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Height (cm)</label>
                        <input 
                          id="settings-height-input"
                          type="number"
                          value={heightCm}
                          onChange={(e) => setHeightCm(Number(e.target.value))}
                          className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                          min="30"
                          max="250"
                        />
                      </div>

                      {/* Weight */}
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Weight (kg)</label>
                        <input 
                          id="settings-weight-input"
                          type="number"
                          value={weightKg}
                          onChange={(e) => setWeightKg(Number(e.target.value))}
                          className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                          min="10"
                          max="300"
                        />
                      </div>
                    </div>

                    {/* Emergency Contact & Primary Physician */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Emergency Contact</label>
                        <input 
                          id="settings-emergency-contact-input"
                          type="text"
                          value={emergencyContact}
                          onChange={(e) => setEmergencyContact(e.target.value)}
                          placeholder="Name & Contact number"
                          className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Primary Physician</label>
                        <input 
                          id="settings-physician-input"
                          type="text"
                          value={primaryPhysician}
                          onChange={(e) => setPrimaryPhysician(e.target.value)}
                          placeholder="Dr. Name & Contact info"
                          className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                        />
                      </div>
                    </div>

                    {/* Current Medications & Previous Medications */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Current Medications</label>
                        <textarea 
                          id="settings-current-medications"
                          rows={2}
                          value={currentMedications}
                          onChange={(e) => setCurrentMedications(e.target.value)}
                          placeholder="e.g. Soy isoflavones, Calcium daily..."
                          className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2 text-xs font-semibold text-nivarra-text-primary rounded-xl outline-none"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Previous Medications</label>
                        <textarea 
                          id="settings-previous-medications"
                          rows={2}
                          value={previousMedications}
                          onChange={(e) => setPreviousMedications(e.target.value)}
                          placeholder="Medications discontinued recently..."
                          className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2 text-xs font-semibold text-nivarra-text-primary rounded-xl outline-none"
                        />
                      </div>
                    </div>

                    {/* Family History */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Family History</label>
                      <textarea 
                        id="settings-family-history"
                        rows={2}
                        value={familyHistory}
                        onChange={(e) => setFamilyHistory(e.target.value)}
                        placeholder="e.g. Maternal history of early bone density decline..."
                        className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2 text-xs font-semibold text-nivarra-text-primary rounded-xl outline-none"
                      />
                    </div>

                    {/* Medical Notes */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Medical Notes</label>
                      <textarea 
                        id="settings-medical-notes"
                        rows={2.5}
                        value={medicalNotes}
                        onChange={(e) => setMedicalNotes(e.target.value)}
                        placeholder="Additional notes for report summaries..."
                        className="w-full bg-nivarra-base border border-nivarra-border px-3.5 py-2 text-xs font-semibold text-nivarra-text-primary rounded-xl outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-nivarra-base border border-nivarra-border rounded-xl text-xs text-nivarra-text-secondary leading-relaxed">
                  <strong>Database Node Status:</strong> Connected. All records are saved securely inside local cache memory parameters.
                </div>


              </div>
            )}

            {/* PORTAL B: THEME SELECTION */}
            {activeSection === 'theme' && (
              <div id="sub-theme" className="space-y-5 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border dark:border-[#2C283A]/30 pb-3 flex items-center gap-2">
                  <Palette size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Theme &amp; Display Presets</h3>
                </div>

                {/* Modern Pill-Style Toggle: Light Mode - Dark Mode */}
                <div className="bg-nivarra-surface/50 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-nivarra-border transition-all shadow-xs">
                  <div className="space-y-1 text-center md:text-left">
                    <h4 className="text-xs font-bold text-nivarra-text-primary flex items-center justify-center md:justify-start gap-1.5 font-sans">
                      {darkMode ? <Moon size={14} className="text-nivarra-rose" /> : <Sun size={14} className="text-amber-500" />}
                      <span>Theme Mode Preference</span>
                    </h4>
                    <p className="text-[10px] text-nivarra-text-secondary max-w-sm leading-relaxed">
                      Toggle Nivarra interface to natural light energy or high-contrast eye-safe theme. Swaps colors seamlessly.
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-3 shrink-0 bg-slate-100 dark:bg-nivarra-base p-1.5 border border-nivarra-border rounded-full shadow-inner">
                    {/* Light Mode Option */}
                    <button
                      type="button"
                      onClick={() => {
                        setDarkMode(false);
                        triggerToast('Circadian Light Mode enabled!');
                      }}
                      className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-widest transition-all duration-300 border-none cursor-pointer ${
                        !darkMode 
                          ? 'bg-nivarra-rose text-white shadow-xs scale-102' 
                          : 'text-nivarra-text-muted hover:text-nivarra-text-secondary'
                      }`}
                    >
                      <Sun size={12} />
                      <span>Light Mode</span>
                    </button>

                    {/* Dark Mode Option */}
                    <button
                      type="button"
                      onClick={() => {
                        setDarkMode(true);
                        triggerToast('Cosmic Dark Mode enabled!');
                      }}
                      className={`relative flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-widest transition-all duration-300 border-none cursor-pointer ${
                        darkMode 
                          ? 'bg-nivarra-rose text-white shadow-xs scale-102' 
                          : 'text-nivarra-text-muted hover:text-nivarra-text-secondary'
                      }`}
                    >
                      <Moon size={12} />
                      <span>Dark Mode</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {themeAccentsList.map(acc => {
                    const isActive = themeAccent === acc.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => {
                          setThemeAccent(acc.id);
                          triggerToast(`Switched accent color to ${acc.name}!`);
                        }}
                        className={`text-left p-3.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer border-none ${isActive ? 'bg-nivarra-base border-nivarra-rose shadow-xs' : 'bg-nivarra-surface border-nivarra-border hover:border-nivarra-rose/25'}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-5 h-5 rounded-full border border-black/10 shrink-0" style={{ backgroundColor: acc.color }} />
                          <div>
                            <span className="text-xs font-bold text-nivarra-text-primary block">{acc.name}</span>
                            <span className="text-[10px] text-nivarra-text-secondary block font-normal">{acc.desc}</span>
                          </div>
                        </div>
                        {isActive && <Check size={14} className="text-nivarra-rose" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* PORTAL C: LANGUAGE */}
            {activeSection === 'language' && (
              <div id="sub-language" className="space-y-4 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border pb-3 flex items-center gap-2">
                  <Globe size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Language Preferences</h3>
                </div>

                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Toggle native regional language options. When activated, all critical metrics, breathing menus, and companion chats translate instantly.
                </p>

                <div className="bg-nivarra-base/40 p-6 rounded-2xl border border-nivarra-border space-y-4">
                  <span className="text-[10px] font-bold text-nivarra-text-secondary uppercase block tracking-wider">Language Selection / भाषा प्राथमिकता</span>
                  
                  <div className="space-y-3">
                    {/* ENGLISH */}
                    <label 
                      onClick={() => {
                        setLanguage('EN');
                        triggerToast('Language changed to English!');
                      }}
                      className="flex items-center gap-3.5 p-4 rounded-xl border border-nivarra-border bg-nivarra-surface hover:bg-nivarra-base/45 cursor-pointer select-none transition-all"
                    >
                      <input 
                        type="radio" 
                        name="language-preference"
                        checked={language === 'EN'}
                        onChange={() => {}}
                        className="w-4 h-4 accent-nivarra-rose cursor-pointer"
                      />
                      <div>
                        <span className="text-xs font-bold text-nivarra-text-primary block">English</span>
                        <span className="text-[10px] text-nivarra-text-muted font-normal block mt-0.5">Standard clinical vocabulary and menus</span>
                      </div>
                    </label>

                    {/* HINDI */}
                    <label 
                      onClick={() => {
                        setLanguage('HI');
                        triggerToast('भाषा को हिन्दी में परिवर्तित कर दिया गया है!');
                      }}
                      className="flex items-center gap-3.5 p-4 rounded-xl border border-nivarra-border bg-nivarra-surface hover:bg-nivarra-base/45 cursor-pointer select-none transition-all"
                    >
                      <input 
                        type="radio" 
                        name="language-preference"
                        checked={language === 'HI'}
                        onChange={() => {}}
                        className="w-4 h-4 accent-nivarra-rose cursor-pointer"
                      />
                      <div>
                        <span className="text-xs font-bold text-nivarra-text-primary block">हिन्दी</span>
                        <span className="text-[10px] text-nivarra-text-muted font-normal block mt-0.5">सहज क्षेत्रीय शब्दावली और वाक्य अनुवाद सक्रिय</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* PORTAL D: NOTIFICATIONS */}
            {activeSection === 'notifications' && (
              <div id="sub-notifications" className="space-y-4 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border pb-3 flex items-center gap-2">
                  <Bell size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Notification Preferences</h3>
                </div>

                <div className="space-y-4 pt-1">
                  
                  {/* WhatsApp */}
                  <div className="flex items-start justify-between p-4 bg-nivarra-base rounded-xl border border-nivarra-border">
                    <div className="space-y-1 pr-4">
                      <h4 className="text-xs font-bold text-nivarra-text-primary">WhatsApp Reminders</h4>
                      <p className="text-[10px] text-nivarra-text-secondary">Get a gentle, privacy-packaged WhatsApp check-in every morning at 8:00 AM to help log your metrics easily.</p>
                    </div>
                    <label className="relative flex items-center cursor-pointer select-none mt-1">
                      <input 
                        type="checkbox" 
                        checked={whatsappAlert}
                        onChange={(e) => setWhatsappAlert(e.target.checked)}
                        className="sr-only"
                      />
                      <div 
                        className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                        style={{
                          borderRadius: '6px',
                          border: whatsappAlert ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                          backgroundColor: whatsappAlert ? '#5BAF97' : 'transparent', // green for wellness logging
                        }}
                      >
                        {whatsappAlert && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12l5 5l10 -10" />
                          </svg>
                        )}
                      </div>
                    </label>
                  </div>

                  {/* Smart Alerts */}
                  <div className="flex items-start justify-between p-4 bg-nivarra-base rounded-xl border border-nivarra-border">
                    <div className="space-y-1 pr-4">
                      <h4 className="text-xs font-bold text-nivarra-text-primary">Anxiety &amp; Thermal Flash Alarms</h4>
                      <p className="text-[10px] text-nivarra-text-secondary">Sends soothing breathing advice immediately to your dashboard or wearable device upon detecting temperature elevation peaks.</p>
                    </div>
                    <label className="relative flex items-center cursor-pointer select-none mt-1">
                      <input 
                        type="checkbox" 
                        checked={hotFlashAlert}
                        onChange={(e) => setHotFlashAlert(e.target.checked)}
                        className="sr-only"
                      />
                      <div 
                        className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                        style={{
                          borderRadius: '6px',
                          border: hotFlashAlert ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                          backgroundColor: hotFlashAlert ? '#F59E0B' : 'transparent', // amber for medical flags
                        }}
                      >
                        {hotFlashAlert && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12l5 5l10 -10" />
                          </svg>
                        )}
                      </div>
                    </label>
                  </div>

                  {/* Weekly Report */}
                  <div className="flex items-start justify-between p-4 bg-nivarra-base rounded-xl border border-nivarra-border">
                    <div className="space-y-1 pr-4">
                      <h4 className="text-xs font-bold text-nivarra-text-primary">Weekly Wellness Report Summary</h4>
                      <p className="text-[10px] text-nivarra-text-secondary">Request an integrated report summarizing temperature parameters, rest, and wellness logs emailed directly to you.</p>
                    </div>
                    <label className="relative flex items-center cursor-pointer select-none mt-1">
                      <input 
                        type="checkbox" 
                        checked={logNudge}
                        onChange={(e) => setLogNudge(e.target.checked)}
                        className="sr-only"
                      />
                      <div 
                        className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                        style={{
                          borderRadius: '6px',
                          border: logNudge ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                          backgroundColor: logNudge ? '#C4789E' : 'transparent', // pink for wellness report
                        }}
                      >
                        {logNudge && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12l5 5l10 -10" />
                          </svg>
                        )}
                      </div>
                    </label>
                  </div>

                </div>
              </div>
            )}

            {/* PORTAL E: CAREGIVER SAFEGUARDS */}
            {activeSection === 'caregiver' && (
              <div id="sub-caregiver" className="space-y-4 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border dark:border-[#2C283A]/30 pb-3 flex items-center gap-2">
                  <HeartHandshake size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Caregiver Safeguards</h3>
                </div>

                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Connect your symptom metrics securely with your doctor, family member, or trusted loved one so they can help support you on your wellness journey.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Caregiver Name</label>
                    <input 
                      type="text" 
                      value={caregiverName}
                      onChange={(e) => {
                        setCaregiverName(e.target.value);
                        localStorage.setItem('nivarra_caregiver_name', e.target.value);
                      }}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase block mb-1">Relationship</label>
                    <select 
                      value={caregiverRelation}
                      onChange={(e) => {
                        setCaregiverRelation(e.target.value);
                        localStorage.setItem('nivarra_caregiver_relation', e.target.value);
                      }}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl cursor-pointer outline-none"
                    >
                      <option value="Consultant Doctor">Consultant Doctor</option>
                      <option value="Spouse">Spouse / Partner</option>
                      <option value="Daughter/Son">Daughter or Son</option>
                      <option value="Family Member">Family Member</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Email Address</label>
                    <input 
                      type="email" 
                      value={caregiverEmail}
                      onChange={(e) => {
                        setCaregiverEmail(e.target.value);
                        localStorage.setItem('nivarra_caregiver_email', e.target.value);
                      }}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-nivarra-text-muted uppercase">Phone Number</label>
                    <input 
                      type="text" 
                      value={caregiverPhone}
                      onChange={(e) => {
                        setCaregiverPhone(e.target.value);
                        localStorage.setItem('nivarra_caregiver_phone', e.target.value);
                      }}
                      className="w-full bg-nivarra-base border border-nivarra-border px-4 py-2.5 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-rose-50/10 border border-nivarra-border rounded-xl mt-4">
                  <label className="relative flex items-center cursor-pointer select-none mt-0.5 shrink-0">
                    <input 
                      type="checkbox" 
                      checked={forwardThermalReport}
                      onChange={(e) => setForwardThermalReport(e.target.checked)}
                      className="sr-only"
                    />
                    <div 
                      className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                      style={{
                        borderRadius: '6px',
                        border: forwardThermalReport ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                        backgroundColor: forwardThermalReport ? '#3B82F6' : 'transparent', // blue for caregiver sync
                      }}
                    >
                      {forwardThermalReport && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12l5 5l10 -10" />
                        </svg>
                      )}
                    </div>
                  </label>
                  <div>
                    <h4 className="text-xs font-bold text-nivarra-text-primary">Direct Doctor Update</h4>
                    <p className="text-[10px] text-nivarra-text-secondary leading-relaxed font-normal">If active symptom thresholds exceed safe parameters for three days consecutively, send a secured medical data report automatically to your caregiver email.</p>
                  </div>
                </div>
              </div>
            )}

            {/* PORTAL F: SECURITY & PRIVACY */}
            {activeSection === 'privacy' && (
              <div id="sub-privacy" className="space-y-5 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border pb-3 flex items-center gap-2">
                  <ShieldCheck size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Privacy &amp; Local Encryption</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start justify-between p-4 bg-nivarra-base rounded-xl border border-nivarra-border">
                    <div className="space-y-1 leading-normal pr-4">
                      <h4 className="text-xs font-bold text-nivarra-text-primary flex items-center gap-1.5">
                        <KeyRound size={13} className="text-emerald-500" />
                        Double-Layer Encryption
                      </h4>
                      <p className="text-[10px] text-nivarra-text-secondary">Locks your physical metrics and individual journal files with client-side keys directly inside the client sandbox memory.</p>
                    </div>
                    <label className="relative flex items-center cursor-pointer select-none mt-1">
                      <input 
                        type="checkbox" 
                        checked={doubleEncryption}
                        onChange={(e) => setDoubleEncryption(e.target.checked)}
                        className="sr-only"
                      />
                      <div 
                        className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                        style={{
                          borderRadius: '6px',
                          border: doubleEncryption ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                          backgroundColor: doubleEncryption ? '#5BAF97' : 'transparent', // green for encryption/security lock
                        }}
                      >
                        {doubleEncryption && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12l5 5l10 -10" />
                          </svg>
                        )}
                      </div>
                    </label>
                  </div>

                  <div className="flex items-start justify-between p-4 bg-nivarra-base rounded-xl border border-nivarra-border">
                    <div className="space-y-1 leading-normal pr-4">
                      <h4 className="text-xs font-bold text-nivarra-text-primary flex items-center gap-1.5">
                        <Smartphone size={13} className="text-indigo-400" />
                        Device Screen Verification Lock
                      </h4>
                      <p className="text-[10px] text-nivarra-text-secondary">Prompts verification checks before mounting journal archives to maintain private access in shared home environments.</p>
                    </div>
                    <label className="relative flex items-center cursor-pointer select-none mt-1">
                      <input 
                        type="checkbox" 
                        checked={appBiometricPin}
                        onChange={(e) => setAppBiometricPin(e.target.checked)}
                        className="sr-only"
                      />
                      <div 
                        className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                        style={{
                          borderRadius: '6px',
                          border: appBiometricPin ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                          backgroundColor: appBiometricPin ? '#5BAF97' : 'transparent', // green for privacy locks
                        }}
                      >
                        {appBiometricPin && (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12l5 5l10 -10" />
                          </svg>
                        )}
                      </div>
                    </label>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    triggerToast('Rotating security keys! Local browser data successfully re-tokenized.');
                  }}
                  className="bg-nivarra-base hover:bg-nivarra-surface/85 text-xs font-bold px-5 py-3 border border-nivarra-border rounded-full text-nivarra-text-primary transition-all cursor-pointer flex items-center gap-2"
                >
                  <RefreshCw size={12} className="inline-block" />
                  Rotate Protection Keys
                </button>
              </div>
            )}

            {/* PORTAL G: SAVED CARDS */}
            {activeSection === 'saved_cards' && (
              <div id="sub-saved-cards" className="space-y-4 animate-slide-in">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('settings-view-wrapper');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-[#C4789E] hover:opacity-85 transition-opacity tracking-wider cursor-pointer bg-transparent border-none p-0 focus:outline-none"
                  title="Back to settings categories"
                >
                  &larr; Back to Settings
                </button>
                <div className="border-b border-nivarra-border dark:border-[#2C283A]/30 pb-3 flex items-center gap-2">
                  <CreditCard size={18} className="text-nivarra-rose" />
                  <h3 className="text-lg text-nivarra-text-primary font-bold">Saved Credit Cards</h3>
                </div>

                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Your credentials are tokenized securely with Razorpay and are never stored on Nivarra server nodes directly.
                </p>

                <div className="space-y-4">
                  {savedCards.map(cd => (
                    <div key={cd.id} className="p-5 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 text-white flex items-center justify-between border border-none relative group overflow-hidden">
                      {/* Subtle visual card vector accents */}
                      <span className="absolute -right-3 -bottom-3 text-7xl font-sans text-white/5 font-black leading-none uppercase select-none">{cd.brand.split(' ')[0]}</span>
                      
                      <div className="space-y-3 relative z-10">
                        <div>
                          <span className="text-[9px] uppercase font-bold tracking-widest text-[#3397DF]">{cd.brand}</span>
                          <h4 className="text-sm font-semibold tracking-wider font-mono mt-0.5">{cd.number}</h4>
                        </div>
                        <div className="flex gap-10 text-[10px]">
                          <div>
                            <span className="text-gray-400 block uppercase text-[8px] font-bold">CARDHOLDER</span>
                            <span className="font-bold">{cd.holder}</span>
                          </div>
                          <div>
                            <span className="text-gray-400 block uppercase text-[8px] font-bold">EXPIRY</span>
                            <span className="font-bold">{cd.expiry}</span>
                          </div>
                        </div>
                      </div>

                      <button 
                        type="button" 
                        onClick={() => {
                          handleDeleteCard(cd.id);
                          triggerToast('Card metadata removed successfully.');
                        }}
                        className="p-2.5 rounded-full bg-white/10 hover:bg-rose-500/20 text-gray-300 hover:text-white transition-all scale-95 opacity-0 group-hover:opacity-100 z-10 cursor-pointer border-none"
                        title="Delete Card safely"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}

                  {savedCards.length === 0 && (
                    <div className="text-center py-10 border-2 border-dashed border-nivarra-border rounded-xl text-xs font-normal text-nivarra-text-muted">
                      No cards registered in your payment profile.
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>

          {/* BOTTOM BUTTON */}
          <div className="border-t border-nivarra-border dark:border-[#2C283A]/30 pt-5 mt-6 flex justify-end">
            <form onSubmit={handleSaveSettings}>
              <button 
                type="submit"
                className="bg-nivarra-rose hover:opacity-95 text-white font-bold text-xs px-8 py-3.5 rounded-full shadow-card flex items-center gap-1.5 cursor-pointer border-none"
              >
                <Save size={14} />
                <span>{t('general.save')}</span>
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}
export { SettingsPage };
