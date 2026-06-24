import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function ClinicalDetails() {
  const certifications = [
    'GMP Certified',
    'Lab Tested',
    'Organic Certified',
    'Doctor Approved',
    '100% Vegan',
    'Heavy Metal Free'
  ];

  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        Clinical Details
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {certifications.map((cert, i) => (
          <div key={i} className="flex items-center gap-2 bg-[#fce8f0]/50 dark:bg-[#c4789e]/10 border border-nivarra-rose/20 rounded-xl p-3">
            <CheckCircle2 className="text-nivarra-rose shrink-0" size={18} />
            <span className="text-xs font-bold text-nivarra-text-primary">{cert}</span>
          </div>
        ))}
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-5 md:p-6 border border-nivarra-border/50">
        <h3 className="font-bold text-sm text-nivarra-text-primary mb-2">Ayurvedic Classification</h3>
        <p className="text-sm text-nivarra-text-secondary mb-4 leading-relaxed">
          Formulated to balance Pitta (heat/fire element) and Vata (air/movement element). 
          Contains Medhya Rasayana herbs that act as deep cellular rejuvenators.
        </p>

        <h3 className="font-bold text-sm text-nivarra-text-primary mb-2">Safety Standards</h3>
        <p className="text-sm text-nivarra-text-secondary leading-relaxed">
          Manufactured in an FDA-registered facility under strict Good Manufacturing Practices (GMP). 
          Third-party tested for purity, potency, and the absence of heavy metals, pesticides, and microbial contaminants.
        </p>
      </div>
    </div>
  );
}
