/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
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
  const { t, darkMode } = useThemeLanguage();
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [searchParams] = useSearchParams();
  const qStr = searchParams.get('q') || '';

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
    { id: 'sleep', label: 'Waking up sweating and sleep insomnia' },
    { id: 'joint', label: 'Morning joint stiffness and localized hand creaks' },
    { id: 'mood', label: 'Intense anxiety waves / brain fog retrieval gaps' },
    { id: 'dryness', label: 'Intimate dryness and urinary urgency' }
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
      <div 
        className="bg-nivarra-surface dark:bg-[#231F2E] border border-nivarra-border/50 dark:border-white/5 rounded-[20px] shadow-card dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)] p-6 md:p-8 relative overflow-hidden transition-all duration-300"
        style={{
          background: darkMode
            ? 'linear-gradient(to right, rgba(196, 120, 158, 0.10) 0%, rgba(196, 120, 158, 0) 100%)'
            : 'linear-gradient(to right, rgba(196, 120, 158, 0.06) 0%, rgba(196, 120, 158, 0) 100%)'
        }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full pointer-events-none" />
        
        <div className="max-w-2xl text-left space-y-2 relative z-10">
          <span className="inline-block select-none px-3 py-1 text-[#C4789E] font-semibold text-[11px] uppercase tracking-[0.06em] rounded-full border border-[#C4789E]/20 bg-[#C4789E]/10 dark:bg-[#C4789E]/15 dark:border-[#C4789E]/25">
            MEDICALLY INFORMED READS
          </span>
          <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>
            Education Room
          </h1>
          <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal mt-1.5">
            Bridge clinical research with time-tested heritage wisdom. Customize a private consultation checklist ready for your next doctor visit.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ESSAY DIRECTORY SECTION (7 cols wide) */}
        <div className="lg:col-span-7 space-y-6">
          
          {selectedArticle ? (
            
            // INDIVIDUAL ARTICLE STUDY WORKSPACE
            <div className="bg-nivarra-surface border border-nivarra-border rounded-2xl shadow-card p-6 md:p-8 space-y-6">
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
              {(() => {
                const filteredArticles = articles.filter(art => {
                  if (!qStr) return true;
                  const lower = qStr.toLowerCase();
                  return art.title.toLowerCase().includes(lower) || 
                         art.category.toLowerCase().includes(lower) || 
                         art.paragraphs.some(p => p.toLowerCase().includes(lower));
                });
                if (filteredArticles.length === 0) {
                  return (
                    <div className="text-center py-10 border border-dashed border-nivarra-border rounded-2xl text-nivarra-text-muted text-xs select-none bg-nivarra-surface">
                      No matching articles found. Try another query like 'tissue' or 'estrogen'.
                    </div>
                  );
                }
                return filteredArticles.map(art => (
                  <div 
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    className="bg-nivarra-surface rounded-[16px] shadow-card hover:shadow-float p-0 overflow-hidden border-0 transition-all cursor-pointer flex flex-row items-stretch"
                  >
                    <div className="w-[120px] shrink-0 overflow-hidden relative">
                      <img 
                        src={art.image} 
                        alt={art.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover rounded-none"
                      />
                    </div>
                    <div className="p-4 flex-1 min-w-0 space-y-1.5 flex flex-col justify-center text-left">
                      <span className="text-[9px] font-bold text-nivarra-rose tracking-widest uppercase">{art.category}</span>
                      <h3 className="text-sm md:text-md font-bold text-nivarra-text-primary leading-snug line-clamp-2">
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
                ));
              })()}
            </div>

          )}

        </div>

        {/* CONSULTATION PREPARATION CHEATSHEET (5 cols wide) */}
        <div className="lg:col-span-5">
          <div className="bg-nivarra-surface rounded-[16px] shadow-card p-6 space-y-6">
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
                      <p className="text-nivarra-text-secondary">
                        The symptoms identified for professional evaluation include {selectedSymptoms.map(sid => symptomList.find(s => s.id === sid)?.label).join(', ')}. These symptoms indicate specific biological changes that are best addressed collaboratively during your upcoming endocrine health review.
                      </p>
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
                    <p className="text-nivarra-text-secondary leading-relaxed pt-1">
                      During your visit, you might ask whether a bone densitometry or DEXA scan is recommended this quarter given your hormone timeline metrics. You can also explore options for safe, estrogen-free botanical barrier moisturizers to protect sensitive tissue layers. Finally, it can be valuable to discuss if your evening flash surges are contributing directly to sleep disruption, and what specific lifestyle adjustments can restore restful sleep patterns.
                    </p>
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
                          className={`flex items-center cursor-pointer transition-all bg-nivarra-surface border rounded-[12px] h-[52px] px-4 gap-3 select-none ${isChecked ? 'border-nivarra-rose text-nivarra-text-primary animate-none' : 'border-nivarra-border hover:border-nivarra-rose/40 text-nivarra-text-primary animate-none'}`}
                        >
                          <div 
                            className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center shrink-0 bg-nivarra-surface ${
                              isChecked ? 'border-nivarra-rose' : 'border-nivarra-border'
                            }`}
                            style={{ width: '20px', height: '20px' }}
                          >
                            {isChecked && (
                              <div className="w-2.5 h-2.5 rounded-full bg-nivarra-rose animate-none" style={{ width: '10px', height: '10px' }} />
                            )}
                          </div>
                          <span className="text-[14px] font-normal leading-none text-nivarra-text-primary truncate">{sym.label}</span>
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
