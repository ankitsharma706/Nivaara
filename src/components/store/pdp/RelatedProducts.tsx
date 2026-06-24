import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';

export function RelatedProducts() {
  const related = [
    { id: '1', name: 'Cooling Night Mist', price: 450, rating: 4.6, image: 'https://images.unsplash.com/photo-1608248593842-83b6cb9080e7?q=80&w=400&auto=format&fit=crop' },
    { id: '2', name: 'Sleep Sanctuary Pillow', price: 1200, rating: 4.9, image: 'https://images.unsplash.com/photo-1541194577687-8c63bf9e7ee3?q=80&w=400&auto=format&fit=crop' },
    { id: '3', name: 'Hormone Balance Tea', price: 350, rating: 4.5, image: 'https://images.unsplash.com/photo-1576092762791-dd9e2220c4af?q=80&w=400&auto=format&fit=crop' },
    { id: '4', name: 'Calming Magnesium Drops', price: 850, rating: 4.8, image: 'https://images.unsplash.com/photo-1615478503562-b2d5e0d07584?q=80&w=400&auto=format&fit=crop' },
  ];

  return (
    <div className="py-10 border-t border-nivarra-border/50">
      <h2 className="text-2xl font-black text-nivarra-text-primary mb-6">
        Customers Also Bought
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {related.map((prod) => (
          <div key={prod.id} className="bg-nivarra-surface border border-nivarra-border rounded-2xl overflow-hidden group hover:border-nivarra-rose/50 transition-colors">
            <div className="aspect-square relative overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <button className="absolute bottom-2 right-2 w-8 h-8 bg-white/90 dark:bg-black/80 backdrop-blur rounded-full flex items-center justify-center text-nivarra-text-primary hover:text-nivarra-rose hover:scale-110 transition-all border-none cursor-pointer">
                <ShoppingCart size={14} />
              </button>
            </div>
            <div className="p-3">
              <h3 className="font-bold text-xs text-nivarra-text-primary line-clamp-1 mb-1">{prod.name}</h3>
              <div className="flex items-center gap-1 mb-1.5">
                <Star size={10} className="fill-amber-400 text-amber-400" />
                <span className="text-[10px] font-bold text-nivarra-text-secondary">{prod.rating}</span>
              </div>
              <div className="text-sm font-black text-nivarra-text-primary">₹{prod.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
