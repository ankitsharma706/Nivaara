/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { 
  BookOpen, ChevronRight, CheckSquare, Sparkles, 
  HelpCircle, Printer, Calendar, Download, RefreshCw, Eye, ArrowLeft, X
} from 'lucide-react';

interface Article {
  id: string;
  category: string;
  title: string;
  author: string;
  readTime: string;
  image: string;
  paragraphs: string[];
}

export default function EducationPage() {
  const { t } = useThemeLanguage();
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Support Keyboard Esc key to close article detailed panel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Doctor checklist preparation state
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [docNotes, setDocNotes] = useState('');
  const [isCheatSheetGenerated, setIsCheatSheetGenerated] = useState(false);

  const articles: Article[] = [
    {
      id: 'art_1',
      category: 'GYNAECOLOGICAL LURE',
      title: 'Demystifying the FSH Surge inside our 40s.',
      author: 'Dr. Anjali Deshmukh, Reproductive Endocrinologist',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=400&auto=format&fit=crop',
      paragraphs: [
        'As ovaries approach their transition era, follicle count declines naturally. To compensate, the pituitary gland accelerates follicle-stimulating hormone (FSH) production. This rapid surge causes fluctuations disrupting the central vascular units in the brain.',
        'This pituitary acceleration explains why hot flashes feel like surges of body warmth. It is not an infection or a disease; it is an endocrine feedback loop seeking a new metabolic baseline.',
        'Monitoring your FSH levels in collaboration with a verified doctor allows for lifestyle customization. Avoiding high-spike sugary elements and introducing cooling fennel tea can drastically soften systemic responses.'
      ]
    },
    {
      id: 'art_2',
      category: 'CLINICAL RESEARCH',
      title: 'Reclaiming Tissue Moisture: Estrogen-Free Relief Solutions.',
      author: 'Dr. Meera Vasudevan, Consultant Obstetrician',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=400&auto=format&fit=crop',
      paragraphs: [
        'Changing estrogen counts contribute to thinning and moisture loss within delicate local tissue barriers. This membrane dryness affects daily movement, pelvic exercises, and general intimacy, causing unvoiced discomfort.',
        'While estrogen patches are a standard avenue, many women seek estrogen-free organic solutions due to genetic sensitivity or personal preference.',
        'Clinical observations on organic compounds like Gotu Kola extract, sea buckthorn berry oil, and cold-pressed sweet almond lipids show rich skin barrier protection. Applying these lipids locally restores elasticity and protects membrane integrity organically without systemic impacts.'
      ]
    },
    {
      id: 'art_3',
      category: 'BOTANICAL PHARMACOLOGY',
      title: 'Traditional Adaptogens: The Science of Organic Shatavari root.',
      author: 'Mrs. Suman Rao, Clinical Nutritionist',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop',
      paragraphs: [
        'Shatavari (Asparagus racemosus) is deeply tied with historical support for female reproductive and endocrine vitality.',
        'Modern phyto-pharmacological screening reveals that Shatavari roots are dense with steroidal saponins, acting as natural estrogen precursors. They mimic estrogen lock-mechanisms inside local cell layers, aiding body thermostatic calm.',
        'For best therapeutic absorption, Shatavari is often simmered in dietary fats or lukewarm milks (like almond infusion). This lipophilic carrier ensures long-term release, providing sustained relief to joints, skin, and intimate membranes.'
      ]
    }
  ];

  const symptomList = [
    { id: 'flash', label: 'Severe / frequent hot flashes' },
    { id: 'sleep', label: 'Waking up sweating & sleep insomnia' },
    { id: 'joint', label: 'Morning joint stiffness & localized hand creaks' },
    { id: 'mood', label: 'Intense anxiety waves / brain fog retrieval gaps' },
    { id: 'dryness', label: 'Intimate dryness & urinary urgency' }
  ];

  const handleToggleSymptom = (symId: string) => {
    if (selectedSymptoms.includes(symId)) {
      setSelectedSymptoms(prev => prev.filter(s => s !== symId));
    } else {
      setSelectedSymptoms(prev => [...prev, symId]);
    }
  };

  const handleGenerateSheet = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCheatSheetGenerated(true);
  };

  return (
    <div className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER BAR */}
      <div className="border-b border-nivarra-border dark:border-[#2C283A] pb-6">
        <span className="text-xs uppercase tracking-widest text-[#E8A94A] font-bold bg-[#E8A94A]/10 px-3 py-1 rounded-full text-[#D4A847]">MEDICALLY INFORMED READS</span>
        <h1 className="text-3xl font-bold mt-2 text-nivarra-text-primary tracking-tight">Education Room</h1>
        <p className="text-sm text-nivarra-text-secondary leading-relaxed font-normal mt-1.5 max-w-2xl">
          Bridge clinical research with time-tested heritage wisdom. Customize a private consultation checklist ready for your next doctor visit.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ESSAY DIRECTORY SECTION (7 cols wide) */}
        <div className="lg:col-span-7 space-y-6">
          
          {selectedArticle ? (
            
            // INDIVIDUAL ARTICLE STUDY WORKSPACE
            <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
              {/* Back and Close Actions Header */}
              <div className="flex items-center justify-between gap-4">
                <button 
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="flex items-center gap-1.5 text-xs font-bold text-[#c4789e] hover:text-[#e8a0b4] transition-colors border border-nivarra-rose/20 hover:border-nivarra-rose/40 px-4 py-2 rounded-xl bg-nivarra-surface/85 shadow-xs cursor-pointer tracking-wider"
                >
                  <ArrowLeft size={14} />
                  <span>BACK TO READING LIST</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 text-nivarra-text-secondary hover:text-nivarra-rose hover:bg-nivarra-rose/10 rounded-xl transition-all focus:outline-none focus:ring-1 focus:ring-[#C4789E] cursor-pointer border-none bg-transparent"
                  title="Close article workspace"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-4">
                <span className="text-[9px] font-bold tracking-widest text-[#C4789E] uppercase block">
                  {selectedArticle.category}
                </span>
                <h2 className="text-2xl font-bold text-nivarra-text-primary leading-snug">
                  {selectedArticle.title}
                </h2>
                <div className="flex gap-4 items-center text-[11px] text-nivarra-text-muted">
                  <span>Author: {selectedArticle.author}</span>
                  <span>&bull;</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <div className="h-56 overflow-hidden rounded-xl my-4">
                  <img 
                    src={selectedArticle.image} 
                    alt={selectedArticle.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="space-y-4 text-xs text-nivarra-text-secondary leading-relaxed font-normal whitespace-pre-wrap pl-0">
                  {selectedArticle.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="p-4 bg-nivarra-base rounded-xl text-[11px] text-nivarra-text-muted mt-6 text-center border border-nivarra-border/30">
                  Developed in partnership with reproductive hormone healthcare professionals. Re-circulating permitted with citation.
                </div>
              </div>
            </div>

          ) : (

            // LIST OF ARTICLES GRID
            <div className="space-y-4">
              {articles.map(art => (
                <div 
                  key={art.id}
                  onClick={() => setSelectedArticle(art)}
                  className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-5 hover:border-nivarra-rose/25 transition-all cursor-pointer flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <img 
                    src={art.image} 
                    alt={art.title} 
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-xl object-cover shadow-sm border border-nivarra-border/40 shrink-0"
                  />
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <span className="text-[9px] font-bold text-nivarra-rose tracking-widest uppercase">{art.category}</span>
                    <h3 className="text-xl font-bold text-nivarra-text-primary leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-[11px] text-nivarra-text-secondary leading-normal font-normal">
                      By {art.author.split(',')[0]}
                    </p>
                    <div className="flex items-center gap-2 text-[10px] text-nivarra-text-muted font-normal pt-1">
                      <span>{art.readTime}</span>
                      <span>&bull;</span>
                      <span className="text-nivarra-rose hover:underline inline-flex items-center gap-0.5">
                        Read essay <ChevronRight size={10} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          )}

        </div>

        {/* CONSULTATION PREPARATION CHEATSHEET (5 cols wide) */}
        <div className="lg:col-span-5">
          <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-[#E8A94A] uppercase block mb-1">APPOINTMENT CO-PILOT</span>
            <h3 className="text-xl text-nivarra-text-primary font-bold mb-2">Doctor Consult Checklist</h3>
            
            {isCheatSheetGenerated ? (
              
              // RENDER FORMATTED DOWNLOADABLE PDF CHEATSHEET
              <div className="space-y-4 animate-fade-in text-xs leading-relaxed">
                <div className="p-4 bg-[#E8A94A]/10 border border-[#E8A94A]/25 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-[9px] text-nivarra-text-primary">
                    <span className="uppercase tracking-wider font-extrabold">SECURE CLINIC DOCKET</span>
                    <span className="text-nivarra-text-muted font-normal">Transition Co-Pilot</span>
                  </div>
                  <h4 className="text-lg text-nivarra-text-primary font-bold">My Menopause Symptom List</h4>
                </div>

                <div className="space-y-3.5 pl-1.5 pt-2">
                  <div className="space-y-1.5 text-xs text-nivarra-text-primary">
                    <p className="font-bold text-nivarra-text-secondary">Logged Symptoms to Evaluate:</p>
                    {selectedSymptoms.length === 0 ? (
                      <p className="text-nivarra-text-muted italic">General endocrine wellness tracking</p>
                    ) : (
                      <ul className="list-disc list-inside space-y-1 pl-1">
                        {selectedSymptoms.map(sid => {
                          const original = symptomList.find(s => s.id === sid);
                          return <li key={sid} className="text-nivarra-text-secondary font-semibold">{original?.label}</li>;
                        })}
                      </ul>
                    )}
                  </div>

                  {docNotes.trim() && (
                    <div className="space-y-1.5 text-xs text-nivarra-text-primary pt-2 border-t border-nivarra-border/50">
                      <p className="font-bold text-nivarra-text-secondary">Patient Direct Notes &amp; Observations:</p>
                      <p className="text-nivarra-text-secondary italic">"{docNotes}"</p>
                    </div>
                  )}

                  <div className="space-y-2 text-xs text-nivarra-text-primary pt-2 border-t border-nivarra-border/50">
                    <p className="font-bold text-nivarra-text-secondary">Key Diagnostic Questions to Present:</p>
                    <ul className="space-y-1.5 pl-3 list-decimal">
                      <li>"Given my hormone timeline metrics, do you recommend bone densitometry (DEXA) scans this quarter?"</li>
                      <li>"Are there safe, estrogen-free botanical barrier moisturizers to protect dry private tissue layers?"</li>
                      <li>"Could these evening flash surges be contributing to insomnia, and are lifestyle sleep adjustments recommended?"</li>
                    </ul>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <button 
                    onClick={() => {
                      setIsCheatSheetGenerated(false);
                      setSelectedSymptoms([]);
                      setDocNotes('');
                    }}
                    className="flex-1 bg-nivarra-base border border-nivarra-border text-nivarra-text-secondary hover:text-nivarra-text-primary font-bold text-xs py-2.5 rounded-full transition-colors cursor-pointer text-center"
                  >
                    Reset Form
                  </button>
                  <button 
                    onClick={() => window.print()}
                    className="flex-1 bg-nivarra-rose hover:opacity-95 text-white font-bold text-xs py-2.5 rounded-full shadow-card transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer border-none"
                  >
                    <Printer size={13} />
                    <span>Print Sheet</span>
                  </button>
                </div>
              </div>

            ) : (

              // FORM INPUT
              <form onSubmit={handleGenerateSheet} className="space-y-4">
                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  Select your current flaring symptoms to generate a beautifully aligned checklist to guide your direct evaluation session with your doctor.
                </p>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase">Select Symptom signals</label>
                  <div className="space-y-2 pt-1">
                    {symptomList.map(sym => {
                      const isChecked = selectedSymptoms.includes(sym.id);
                      return (
                        <div 
                          key={sym.id}
                          onClick={() => handleToggleSymptom(sym.id)}
                          className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center gap-2.5 transition-all ${isChecked ? 'bg-[#E8A94A]/10 border-[#E8A94A]/30 text-nivarra-text-primary' : 'bg-nivarra-base border-nivarra-border hover:border-[#E8A94A]/25'}`}
                        >
                          <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isChecked ? 'border-[#E8A94A] bg-[#E8A94A] text-slate-900' : 'border-nivarra-border'}`}>
                            {isChecked && <span className="font-extrabold text-[9px]">&#10003;</span>}
                          </div>
                          <span className="font-bold text-nivarra-text-secondary">{sym.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-nivarra-text-secondary uppercase">Private Observations Notes</label>
                  <textarea 
                    value={docNotes}
                    onChange={(e) => setDocNotes(e.target.value)}
                    placeholder="e.g. Surges occur post-midnight, knees stiff on waking, skin drier on fingers..."
                    rows={3}
                    className="w-full bg-nivarra-base border border-nivarra-border rounded-xl p-3 text-xs font-normal text-nivarra-text-primary focus:border-[#E8A94A] outline-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-[#E8A94A] hover:opacity-95 text-slate-900 font-bold text-xs py-3.5 rounded-full shadow-card transition-colors cursor-pointer border-none"
                >
                  Generate Consultation checklist
                </button>
              </form>

            )}

          </div>
        </div>

      </div>

    </div>
  );
}
export { EducationPage };
