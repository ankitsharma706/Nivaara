import React from 'react';
import { Star, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export function ProductInfo({ data }: { data: any }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-[10px] font-bold text-nivarra-rose uppercase tracking-widest">
        <span>{data.categoryLabel}</span>
        {data.isPremium && (
          <>
            <span className="w-1 h-1 rounded-full bg-nivarra-rose/50"></span>
            <span className="text-amber-500 flex items-center gap-1">Premium Formulation</span>
          </>
        )}
      </div>

      <h1 className="text-2xl md:text-3xl font-black text-nivarra-text-primary leading-tight">
        {data.name}
      </h1>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={16} className={i < Math.floor(data.rating) ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'} />
          ))}
          <span className="text-sm font-bold text-nivarra-text-primary ml-1">{data.rating}</span>
        </div>
        <button className="text-sm text-nivarra-text-secondary hover:text-nivarra-rose underline transition-colors">
          ({data.reviewsCount} Verified Reviews)
        </button>
      </div>

      <div className="flex items-end gap-3 pt-2">
        <span className="text-3xl font-black text-nivarra-text-primary">₹{data.price}</span>
        {data.originalPrice && (
          <>
            <span className="text-lg text-nivarra-text-secondary line-through mb-1">₹{data.originalPrice}</span>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-md mb-1.5">
              Save {Math.round((1 - data.price / data.originalPrice) * 100)}%
            </span>
          </>
        )}
      </div>

      <div className="flex flex-wrap gap-4 pt-4 border-t border-nivarra-border/50">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="font-medium text-nivarra-text-primary">In Stock</span>
          <span className="text-nivarra-text-secondary text-xs">({data.stockCount} units)</span>
        </div>
        
        <div className="flex items-center gap-1.5 text-xs text-nivarra-text-secondary font-medium">
          <Truck size={14} className="text-nivarra-rose" />
          <span>Delivery in {data.deliveryTime}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 text-xs font-semibold text-nivarra-text-secondary mt-2">
        <div className="flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-emerald-500" />
          <span>100% Authentic</span>
        </div>
        <div className="flex items-center gap-1.5">
          <RefreshCw size={14} className="text-blue-500" />
          <span>Easy Returns</span>
        </div>
      </div>
    </div>
  );
}
