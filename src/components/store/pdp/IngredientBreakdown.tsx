import React from 'react';
import { Sparkles, FlaskConical, MapPin } from 'lucide-react';

export function IngredientBreakdown({ ingredients }: { ingredients: any[] }) {
  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        Ingredient Breakdown
      </h2>
      <div className="space-y-4">
        {ingredients.map((ing, i) => (
          <div key={i} className="bg-nivarra-surface border border-nivarra-border rounded-2xl p-5 hover:border-nivarra-rose/30 transition-colors">
            <h3 className="text-lg font-bold text-nivarra-text-primary mb-3">{ing.name}</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 uppercase tracking-widest">
                  <Sparkles size={14} />
                  Benefits
                </div>
                <p className="text-sm text-nivarra-text-secondary leading-relaxed">{ing.benefits}</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase tracking-widest">
                  <FlaskConical size={14} />
                  Scientific Evidence
                </div>
                <p className="text-sm text-nivarra-text-secondary leading-relaxed">{ing.evidence}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 uppercase tracking-widest">
                  <MapPin size={14} />
                  Source
                </div>
                <p className="text-sm text-nivarra-text-secondary leading-relaxed">{ing.source}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
