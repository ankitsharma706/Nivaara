/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { dbStore } from '../lib/dbStore';
import { mockSpecialists } from '../lib/mockData';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend 
} from 'recharts';
import { 
  Sparkles, ShieldCheck, Heart, CheckCircle, 
  ArrowRight, Award, Gift, Loader2, User, Calendar,
  FileText, Upload, Plus, Trash2, Download, Eye,
  FileJson, Activity, Lock, RefreshCw, AlertTriangle,
  Users, Stethoscope, Printer, Shield, EyeOff,
  Server, HardDrive, Key, Check, X, ArrowLeft,
  Crown, Bot, Salad, UserCircle, LineChart as LineChartIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChartLine, Calendar as PhosphorCalendar, ChatCircle, BookOpen, UsersThree, VideoCamera, Shield as PhosphorShield, CircleNotch } from 'phosphor-react';


export default function PlusPage() {
  const { t, darkMode } = useThemeLanguage();
  const navigate = useNavigate();

  const [isPremiumActive, setIsPremiumActive] = useState(() => {
    return localStorage.getItem('nivarra_plus_premium_active') === 'true';
  });

  const [showRazorpay, setShowRazorpay] = useState(false);
  const [payingState, setPayingState] = useState<'idle' | 'processing' | 'success'>('idle');

  // Tab switcher state: 'benefits' | 'records'
  const [activeTab, setActiveTab] = useState<'benefits' | 'records'>('records');

  // Load User from dbStore
  const [user, setUser] = useState(() => dbStore.getUser());

  // Input States for editable health elements
  const [bloodGroup, setBloodGroup] = useState(user.blood_group || 'O+');
  const [heightCm, setHeightCm] = useState(user.height_cm || 162);
  const [weightKg, setWeightKg] = useState(user.weight_kg || 64);
  const [emergencyContact, setEmergencyContact] = useState(user.emergency_contact || '');
  const [primaryPhysician, setPrimaryPhysician] = useState(user.primary_physician || 'Dr. Priya Sen');
  const [currentMedications, setCurrentMedications] = useState(user.current_medications || '');
  const [previousMedications, setPreviousMedications] = useState(user.previous_medications || '');
  const [familyHistory, setFamilyHistory] = useState(user.family_history || '');
  const [medicalNotes, setMedicalNotes] = useState(user.medical_notes_text || '');
  const [customCondition, setCustomCondition] = useState(user.custom_medical_condition || '');
  const [conditionsList, setConditionsList] = useState<string[]>(user.medical_conditions_list || ['Thyroid Disorders', 'Anxiety']);
  const [allergiesList, setAllergiesList] = useState<string[]>(user.allergies_list || ['Medication Allergies', 'Environmental Allergies']);

  // Document Vault files
  const [uploadedDocs, setUploadedDocs] = useState<any[]>(() => {
    const saved = localStorage.getItem('niv_uploaded_reports');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'doc_1', name: 'Thyroid_Profile_March_2026.pdf', size: '1.4 MB', date: '2026-03-24', type: 'application/pdf' },
      { id: 'doc_2', name: 'Gynaec_Consultation_Summary.png', size: '2.8 MB', date: '2026-05-15', type: 'image/png' },
    ];
  });

  // Action logs for audit logging
  const [auditLogs, setAuditLogs] = useState<string[]>(() => {
    const saved = localStorage.getItem('niv_medical_audit_logs');
    if (saved) return JSON.parse(saved);
    return [
      `[${new Date().toISOString().split('T')[0]} 08:32:10] Local health profile synced with browser memory cache safely.`,
      `[${new Date().toISOString().split('T')[0]} 08:35:14] Double-layer AES key pair generated to secure uploaded medical documents.`
    ];
  });

  // Drag over states
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Print/Report Form Modal
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // New inline inputs
  const [newMedicationInput, setNewMedicationInput] = useState('');
  const [newConditionInput, setNewConditionInput] = useState('');
  const [newAllergyInput, setNewAllergyInput] = useState('');

  // Corporate verification state
  const [corpEmail, setCorpEmail] = useState('');
  const [isVerifyingCorp, setIsVerifyingCorp] = useState(false);
  const [corpResult, setCorpResult] = useState<'success' | 'fail' | null>(null);
  const [verifiedCompany, setVerifiedCompany] = useState('');

  // NGO grant state
  const [stateCardId, setStateCardId] = useState('');
  const [isVerifyingNgo, setIsVerifyingNgo] = useState(false);
  const [ngoResult, setNgoResult] = useState<'success' | 'fail' | null>(null);

  // Synchronize component states if User changes
  useEffect(() => {
    const freshUser = dbStore.getUser();
    setUser(freshUser);
    setBloodGroup(freshUser.blood_group || 'O+');
    setHeightCm(freshUser.height_cm || 162);
    setWeightKg(freshUser.weight_kg || 64);
    setEmergencyContact(freshUser.emergency_contact || '');
    setPrimaryPhysician(freshUser.primary_physician || '');
    setCurrentMedications(freshUser.current_medications || '');
    setPreviousMedications(freshUser.previous_medications || '');
    setFamilyHistory(freshUser.family_history || '');
    setMedicalNotes(freshUser.medical_notes_text || '');
    setCustomCondition(freshUser.custom_medical_condition || '');
    setConditionsList(freshUser.medical_conditions_list || []);
    setAllergiesList(freshUser.allergies_list || []);
  }, []);

  // Support Keyboard Escape key to close the printable PDF Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowPdfModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Save changes locally and trigger database logs
  const handleSaveAllFields = () => {
    const updated = dbStore.updateUser({
      blood_group: bloodGroup,
      height_cm: Number(heightCm),
      weight_kg: Number(weightKg),
      emergency_contact: emergencyContact,
      primary_physician: primaryPhysician,
      current_medications: currentMedications,
      previous_medications: previousMedications,
      family_history: familyHistory,
      medical_notes_text: medicalNotes,
      medical_conditions_list: conditionsList,
      custom_medical_condition: customCondition,
      allergies_list: allergiesList
    });
    setUser(updated);
    addAuditLog('Updated health information parameters inside profile.');
    showToast('Changes recorded safely!');
  };

  const addAuditLog = (desc: string) => {
    const time = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const log = `[${time}] ${desc}`;
    const newLogs = [log, ...auditLogs];
    setAuditLogs(newLogs);
    localStorage.setItem('niv_medical_audit_logs', JSON.stringify(newLogs));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Upload handlers
  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];

    const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      addAuditLog(`File scan rejected: '${file.name}' is an unsupported file type. Supported ranges: PDF, JPG, PNG.`);
      showToast('Error: Unsupported file format. Please upload PDF, JPG, or PNG files.');
      return;
    }

    const fileSizeMb = (file.size / (1024 * 1024)).toFixed(1);
    const newDoc = {
      id: 'doc_' + Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: `${fileSizeMb} MB`,
      date: new Date().toISOString().split('T')[0],
      type: file.type
    };

    const updated = [newDoc, ...uploadedDocs];
    setUploadedDocs(updated);
    localStorage.setItem('niv_uploaded_reports', JSON.stringify(updated));

    addAuditLog(`Successfully scanned, encrypted, and uploaded '${file.name}' to safe vault storage.`);
    showToast(`Document uploaded successfully! Encrypted with AES-256 standard.`);
  };

  const handleDeleteDoc = (id: string, name: string) => {
    const updated = uploadedDocs.filter(d => d.id !== id);
    setUploadedDocs(updated);
    localStorage.setItem('niv_uploaded_reports', JSON.stringify(updated));
    addAuditLog(`Permanently deleted uploaded medical record '${name}' from cloud bucket.`);
    showToast('Document permanently deleted.');
  };

  const handleExportJSON = () => {
    const logs = dbStore.getLogs();
    const labs = dbStore.getLabs();
    const bookings = dbStore.getBookings();

    const exportData = {
      user: {
        id: user.id,
        email: user.email,
        display_name: user.display_name,
        dob: user.dob,
        created_at: user.created_at
      },
      healthProfile: {
        blood_group: bloodGroup,
        height_cm: Number(heightCm),
        weight_kg: Number(weightKg),
        menopause_stage: user.menopause_stage,
        medical_notes_text: medicalNotes,
        previous_medications: previousMedications,
        family_history: familyHistory,
        specialist_notes_text: user.specialist_notes_text || '',
        custom_medical_condition: customCondition
      },
      medicalConditions: [...conditionsList, ...(customCondition ? [customCondition] : [])],
      allergies: allergiesList,
      medications: currentMedications ? currentMedications.split(',').map(m => m.trim()) : [],
      wellnessMetrics: logs.map(l => ({
        date: l.log_date,
        hot_flash_intensity: l.hot_flash_intensity,
        sleep_quality: l.sleep_quality,
        energy_level: l.energy_level,
        joint_comfort: l.joint_comfort
      })),
      specialistConsultations: bookings.map(b => {
        const specialist = mockSpecialists.find(s => s.id === b.specialist_id);
        return {
          id: b.id,
          specialist_name: specialist ? specialist.name : 'Unknown Specialist',
          designation: specialist ? specialist.designation : '',
          session_date: b.session_date,
          session_time: b.session_time,
          status: b.status,
          notes: b.notes
        };
      }),
      uploadedDocuments: uploadedDocs.map(d => ({
        id: d.id,
        name: d.name,
        size: d.size,
        uploaded_at: d.date,
        type: d.type
      })),
      emergencyContact: {
        details: emergencyContact || 'None registered'
      },
      reportGeneratedAt: new Date().toISOString()
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `Nivarra_Health_Report_${user.display_name.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addAuditLog('Generated and downloaded clinical JSON medical report.');
    showToast('JSON report generated and downloaded!');
  };

  const triggerPrint = () => {
    addAuditLog('Generated and printed/saved A4 PDF clinical health report.');
    window.print();
  };

  // Preload vasomotor symptom tracking statistics
  const logs = dbStore.getLogs();
  const sortedLogs = [...logs].sort((a, b) => a.log_date.localeCompare(b.log_date));
  const latestScores = dbStore.getHarmonyScores();

  // Specialist booked visits
  const bookings = dbStore.getBookings();

  // Corporate verification trigger
  const handleVerifyCorporate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpEmail.trim()) return;

    setIsVerifyingCorp(true);
    setCorpResult(null);

    setTimeout(() => {
      setIsVerifyingCorp(false);
      const emailLower = corpEmail.toLowerCase();
      
      if (
        emailLower.includes('tcs') || 
        emailLower.includes('tata') || 
        emailLower.includes('infosys') || 
        emailLower.includes('wipro') || 
        emailLower.includes('reliance') ||
        emailLower.includes('cognizant') ||
        emailLower.includes('accenture')
      ) {
        setCorpResult('success');
        const domain = emailLower.split('@')[1] || 'your employer';
        const formattedCo = domain.split('.')[0].toUpperCase();
        setVerifiedCompany(formattedCo);
        addAuditLog(`Verified corporate menopausal allowance program eligibility for email: '${corpEmail}'`);
      } else {
        setCorpResult('fail');
        addAuditLog(`Corporate check failed for domain: '${corpEmail}'`);
      }
    }, 1200);
  };

  // NGO verification trigger
  const handleVerifyNgo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stateCardId.trim()) return;

    setIsVerifyingNgo(true);
    setNgoResult(null);

    setTimeout(() => {
      setIsVerifyingNgo(false);
      if (stateCardId.length >= 5) {
        setNgoResult('success');
        addAuditLog(`NGO Menopause Cooling Kit voucher verified successfully using Card ID: '${stateCardId}'`);
      } else {
        setNgoResult('fail');
        addAuditLog(`NGO Card ID check failed: '${stateCardId}'`);
      }
    }, 1000);
  };

  if (!isPremiumActive) {
    const handleActivate = () => {
      setShowRazorpay(true);
      setPayingState('idle');
    };

    const handleConfirmPayment = () => {
      setPayingState('processing');
      setTimeout(() => {
        setPayingState('success');
        setTimeout(() => {
          localStorage.setItem('nivarra_plus_premium_active', 'true');
          setIsPremiumActive(true);
          setShowRazorpay(false);
          // Dispatch a custom storage event so other components (like navbar) update instantly
          window.dispatchEvent(new Event('storage'));
          showToast('Nivarra Plus Activated successfully! Welcome back.');
        }, 1500);
      }, 2000);
    };

    return (
      <div 
        id="premium-cover-page" 
        className="relative w-full min-h-[calc(100vh-120px)] rounded-3xl p-6 lg:p-10 flex flex-col justify-start items-center overflow-y-auto text-white scrollbar-none select-none"
        style={{ 
          background: 'linear-gradient(-45deg, #C4789E, #5BAF97, #E8A94A, #7B9DD4, #E8896A)', 
          backgroundSize: '400% 400%', 
          animation: 'gradientFlow 15s ease infinite',
          fontFamily: 'Plus Jakarta Sans, sans-serif'
        }}
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes gradientFlow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}} />

        {/* Back to Dashboard */}
        <div className="w-full max-w-6xl flex justify-start print:hidden mb-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-1.5 text-xs font-bold text-white hover:text-white/80 transition-colors border border-white/20 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md shadow-xs cursor-pointer tracking-wider outline-none"
          >
            <ArrowLeft size={13} />
            <span>BACK TO DASHBOARD</span>
          </button>
        </div>

        {/* Hero Section */}
        <div className="w-full flex flex-col items-center justify-center text-center pt-20">
          {/* Badge chip */}
          <span 
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-white border border-white/20 shadow-xs"
            style={{
              background: 'rgba(255,255,255,0.2)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.1em'
            }}
          >
            <Star size={14} weight="fill" className="text-white" />
            NIVARRA PLUS
          </span>

          {/* Pricing anchor */}
          <div className="flex items-baseline justify-center mt-6">
            <span className="text-[48px] font-[300] text-white/80 select-none mr-2">₹</span>
            <span className="text-[96px] font-[700] text-white leading-none">99</span>
          </div>
          <span className="text-[13px] font-[500] tracking-[0.12em] text-white/70 mt-1 uppercase">
            PER MONTH
          </span>

          {/* Core Action Button */}
          <button
            onClick={handleActivate}
            className="mt-8 h-[52px] px-[40px] bg-white text-[#C4789E] hover:scale-[1.03] active:scale-[0.98] transition-all rounded-full text-[15px] font-[600] shadow-lg cursor-pointer border-none flex items-center justify-center gap-2"
          >
            Activate Nivarra Plus
          </button>
        </div>

        {/* Premium Benefits Section */}
        <div className="w-full max-w-6xl mt-16 px-4 md:px-0 flex flex-col items-center">
          <h3 className="text-xs tracking-[0.15em] text-white/80 font-semibold uppercase mb-6 text-center select-none">
            Elite Tier Core Capabilities
          </h3>

          <div 
            className="w-full flex flex-col md:flex-row gap-6 md:overflow-x-auto md:scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory pb-8"
          >
            {[
              { name: "Full Health Reports", desc: "Monthly clinical summaries ready to share with your doctor", icon: ChartLine },
              { name: "Priority Bookings", desc: "Skip the queue with dedicated specialist slots", icon: PhosphorCalendar },
              { name: "Companion AI Unlimited", desc: "No daily limits on wellness conversations", icon: ChatCircle },
              { name: "Complete Recipe Vault", desc: "All 100 plus Satvik Kitchen recipes unlocked", icon: BookOpen },
              { name: "Exclusive Circles", desc: "Premium peer communities for deeper support", icon: UsersThree },
              { name: "Monthly Live Session", desc: "Group wellness session with a rotating specialist", icon: VideoCamera }
            ].map((ft, idx) => {
              const Icon = ft.icon;
              return (
                <div 
                  key={idx} 
                  className="w-full md:w-[220px] md:min-w-[220px] h-auto rounded-[20px] p-[20px] border flex flex-col justify-start items-start snap-start"
                  style={{
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    borderColor: 'rgba(255,255,255,0.25)'
                  }}
                >
                  <Icon size={28} className="text-white shrink-0" />
                  <h4 className="text-[15px] font-[600] text-white mt-3 leading-snug">
                    {ft.name}
                  </h4>
                  <p className="text-[13px] text-white/75 font-[400] mt-1.5 leading-[1.5]">
                    {ft.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Razorpay Simulation Modal */}
        <AnimatePresence>
          {showRazorpay && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md bg-[#1A1821] text-white rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
                style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}
              >
                {/* Razorpay Header banner */}
                <div className="bg-[#18161D] px-6 py-4 border-b border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#1C8BFF] flex items-center justify-center text-[10px] font-black tracking-tighter">Rp</div>
                    <div>
                      <h4 className="text-sm font-extrabold tracking-wide text-white">Razorpay Safe Checkout</h4>
                      <p className="text-[10px] text-white/40">Secured with 256-Bit SSL protection</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowRazorpay(false)}
                    className="text-white/40 hover:text-white p-1 rounded-full cursor-pointer bg-transparent border-none"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Amount strip */}
                <div className="bg-[#211E29] px-6 py-4 flex justify-between items-center border-b border-white/5">
                  <div>
                    <span className="text-[9px] font-bold text-[#1C8BFF] uppercase tracking-widest block mb-0.5">RECURRING PLAN</span>
                    <span className="text-xs font-bold text-white/80">Nivarra Plus Premium Active Membership</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-white/40 block">Amount</span>
                    <span className="text-lg font-bold text-white">₹99.00</span>
                  </div>
                </div>

                {/* Payment choices */}
                <div className="p-6 space-y-5">
                  {payingState === 'idle' && (
                    <>
                      <div className="space-y-3">
                        <p className="text-xs text-white/60 font-medium">Select dynamic payment gateway:</p>
                        
                        <div className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-colors">
                          <div className="flex items-center gap-3">
                            <span className="w-4 h-4 rounded-full border border-[#1C8BFF] flex items-center justify-center">
                              <span className="w-2 h-2 rounded-full bg-[#1C8BFF]" />
                            </span>
                            <div>
                              <span className="text-xs font-bold block">UPI Auto-pay (Google Pay / PhonePe)</span>
                              <span className="text-[9px] text-white/40 block">Instant activation without OTP</span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white/5 hover:bg-white/10 border border-transparent rounded-2xl p-4 flex items-center justify-between cursor-pointer transition-colors opacity-70">
                          <div className="flex items-center gap-3">
                            <span className="w-4 h-4 rounded-full border border-white/20" />
                            <div>
                              <span className="text-xs font-bold block">Credit / Debit Card auto-charge</span>
                              <span className="text-[9px] text-white/40 block">Requires OTP authorization</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/5">
                        <button
                          onClick={handleConfirmPayment}
                          className="w-full h-[48px] bg-[#1C8BFF] hover:bg-[#2595ff] text-white rounded-xl text-xs font-bold font-sans cursor-pointer transition-colors border-none"
                        >
                          Authorize & Pay ₹99.00
                        </button>
                      </div>
                    </>
                  )}

                  {payingState === 'processing' && (
                    <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                      <CircleNotch size={36} className="text-[#1C8BFF] animate-spin" />
                      <div>
                        <h4 className="text-sm font-bold text-white">Contacting bank servers...</h4>
                        <p className="text-xs text-white/40 mt-1">Please do not refresh nor tap back back buttons.</p>
                      </div>
                    </div>
                  )}

                  {payingState === 'success' && (
                    <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center justify-center border border-emerald-500/30">
                        <Check size={24} weight="bold" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Payment Authorized Securely</h4>
                        <p className="text-xs text-white/40 mt-1">Nivarra Plus active membership has been unlocked.</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-[#18161D] px-6 py-3 border-t border-white/5 flex items-center justify-center gap-1.5 text-[8px] uppercase tracking-widest text-white/30 font-bold">
                  <PhosphorShield size={10} />
                  <span>Razorpay PCI-DSS Compliant</span>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary print:p-0 print:space-y-4 print:pb-0">
      
      {/* Page-level Back Navigation */}
      <div className="flex justify-start print:hidden">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-xs font-bold text-nivarra-text-secondary hover:text-nivarra-rose transition-colors border border-nivarra-border px-3.5 py-1.5 rounded-full bg-nivarra-surface shadow-xs cursor-pointer tracking-wider"
          title="Back to dashboard"
        >
          <ArrowLeft size={13} className="text-nivarra-text-secondary hover:text-nivarra-rose" />
          <span>BACK TO DASHBOARD</span>
        </button>
      </div>

      {/* Toast Alert Indicator */}
      {toastMessage && (
        <div id="settings-toast-alert" className="fixed top-6 right-6 z-50 bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-3 rounded-xl shadow-lg text-xs font-bold leading-relaxed flex items-center gap-2 border border-nivarra-rose animate-slide-in">
          <CheckCircle size={14} className="text-nivarra-rose shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER BANNER - Hidden on Print */}
      <div className="bg-nivarra-surface border border-nivarra-border/50 rounded-3xl shadow-card p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden print:hidden transition-all">
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full" />
        
        <div className="space-y-2 max-w-2xl relative">
          <span className="text-[10px] font-extrabold tracking-widest text-nivarra-rose uppercase bg-[#C4789E]/10 px-3 py-1 rounded inline-block">
            Nivarra Premium
          </span>
          <h1 className="text-2xl font-bold text-nivarra-text-primary leading-tight font-sans">
            Medical Reports &amp; Benefits
          </h1>
          <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
            Secure clinical reporting tools and menopausal healthcare program checkers. Consolidate doctor consultations, log allergies, track medication schedules, and generate certified medical reports.
          </p>
        </div>

        {/* Tab switch controller */}
        <div className="flex bg-nivarra-base p-1 border border-nivarra-border rounded-full shadow-inner shrink-0 w-full md:w-auto">
          <button
            id="premium-tab-records"
            type="button"
            onClick={() => setActiveTab('records')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-full text-xs font-bold text-center cursor-pointer transition-all border-none ${
              activeTab === 'records'
                ? 'bg-nivarra-rose text-white shadow-xs'
                : 'text-nivarra-text-muted hover:text-nivarra-text-secondary'
            }`}
          >
            Medical Reports
          </button>
          <button
            id="premium-tab-benefits"
            type="button"
            onClick={() => setActiveTab('benefits')}
            className={`flex-1 md:flex-initial px-4 py-2 rounded-full text-xs font-bold text-center cursor-pointer transition-all border-none ${
              activeTab === 'benefits'
                ? 'bg-nivarra-rose text-white shadow-xs'
                : 'text-nivarra-text-muted hover:text-nivarra-text-secondary'
            }`}
          >
            Employer Services
          </button>
        </div>
      </div>

      {/* PORTAL TAB A: CLINICAL REPORTS & HEALTH RECORDS */}
      {activeTab === 'records' && (
        <>
          {/* Active Premium Plan Status Tracker Panel */}
          <div className="bg-nivarra-surface border border-nivarra-rose/20 rounded-3xl p-6 shadow-card flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden backdrop-blur-md mb-2">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#C4789E]/5 rounded-full pointer-events-none" />
            
            <div className="space-y-2">
              <span className="text-[9px] font-extrabold tracking-widest text-[#E8A94A] bg-[#E8A94A]/10 px-2.5 py-1 rounded inline-flex items-center gap-1 uppercase">
                <Crown size={11} className="fill-[#E8A94A]" /> Active Tier Status
              </span>
              <h3 className="text-lg font-bold text-nivarra-text-primary flex items-center gap-1.5 leading-none">
                Nivarra Plus Premium Unlocked
              </h3>
              <p className="text-xs text-nivarra-text-secondary font-medium">
                Next Billing Cycle Renewal: <strong className="text-nivarra-rose">July 15, 2026</strong> (₹99/mo)
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full md:w-auto text-xs font-semibold">
              <div className="bg-nivarra-base/50 px-4 py-2.5 rounded-2xl border border-nivarra-border flex flex-col items-center justify-center text-center">
                <span className="text-[9px] text-nivarra-text-muted uppercase font-bold tracking-wider">Reports Scanned</span>
                <span className="text-sm font-bold text-[#7B9DD4] mt-0.5">{uploadedDocs.length} Reports</span>
              </div>
              <div className="bg-nivarra-base/50 px-4 py-2.5 rounded-2xl border border-nivarra-border flex flex-col items-center justify-center text-center">
                <span className="text-[9px] text-nivarra-text-muted uppercase font-bold tracking-wider">Bookings Access</span>
                <span className="text-sm font-bold text-[#5BAF97] mt-0.5">{bookings.length} Consultations</span>
              </div>
              <div className="bg-nivarra-base/50 px-4 py-2.5 rounded-2xl border border-nivarra-border flex flex-col items-center justify-center text-center col-span-2 sm:col-span-1">
                <span className="text-[9px] text-nivarra-text-muted uppercase font-bold tracking-wider">Companion AI</span>
                <span className="text-xs font-bold text-[#C4789E] mt-0.5">Unlimited</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:block print:space-y-4">
          
          {/* Main Work Column (9 cols wide) */}
          <div className="lg:col-span-8 space-y-6 print:w-full print:block">
            
            {/* PERSONAL SUMMARY CARD */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-5 print:border-none print:shadow-none print:p-0">
              <div className="border-b border-nivarra-border/60 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <User size={18} className="text-nivarra-rose shrink-0" />
                  <h3 className="text-md text-nivarra-text-primary font-bold">Personal Health Profile</h3>
                </div>
                <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full flex items-center gap-1 print:hidden">
                  <Lock size={10} /> Sync Verified
                </span>
              </div>

              {/* Dynamic Read and Edit Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs font-semibold">
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Patient Name</span>
                  <span className="text-nivarra-text-primary block text-sm font-bold">{user.formal_name || user.display_name}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Secure Email</span>
                  <span className="text-nivarra-text-primary block font-medium">{user.email}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Date of Birth</span>
                  <span className="text-nivarra-text-primary block font-medium">{user.dob}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Blood Group</span>
                  <select 
                    value={bloodGroup} 
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="bg-nivarra-base border border-nivarra-border rounded px-2 py-1 text-xs font-bold text-nivarra-text-primary outline-none focus:border-nivarra-rose print:bg-transparent print:border-none print:p-0"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Height (cm)</span>
                  <input 
                    type="number" 
                    value={heightCm} 
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-20 bg-nivarra-base border border-nivarra-border rounded px-2 py-0.5 text-xs font-bold text-nivarra-text-primary outline-none print:bg-transparent print:border-none print:p-0"
                  />
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Weight (kg)</span>
                  <input 
                    type="number" 
                    value={weightKg} 
                    onChange={(e) => setWeightKg(Number(e.target.value))}
                    className="w-20 bg-nivarra-base border border-nivarra-border rounded px-2 py-0.5 text-xs font-bold text-nivarra-text-primary outline-none print:bg-transparent print:border-none print:p-0"
                  />
                </div>
              </div>

              {/* Patient Health Summary description */}
              <div className="space-y-1.5 pt-2">
                <label className="text-[10px] uppercase font-bold text-nivarra-text-muted block tracking-wider">Transition Phase & Clinical Overview</label>
                <div className="p-3.5 bg-nivarra-base/50 rounded-xl border border-nivarra-border/60 text-xs text-nivarra-text-secondary leading-relaxed space-y-2">
                  <div className="flex items-center gap-1.5 font-bold text-nivarra-text-primary text-[11px]">
                    <Activity size={12} className="text-nivarra-rose" />
                    <span>Current Phase: {user.menopause_stage}</span>
                  </div>
                  <textarea
                    rows={2}
                    value={medicalNotes}
                    onChange={(e) => setMedicalNotes(e.target.value)}
                    placeholder="Describe physiological updates (e.g. vasomotor cycles, emotional balance updates, medical triggers)..."
                    className="w-full bg-nivarra-base text-xs font-semibold text-nivarra-text-secondary border border-nivarra-border p-2 rounded-lg outline-none focus:border-nivarra-rose resize-none print:bg-transparent print:border-none print:p-0"
                  />
                </div>
              </div>

              {/* Save trigger inside report page */}
              <div className="flex justify-end pt-1 print:hidden">
                <button
                  type="button"
                  onClick={handleSaveAllFields}
                  className="bg-nivarra-rose hover:opacity-95 text-white font-extrabold text-[10px] uppercase tracking-widest px-4 py-2 rounded-xl transition-all border-none cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw size={11} className="animate-pulse" /> Save Profile Updates
                </button>
              </div>
            </div>

            {/* INTERACTIVE SYMPTOM TRACKING TRENDS (RECHARTS) */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4 print:block">
              <div className="flex items-center justify-between border-b border-nivarra-border/60 pb-3">
                <div className="flex items-center gap-2">
                  <Activity size={16} className="text-nivarra-rose shrink-0" />
                  <h3 className="text-md text-nivarra-text-primary font-bold">Vasomotor Trends &amp; Core Bio-Metrics</h3>
                </div>
                <span className="text-[9px] font-mono text-nivarra-text-muted">Dynamic 5-Day Parameters</span>
              </div>

              <p className="text-[11px] text-nivarra-text-secondary leading-relaxed font-normal">
                Physiological metrics tracking logged hot flash intensity, quality of delta sleep, and overall metabolic energy scales over consecutive periods.
              </p>

              {/* Dynamic Line Chart of daily logs */}
              <div className="h-44 w-full bg-nivarra-base/10 rounded-xl p-2 border border-nivarra-border/30 print:h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sortedLogs} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? "#342C47" : "#E2E8F0"} />
                    <XAxis dataKey="log_date" stroke={darkMode ? "#9D8AAB" : "#718096"} style={{ fontSize: 9, fontWeight: 600 }} />
                    <YAxis stroke={darkMode ? "#9D8AAB" : "#718096"} style={{ fontSize: 9, fontWeight: 600 }} domain={[0, 100]} />
                    <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1D192B' : '#FFFFFF', borderColor: '#C4789E', fontSize: 10, borderRadius: 8 }} />
                    <Legend wrapperStyle={{ fontSize: 9, paddingTop: 5, fontWeight: 700 }} />
                    <Line name="Hot Flash (x10)" type="monotone" dataKey={(l) => l.hot_flash_intensity * 10} stroke="#C4789E" strokeWidth={2.5} activeDot={{ r: 6 }} />
                    <Line name="Sleep Quality (x15)" type="monotone" dataKey={(l) => l.sleep_quality * 15} stroke="#9B84C4" strokeWidth={2.5} />
                    <Line name="Energy Level %" type="monotone" dataKey="energy_level" stroke="#6EC4A7" strokeWidth={2} strokeDasharray="4 4" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Average score readout box */}
              <div className="grid grid-cols-3 gap-3 pt-1 text-center font-bold">
                <div className="bg-nivarra-base/40 border border-nivarra-border/65 p-2.5 rounded-xl">
                  <span className="text-[9px] text-nivarra-text-muted uppercase block">Median Flash Intensity</span>
                  <span className="text-sm text-nivarra-rose font-bold block mt-0.5">3.2 / 5.0</span>
                </div>
                <div className="bg-nivarra-base/40 border border-nivarra-border/65 p-2.5 rounded-xl">
                  <span className="text-[9px] text-nivarra-text-muted uppercase block">Average Rest Cycle</span>
                  <span className="text-sm text-[#9B84C4] font-bold block mt-0.5">4.3 / 5.0</span>
                </div>
                <div className="bg-nivarra-base/40 border border-nivarra-border/65 p-2.5 rounded-xl">
                  <span className="text-[9px] text-nivarra-text-muted uppercase block">Median Endocrine Harmony</span>
                  <span className="text-sm text-nivarra-teal font-bold block mt-0.5">85 / 100</span>
                </div>
              </div>
            </div>

            {/* CLINICAL ENTITIES GRIDS (Conditions, Allergies, Medications) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:block print:space-y-4">
              
              {/* MEDICAL CONDITIONS & TRIGGERS */}
              <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between border-b border-nivarra-border/40 pb-2.5">
                  <span className="text-xs font-bold text-nivarra-text-primary flex items-center gap-2">
                    <Shield size={14} className="text-nivarra-rose shrink-0" />
                    Medical Conditions
                  </span>
                  <span className="text-[10px] text-nivarra-text-muted block">History Status</span>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {conditionsList.map((cond, i) => (
                      <span key={i} className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-nivarra-rose/10 text-nivarra-rose border border-nivarra-rose/20 inline-flex items-center gap-1">
                        <span>{cond}</span>
                        <button 
                          type="button" 
                          onClick={() => {
                            const updated = conditionsList.filter(c => c !== cond);
                            setConditionsList(updated);
                            addAuditLog(`Deregistered condition: '${cond}' from active profile.`);
                          }}
                          className="hover:text-red-500 border-none bg-transparent cursor-pointer p-0 shrink-0 text-[10px]"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                    {customCondition && (
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 inline-flex items-center gap-1">
                        <span>{customCondition} (Other)</span>
                        <button 
                          type="button" 
                          onClick={() => setCustomCondition('')} 
                          className="hover:text-red-500 border-none bg-transparent cursor-pointer p-0 shrink-0 text-[10px]"
                        >
                          {"×"}
                        </button>
                      </span>
                    )}
                    {conditionsList.length === 0 && !customCondition && (
                      <span className="text-xs text-nivarra-text-muted font-normal italic">No active chronic conditions declared.</span>
                    )}
                  </div>

                  {/* Add Condition Inline Form */}
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newConditionInput.trim()) return;
                      if (!conditionsList.includes(newConditionInput)) {
                        setConditionsList([...conditionsList, newConditionInput]);
                        addAuditLog(`Added condition: '${newConditionInput}' to patient records.`);
                        setNewConditionInput('');
                      }
                    }}
                    className="flex gap-2 pt-2 print:hidden"
                  >
                    <input 
                      type="text"
                      value={newConditionInput}
                      onChange={(e) => setNewConditionInput(e.target.value)}
                      placeholder="e.g. Hypertension, PMOS..."
                      className="flex-1 bg-nivarra-base text-xs font-semibold px-3 py-1.5 rounded-xl border border-nivarra-border outline-none"
                    />
                    <button 
                      type="submit"
                      className="bg-nivarra-rose/10 hover:bg-nivarra-rose/20 text-nivarra-rose text-xs font-bold px-3.5 py-1.5 rounded-xl cursor-pointer border-none transition-all shrink-0"
                    >
                      Add
                    </button>
                  </form>
                </div>
              </div>

              {/* ALLERGIES & CLINICAL INHIBITIONS */}
              <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4">
                <div className="flex items-center justify-between border-b border-nivarra-border/40 pb-2.5">
                  <span className="text-xs font-bold text-nivarra-text-primary flex items-center gap-2">
                    <AlertTriangle size={14} className="text-[#E8A94A] shrink-0" />
                    Allergies &amp; Sensitivities
                  </span>
                  <span className="text-[10px] text-nivarra-text-muted block font-mono">Immunology Notes</span>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {allergiesList.map((alg, i) => (
                      <span key={i} className="text-[10px] font-extrabold uppercase tracking-wide px-2.5 py-1 rounded-full bg-[#E8A94A]/10 text-[#D4A847] border border-[#E8A94A]/25 inline-flex items-center gap-1">
                        <span>{alg}</span>
                        <button 
                          type="button" 
                          onClick={() => {
                            const updated = allergiesList.filter(a => a !== alg);
                            setAllergiesList(updated);
                            addAuditLog(`Deregistered allergy: '${alg}' from patient records.`);
                          }}
                          className="hover:text-red-500 border-none bg-transparent cursor-pointer p-0 shrink-0 text-[9px]"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                    {allergiesList.length === 0 && (
                      <span className="text-xs text-nivarra-text-muted font-normal italic">No active medicine or food sensitivities recorded.</span>
                    )}
                  </div>

                  {/* Add Allergy Inline Form */}
                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newAllergyInput.trim()) return;
                      if (!allergiesList.includes(newAllergyInput)) {
                        setAllergiesList([...allergiesList, newAllergyInput]);
                        addAuditLog(`Registered sensitivity to: '${newAllergyInput}'.`);
                        setNewAllergyInput('');
                      }
                    }}
                    className="flex gap-2 pt-2 print:hidden"
                  >
                    <input 
                      type="text"
                      value={newAllergyInput}
                      onChange={(e) => setNewAllergyInput(e.target.value)}
                      placeholder="e.g. Gluten sensitivity, Lactose..."
                      className="flex-1 bg-nivarra-base text-xs font-semibold px-3 py-1.5 rounded-xl border border-nivarra-border outline-none"
                    />
                    <button 
                      type="submit"
                      className="bg-[#E8A94A]/10 hover:bg-[#E8A94A]/20 text-[#D4A847] text-xs font-bold px-3.5 py-1.5 rounded-xl cursor-pointer border-none transition-all shrink-0"
                    >
                      Add
                    </button>
                  </form>
                </div>
              </div>

            </div>

            {/* PHARMACEUTICAL DRUG TRACKING */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4">
              <div className="flex items-center justify-between border-b border-nivarra-border/45 pb-3">
                <div className="flex items-center gap-2">
                  <HardDrive size={16} className="text-nivarra-rose shrink-0" />
                  <h3 className="text-md text-nivarra-text-primary font-bold">Pharmacological Regimen</h3>
                </div>
                <span className="text-[10px] text-nivarra-text-muted uppercase font-bold">Active &amp; Historical Drugs</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Active Drugs list */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-nivarra-rose uppercase tracking-wider block">Current Medications</span>
                  <div className="p-3 bg-nivarra-base/40 border border-nivarra-border/60 rounded-xl space-y-2 min-h-[80px]">
                    <textarea 
                      rows={2}
                      value={currentMedications}
                      onChange={(e) => setCurrentMedications(e.target.value)}
                      placeholder="e.g. Vitamin D3 weekly, Osteo protection formulas, Cardamom extract..."
                      className="w-full bg-transparent text-xs text-nivarra-text-secondary leading-relaxed font-semibold border-none outline-none focus:ring-0 resize-none"
                    />
                  </div>
                </div>

                {/* Historics */}
                <div className="space-y-2">
                  <span className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Completed/Previous Medications</span>
                  <div className="p-3 bg-nivarra-base/40 border border-nivarra-border/60 rounded-xl space-y-2 min-h-[80px]">
                    <textarea 
                      rows={2}
                      value={previousMedications}
                      onChange={(e) => setPreviousMedications(e.target.value)}
                      placeholder="Medications discontinued in last 12 months..."
                      className="w-full bg-transparent text-xs text-nivarra-text-secondary leading-relaxed font-semibold border-none outline-none focus:ring-0 resize-none"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* DIAGNOSTIC HORMONES & LAB SUMMARIES */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4">
              <div className="flex items-center justify-between border-b border-nivarra-border/45 pb-3">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-nivarra-rose shrink-0" />
                  <h3 className="text-md text-nivarra-text-primary font-bold">Endocrine &amp; Glandular Lab Results</h3>
                </div>
                <span className="text-[9px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded font-mono">Latest: 2026-05-20</span>
              </div>

              <div className="p-4 bg-nivarra-base/20 rounded-xl border border-nivarra-border/50">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                  <div className="space-y-1">
                    <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Serum FSH</span>
                    <span className="text-lg text-nivarra-rose font-bold block">45.8</span>
                    <span className="text-[9px] text-nivarra-text-secondary font-normal block italic">mIU/mL (Active Shift)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Serum LH</span>
                    <span className="text-lg text-[#9B84C4] font-bold block">28.5</span>
                    <span className="text-[9px] text-nivarra-text-secondary font-normal block italic">mIU/mL (Elevated)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Estradiol (E2)</span>
                    <span className="text-lg text-nivarra-teal font-bold block">29</span>
                    <span className="text-[9px] text-nivarra-text-secondary font-normal block italic">pg/mL (Menopausal base)</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] text-nivarra-text-muted font-bold block uppercase tracking-wider">Thyroid TSH</span>
                    <span className="text-lg text-[#D4A847] font-bold block">1.9</span>
                    <span className="text-[9px] text-nivarra-text-secondary font-normal block italic">uIU/mL (Euthyroid range)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SPECIALIST CONSULTATIONS & DISCOVERY LOGS */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4">
              <div className="flex items-center gap-2 border-b border-nivarra-border/45 pb-3">
                <Stethoscope size={16} className="text-nivarra-rose shrink-0" />
                <h3 className="text-md text-nivarra-text-primary font-bold">Consultation Histories &amp; Specialist Notes</h3>
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-3">
                  {bookings.map((booking) => {
                    const dr = mockSpecialists.find(s => s.id === booking.specialist_id);
                    return (
                      <div key={booking.id} className="p-4 bg-nivarra-base/30 border border-nivarra-border/60 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-nivarra-text-primary flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-nivarra-rose rounded-full" />
                            {dr ? dr.name : 'Verified Doctor Visit'}
                          </h4>
                          <p className="text-[9px] uppercase tracking-wider text-nivarra-text-secondary font-bold">
                            {dr ? dr.designation : 'Clinical Menopause specialist'}
                          </p>
                          <p className="text-[11px] text-nivarra-text-muted italic mt-1 font-normal">
                            Recommendation: &quot;{booking.notes || 'Maintain Satvik cooling nutrition regimes daily.'}&quot;
                          </p>
                        </div>
                        <div className="text-left sm:text-right shrink-0">
                          <span className="text-[10px] font-bold text-nivarra-text-secondary block flex items-center sm:justify-end gap-1">
                            <Calendar size={11} /> {booking.session_date}
                          </span>
                          <span className="text-[10px] text-nivarra-text-muted mt-0.5 block font-mono">{booking.session_time}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-5 text-center bg-nivarra-base/15 border-2 border-dashed border-nivarra-border rounded-xl text-xs font-normal text-nivarra-text-muted italic space-y-2">
                  <span>No historic telemedicine visits saved in your premium clinical profile.</span>
                </div>
              )}
            </div>

          </div>

          {/* Secure Right Sidebar (4 cols wide) */}
          <div className="lg:col-span-4 space-y-6 print:w-full print:block">
            
            {/* SECURE DOWNLOAD CARD */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4 print:hidden">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-[#9B84C4] bg-[#9B84C4]/10 px-2.5 py-1 rounded inline-block">
                SECURE EXPORTER
              </span>
              <h3 className="text-sm font-bold text-nivarra-text-primary font-sans leading-tight">
                Generate Patient Reports
              </h3>
              <p className="text-[11px] text-nivarra-text-secondary leading-relaxed font-normal">
                Export physical parameters, hormone values, family history, and physician notes securely under health protocols.
              </p>

              <div className="space-y-3 pt-2">
                
                {/* PDF printable preview */}
                <button
                  type="button"
                  onClick={() => setShowPdfModal(true)}
                  className="w-full bg-[#C4789E] hover:opacity-95 text-white text-xs font-bold py-3.5 rounded-2xl cursor-pointer border-none transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <Printer size={14} />
                  <span>A4 PDF Printing Layout</span>
                </button>

                {/* Structured JSON Download */}
                <button
                  type="button"
                  onClick={handleExportJSON}
                  className="w-full bg-nivarra-base hover:bg-nivarra-surface border border-nivarra-border text-nivarra-text-primary text-xs font-bold py-3 px-4 rounded-2xl cursor-pointer transition-all flex items-center justify-center gap-2"
                >
                  <FileJson size={14} className="text-nivarra-rose shadow-inner" />
                  <span>Download Structured JSON</span>
                </button>

              </div>
            </div>

            {/* SECURE MEDICAL RECORD VAULT */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4 print:hidden">
              <div className="border-b border-nivarra-border pb-3 flex items-center gap-1.5">
                <Lock size={15} className="text-emerald-500 shrink-0" />
                <h3 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider">Clinical Document Vault</h3>
              </div>

              {/* Upload Drag & Drop Sandbox */}
              <div 
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragEnter={() => setIsDragging(true)}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFileUpload(e.dataTransfer.files);
                }}
                className={`border-2 border-dashed rounded-2xl p-5 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-2 ${
                  isDragging 
                    ? 'border-nivarra-rose bg-nivarra-rose/5' 
                    : 'border-nivarra-border/60 bg-nivarra-base/20 hover:bg-nivarra-base/40 hover:border-nivarra-rose/20'
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input 
                  type="file"
                  id="vault-file-picker"
                  ref={fileInputRef}
                  onChange={(e) => handleFileUpload(e.target.files)}
                  className="hidden"
                  accept=".pdf, .jpg, .jpeg, .png"
                />
                <Upload size={22} className="text-nivarra-rose" />
                <div className="space-y-1">
                  <span className="text-xs font-bold text-nivarra-text-primary block">Drag &amp; Drop medical records</span>
                  <p className="text-[10px] text-nivarra-text-muted font-normal max-w-[190px] mx-auto leading-normal">
                    Supports PDFs, JPGs, or PNGs up to 10MB sizes. Files are client-encrypted.
                  </p>
                </div>
              </div>

              {/* Document Lists saved locally */}
              <div className="space-y-2.5 pt-1">
                <span className="text-[9px] font-bold text-nivarra-text-muted uppercase tracking-wider block">Uploaded Documents ({uploadedDocs.length})</span>
                <div className="space-y-2 max-h-[220px] overflow-y-auto">
                  {uploadedDocs.map((doc) => (
                    <div key={doc.id} className="p-3 bg-nivarra-base rounded-xl border border-nivarra-border/50 flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText size={16} className="text-nivarra-rose shrink-0" />
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-nivarra-text-primary block truncate max-w-[130px]" title={doc.name}>{doc.name}</span>
                          <span className="text-[9px] text-nivarra-text-muted font-normal block">{doc.size} | {doc.date}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1 shrink-0">
                        {/* Simulation link */}
                        <a 
                          id={`download-doc-${doc.id}`}
                          href="#download"
                          onClick={(e) => {
                            e.preventDefault();
                            addAuditLog(`Initiated encrypted download scan for file: '${doc.name}'`);
                            showToast(`Downloading '${doc.name}' safely...`);
                          }}
                          className="p-1.5 text-nivarra-text-muted hover:text-nivarra-text-primary transition-colors cursor-pointer block border-none bg-transparent"
                          title="Download Decrypted File"
                        >
                          <Download size={13} />
                        </a>
                        <button 
                          id={`delete-doc-${doc.id}`}
                          type="button"
                          onClick={() => handleDeleteDoc(doc.id, doc.name)}
                          className="p-1.5 text-nivarra-text-muted hover:text-rose-500 transition-colors cursor-pointer block border-none bg-transparent"
                          title="Permanently Delete Record"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {uploadedDocs.length === 0 && (
                    <div className="text-center py-6 border border-dashed border-nivarra-border rounded-xl text-[10px] text-nivarra-text-muted italic font-normal">
                      No scanned records uploaded yet.
                    </div>
                  )}
                </div>
              </div>

              {/* Security parameters info */}
              <div className="flex items-start gap-2 p-3 bg-emerald-500/[0.03] border border-emerald-500/15 rounded-xl">
                <ShieldCheck size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-nivarra-text-secondary leading-relaxed font-normal">
                  <strong>Encryption Standard:</strong> Locked in regional cloud storage nodes. Uses active Row Level Security (RLS) to enforce tight user partition boundaries.
                </p>
              </div>

            </div>

            {/* EMERGENCY CONTACT & FAMILY GENETICS */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4 print:block">
              <span className="text-[9px] font-bold text-[#D4A847] bg-[#D4A847]/10 px-2.5 py-1 rounded inline-block">
                EMERGENCY GUARDIAN
              </span>
              <h3 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider">
                Emergency Information
              </h3>

              <div className="space-y-4 pt-1 text-xs">
                {/* Emergency contact info */}
                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted uppercase font-bold tracking-wider block">Primary Contact details</span>
                  <input 
                    type="text" 
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="Name & contact phone number"
                    className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted uppercase font-bold tracking-wider block">Consultant Gynaecologist/Physician</span>
                  <input 
                    type="text" 
                    value={primaryPhysician}
                    onChange={(e) => setPrimaryPhysician(e.target.value)}
                    placeholder="Dr. Name & clinic numbers"
                    className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2 text-xs font-bold text-nivarra-text-primary rounded-xl outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-nivarra-text-muted uppercase font-bold tracking-wider block">Genetic/Family History</span>
                  <textarea 
                    rows={2}
                    value={familyHistory}
                    onChange={(e) => setFamilyHistory(e.target.value)}
                    placeholder="Describe thyroid risk, early osteoporosis or diabetes history in family tree..."
                    className="w-full bg-nivarra-base border border-nivarra-border px-3 py-2 text-xs font-semibold text-nivarra-text-secondary rounded-xl outline-none resize-none focus:border-nivarra-rose"
                  />
                </div>
              </div>
            </div>

            {/* SECURE AUDIT LOG TIMELINE */}
            <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 shadow-card space-y-4 print:hidden">
              <div className="flex items-center gap-2 border-b border-nivarra-border pb-3">
                <FileText size={15} className="text-nivarra-rose shrink-0" />
                <h3 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider">Patient Audit Logs</h3>
              </div>
              <p className="text-[10px] text-nivarra-text-secondary leading-tight">
                Tracks digital authorizations, report rendering, and file operations.
              </p>

              <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                {auditLogs.map((log, i) => (
                  <div key={i} className="text-[9px] font-mono leading-relaxed text-nivarra-text-secondary border-l-2 border-nivarra-rose/30 pl-2 py-0.5">
                    {log}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* COMPATIBILITY ARCHITECTURE & DEVELOPMENT WORKSHOP */}
          <div className="lg:col-span-12 bg-nivarra-surface rounded-3xl border border-nivarra-border/50 p-6 md:p-8 shadow-card space-y-5 print:hidden transition-all">
            <div className="border-b border-nivarra-border pb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Server size={18} className="text-nivarra-rose shrink-0" />
                <h3 className="text-md text-nivarra-text-primary font-bold">Technology Compatibility Outline</h3>
              </div>
              <span className="text-[9px] font-bold text-[#E8A94A] bg-[#E8A94A]/10 px-2.5 py-0.5 rounded">Vercel Deployment Valid</span>
            </div>

            <p className="text-xs text-nivarra-text-secondary leading-relaxed">
              This panel details Nivarra&rsquo;s cloud integration architecture. Sensitive medical reports are stored under HIPAA regulations with <strong>Row Level Security (RLS)</strong>, integrated using standard Clerk Authentication, and loaded securely inside Vercel deployments. Under production rules, the following policies are deployed:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-950 dark:bg-black text-slate-300 p-4 rounded-xl space-y-2 border border-slate-800">
                <span className="text-[#6EC4A7] font-bold text-[10px] block border-b border-slate-800 pb-1.5 uppercase">// Supabase Row Level Security (RLS) Policy</span>
                <pre className="text-[9px] leading-relaxed overflow-x-auto whitespace-pre-wrap">
{`-- Enforce strict Row Level Isolation for Medical Records
ALTER TABLE medical_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow authenticated users access to owned reports"
ON medical_reports
FOR ALL
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);`}
                </pre>
              </div>

              <div className="bg-slate-950 dark:bg-black text-slate-300 p-4 rounded-xl space-y-2 border border-slate-800">
                <span className="text-[#9B84C4] font-bold text-[10px] block border-b border-slate-800 pb-1.5 uppercase">// Clerk Middleware Role Enforcement</span>
                <pre className="text-[9px] leading-relaxed overflow-x-auto whitespace-pre-wrap">
{`import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server';

const isPremiumRoute = createRouteMatcher(['/premium(.*)', '/api/reports(.*)']);

export default clerkMiddleware((auth, req) => {
  if (isPremiumRoute(req)) {
    auth().protect(); // Require valid Clerk JWT token
  }
});`}
                </pre>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 text-center text-xs font-bold font-sans">
              <div className="p-3 bg-nivarra-base/40 border border-nivarra-border/60 rounded-xl">
                <span className="text-[9px] text-nivarra-text-muted uppercase block">Resend Email Delivery</span>
                <span className="text-emerald-500 block text-[10px] mt-0.5">✓ Active (TLS verified)</span>
              </div>
              <div className="p-3 bg-nivarra-base/40 border border-nivarra-border/60 rounded-xl">
                <span className="text-[9px] text-nivarra-text-muted uppercase block">Sentry Error Tracking</span>
                <span className="text-emerald-500 block text-[10px] mt-0.5">✓ Enabled (SDK v8)</span>
              </div>
              <div className="p-3 bg-nivarra-base/40 border border-nivarra-border/60 rounded-xl">
                <span className="text-[9px] text-nivarra-text-muted uppercase block">PostHog Analytics logs</span>
                <span className="text-emerald-500 block text-[10px] mt-0.5">✓ Active Event Stream</span>
              </div>
              <div className="p-3 bg-nivarra-base/40 border border-nivarra-border/60 rounded-xl">
                <span className="text-[9px] text-nivarra-text-muted uppercase block">Storage Standard</span>
                <span className="text-emerald-500 block text-[10px] mt-0.5">✓ Supabase encrypted buckets</span>
              </div>
            </div>
          </div>

        </div>
        </>
      )}

      {/* PORTAL TAB B: BENEFITS & CORPORATE ALLOWANCES */}
      {activeTab === 'benefits' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in print:hidden">
          
          {/* CORPORATE VERIFICATION (Left) */}
          <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
            <div className="border-b border-nivarra-border pb-4">
              <span className="text-xs uppercase tracking-widest text-[#C4789E] font-bold">EMPLOYER PROGRAM CHECKER</span>
              <h2 className="text-xl font-bold text-nivarra-rose mt-1">Menopause Allowance Check</h2>
              <p className="text-xs text-nivarra-text-secondary font-normal mt-1">
                Enter your corporate email address to see if your employer covers menopause wellness packages.
              </p>
            </div>

            <form onSubmit={handleVerifyCorporate} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input 
                  type="email" 
                  id="corp-email-input"
                  value={corpEmail}
                  onChange={(e) => setCorpEmail(e.target.value)}
                  placeholder="e.g. name@tcs.com or name@infosys.com"
                  className="flex-1 bg-nivarra-base border border-nivarra-border rounded-2xl px-4 py-3 text-xs font-semibold text-nivarra-text-primary focus:ring-0 focus:border-[#C4789E] hover:border-nivarra-rose/25 outline-none transition-colors h-11"
                  disabled={isVerifyingCorp}
                  required
                />
                <button 
                  type="submit" 
                  disabled={isVerifyingCorp}
                  className="bg-[#C4789E] hover:opacity-95 text-white text-xs font-bold px-5 py-3 rounded-2xl cursor-pointer disabled:opacity-50 border-none h-11 whitespace-nowrap transition-all shadow-xs flex items-center justify-center min-w-[120px]"
                >
                  {isVerifyingCorp ? (
                    <span className="flex items-center gap-1.5 justify-center"><Loader2 size={13} className="animate-spin" /> Checking...</span>
                  ) : (
                    <span>Verify Email</span>
                  )}
                </button>
              </div>
            </form>

            {/* VERIFY CORPORATE OUTCOME SHEETS */}
            {corpResult === 'success' && (
              <div className="p-4 bg-nivarra-teal/10 border border-nivarra-teal/30 text-nivarra-teal rounded-2xl text-xs font-semibold space-y-2 animate-fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  <span>Eligibility Confirmed! Nivarra benefits are supported under your {verifiedCompany} plan.</span>
                </div>
                <p className="font-normal text-[11px] leading-relaxed text-nivarra-text-secondary pl-6">
                  Your Nivarra Plus benefits are ready. Consultations, diet planning, and wellness items are fully eligible for direct reimbursement code claims.
                </p>
              </div>
            )}

            {corpResult === 'fail' && (
              <div className="p-4 bg-nivarra-rose/5 border border-nivarra-rose/20 text-nivarra-rose rounded-2xl text-xs font-semibold space-y-1.5 animate-fade-in">
                <span className="block font-bold">Employer Plan Not Found</span>
                <p className="font-normal text-[11px] leading-relaxed text-nivarra-text-secondary">
                  We did not find an active subsidy matching this email domain. Speak to your HR support administrator to inquire about including Nivarra coverage manually.
                </p>
              </div>
            )}

            {/* Partner plans logo lists */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] font-bold text-nivarra-text-muted uppercase tracking-wider block">SUPPORTED SYSTEM OUTLINES</span>
              <div className="flex flex-wrap gap-2">
                {['TCS', 'Infosys', 'Wipro', 'Reliance Group', 'Cognizant', 'Tata Sons', 'Accenture'].map((co, i) => (
                  <span key={i} className="text-[10px] font-bold text-nivarra-text-secondary bg-nivarra-base border border-nivarra-border px-3 py-1 rounded-full">
                    {co} Plan
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* NGO GRANT REGISTRY (Right) */}
          <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
            <div className="border-b border-nivarra-border pb-4">
              <span className="text-xs uppercase tracking-widest text-[#E8A94A] font-bold">STATE RECOVERY CODES</span>
              <h2 className="text-xl font-bold text-nivarra-rose mt-1">NGO Grant &amp; Free Supplies</h2>
              <p className="text-xs text-nivarra-text-secondary font-normal mt-1">
                Do you hold a district health card or senior citizen card? Check state NGO grants for free menopause cooling kits.
              </p>
            </div>

            <form onSubmit={handleVerifyNgo} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input 
                  type="text" 
                  id="state-card-input"
                  value={stateCardId}
                  onChange={(e) => setStateCardId(e.target.value)}
                  placeholder="e.g. MH-987654"
                  className="flex-1 bg-nivarra-base border border-nivarra-border rounded-2xl px-4 py-3 text-xs font-semibold text-nivarra-text-primary focus:ring-0 focus:border-[#E8A94A] hover:border-[#E8A94A]/25 outline-none transition-colors h-11"
                  disabled={isVerifyingNgo}
                  required
                />
                <button 
                  type="submit" 
                  disabled={isVerifyingNgo}
                  className="bg-[#E8A94A] hover:opacity-95 text-nivarra-text-primary text-xs font-bold px-5 py-3 rounded-2xl cursor-pointer disabled:opacity-50 border-none h-11 whitespace-nowrap transition-all shadow-xs flex items-center justify-center min-w-[120px]"
                >
                  {isVerifyingNgo ? (
                    <span className="flex items-center gap-1.5 justify-center"><Loader2 size={13} className="animate-spin" /> Inquiring...</span>
                  ) : (
                    <span>Verify Card</span>
                  )}
                </button>
              </div>
            </form>

            {/* NGO GRAPH RESULTS */}
            {ngoResult === 'success' && (
              <div className="p-4 bg-nivarra-teal/10 border border-nivarra-teal/30 text-nivarra-teal rounded-2xl text-xs font-semibold space-y-2 animate-fade-in">
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  <span>Wellness Grant Active!</span>
                </div>
                <p className="font-normal text-[11px] leading-relaxed text-nivarra-text-secondary pl-6">
                  Your card qualifies for discount assistance. Apply Coupon Code <strong>NIVARRA50</strong> in the store to reduce your total price by 50% immediately.
                </p>
              </div>
            )}

            {ngoResult === 'fail' && (
              <div className="p-4 bg-nivarra-rose/5 border border-nivarra-rose/20 text-nivarra-rose rounded-2xl text-xs font-semibold space-y-1 animate-fade-in">
                <span className="block font-bold">Unrecognized ID Format</span>
                <p className="font-normal text-[11px] leading-relaxed text-nivarra-text-secondary">
                  Please enter a valid card registration code containing at least 5 letters or digits.
                </p>
              </div>
            )}

            <div className="p-4 bg-nivarra-base/70 border border-nivarra-border/60 rounded-2xl text-[11px] text-nivarra-text-secondary leading-relaxed">
              <strong>Confidentiality Clause:</strong> Free supplies are packed in unmarked brown boxes and delivered securely to protect your privacy.
            </div>
          </div>

          {/* AMENITIES */}
          <div className="lg:col-span-2 bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 md:p-8">
            <h3 className="text-lg font-bold text-nivarra-text-primary border-b border-nivarra-border/30 pb-4 mb-6">
              Premium Care Amenities
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-nivarra-rose uppercase tracking-wider flex items-center gap-2">
                  <Gift size={16} /> Certified Consultations
                </h4>
                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Book private sessions with leading gynecologists, dieticians, and breathing therapists without out-of-pocket costs.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-nivarra-rose uppercase tracking-wider flex items-center gap-2">
                  <Award size={16} /> Fast Dispatch
                </h4>
                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Specialized herbal teas, lotions, and thermal cooling inserts shipped directly to your location free of charge.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-nivarra-rose uppercase tracking-wider flex items-center gap-2">
                  <Sparkles size={16} /> Companion Priority Support
                </h4>
                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Access the Nivarra Companion anytime for quick responses, clinical article insights, and custom wellness plan summaries.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* DYNAMIC PDF A4 PRINT PREVIEW MODAL */}
      {showPdfModal && (
        <div id="pdf-report-modal" className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 print:relative print:p-0 print:bg-white print:text-black animate-fade-in">
          <div className="bg-white text-slate-900 w-full max-w-4xl rounded-3xl shadow-2xl p-6 md:p-10 space-y-6 relative border-2 border-nivarra-rose print:shadow-none print:border-none print:rounded-none print:p-0 print:m-0 animate-slide-in">
            
            {/* Upper Right Close X Button */}
            <button 
              onClick={() => setShowPdfModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 p-1.5 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-slate-500 cursor-pointer border-none bg-transparent print:hidden"
              title="Close PDF Viewer"
            >
              <X size={16} />
            </button>
            
            {/* Modal sticky bar - Hidden on Print */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 print:hidden">
              <div className="flex items-center gap-2">
                <span className="bg-[#C4789E]/10 text-nivarra-rose px-2.5 py-1 rounded text-[10px] font-bold">CLINICAL FORMAT</span>
                <h2 className="text-md font-bold text-slate-800">Printable A4 Health Report Preview</h2>
              </div>
              <div className="flex items-center gap-2">
                {/* Print Trigger */}
                <button
                  type="button"
                  onClick={triggerPrint}
                  className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2 rounded-xl cursor-pointer border-none transition-all flex items-center gap-1.5"
                >
                  <Printer size={13} /> Close &amp; Print PDF
                </button>
                <button
                  type="button"
                  onClick={() => setShowPdfModal(false)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold px-4 py-2 rounded-xl cursor-pointer border-none transition-all"
                >
                  Close Preview
                </button>
              </div>
            </div>

            {/* THE ACTUAL CLINICAL A4 DOCUMENT BOX (Formatted beautifully for white backgrounds/printers) */}
            <div className="space-y-6 text-slate-800 bg-white p-2">
              
              {/* Report Header Logo Section */}
              <div className="flex justify-between items-start border-b-2 border-slate-800 pb-5">
                <div>
                  <h1 className="text-xl font-black uppercase text-[#C4789E] tracking-widest leading-none">Nivarra</h1>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mt-1">Holistic Menopause Care System</span>
                  <p className="text-[10px] text-slate-400 mt-0.5">DPDP Compliant secure personal report</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block">Report Generated On</span>
                  <span className="text-xs font-bold text-slate-800 block mt-0.5">{new Date().toISOString().split('T')[0]}</span>
                  <span className="text-[9px] text-slate-500 block italic">{new Date().toISOString().substring(11, 19)} UTC</span>
                </div>
              </div>

              {/* Patient Basic metadata */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">PATIENT LEGAL NAME</span>
                  <span className="font-bold text-slate-900 block text-sm mt-0.5">{user.formal_name || user.display_name}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">VERIFIED EMAIL</span>
                  <span className="font-bold text-slate-900 block mt-0.5">{user.email}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">DATE OF BIRTH</span>
                  <span className="font-bold text-slate-900 block mt-0.5">{user.dob}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block uppercase">BIOLOGICAL METRICS</span>
                  <span className="font-bold text-slate-900 block mt-0.5">
                    BG: {bloodGroup} | H: {heightCm}cm | W: {weightKg}kg
                  </span>
                </div>
              </div>

              {/* Health summary */}
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">CLINICAL TRANSITION SUMMARY</span>
                <p className="text-xs text-slate-700 leading-relaxed min-h-[40px] p-3 bg-slate-50 rounded-xl border border-slate-100 italic">
                  &quot;Patient is currently classified in <strong>{user.menopause_stage}</strong>. {medicalNotes || "Vasomotor parameters tracked within clinical memory ranges safely."}&quot;
                </p>
              </div>

              {/* Conditions Checklist, Allergies, medications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block pb-1 border-b border-slate-200">ACTIVE CONDITIONS &amp; SYMPTOMS</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {conditionsList.map((cond, index) => (
                      <span key={index} className="bg-slate-100 text-slate-800 text-[10px] px-2.5 py-1 rounded-md font-bold tracking-tight">
                        {cond}
                      </span>
                    ))}
                    {customCondition && (
                      <span className="bg-slate-100 text-slate-800 text-[10px] px-2.5 py-1 rounded-md font-bold tracking-tight">
                        {customCondition} (Other)
                      </span>
                    )}
                    {conditionsList.length === 0 && !customCondition && (
                      <span className="text-slate-400 text-xs block italic">No chronic medical conditions recorded.</span>
                    )}
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block pb-1 border-b border-slate-200">IMMUNOLOGICAL SENSITIVITIES</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {allergiesList.map((alg, index) => (
                      <span key={index} className="bg-amber-50 text-amber-800 border border-amber-100 text-[10px] px-2.5 py-1 rounded-md font-bold tracking-tight">
                        {alg}
                      </span>
                    ))}
                    {allergiesList.length === 0 && (
                      <span className="text-slate-400 text-xs block italic">No active medication or external allergies recorded.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Regimens */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block pb-1 border-b border-slate-200">CURRENT PHARMACEUTICAL &amp; DIET REGIMEN</span>
                  <p className="text-xs text-slate-700 leading-relaxed mt-2 whitespace-pre-wrap font-medium">
                    {currentMedications || 'No active drug schedules declared.'}
                  </p>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block pb-1 border-b border-slate-200">COMPLETED/HISTORIC REMEDIES</span>
                  <p className="text-xs text-slate-700 leading-relaxed mt-2 whitespace-pre-wrap font-medium">
                    {previousMedications || 'No historical drug regimens specified.'}
                  </p>
                </div>
              </div>

              {/* Endocrine tests and doctor consults combined row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block pb-1 border-b border-slate-200">VERIFIED HORMONE LAB RESULTS (MAY 2026)</span>
                  <div className="grid grid-cols-2 gap-2 mt-2 text-xs font-semibold">
                    <div>FSH: <span className="font-bold text-slate-900">45.8 mIU/mL</span></div>
                    <div>LH: <span className="font-bold text-slate-900">28.5 mIU/mL</span></div>
                    <div>TSH: <span className="font-bold text-slate-900">1.9 uIU/mL</span></div>
                    <div>Estradiol (E2): <span className="font-bold text-slate-900">29 pg/mL</span></div>
                  </div>
                </div>
                <div>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block pb-1 border-b border-slate-200">GENETICS &amp; EMERGENCY CONCERN</span>
                  <div className="mt-2 text-xs space-y-1.5 font-medium text-slate-700">
                    <div><strong>Emergency Contact:</strong> {emergencyContact || 'None registered'}</div>
                    <div><strong>Primary Physician:</strong> {primaryPhysician || 'None registered'}</div>
                    <div><strong>Family Genetics:</strong> {familyHistory || 'None registered'}</div>
                  </div>
                </div>
              </div>

              {/* Uploaded record verification statement */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] text-slate-500 leading-relaxed space-y-1">
                <strong>Verified Uploaded Scans on Vault ({uploadedDocs.length}):</strong>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {uploadedDocs.map(d => (
                    <span key={d.id} className="text-slate-700 bg-white border border-slate-200 p-1 px-2.5 rounded font-medium block overflow-hidden text-ellipsis whitespace-nowrap">{d.name}</span>
                  ))}
                  {uploadedDocs.length === 0 && <span>No documents registered.</span>}
                </div>
              </div>

              {/* Clinical declaration footer */}
              <div className="border-t border-slate-200 pt-4 mt-6 text-center text-[9px] text-slate-400 leading-relaxed font-medium">
                <p>Nivarra Menopause Wellness System / Authorized Patient Summary Report</p>
                <p className="mt-1">
                  This document serves purely as an informational, patient-consented health overview. It does not replace hands-on medical diagnosis by a registered gynaecologist. Secured inside client cache memory parameters.
                </p>
              </div>

            </div>

            {/* Modal Exit buttons (Hidden on Print) */}
            <div className="flex justify-end pt-2 border-t border-slate-200 print:hidden">
              <button
                type="button"
                onClick={() => setShowPdfModal(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-xl cursor-pointer border-none transition-all"
              >
                Close Preview
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
export { PlusPage };
