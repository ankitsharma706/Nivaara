/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { Sparkle } from 'phosphor-react';
import { 
  ChefHat, Sparkles, Clock, Check, Heart, 
  ChevronRight, ArrowLeft, RefreshCw, Star 
} from 'lucide-react';

interface Recipe {
  id: string;
  name: string;
  tag: string;
  prepTime: string;
  ayurvedicIndex: string;
  image: string;
  shortDesc: string;
  ingredients: string[];
  instructions: string[];
  clinicalBenefit: string;
}

export default function KitchenPage() {
  const { t } = useThemeLanguage();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const recipes: Recipe[] = [
    {
      id: 'rec_1',
      name: 'Ash Gourd & Mint Refreshment',
      tag: 'COOLING PROPERTIES',
      prepTime: '10 mins',
      ayurvedicIndex: 'Vata & Pitta-pacifying',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Pure botanical juice designed to help cool down sudden vasomotor warm sensations and flushes instantly.',
      ingredients: [
        '250g fresh Ash Gourd (Petha), raw and de-seeded',
        '6-8 fresh Mint leaves',
        '1/2 teaspoon dry roasted cumin powder',
        'A pinch of Rock Salt (Saindhava Lavana)',
        '1 teaspoon fresh lime juice'
      ],
      instructions: [
        'Peel the raw ash gourd, discard the seeds and core, and cut the pulp into small cubes.',
        'Process the cubes through a juice presser or blend with some water.',
        'Add the fresh mint leaves, lime juice, and blend briefly to infuse the mint oils.',
        'Strain through a fine muslin cloth into a clean clay chalice or glass.',
        'Dust the top with roasted cumin and Saindhava rock salt. Sip slowly under morning rays.'
      ],
      clinicalBenefit: 'Ash gourd (Benincasa hispida) is documented in Ayurvedic databases as an elite cooling agent. This drink reduces core vascular heat surges and restores hydration.'
    },
    {
      id: 'rec_2',
      name: 'Shatavari Shambhavi Kheer',
      tag: 'PHYTOESTROGEN ADAPTOGEN',
      prepTime: '25 mins',
      ayurvedicIndex: 'Rejuvenating Rasayana',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A rich warm dessert that delivers organic phytoestrogens into delicate tissues, supporting joint flexibility and skin hydration.',
      ingredients: [
        '1 tablespoon organic Shatavari root powder',
        '250ml organic Grass-Fed A2 Cow Milk (or Almond Milk)',
        '2 tablespoons Basmati Rice (washed & soaked)',
        'A pinch of Saffron (Kesar) strands',
        '1 teaspoon rock candy (Mishri) powder',
        '4 organic Almonds (soaked overnight, peeled & sliced)'
      ],
      instructions: [
        'Pour milk into a thick copper or stainless steel pan and bring to a slow boil on medium heat.',
        'Drain basmati rice, mash it slightly, and slowly stir it into the boiling milk.',
        'Reduce flame to low and let it simmer for 15 minutes until rice turns completely soft and mushy.',
        'Stir in the Shatavari root powder, saffron strands, and mishri rock candy powder.',
        'Stir continuously for 3 minutes to dissolve the herbal structure thoroughly into the creamy texture.',
        'Turn off the heat, ladle warm kheer in a silver or ceramic bowl, garnish with sliced almonds, and enjoy warm.'
      ],
      clinicalBenefit: 'Shatavari (Asparagus racemosus) acts as a high-potency phytoestrogen root. Simmering it in grass-fed fats enables optimal systemic absorption, relieving skin dryness and joint stiffness.'
    },
    {
      id: 'rec_3',
      name: 'Cardamom & Fennel Moon Brew',
      tag: 'SLEEP CONTINUITY',
      prepTime: '8 mins',
      ayurvedicIndex: 'Nervine Sedative',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A gentle bedtime drink that silences evening restlessness, settles hot heartbeats, and invites deep rest.',
      ingredients: [
        '2 green Cardamom pods (Elaichi), crushed',
        '1 teaspoon organic Fennel seeds (Saunf)',
        '200ml organic Oat Milk or Almond Milk',
        '1/2 teaspoon organic Nutmeg (Jaiphal) powder',
        '1/2 teaspoon raw honey (stirred when cooled)'
      ],
      instructions: [
        'In a heavy-bottomed pot, mix the milk with the crushed cardamoms and fennel seeds.',
        'Simmer the mixture on medium flame for 5 minutes, allowing cardamom oils to release.',
        'Stir in the Jaiphal nutmeg powder and boil for another 60 seconds.',
        'Strain the aromatic moon tea into a cup through a fine metal sieve.',
        'Allow it to cool to warm, then stir in raw honey. Sip slowly 30 minutes before sleep.'
      ],
      clinicalBenefit: 'Nutmeg contains natural calming compounds which ease central nervous tension and quiet hyperactive thoughts. Fennel seeds dissolve inner digestive gases to prevent midnight flushes.'
    }
  ];

  const handleToggleStep = (stepIdx: number) => {
    if (completedSteps.includes(stepIdx)) {
      setCompletedSteps(prev => prev.filter(i => i !== stepIdx));
    } else {
      setCompletedSteps(prev => [...prev, stepIdx]);
    }
  };

  const handleBackToCatalog = () => {
    setSelectedRecipe(null);
    setCompletedSteps([]);
  };

  return (
    <div className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER SECTION */}
      <div className="border-b border-nivarra-border dark:border-[#2C283A] pb-6">
        <span className="text-xs uppercase tracking-widest text-[#5BAF97] font-bold bg-[#5BAF97]/10 px-3 py-1 rounded-full text-[#5BAF97]">RECIPES</span>
        <h1 className="text-3xl font-bold mt-2 text-nivarra-text-primary tracking-tight">Satvik Kitchen</h1>
        <p className="text-sm text-nivarra-text-secondary leading-relaxed font-normal mt-1.5 max-w-2xl">
          Explore recipes and culinary formulas balanced specifically to soothe vasomotor symptoms and maintain healthy physical comfort.
        </p>
      </div>

      {selectedRecipe ? (
        
        // RECIPE WORKSPACE DETAILS VIEW
        <div className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card p-6 md:p-8 space-y-6">
          <button 
            type="button"
            onClick={handleBackToCatalog}
            className="flex items-center gap-1.5 text-xs font-bold text-[#c4789e] hover:text-[#e8a0b4] transition-colors border border-nivarra-rose/20 hover:border-nivarra-rose/40 px-4 py-2 rounded-xl bg-nivarra-surface/85 shadow-xs cursor-pointer tracking-wider"
          >
            <ArrowLeft size={14} />
            <span>BACK TO KITCHEN RECIPES</span>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            
            {/* Left Col - Recipe Info */}
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-white bg-nivarra-rose p-2.5 rounded-lg inline-block uppercase tracking-wider">
                {selectedRecipe.tag}
              </span>
              <h2 className="text-2xl font-bold text-nivarra-text-primary mt-1">{selectedRecipe.name}</h2>
              <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">{selectedRecipe.shortDesc}</p>
              
              <div className="flex gap-4 text-xs font-semibold text-nivarra-text-secondary pt-2">
                <span className="flex items-center gap-1.5"><Clock size={14} /> Time: {selectedRecipe.prepTime}</span>
                <span className="flex items-center gap-1.5"><Star size={14} /> Spec: {selectedRecipe.ayurvedicIndex}</span>
              </div>

              {/* Clinical Benefit Highlight */}
              <div className="bg-[#5BAF97]/10 dark:bg-[#5BAF97]/5 border border-[#5BAF97]/30 p-5 rounded-2xl">
                <h4 className="text-xs font-bold text-[#5BAF97] uppercase mb-1.5 flex items-center gap-1.5">
                  <ChefHat size={14} /> CLINICAL NUTRITIONAL BENEFIT
                </h4>
                <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                  {selectedRecipe.clinicalBenefit}
                </p>
              </div>

              {/* Ingredients list */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-widest">Ingredients Details</h3>
                <ul className="space-y-2 text-xs text-nivarra-text-secondary font-normal">
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex gap-2 items-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#5BAF97] shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Col - Step checklist */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-nivarra-text-primary uppercase tracking-widest border-b border-nivarra-border pb-2">Preparation Instructions</h3>
              <div className="space-y-4">
                {selectedRecipe.instructions.map((inst, idx) => {
                  const isDone = completedSteps.includes(idx);
                  return (
                    <div 
                      key={idx}
                      onClick={() => handleToggleStep(idx)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all flex gap-3 ${isDone ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-nivarra-base border-nivarra-border hover:border-[#5BAF97]/20'}`}
                    >
                      <div className="pt-0.5 shrink-0">
                        <Check size={16} className={isDone ? 'text-emerald-500' : 'text-nivarra-text-muted'} />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold text-nivarra-text-muted select-none">STEP {idx + 1}</span>
                        <p className={`text-xs text-nivarra-text-secondary mt-0.5 leading-relaxed font-normal ${isDone ? 'line-through opacity-60' : ''}`}>
                          {inst}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {completedSteps.length === selectedRecipe.instructions.length && (
                <div className="bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 p-4 rounded-xl font-bold text-xs text-center border border-emerald-500/30 animate-pulse flex items-center justify-center gap-1.5">
                  <Sparkle size={20} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Formula fully prepared according to Satvik wellness guidelines!</span>
                </div>
              )}
            </div>

          </div>

        </div>

      ) : (
        
        // CATALOG GRID VIEW
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recipes.map(rec => (
            <div 
              key={rec.id}
              className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card overflow-hidden flex flex-col justify-between hover:border-nivarra-rose/45 transition-all group"
            >
              
              {/* Product Card Visuals */}
              <div className="relative h-44 overflow-hidden bg-nivarra-base/10">
                <img 
                  referrerPolicy="no-referrer"
                  src={rec.image} 
                  alt={rec.name} 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-emerald-500 text-white text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md">
                  {rec.prepTime} Prep
                </span>
              </div>

              {/* Product description content */}
              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold tracking-widest text-[#5BAF97] uppercase block mb-1">
                    {rec.tag}
                  </span>
                  <h3 className="text-lg text-nivarra-text-primary font-bold leading-snug">
                    {rec.name}
                  </h3>
                  <p className="text-xs text-nivarra-text-secondary font-normal mt-1.5 leading-relaxed">
                    {rec.shortDesc.slice(0, 110)}...
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-nivarra-border/20 mt-2">
                  <span className="text-[10px] text-nivarra-text-muted font-bold tracking-widest uppercase">
                    Ayurvedic Diet
                  </span>
                  <button 
                    type="button"
                    onClick={() => setSelectedRecipe(rec)}
                    className="text-nivarra-rose font-bold text-xs flex items-center gap-1 hover:underline cursor-pointer border-none bg-transparent"
                  >
                    <span>View Recipe</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      )}

    </div>
  );
}
export { KitchenPage };
