import React from 'react';
import { Clock, Calendar, AlertTriangle, Archive } from 'lucide-react';

export function HowToUse({ usageCards }: { usageCards: { step: number; instruction: string }[] }) {
  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        How To Use
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {usageCards.map((card, i) => (
          <div key={i} className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 text-center border border-nivarra-border/50">
            <div className="text-3xl font-black text-nivarra-text-secondary/30 mb-2">{card.step}</div>
            <p className="text-xs font-bold text-nivarra-text-primary">{card.instruction}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex gap-3 bg-nivarra-surface border border-nivarra-border rounded-xl p-4">
          <Clock className="text-amber-500 shrink-0" size={20} />
          <div>
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider mb-1">Best Time To Consume</h4>
            <p className="text-sm text-nivarra-text-secondary">First thing in the morning on an empty stomach or 30 minutes before bedtime.</p>
          </div>
        </div>
        
        <div className="flex gap-3 bg-nivarra-surface border border-nivarra-border rounded-xl p-4">
          <Calendar className="text-emerald-500 shrink-0" size={20} />
          <div>
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider mb-1">Recommended Duration</h4>
            <p className="text-sm text-nivarra-text-secondary">Minimum 30 days for initial results. 90 days for full systemic adaptation.</p>
          </div>
        </div>

        <div className="flex gap-3 bg-nivarra-surface border border-nivarra-border rounded-xl p-4">
          <AlertTriangle className="text-red-400 shrink-0" size={20} />
          <div>
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider mb-1">Who Should Avoid</h4>
            <p className="text-sm text-nivarra-text-secondary">Pregnant women or individuals on strong blood thinners. Consult physician.</p>
          </div>
        </div>

        <div className="flex gap-3 bg-nivarra-surface border border-nivarra-border rounded-xl p-4">
          <Archive className="text-blue-400 shrink-0" size={20} />
          <div>
            <h4 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-wider mb-1">Storage Instructions</h4>
            <p className="text-sm text-nivarra-text-secondary">Keep in a cool, dry place. Do not refrigerate. Keep away from direct sunlight.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
