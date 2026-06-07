/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { 
  Sparkles, ShieldCheck, Heart, CheckCircle, 
  ArrowRight, Award, Gift, Loader2 
} from 'lucide-react';

export default function PlusPage() {
  const { t } = useThemeLanguage();

  // Corporate verification state
  const [corpEmail, setCorpEmail] = useState('');
  const [isVerifyingCorp, setIsVerifyingCorp] = useState(false);
  const [corpResult, setCorpResult] = useState<'success' | 'fail' | null>(null);
  const [verifiedCompany, setVerifiedCompany] = useState('');

  // NGO grant state
  const [stateCardId, setStateCardId] = useState('');
  const [isVerifyingNgo, setIsVerifyingNgo] = useState(false);
  const [ngoResult, setNgoResult] = useState<'success' | 'fail' | null>(null);

  const handleVerifyCorporate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!corpEmail.trim()) return;

    setIsVerifyingCorp(true);
    setCorpResult(null);

    // Mock verification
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
      } else {
        setCorpResult('fail');
      }
    }, 1500);
  };

  const handleVerifyNgo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stateCardId.trim()) return;

    setIsVerifyingNgo(true);
    setNgoResult(null);

    // Mock check
    setTimeout(() => {
      setIsVerifyingNgo(false);
      if (stateCardId.length >= 5) {
        setNgoResult('success');
      } else {
        setNgoResult('fail');
      }
    }, 1200);
  };

  return (
    <div className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HERO BANNER */}
      <div className="bg-nivarra-surface border border-nivarra-border/50 rounded-3xl shadow-card p-6 md:p-10 flex flex-col md:flex-row justify-between items-center gap-8 relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full" />
        
        <div className="space-y-3 max-w-2xl relative">
          <span className="text-[10px] font-bold tracking-widest text-[#C4789E] uppercase bg-[#C4789E]/10 px-3 py-1 rounded inline-block mb-1">
            NIVARRA BENEFITS
          </span>
          <h1 className="text-3xl font-bold text-nivarra-text-primary leading-tight">
            Benefits &amp; Support
          </h1>
          <p className="text-sm text-nivarra-text-secondary leading-relaxed font-normal">
            Menopause transition support should be easily accessible. Nivarra collaborates with employers and healthcare organizations across India to provide coverage of dietary wellness supplies, cooling aids, and private consultations.
          </p>
        </div>

        <div className="bg-nivarra-base p-5 border border-nivarra-border/60 rounded-2xl text-center shrink-0 w-full md:w-56 space-y-2">
          <span className="text-[10px] font-bold text-nivarra-text-muted uppercase block">DIRECT COVERAGE</span>
          <div className="text-3xl font-bold text-nivarra-rose">120+</div>
          <span className="text-xs text-nivarra-text-secondary font-normal block">Corporate Partners</span>
        </div>
      </div>

      {/* TWO COLUMN PORTALS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* CORPORATE VERIFICATION (Left) */}
        <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
          <div className="border-b border-nivarra-border pb-4">
            <span className="text-xs uppercase tracking-widest text-[#C4789E] font-bold">EMPLOYER PROGRAM CHECKER</span>
            <h2 className="text-2xl font-bold text-nivarra-rose mt-1">Menopause Allowance Check</h2>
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
            <h2 className="text-2xl font-bold text-nivarra-rose mt-1">NGO Grant &amp; Free Supplies</h2>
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

      </div>

      {/* AMENITIES */}
      <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border/50 shadow-card p-6 md:p-8">
        <h3 className="text-xl font-bold text-nivarra-text-primary border-b border-nivarra-border/30 pb-4 mb-6">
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
              Access the AI Companion anytime for quick responses, clinical article insights, and custom wellness plan summaries.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
export { PlusPage };
