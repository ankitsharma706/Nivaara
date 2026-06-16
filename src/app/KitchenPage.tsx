/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { 
  ChefHat, Sparkles, Clock, Check, Heart, 
  ChevronRight, ArrowLeft, Star, Salad
} from 'lucide-react';

interface Recipe {
  id: string;
  name: string;
  benefitCategory: 'Estrogen Support' | 'Bone Strength' | 'Anti-Inflammatory' | 'Mood Elevation' | 'Sleep Support' | 'Heart Health';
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
  const { t, darkMode } = useThemeLanguage();
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  const recipes: Recipe[] = [
    // --- ESTROGEN SUPPORT ---
    {
      id: 'est_1',
      benefitCategory: 'Estrogen Support',
      name: 'Shatavari Ladoo',
      tag: 'Phytoestrogen Adaptogen',
      prepTime: '20 mins',
      ayurvedicIndex: 'Rasayana & Pitta Balancer',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Rich, sweet rolled adaptogenic spheres infused with Shatavari root to replenish delicate feminine tissues and cool core heat flushes.',
      ingredients: [
        '1 cup roasted Whole Wheat flour (or Almond flour)',
        '2 tablespoons organic Shatavari root powder',
        '4 tablespoons Grass-Fed warm Ghee',
        '1/3 cup Jaggery powder (Gur)',
        '1/2 teaspoon Cardamom powder',
        '2 tablespoons chopped dry Pistachios and Cashews'
      ],
      instructions: [
        'In a heavy pan, melt the Ghee and roast the flour on low flame until it releases a sweet, warm aroma.',
        'Remove from heat, then thoroughly fold in the Shatavari root powder and Cardamom powder.',
        'Allow the mixture to cool to warm, then stir in the jaggery powder until fully dissolved.',
        'Squeeze and roll the warm mixture into perfect 1-inch spherical ladoos.',
        'Garnish the top of each ladoo with sliced pistachios and cashew halves. Take one with warm water.'
      ],
      clinicalBenefit: 'Shatavari (Asparagus racemosus) acts as a high-potency phytoestrogen root. Simmering it in grass-fed fats enables optimal systemic absorption, relieving skin dryness and joint stiffness.'
    },
    {
      id: 'est_2',
      benefitCategory: 'Estrogen Support',
      name: 'Flaxseed & Banana Smoothie',
      tag: 'Lignan-Rich Balance',
      prepTime: '8 mins',
      ayurvedicIndex: 'Vata-Soothing Liquid',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A rich, creamy estrogen-supportive smoothie blending flax lignans with mineral-dense bananas to prevent vasomotor spikes.',
      ingredients: [
        '2 tablespoons fresh ground Flaxseed powder (Alsi)',
        '1 ripe medium Banana, sliced',
        '250ml unsweetened Almond Milk or Oat Milk',
        '1/4 teaspoon ground Cinnamon powder',
        '1 teaspoon Raw Honey or Maple syrup',
        '1/2 tablespoon Almond butter'
      ],
      instructions: [
        'Ensure the flaxseeds are freshly mill-ground to keep their bioactive lignans fully intact.',
        'Toss the ripe banana slices, flaxseed powder, and almond butter into a clean high-speed blender container.',
        'Pour in the almond milk, then dust with cinnamon powder.',
        'Blend on high speed for 90 seconds until the mixture is beautifully smooth and frothy.',
        'Pour into a tall glass, drizzle with raw honey and drink immediately. Excellent as a cooling morning fuel.'
      ],
      clinicalBenefit: 'Flaxseeds are the richest plant source of lignans, which exert mild estrogenic effects in the body to help cushion estrogen decline. Bananas offer magnesium to soothe muscle and vascular systems.'
    },
    {
      id: 'est_3',
      benefitCategory: 'Estrogen Support',
      name: 'Red Lentil & Fennel Soup',
      tag: 'Vasomotor Heat Dissolver',
      prepTime: '25 mins',
      ayurvedicIndex: 'Pitta & Kapha-clearing',
      image: 'https://images.unsplash.com/photo-1547592165-e1d17fed6005?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A comforting, warm red lentil soup cooked with cooling fennel bulb and seeds to encourage vascular heat release.',
      ingredients: [
        '1/2 cup organic split Red Lentils (Masoor dal), washed',
        '1/2 cup fresh Fennel bulb, finely diced',
        '1 teaspoon Fennel seeds (Saunf)',
        '1/2 inch fresh Ginger root, minced',
        '3 cups pure water or vegetable stock',
        '1 teaspoon Lemon juice',
        'A pinch of Rock Salt (Saindhava Lavana)'
      ],
      instructions: [
        'In a medium saucepan, dry-roast the fennel seeds on medium heat until they release their bright essential oils.',
        'Add the minced ginger and diced fresh fennel bulb, stirring for 2 minutes over medium-low heat.',
        'Add the washed split red lentils and pour in the water or vegetable stock.',
        'Bring the soup to a boil, then reduce heat to low, cover with a lid, and let simmer for 15-18 minutes.',
        'Stir nicely until lentils are fully dissolved. Serve warm with a touch of lemon juice and a pinch of Saindhava salt.'
      ],
      clinicalBenefit: 'Red lentils provide easily digestible, estrogen-friendly plant proteins. Fennel seeds and fresh fennel bulb are loaded with cooling phyto-anethole, which calms sudden core body heat surges.'
    },
    {
      id: 'est_4',
      benefitCategory: 'Estrogen Support',
      name: 'Sesame Chikki',
      tag: 'Phytoestrogen Crunch',
      prepTime: '15 mins',
      ayurvedicIndex: 'Vata & Bone Rebuilder',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A traditional brittle sweet packed with phytoestrogens and plant-based calcium from sesame seeds and iron-rich jaggery.',
      ingredients: [
        '1/2 cup white Sesame seeds (Til)',
        '1/3 cup organic powdered Jaggery',
        '1 teaspoon organic Ghee',
        '1/4 teaspoon cardamom powder'
      ],
      instructions: [
        'In a heavy skillet, dry-roast the sesame seeds on low flame until they turn light golden and release a nutty aroma.',
        'In another pan, heat the ghee and jaggery on low flame, stirring continuously until the jaggery melts into a thick syrup.',
        'Add roasted sesame seeds and cardamom to the jaggery syrup, folding rapidly to envelope the seeds.',
        'Quickly pour the mixture onto an oiled marble slab or baking sheet, rolling it flat to 3mm thickness with a greased pin.',
        'While still warm, score the surface with a knife into square shapes. Allow to cool completely and snap into crunchy tiles.'
      ],
      clinicalBenefit: 'Sesame seeds (Sesamum indicum) are rich in sesamin, a powerful plant lignan that binds to estrogen receptors, modulating hormonal responses. Jaggery supplies bioavailable plant iron.'
    },

    // --- BONE STRENGTH ---
    {
      id: 'bone_1',
      benefitCategory: 'Bone Strength',
      name: 'Ragi & Drumstick Leaves Roti',
      tag: 'Osseous Calcium Matrix',
      prepTime: '20 mins',
      ayurvedicIndex: 'Asti-Dhatu Nourishing',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'High-calcium Finger Millet (Ragi) flatbread folded with fresh, iron-rich drumstick (Moringa) leaves to reinforce aging bones.',
      ingredients: [
        '1 cup organic Ragi (Finger Millet) flour',
        '1/2 cup fresh Moringa (Drumstick) leaves, chopped',
        '1/2 cup hot water (to bind)',
        '1 small Onion, finely chopped',
        '1/2 teaspoon Cumin seeds',
        '1 teaspoon Ghee (for roasting)'
      ],
      instructions: [
        'In a mixing bowl, blend the ragi flour, shredded moringa leaves, chopped onion, and cumin seeds.',
        'Gradually pour in the hot water, stirring with a wooden spoon first, then hand-kneading into a soft, supple dough.',
        'Tear off a billiard-ball-sized dough portion and pat it flat onto a wet muslin cloth or greased paper into a round roti.',
        'Gently transfer the flattened roti onto a hot cast-iron pan (Tawa) on medium-high heat.',
        'Drizzle a few drops of ghee around the sides, roasting for 2-3 minutes on each side until cooked and crisp. Eat warm.'
      ],
      clinicalBenefit: 'Ragi contains the highest calcium density among millets (344mg per 100g), which repairs bone mineral density (Asti-Dhatu). Moringa provides Vitamin K and essential bone-forming minerals.'
    },
    {
      id: 'bone_2',
      benefitCategory: 'Bone Strength',
      name: 'Til & Gur Energy Balls',
      tag: 'Mineral Density Spheres',
      prepTime: '15 mins',
      ayurvedicIndex: 'Dhatu-Sustaining Rasayana',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A quick, delectable bite containing sesame calcium combined with rich minerals to nurture joint health and lumbar strength.',
      ingredients: [
        '1 cup black or white Sesame seeds',
        '1/2 cup organic grated organic Jaggery',
        '2 tablespoons crushed Peanuts (roasted)',
        '1/2 teaspoon Ginger powder (Sunthi)'
      ],
      instructions: [
        'Roast the sesame seeds in a heavy pan under a low flame until they begin to pop.',
        'In a heavy saucepan, melt the jaggery with a tablespoon of water, simmer for 3 minutes until thick and bubbly.',
        'Stir in roasted sesame seeds, crushed peanuts, and dry ginger powder into the hot jaggery mixture.',
        'Switch off the heat, let it cool for 2 minutes so you can handle it safely.',
        'Wet your hands with water or grease them with ghee, squeeze and roll the warm mixture into small, tight energy spheres.'
      ],
      clinicalBenefit: 'Sesame seeds possess exceptional calcium and copper concentrations to safeguard cartilage. Grateful addition of ginger powder (Sunthi) promotes digestion and limits metabolic vascular blockages.'
    },
    {
      id: 'bone_3',
      benefitCategory: 'Bone Strength',
      name: 'Paneer & Palak Sabji',
      tag: 'Calcium-Protein Synergy',
      prepTime: '22 mins',
      ayurvedicIndex: 'Kapha & Asti support',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A warm, savory dish combining steamed fresh spinach and soft paneer cubes to enhance structural bone health and strength.',
      ingredients: [
        '150g fresh Paneer, cubed',
        '2 cups fresh Spinach (Palak) leaves, washed & blanched',
        '1/2 teaspoon Turmeric powder',
        '1/2 teaspoon Cumin seeds',
        '1/2 teaspoon coriander powder',
        '1 tablespoon cold pressed Mustard or Coconut oil'
      ],
      instructions: [
        'Blanch the spinach leaves quickly in boiling water for 1 minute, drain, and pureé until smooth and bright green.',
        'In a pan, heat the cooking oil and crackle the cumin seeds over moderate heat.',
        'Add pureéd spinach, turmeric powder, and coriander powder, cooking for about 4-5 minutes.',
        'Gently fold in the fresh paneer cubes and let them simmer inside the green purée for 3 minutes.',
        'Serve with whole-wheat rotis or steamed brown rice. Consume during warm mid-day hours.'
      ],
      clinicalBenefit: 'Paneer delivers clean, highly bioavailable milk proteins and active calcium. Spinach contains vital iron and Vitamin K, which help bind calcium molecules directly to the skeletal bones.'
    },
    {
      id: 'bone_4',
      benefitCategory: 'Bone Strength',
      name: 'Moringa Powder Golden Milk',
      tag: 'Skeletal Tonic',
      prepTime: '10 mins',
      ayurvedicIndex: 'Vata-Pacifying Joint Balm',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A rich infusion of organic moringa powder, curcumin, and warm milk to fortify bone structures and alleviate joint stiffness.',
      ingredients: [
        '1/2 teaspoon organic Moringa powder',
        '1/2 teaspoon organic Turmeric powder',
        '250ml warm organic cow milk or Oat milk',
        'A pinch of Black Pepper',
        '1/4 teaspoon organic Ghee'
      ],
      instructions: [
        'Pour milk into a saucepan and bring to a slow boil on medium-low flame.',
        'Stir in the moringa powder, turmeric powder, and a tiny pinch of black pepper (which activates curcumin).',
        'Reduce the flame, simmer for 3 minutes to fuse the herbal powder structure.',
        'Turn off the heat, add the ghee, and pour between two cups three times to froth the golden brew.',
        'Drink warm. This is highly beneficial before bedtime or during chilly sunrise hours.'
      ],
      clinicalBenefit: 'Moringa provides a unique array of anti-inflammatory holds. When cooked inside golden milk, it aids metabolic absorption of calcium and relieves aching knees or joints significantly.'
    },

    // --- ANTI-INFLAMMATORY ---
    {
      id: 'inf_1',
      benefitCategory: 'Anti-Inflammatory',
      name: 'Haldi Adrak Kadha',
      tag: 'Curcumin-Ginger Extraction',
      prepTime: '10 mins',
      ayurvedicIndex: 'Ama-Digesting Decoction',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A hot botanical concentrate crafted from fresh turmeric rhizomes and spicy ginger to extinguish vascular inflammation.',
      ingredients: [
        '1 inch fresh Turmeric root, bruised or grated',
        '1/2 inch fresh Ginger root, grated',
        '4-5 Tulsi (Holy Basil) leaves',
        '1/2 teaspoon crushed Coriander seeds',
        '300ml pure spring water'
      ],
      instructions: [
        'Place the fresh turmeric and grated ginger into a small saucepan of water.',
        'Add the Tulsi leaves and crushed coriander seeds.',
        'Boil the mixture on high heat first, then reduce flame to low and let simmer for 7 minutes until reduced to 200ml.',
        'Strain the bright amber decoction through a fine metal sieve directly into a glass.',
        'Allow to cool slightly to warm. Sip slowly, savoring the spicy botanical warmth.'
      ],
      clinicalBenefit: 'Fresh turmeric contains curcumin, a clinical-grade blocker of systemic pro-inflammatory cytokines. Ginger contains gingerols, which ease vasomotor tissue inflammation.'
    },
    {
      id: 'inf_2',
      benefitCategory: 'Anti-Inflammatory',
      name: 'Amla & Ginger Chutney',
      tag: 'Antioxidant Squeeze',
      prepTime: '12 mins',
      ayurvedicIndex: 'Agni-Kindling Chutney',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A raw, tangy condiment made of Indian Gooseberry (Amla) and grated ginger, packed with vitamin C to cool tissues.',
      ingredients: [
        '3 fresh Amla (Indian Gooseberry), steamed & de-seeded',
        '1/2 inch fresh Ginger root',
        '1/4 cup fresh green Coriander leaves',
        '1/2 teaspoon roasted Cumin seeds',
        'A pinch of Rock Salt'
      ],
      instructions: [
        'Chop the steamed gooseberries into small pieces, discarding the solid inner seeds.',
        'Combine the amla pieces, ginger, coriander leaves, roasted cumin seeds, and rock salt in a small blender container.',
        'Add 2 tablespoons of water, pulse gently until it blends into a textured, bright green paste.',
        'Transfer to a clean glass jar.',
        'Enjoy 1 tablespoon alongside afternoon lunch. Keeps digestion clean and cools cellular heat structures.'
      ],
      clinicalBenefit: 'Amla is an ultimate botanical powerhouse containing massive natural Vitamin C, protecting delicate vascular systems. Ginger activates digestive fire (Agni) to sweep away inflammatory residues.'
    },
    {
      id: 'inf_3',
      benefitCategory: 'Anti-Inflammatory',
      name: 'Methi Paratha',
      tag: 'Mucosal Defense Flatbread',
      prepTime: '20 mins',
      ayurvedicIndex: 'Joint & Vata Lubricant',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Soft flatbread made of whole-wheat and fresh young fenugreek leaves (Methi) to soothe morning joint stiffening.',
      ingredients: [
        '1 cup Whole Wheat flour (Atta)',
        '1 cup fresh Fenugreek leaves (Methi), finely chopped',
        '1/4 teaspoon Turmeric powder',
        '1/2 teaspoon Ajwain (Carom) seeds',
        '1 teaspoon warm Ghee'
      ],
      instructions: [
        'Knead Whole Wheat flour, chopped fenugreek leaves, turmeric, ajwain seeds, and 1 teaspoon of warm water into soft dough.',
        'Knead patiently until smooth, then let it rest for 10 minutes covered.',
        'Roll dough into small, circular balls, then roll out flat on a dusted board.',
        'Cook on hot tawa over medium flame, brushing lightly with ghee until golden brown dots appear on both sides.',
        'Serve with cool curd or mint chutney during morning hours.'
      ],
      clinicalBenefit: 'Fresh fenugreek leaves contain unique anti-inflammatory glycosides which quieten systemic arthritis structures. Ajwain seeds (Carom) contain thymol to relieve gas buildup.'
    },
    {
      id: 'inf_4',
      benefitCategory: 'Anti-Inflammatory',
      name: 'Chia & Coconut Pudding',
      tag: 'Omega-3 Membrane Cooler',
      prepTime: '10 mins',
      ayurvedicIndex: 'Cooling & Rehydrating',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A cooling, thick pudding loaded with essential plant fats and Omega-3 fatty acids to soothe raw tissue elements.',
      ingredients: [
        '3 tablespoons organic Chia seeds',
        '200ml organic unsweetened Coconut milk',
        '1/2 teaspoon vanilla bean extract',
        'A tiny pinch of Cinnamon powder',
        '1 tablespoon chopped raw dry Almonds'
      ],
      instructions: [
        'Place the chia seeds in a clean glass jar or ceramic dessert bowl.',
        'Pour in the coconut milk, then stir in the vanilla extract and cinnamon powder.',
        'Use a spoon to mix carefully for 2 minutes to ensure no chia seeds clump at the bottom.',
        'Leave to soak in the refrigerator or room temperature for at least 4 hours (or overnight).',
        'Top with sliced almonds and enjoy as a cool, anti-inflammatory morning treat.'
      ],
      clinicalBenefit: 'Chia seeds act as elite vehicles for Omega-3 fatty acids, which suppress systemic tissue inflammation. Coconut milk cools local pitta (heat) elements in the intestinal linings.'
    },

    // --- MOOD ELEVATION ---
    {
      id: 'mood_1',
      benefitCategory: 'Mood Elevation',
      name: 'Walnut & Date Energy Balls',
      tag: 'Tryptophan Brain Sweets',
      prepTime: '15 mins',
      ayurvedicIndex: 'Prana-Awakening Ojas',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Delectable, sweet bites combining rich dates and brain-nourishing walnuts to dispel sudden transient emotional valleys.',
      ingredients: [
        '1 cup soft, pitted Medjool Dates',
        '1 cup raw organic Walnuts (Akhrot)',
        '1/4 teaspoon ground Cardamom',
        '1/2 teaspoon dry Rose petals (edible)'
      ],
      instructions: [
        'Toast the raw walnuts lightly in a dry pan for 2 minutes over low heat.',
        'Combine the toasted walnuts and pitted soft dates in a food processor container.',
        'Add the cardamom powder and pulse until the dates and walnuts combine into a textured, sticky mass.',
        'Roll into small bite-sized balls with greased hands.',
        'Roll each ball across a bed of crushed organic rose petals to create a highly aromatic visual aesthetic. Take 1-2 daily.'
      ],
      clinicalBenefit: 'Walnuts contain high levels of alpha-linolenic acid and magnesium, encouraging healthy brain synapse function. Dates stimulate serotonin-linked hormone release, easing sudden mood changes.'
    },
    {
      id: 'mood_2',
      benefitCategory: 'Mood Elevation',
      name: 'Ashwagandha Halwa',
      tag: 'Nervine Rejuvenative',
      prepTime: '20 mins',
      ayurvedicIndex: 'Balya & Mind-Calmer',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A warm semolina and ghee dessert whipped with organic ashwagandha adaptogens to combat mental fatigue and balance moods.',
      ingredients: [
        '1/2 cup Semolina (Suji)',
        '1 teaspoon organic Ashwagandha powder',
        '3 tablespoons warm Ghee',
        '1/3 cup brown Sugar or Mishri',
        '1.5 cups hot Water'
      ],
      instructions: [
        'Heat the semi-solid Ghee in a saucepan on low flame, then toast semolina until golden and fragrant.',
        'Gradually whisk in the hot water and sugar, stirring continuously to prevent lumps.',
        'Let the semolina absorb the liquid, swelling into a thick paste on a low simmer.',
        'Sprinkle the ashwagandha powder evenly over the hot pudding, stirring vigorously to fold completely.',
        'Cover for 1 minute, turn off heat, and serve in bowls. Highly restorative in the twilight hours.'
      ],
      clinicalBenefit: 'Ashwagandha (Withania somnifera) is an elite adaptogenic root that down-regulates cortisol levels (stress hormone), supporting robust emotional resilience and balancing mood fluctuations.'
    },
    {
      id: 'mood_3',
      benefitCategory: 'Mood Elevation',
      name: 'Banana & Oat Pancakes',
      tag: 'Serotonin Optimizer',
      prepTime: '15 mins',
      ayurvedicIndex: 'Sattva-Reinforcing Pancake',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Nourishing pancakes of rolled oats and rich bananas to optimize neurotransmitter health and bring comfort.',
      ingredients: [
        '1/2 cup rolled Oats, ground to flour',
        '1 ripe Banana, mashed',
        '1/2 cup Almond milk',
        '1/4 teaspoon organic vanilla extract',
        '1/2 teaspoon pure cold pressed coconut oil'
      ],
      instructions: [
        'In a bowl, mix oat flour, mashed banana, almond milk, and vanilla extract into a thick, uniform pancake batter.',
        'Let the batter rest for 3 minutes to settle the fiber structure.',
        'Heat coconut oil in a non-stick frying pan, ladling the batter into thick circular discs.',
        'Cook on low-medium flame for 3 minutes on each side until tiny bubbles rise and stay firm.',
        'Enjoy plain or with fresh berries or raw honey. It is a blissful Sattvic breakfast.'
      ],
      clinicalBenefit: 'Oats provide complex carbohydrates which assist the brain in absorbing tryptophan. Banana offers vitamin B6 and potassium, essential cofactors in synthesizing mood-stabilizing serotonin.'
    },
    {
      id: 'mood_4',
      benefitCategory: 'Mood Elevation',
      name: 'Saffron & Warm Milk',
      tag: 'Cheer and Warmth Brew',
      prepTime: '8 mins',
      ayurvedicIndex: 'Ojas-Builder & Heart Opener',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Warmly boiled A2 cow milk or creamy almond milk infused with hand-picked Kashmiri saffron to foster emotional warmth.',
      ingredients: [
        '4-5 organic Saffron (Kesar) threads',
        '250ml pure Almond milk or cow milk',
        '1/4 teaspoon Cardamom powder',
        '1 teaspoon sugar candy (Mishri)'
      ],
      instructions: [
        'In a heavy pot, bring the choice milk to a boil over medium heat.',
        'Crush the saffron threads gently between your fingers, adding them directly to the simmering milk.',
        'Stir cardamom and mishri sweet powder into the milk, letting it simmer for 5 minutes as it turns a pastel yellow flavor.',
        'Remove from heat, then use a spoon to foam the top of the milk.',
        'Sip slowly under dim twilight. Calms immediate restlessness and wraps thoughts in emotional safety.'
      ],
      clinicalBenefit: 'Saffron possesses crocin and safranal, bioactive compounds which behave clinically as mood boosters by modulating serotonin and dopamine pathways, bringing peace to anxious nerves.'
    },

    // --- SLEEP SUPPORT ---
    {
      id: 'sleep_1',
      benefitCategory: 'Sleep Support',
      name: 'Brahmi & Almond Milk',
      tag: 'Cognitive Nocturnal Silencer',
      prepTime: '10 mins',
      ayurvedicIndex: 'Nervine Restorative',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Warm, cozy almond milk brewed with brain-supportive Brahmi herb to silence racing midnight thoughts.',
      ingredients: [
        '1/2 teaspoon organic Brahmi powder',
        '250ml warm, fresh organic Almond milk',
        '1/4 teaspoon Nutmeg powder',
        '1/2 teaspoon organic raw honey'
      ],
      instructions: [
        'In a small pot, simmer the almond milk over medium-low heat.',
        'Sprinkle in the Brahmi powder and ground nutmeg, stirring gently to prevent settling.',
        'Let the milk cook slowly for 4 minutes so the water-soluble Brahmi molecules fully blend.',
        'Cool to a perfectly comfortable warm temperature.',
        'Stir in raw honey and drink 30 minutes before laying down to sleep. Quiets cognitive loops.'
      ],
      clinicalBenefit: 'Brahmi (Bacopa monnieri) acts directly on the nervous system to ease anxiety and reduce evening mental static. Nutmeg contains natural sedation aids that help maintain deep stages of sleep.'
    },
    {
      id: 'sleep_2',
      benefitCategory: 'Sleep Support',
      name: 'Tart Cherry & Rose Water Drink',
      tag: 'Phyto-Melatonin Refresher',
      prepTime: '5 mins',
      ayurvedicIndex: 'Pitta-Cooler bedtime',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A cooling, tart cherry nectar combined with organic edible rose botanicals to calm physical heat surges before sleeping.',
      ingredients: [
        '120ml organic unsweetened Tart Cherry juice',
        '1 teaspoon organic culinary Rose Water',
        '100ml warm or room-temp pure water',
        '1/4 teaspoon Fennel powder'
      ],
      instructions: [
        'Pour pure unsweetened tart cherry juice into a clear glass chalice.',
        'Stir in the culinary rose water and fennel powder.',
        'Dilute with room-temp water so it is extremely easy on late-night digestion.',
        'Slowly mix with a spoon to ensure rose vapors rise.',
        'Enjoy right after dinner. Calms vascular heat structures so you sleep beautifully.'
      ],
      clinicalBenefit: 'Tart cherries are a rare edible source of plant-derived melatonin, promoting sleep circadian cycles. Rose water cools excessive Pitta (heat) structures, reducing midnight hot flushes.'
    },
    {
      id: 'sleep_3',
      benefitCategory: 'Sleep Support',
      name: 'Nutmeg & Honey Warm Milk',
      tag: 'Sedative Bedtime Brew',
      prepTime: '8 mins',
      ayurvedicIndex: 'Nidra-Generating Moon Milk',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A traditional warm evening brew containing grated fresh nutmeg to calm raw neural pathways and invite sound rest.',
      ingredients: [
        '250ml organic Grass-Fed whole milk or Oat milk',
        '1/2 teaspoon fresh-grated grand Nutmeg (Jaiphal)',
        '2 green Cardamom pods, crushed',
        '1/2 teaspoon pure raw Honey'
      ],
      instructions: [
        'Bring your choice milk to a boil along with the crushed cardamom pods.',
        'Reduce the heat and grate fresh nutmeg directly into the bubbling container.',
        'Simmer for 3 minutes to fuse the aromatic nutmeg essential oils completely.',
        'Strain the warm brew through a metal sieve into a mug.',
        'Allow it to settle to warm, then stir in raw honey. Sip slowly in a quiet environment.'
      ],
      clinicalBenefit: 'Nutmeg contains natural calming compounds which ease central nervous tension and quiet hyperactive thoughts. Cardamom dissolves inner digestive gases to prevent midnight flushes.'
    },
    {
      id: 'sleep_4',
      benefitCategory: 'Sleep Support',
      name: 'Chamomile & Tulsi Tea',
      tag: 'Somatic Sunset Steep',
      prepTime: '6 mins',
      ayurvedicIndex: 'Vata & Pitta-Soothe Tea',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'An aromatic evening herbal infusion of calming Chamomile petals and holy Tulsi leaves to relax tension and wind down.',
      ingredients: [
        '1 teaspoon dried Chamomile flowers',
        '5-6 fresh Holy Basil (Tulsi) leaves',
        '250ml pure boiling water',
        'A small slice of fresh Lemon'
      ],
      instructions: [
        'Place dried chamomile flowers and fresh Tulsi leaves inside a preheated ceramic teapot.',
        'Pour boiling water over the herbs, covering the container immediately with its lid.',
        'Allow the herbs to steep for 5 minutes, trapping all volatile calming vaporous molecules inside.',
        'Strain into a tea bowl, then place a tiny slice of lemon on top.',
        'Hold the warm cup, inhale the herbaceous calming mist, and sip gently before bedtime.'
      ],
      clinicalBenefit: 'Chamomile contains apigenin, an antioxidant that binds to receptors in the brain, reducing anxiety and initiating sleep. Tulsi acts as an adaptogen that lowers biological stress markers.'
    },

    // --- HEART HEALTH ---
    {
      id: 'hrt_1',
      benefitCategory: 'Heart Health',
      name: 'Oats & Vegetable Upma',
      tag: 'Cardiovascular Fiber',
      prepTime: '15 mins',
      ayurvedicIndex: 'Meda-Dhatu scraper',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A savory oat porridge tossed with green beans, diced carrots and split peas to support healthy arterial structures.',
      ingredients: [
        '1 cup organic rolled Oats, roasted',
        '1/2 cup mixed diced carrots, green peas, and beans',
        '1/2 teaspoon warm mustard seeds',
        '6-8 fresh Curry leaves',
        '1 tablespoon cold pressed Mustard oil or Ghee',
        '1.5 cups boiling water'
      ],
      instructions: [
        'In a large pan, heat the cooking oil, crackle mustard seeds, and add fresh curry leaves.',
        'Add the diced vegetables, Sautéing on medium flame for 3 minutes.',
        'Pour in the boiling water, then slowly fold in the roasted oats while stirring to avoid clumps.',
        'Cover the pan, lower the heat, and let cook for 5 minutes until water is absorbed and oats are fluffy.',
        'Garnish with freshly grated coconut and coriander leaves. Serve warm for breakfast.'
      ],
      clinicalBenefit: 'Rolled oats contain massive beta-glucans, a soluble fiber which binds bile acids and optimizes serum lipid markers, protecting cardiovascular vessel elasticity and keeping cholesterol in balance.'
    },
    {
      id: 'hrt_2',
      benefitCategory: 'Heart Health',
      name: 'Flaxseed Chutney Powder',
      tag: 'Lipid Balancing Dust',
      prepTime: '12 mins',
      ayurvedicIndex: 'Ama & Kapha-clearing',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A clean, spicy flaxseed condiment high in alpha-linolenic acids (Omega-3) to support healthy vessel structures.',
      ingredients: [
        '1 cup organic Flaxseeds (Alsi)',
        '3 tablespoons skinless split Urad Dal',
        '5-6 dried red Chillies',
        '1/2 teaspoon Asafoetida (Hing) powder',
        '1/2 teaspoon Rock salt'
      ],
      instructions: [
        'Dry roast flaxseeds on low heat until they start crackling and release a warm nutty oil scent.',
        'In a separate pan, roast the urad dal and dried chillies until dal turns golden-pink.',
        'Let all ingredients cool thoroughly to room temperature to protect oil structures.',
        'Combine in a spice grinder with hing and rock salt, grinding into a coarse powder dust.',
        'Store in airtight jars. Sprinkle 1 teaspoon over daily roti, brown rice, or steamed idlees.'
      ],
      clinicalBenefit: 'Flaxseeds provide concentrated essential Alpha-linolenic omega acids and rich fibers which support arterial tissue and vascular compliance, keeping heart rate and pressure balanced.'
    },
    {
      id: 'hrt_3',
      benefitCategory: 'Heart Health',
      name: 'Amla Murabba',
      tag: 'Coronary Rebuilder',
      prepTime: '30 mins',
      ayurvedicIndex: 'Hridya (Heart-nourisher)',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'Steamed Indian gooseberries preserved is organic cardamon cardamom syrup to enhance arterial stamina.',
      ingredients: [
        '10 fresh large Amla (Gooseberry)',
        '1 cup raw organic Sugar candy (Mishri)',
        '3 Cardamom pods, bruised',
        '2 cups water'
      ],
      instructions: [
        'Prick the raw amlas with a clean fork and steam them for 10 minutes until they soften slightly.',
        'Prepare the sugar syrup by dissolving mishri sweet candy in 2 cups of boiling water.',
        'Add steamed amlas and bruised cardamoms to the boiling mishri syrup.',
        'Simmer on a very low flame for 15-20 minutes as the amla segments absorb the cardamoms.',
        'Allow it to cool, then preserve inside clear ceramic jars. Enjoy 1 segment daily on an empty stomach.'
      ],
      clinicalBenefit: 'Indian Gooseberry (Amla) is highly valued as a hridya tonic. It directly strengthens cardiac muscle integrity, lowers systemic lipid peroxidation, and improves coronary circulation metrics.'
    },
    {
      id: 'hrt_4',
      benefitCategory: 'Heart Health',
      name: 'Methi Seeds Water',
      tag: 'Glycemic-Vascular Filter',
      prepTime: '5 mins',
      ayurvedicIndex: 'Ama & Meda Scraper Juice',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
      shortDesc: 'A morning metabolic cleanser made of fenugreek seed water infusion, ideal to clean vascular and lipid blockages.',
      ingredients: [
        '1 teaspoon organic Fenugreek seeds (Methi)',
        '250ml pure spring water (room temp)',
        'A small squeeze of fresh Lemon juice'
      ],
      instructions: [
        'Rinse the fenugreek seeds under running water to clear any sediment.',
        'Add the seeds to a clean glass container containing 250ml of room-temperature pure water.',
        'Allow the seeds to steep overnight for at least 8 hours, infusing water with fibers and glycosides.',
        'The next morning, strain the pale amber fenugreek water into a glass.',
        'Add a squeeze of lemon juice and drink on an empty stomach. You can chew the soft seeds too.'
      ],
      clinicalBenefit: 'Methi seed infusion delivers rich soluble fibers and saponins. These slow triglyceride and lipid carbohydrate uptake, stabilizing blood vessels against oxidative metabolic peaks.'
    }
  ];

