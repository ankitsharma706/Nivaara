import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function ProductFAQs({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        Questions & Answers
      </h2>
      
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-nivarra-border rounded-xl overflow-hidden bg-nivarra-surface">
            <button 
              onClick={() => toggle(i)}
              className="w-full flex justify-between items-center p-4 text-left transition-colors hover:bg-[#fce8f0]/20 dark:hover:bg-[#c4789e]/10 cursor-pointer border-none bg-transparent"
            >
              <span className="font-bold text-sm text-nivarra-text-primary pr-4">{faq.q}</span>
              {openIndex === i ? (
                <ChevronUp className="text-nivarra-rose shrink-0" size={18} />
              ) : (
                <ChevronDown className="text-nivarra-text-muted shrink-0" size={18} />
              )}
            </button>
            
            <div 
              className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <div className="p-4 pt-0 text-sm text-nivarra-text-secondary leading-relaxed border-t border-nivarra-border/30">
                {faq.a}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
