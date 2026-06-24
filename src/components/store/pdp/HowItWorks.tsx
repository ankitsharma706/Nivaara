import React from 'react';
import { Leaf, Activity, Droplets, Moon } from 'lucide-react';

const icons = [Leaf, Activity, Droplets, Moon];

export function HowItWorks({ steps }: { steps: { step: number; title: string; desc: string }[] }) {
  return (
    <div className="py-10 border-t border-nivarra-border/50 bg-[#fce8f0]/30 dark:bg-[#c4789e]/5 -mx-4 px-4 md:-mx-8 md:px-8 rounded-3xl my-8">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-8 text-center">
        How This Product Works
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
        {/* Connecting line for desktop */}
        <div className="hidden md:block absolute top-10 left-1/8 right-1/8 h-[2px] bg-nivarra-rose/20 -z-10"></div>
        
        {steps.map((step, i) => {
          const Icon = icons[i % icons.length];
          return (
            <div key={i} className="flex flex-col items-center text-center relative z-10 group">
              <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 shadow-sm border-2 border-nivarra-rose/20 group-hover:border-nivarra-rose flex items-center justify-center text-nivarra-rose transition-colors mb-4">
                <Icon size={32} />
              </div>
              <div className="text-[10px] font-black uppercase text-nivarra-rose tracking-widest mb-2">Step {step.step}</div>
              <h3 className="font-bold text-sm text-nivarra-text-primary mb-2 px-2">{step.title}</h3>
              <p className="text-xs text-nivarra-text-secondary">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