  const categoriesList = [
    'All',
    'Estrogen Support',
    'Bone Strength',
    'Anti-Inflammatory',
    'Mood Elevation',
    'Sleep Support',
    'Heart Health'
  ];

  const filteredRecipes = activeCategoryFilter === 'All'
    ? recipes
    : recipes.filter(r => r.benefitCategory === activeCategoryFilter);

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
    <div id="satvik-kitchen-wrapper" className="space-y-8 w-full pb-12 animate-fade-in text-nivarra-text-primary">
      
      {/* HEADER SECTION */}
      <div 
        className="bg-nivarra-surface dark:bg-[#231F2E] border border-nivarra-border/50 dark:border-white/5 rounded-[20px] shadow-card dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)] p-6 md:p-8 relative overflow-hidden transition-all duration-300"
        style={{
          background: darkMode
            ? 'linear-gradient(to right, rgba(196, 120, 158, 0.10) 0%, rgba(196, 120, 158, 0) 100%)'
            : 'linear-gradient(to right, rgba(196, 120, 158, 0.06) 0%, rgba(196, 120, 158, 0) 100%)'
        }}
      >
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full pointer-events-none" />
        
        <div className="max-w-2xl text-left space-y-2 relative z-10">
          <span className="inline-block select-none px-3 py-1 text-[#C4789E] font-semibold text-[11px] uppercase tracking-[0.06em] rounded-full border border-[#C4789E]/20 bg-[#C4789E]/10 dark:bg-[#C4789E]/15 dark:border-[#C4789E]/25">RECIPES</span>
          <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>Satvik Kitchen</h1>
          <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal mt-1.5">
            Explore nutritional recipes and clinical kitchen formulas balanced specifically for phytoestrogenic, bone, joint, and cardiovascular support during menopause.
          </p>
        </div>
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
              <span className="text-[10px] font-bold text-white bg-[#c4789e] p-2.5 rounded-lg inline-block uppercase tracking-wider">
                {selectedRecipe.tag}
              </span>
              <h2 className="text-2xl font-bold text-nivarra-text-primary mt-1">{selectedRecipe.name}</h2>
              <div className="text-xs font-semibold text-[#5BAF97] bg-[#5BAF97]/10 px-2.5 py-1 rounded-md inline-block">
                Category: {selectedRecipe.benefitCategory}
              </div>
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
                  <Sparkles size={20} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Formula fully prepared according to Satvik wellness guidelines!</span>
                </div>
              )}
            </div>

          </div>

        </div>

      ) : (
        
        // CATALOG GRID VIEW KEY CATEGORY FILTER AND GRID
        <div className="space-y-6">
          
          {/* Category selection bar */}
          <div className="flex flex-wrap gap-2 pb-2">
            {categoriesList.map(cat => {
              const isSelected = activeCategoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryFilter(cat)}
                  className={`text-xs font-bold px-4 py-2 rounded-full cursor-pointer transition-all border outline-none ${
                    isSelected
                      ? 'bg-[#5BAF97] hover:bg-[#46957e] text-white border-[#5BAF97]'
                      : 'bg-nivarra-surface hover:bg-nivarra-surface-raised text-nivarra-text-secondary border-nivarra-border/60 hover:border-nivarra-rose/25'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map(rec => (
              <div 
                key={rec.id}
                className="bg-nivarra-surface rounded-2xl border border-nivarra-border/50 shadow-card overflow-hidden flex flex-col justify-between hover:border-nivarra-rose/45 transition-all group"
              >
                
                {/* Product Card Visuals */}
                <div className="relative h-44 overflow-hidden bg-nivarra-base/10 flex items-center justify-center">
                  <img 
                    referrerPolicy="no-referrer"
                    src={rec.image} 
                    alt={rec.name} 
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      (e.currentTarget as any).src = null;
                      e.currentTarget.classList.add('hidden');
                      e.currentTarget.parentElement?.querySelector('.recipe-image-fallback')?.classList.remove('hidden');
                      e.currentTarget.parentElement?.querySelector('.recipe-image-fallback')?.classList.add('flex');
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 animate-fade-in"
                  />
                  <div className="recipe-image-fallback hidden absolute inset-0 w-full h-full flex-col items-center justify-center bg-[#C4789E]/15 text-[#C4789E] animate-fade-in">
                    <Salad size={32} />
                  </div>
                  <span className="absolute top-3 left-3 bg-[#5BAF97] text-white text-[9px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-md z-10">
                    {rec.prepTime} Prep
                  </span>
                </div>

                {/* Product description content */}
                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold tracking-widest text-[#c4789e] uppercase block mb-1">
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
                      {rec.benefitCategory}
                    </span>
                    <button 
                      type="button"
                      onClick={() => setSelectedRecipe(rec)}
                      className="text-[#c4789e] font-bold text-xs flex items-center gap-1 hover:underline cursor-pointer border-none bg-transparent"
                    >
                      <span>View Recipe</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>

      )}

    </div>
  );
}
export { KitchenPage };
