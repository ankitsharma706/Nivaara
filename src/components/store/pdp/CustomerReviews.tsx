import React from 'react';
import { Star, ThumbsUp, CheckCircle2 } from 'lucide-react';

export function CustomerReviews({ reviews, stats, totalCount, averageRating }: { reviews: any[], stats: any, totalCount: number, averageRating: number }) {
  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        Customer Ratings
      </h2>
      
      <div className="flex flex-col md:flex-row gap-8 mb-10">
        {/* Overall Rating */}
        <div className="flex-shrink-0 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-nivarra-border w-full md:w-48">
          <div className="text-4xl font-black text-nivarra-text-primary mb-2">{averageRating}/5</div>
          <div className="flex gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className={i < Math.floor(averageRating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'} />
            ))}
          </div>
          <div className="text-xs text-nivarra-text-secondary font-medium">Based on {totalCount} Reviews</div>
        </div>

        {/* Rating Bars */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-3">
              <div className="flex items-center gap-1 w-12 shrink-0">
                <span className="text-xs font-bold text-nivarra-text-primary">{star}</span>
                <Star size={12} className="fill-amber-400 text-amber-400" />
              </div>
              <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-amber-400 rounded-full" 
                  style={{ width: `${stats[star]}%` }}
                ></div>
              </div>
              <div className="w-8 text-right text-xs text-nivarra-text-secondary">{stats[star]}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((rev) => (
          <div key={rev.id} className="border border-nivarra-border rounded-2xl p-5 bg-nivarra-surface">
            <div className="flex items-center justify-between mb-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className={i < rev.rating ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'} />
                ))}
              </div>
              <div className="text-xs text-nivarra-text-muted">{rev.date}</div>
            </div>
            
            <h4 className="font-bold text-nivarra-text-primary text-sm mb-2">{rev.title}</h4>
            <p className="text-sm text-nivarra-text-secondary leading-relaxed mb-4">{rev.text}</p>
            
            <div className="flex items-center justify-between pt-3 border-t border-nivarra-border/30">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-[#fce8f0] dark:bg-[#c4789e]/20 flex items-center justify-center text-nivarra-rose font-bold text-[10px]">
                  {rev.name[0]}
                </div>
                <span className="text-xs font-bold text-nivarra-text-primary">{rev.name}</span>
                {rev.verified && (
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={10} />
                    Verified
                  </span>
                )}
              </div>
              
              <button className="flex items-center gap-1 text-xs text-nivarra-text-secondary hover:text-nivarra-rose transition-colors cursor-pointer border-none bg-transparent">
                <ThumbsUp size={14} />
                <span>Helpful ({rev.helpful})</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
