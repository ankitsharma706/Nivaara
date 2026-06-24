import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../lib/CartContext';
import { ShoppingBag, Heart, Share2, Minus, Plus, Gift } from 'lucide-react';

export function ProductActions({ product }: { product: any }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-6 pt-6">
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-[20px] border border-nivarra-border p-1 shrink-0">
          <button 
            onClick={() => setQty(Math.max(1, qty - 1))}
            className="w-10 h-10 flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-white dark:hover:bg-slate-700 rounded-[16px] transition-colors"
          >
            <Minus size={16} />
          </button>
          <span className="w-8 text-center font-bold text-nivarra-text-primary">{qty}</span>
          <button 
            onClick={() => setQty(qty + 1)}
            className="w-10 h-10 flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary hover:bg-white dark:hover:bg-slate-700 rounded-[16px] transition-colors"
          >
            <Plus size={16} />
          </button>
        </div>

        <button onClick={() => { addToCart(product, qty); alert('Added to Basket!'); }} className="flex-1 min-w-0 whitespace-nowrap px-6 bg-nivarra-rose hover:opacity-95 text-white font-extrabold text-sm h-12 rounded-[20px] shadow-card hover:shadow-lg transition-all flex items-center justify-center gap-2 border-none cursor-pointer">
          <ShoppingBag size={18} className="shrink-0" />
          <span className="truncate">Add To Basket</span>
        </button>
      </div>

      <div className="flex gap-3">
        <button onClick={() => { addToCart(product, qty); navigate('/cart'); }} className="flex-1 h-12 rounded-xl font-bold text-sm bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-none cursor-pointer hover:opacity-90 transition-opacity">
          Buy Now
        </button>
        
        <div className="flex gap-2">
          <button className="w-12 h-12 rounded-xl border border-nivarra-border flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-rose hover:border-nivarra-rose/50 bg-transparent transition-all cursor-pointer">
            <Heart size={20} />
          </button>
          <button className="w-12 h-12 rounded-xl border border-nivarra-border flex items-center justify-center text-nivarra-text-secondary hover:text-nivarra-text-primary bg-transparent transition-all cursor-pointer">
            <Share2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
