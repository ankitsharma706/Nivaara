import React from 'react';
import { Quote } from 'lucide-react';

export function ExpertRecommendation() {
  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        Recommended by Specialists
      </h2>
      
      <div className="bg-[#fce8f0]/30 dark:bg-[#c4789e]/10 border border-nivarra-rose/20 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center md:items-start relative overflow-hidden">
        <Quote className="absolute top-4 right-4 text-nivarra-rose/10" size={80} />
        
        <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 border-4 border-white dark:border-slate-800 shadow-md">
          <img src="https://images.unsplash.com/photo-1594824432258-29367464016b?q=80&w=200&auto=format&fit=crop" alt="Dr. Anita Sharma" className="w-full h-full object-cover" />
        </div>
        
        <div className="flex-1 text-center md:text-left relative z-10">
          <h3 className="text-lg font-black text-nivarra-text-primary mb-1">Dr. Anita Sharma</h3>
          <p className="text-xs font-bold text-nivarra-rose uppercase tracking-wider mb-4">Integrative Gynecologist</p>
          
          <p className="text-sm md:text-base text-nivarra-text-primary italic leading-relaxed mb-4">
            "I frequently recommend this specific Shatavari root infusion to my perimenopausal patients. The adaptogenic properties combined with its high purity level make it incredibly effective at buffering the body against sharp estrogen drops, which directly mitigates the intensity of nighttime vasomotor symptoms (hot flashes)."
          </p>
          
          <p className="text-xs text-nivarra-text-secondary font-medium">
            20+ Years Experience • Board Certified • Ayurvedic & Allopathic Integration
          </p>
        </div>
      </div>
    </div>
  );
}
