import React from 'react';
import { ShieldCheck, Lock, RefreshCw, Leaf } from 'lucide-react';

export function TrustBanner() {
  return (
    <div className="py-8 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-nivarra-border my-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        <div className="flex flex-col items-center text-center">
          <ShieldCheck size={28} className="text-emerald-500 mb-2" />
          <h4 className="text-xs font-bold text-nivarra-text-primary">100% Authentic</h4>
          <p className="text-[10px] text-nivarra-text-secondary">Directly from brand</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <Lock size={28} className="text-blue-500 mb-2" />
          <h4 className="text-xs font-bold text-nivarra-text-primary">Secure Checkout</h4>
          <p className="text-[10px] text-nivarra-text-secondary">Privacy protected</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <RefreshCw size={28} className="text-amber-500 mb-2" />
          <h4 className="text-xs font-bold text-nivarra-text-primary">Easy Returns</h4>
          <p className="text-[10px] text-nivarra-text-secondary">7-day policy</p>
        </div>
        <div className="flex flex-col items-center text-center">
          <Leaf size={28} className="text-emerald-600 mb-2" />
          <h4 className="text-xs font-bold text-nivarra-text-primary">Lab Tested</h4>
          <p className="text-[10px] text-nivarra-text-secondary">Purity guaranteed</p>
        </div>
      </div>
    </div>
  );
}
