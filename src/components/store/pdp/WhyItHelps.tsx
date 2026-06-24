import React from 'react';
import { Check } from 'lucide-react';

export function WhyItHelps({ benefits }: { benefits: { title: string; description: string }[] }) {
  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6 text-center md:text-left">
        Why Women Love This Product
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {benefits.map((benefit, i) => (
          <div key={i} className="bg-nivarra-surface border border-nivarra-border rounded-2xl p-5 hover:border-nivarra-rose/30 transition-colors">
            <div className="w-8 h-8 rounded-full bg-nivarra-rose/10 flex items-center justify-center text-nivarra-rose mb-3">
              <Check size={16} strokeWidth={3} />
            </div>
            <h3 className="font-bold text-nivarra-text-primary text-sm mb-1">{benefit.title}</h3>
            <p className="text-xs text-nivarra-text-secondary leading-relaxed">{benefit.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
