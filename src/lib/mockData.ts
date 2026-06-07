/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SpecialistProfile, Product, Recipe, Article } from '../types';

export const mockSpecialists: SpecialistProfile[] = [
  {
    id: 's1',
    name: 'Dr. Anjali Deshmukh',
    designation: 'Senior Consultant Gynaecologist & Menopause Specialist',
    specialisation: 'Obstetrics & Gynaecology, Hormone Therapy',
    languages: ['English', 'Hindi', 'Marathi'],
    fee_inr: 1200,
    bio: 'With over 22 years of clinical experience, Dr. Deshmukh specializes in guiding Indian women through the hormonal shifts of perimenopause and active menopause using evidence-based integrative therapies.',
    intro_video_url: 'https://assets.mixkit.co/videos/preview/mixkit-female-doctor-talking-to-camera-41551-large.mp4',
    is_verified: true,
    rating: 4.9,
    availability: 'Mon - Fri (10:00 AM - 4:00 PM)'
  },
  {
    id: 's2',
    name: 'Mrs. Suman Rao',
    designation: 'Clinical Nutritionist & Ayurvedic Wellness Practitioner',
    specialisation: 'Satvik Dietetics, Lifestyle Coaching, Menopausal Nutrition',
    languages: ['Hindi', 'English', 'Telugu'],
    fee_inr: 800,
    bio: 'Suman focuses on cooling dietary modifications, phytoestrogen-rich meal plans, and Ayurvedic kitchen wisdom designed specifically for hot flash reduction and bone health restoration.',
    intro_video_url: 'https://assets.mixkit.co/videos/preview/mixkit-nutritionist-speaking-to-camera-41552-large.mp4',
    is_verified: true,
    rating: 4.8,
    availability: 'Tue, Thu, Sat (11:00 AM - 6:00 PM)'
  },
  {
    id: 's3',
    name: 'Dr. Meera Vasudevan',
    designation: 'Holistic Mind therapist & Cognitive Behaviour Analyst',
    specialisation: 'Mindfulness Practitioner, CBT for Insomnia, Anxiety Relief',
    languages: ['Hindi', 'Tamil', 'Malayalam', 'English'],
    fee_inr: 1000,
    bio: 'Dr. Vasudevan helps women manage the cognitive and emotional updates of menopause — anxiety, brain fog, and disrupted sleep patterns — using gentle somatic exercises and cognitive restructuring.',
    intro_video_url: 'https://assets.mixkit.co/videos/preview/mixkit-doctor-vlogging-to-camera-41553-large.mp4',
    is_verified: true,
    rating: 5.0,
    availability: 'Wed, Sat (2:00 PM - 8:00 PM)'
  }
];

export const mockProducts: Product[] = [
  {
    id: 'p1',
    name: 'Nivarra CoolGel Relief Pillow',
    category: 'Comfort',
    price_inr: 2499,
    clinical_benefit: 'Uses advanced phase-change material (PCM) to rapidly dissipate head and neck heat during night sweats, promoting deep delta sleep.',
    badge_type: 'CommunityFavourite',
    rating: 4.8,
    image_url: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=600&auto=format&fit=crop',
    description: 'Orthopaedic design lined with instant cooling gel chambers, developed specifically to combat intense hot flashes and night sweat awakenings.'
  },
  {
    id: 'p2',
    name: 'Organic Shatavari & Ashwagandha Hormone Balance Powder',
    category: 'Supplements',
    price_inr: 799,
    clinical_benefit: 'Contains therapeutic concentration of natural phytoestrogens and adaptogens that modulate FSH values and nourish raw endocrine pathways.',
    badge_type: 'ClinicalGrade',
    rating: 4.9,
    image_url: 'https://images.unsplash.com/photo-1622484211148-7170984cfb74?q=80&w=600&auto=format&fit=crop',
    description: 'Double-standardized blend of premium grade Indian Shatavari and Ashwagandha to support general nervous vitality and hormonal transitions.'
  },
  {
    id: 'p3',
    name: 'Hydrating Vaginal Rejuvenation Comfort Balm',
    category: 'Intimate Wellness',
    price_inr: 1150,
    clinical_benefit: 'Formulated with organic sea buckthorn oil and gotu kola to restore tissue elasticity, natural lubrication, and moisture barrier integrity.',
    badge_type: 'ClinicalGrade',
    rating: 4.7,
    image_url: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=600&auto=format&fit=crop',
    description: 'Hormone-free, estrogen-mimic-free comforting balm for relieving vulvar dryness, burning sensations, and skin irritation caused by thinning membranes.'
  },
  {
    id: 'p4',
    name: 'Hormonal Harmony Cooling Infusion Tea (Fennel & Rose)',
    category: 'Functional Teas',
    price_inr: 450,
    clinical_benefit: 'Fennel seed anethole activates cooling receptors, while wild sweet rose extracts soothe Pitta imbalance and reduce active sweat duration.',
    badge_type: 'Organic',
    rating: 4.6,
    image_url: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=600&auto=format&fit=crop',
    description: '100% caffeine-free hand-blended infusion tea. Formulated strictly for cooling the metabolic core during perimenopausal peaks.'
  },
  {
    id: 'p5',
    name: 'Pelvic Resiliency Flex Trainer',
    category: 'Movement Support',
    price_inr: 3200,
    clinical_benefit: 'Targeted biofeedback resistance to strengthen the pubococcygeus (PC) muscles, preventing and reversing stress urinary incontinence.',
    badge_type: 'ExpertRecommended',
    rating: 4.5,
    image_url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    description: 'Premium medical-grade silicone pelvic floor trainer with progressive resistive spring loaded weights for safe, discrete exercise at home.'
  },
  {
    id: 'p6',
    name: 'Comprehensive Menopause Hormone Profile (At-Home)',
    category: 'Diagnostics',
    price_inr: 4800,
    clinical_benefit: 'Measures FSH, LH, Estradiol, Progesterone, and TSH via certified laboratory validation with detailed gynaecological explanations.',
    badge_type: 'ClinicalGrade',
    rating: 4.9,
    image_url: 'https://images.unsplash.com/photo-1579154204601-01588f351167?q=80&w=600&auto=format&fit=crop',
    description: 'Complete home-sample collection kit. Includes a free 15-minute verification specialist consult to decode your laboratory outputs.'
  }
];

export const mockRecipes: Recipe[] = [
  {
    id: 'r1',
    name: 'Shambhavi Shatavari Kheer',
    benefit_category: 'Cooling & Phytoestrogen Rich',
    cuisine_type: 'Maharashtrian Satvik',
    prep_time_minutes: 25,
    ingredients_json: [
      '1 tsp Shatavari powder (pure root)',
      '1 cup Raw Almond Milk (freshly ground)',
      '2 tbsp Organic Basmati Rice (washed and soaked)',
      '3-4 crushed green Cardamom pods',
      '1 tsp raw Jaggery or rock sugar',
      '5 soaked almonds (sliced thinly)'
    ],
    steps_json: [
      'Boil the almond milk in a non-stick pot with the crushed green cardamom pods.',
      'Add the soaked Basmati rice and simmer on low-medium flame till the rice grains disintegrate and thicken the milk base (about 15 mins).',
      'Stir in the Shatavari powder gently, whisking to prevent the formations of lumps.',
      'Turn off the active heating element, let the base cool for 3 minutes, then add raw jaggery or rock sugar (never boil milk with jaggery to avoid curdling).',
      'Garnish with sliced soaked almonds and serve warm or slightly cooled for natural pitta reduction.'
    ],
    clinical_callout: 'Shatavari (Asparagus racemosus) acts as a powerful botanical adaptogen rich in steroidal saponins, acting as natural precursor building blocks to balance fluctuating estrogen values.',
    image_url: 'https://images.unsplash.com/photo-1515252834346-c43485551823?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'r2',
    name: 'Cooling Cucumber-Pudina Moong Dal Soup',
    benefit_category: 'Digestive & Internal Heat Reduction',
    cuisine_type: 'South Indian Satvik',
    prep_time_minutes: 20,
    ingredients_json: [
      '1/2 cup split yellow Moong Dal',
      '1 fresh organic English cucumber (diced)',
      '1/2 cup fresh mint leaves (Pudina)',
      '1/2 tsp roasted Cumin powder (Jeera)',
      '1/4 tsp organic Turmeric powder',
      '1 tsp virgin Coconut oil',
      '1/2 tsp mustard seeds & curry leaves for tempering'
    ],
    steps_json: [
      'Wash and boil split yellow Moong Dal in 3 cups of water with turmeric powder until soft and completely creamy.',
      'Steam the diced cucumber separately for 5 minutes with a pinch of mineral salt.',
      'Blend mint leaves with cumin powder and a tablespoon of water into a rich paste.',
      'In a pan, heat coconut oil; temper mustard seeds and fresh curry leaves until they crackle.',
      'Combine boiled dal, steamed cucumber, mint-cumin paste, and temperings together. Simmer for 3 minutes on low heat. Enjoy quiet and warm.'
    ],
    clinical_callout: 'Moong dal is pure easy-to-digest protein. Cucumber combined with pudina acts as a high-affinity clinical fluid coolant, reducing vascular spasms associated with flushing symptoms.',
    image_url: 'https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'r3',
    name: 'Soothing Ashwagandha Golden Brew',
    benefit_category: 'Anxiety Relief & Sleep Aid',
    cuisine_type: 'Ayurvedic Botanical Drink',
    prep_time_minutes: 10,
    ingredients_json: [
      '1/2 tsp organic Ashwagandha powder',
      '1 cup warm whole A2 Cow Milk or fresh Oat Milk',
      '1/4 tsp pure nutmeg powder (Jayphal)',
      '1/2 tsp raw unrefined saffron threads',
      '1/2 tsp organic ghee'
    ],
    steps_json: [
      'Gently heat your milk base on a low flame until tiny bubbles form around the margins.',
      'Whisk in Ashwagandha powder, pure nutmeg powder, and saffron threads meticulously.',
      'Simmer for a solid 4 minutes on low flame to allow active withanolides to bind with lipids.',
      'Melt in the organic ghee, turn off fire, and drink slow exactly 45 minutes before bedtime.'
    ],
    clinical_callout: 'Nutmeg contains strong aromatic calmative compounds that mimic mild central calmant agents without grogginess, while Ashwagandha reduces circulating cortisol values significantly.',
    image_url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=600&auto=format&fit=crop'
  }
];

export const mockArticles: Article[] = [
  {
    id: 'a1',
    slug: 'understanding-perimenopause-invisible-shift',
    title: 'Understanding Perimenopause: The Beautiful, Invisible Hormone Shift',
    category: 'Guides',
    author: 'Dr. Anjali Deshmukh',
    published_date: 'June 1, 2026',
    content_markdown: 'Perimenopause is often called the endocrine storm, yet it is a deeply natural transition. Starting anytime between 38 and 48, estrogen levels do not just decline; they fluctuate wilder than before. This rise and drop is what triggers physical signs from sudden temperature flashes to deep mood shifts.\n\n### The Role of FSH and Estradiol\nDuring this shift, the pituitary gland tries harder to stimulate the ovaries, causing Follicle Stimulating Hormone (FSH) values to climb, whilst Estradiol behaves with extreme variance. Regular medical monitoring and lifestyle buffers help smooth these spikes.\n\n### Mindful Somatic Support\nIncorporating cool satvik diets, consistent pelvic flexibility drills, and slow breathwork can calm active vasomotor triggers markedly.',
    cover_image_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop',
    doctor_discussion_points: [
      'Am I in perimenopause or has my system skipped cycles due to transient stress?',
      'Would my hormone curves benefit from botanical adaptogens or bio-identical therapy?',
      'Is my rising FSH level typical for my age cohort?'
    ]
  },
  {
    id: 'a2',
    slug: 'managing-night-sweats-ayurvedic-perspective',
    title: 'Extinguishing The Flush: Managing Night Sweats Ayurvedic Way',
    category: 'Guides',
    author: 'Mrs. Suman Rao',
    published_date: 'May 24, 2026',
    content_markdown: 'In Ayurveda, active menopausal flashes are classified as a manifestation of highly heightened Pitta (fire-energy) coupled with natural Vata (air/movement) volatility. When Pitta overflows the core metabolic channel, it escapes through the skin and sweat channels, causing sudden flushing events.\n\n### Nutritional Cooling\nAvoiding sour, salty, deeply fermented, or deep-fried foods is imperative. Embrace cooling botanicals like cardamom, fennel, coriander seeds, and Shatavari root.\n\n### Rest Habits\nAdopt the Candra Bhedana Pranayama (Left-nostril lunar breath) right before bed to invoke the natural sleep pathways.',
    cover_image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=600&auto=format&fit=crop',
    doctor_discussion_points: [
      'Is my flushing triggered by thermoregulatory dysfunctions or thyroid changes?',
      'How does my current physical constitution impact my symptom severity?',
      'Can cooling spices reduce thermal sensory overloads?'
    ]
  },
  {
    id: 'a3',
    slug: 'pelvic-floor-strength-incontinence-solutions',
    title: 'Reclaiming Internal Support: True Pelvic Floor Resiliency Guidelines',
    category: 'Guides',
    author: 'Dr. Anjali Deshmukh',
    published_date: 'May 10, 2026',
    content_markdown: 'A decrease in circulating estrogen can weaken the supporting soft tissues of the urethra and bladder neck, leading to sudden stress leaks during laughter, coughing, or moderate shifts.\n\n### Progressive Pelvic Loading\nDynamic Kegel drills are only one segment. Incorporating core deep bracing, transverse-abdominal stabilizers, and pelvic alignment triggers produces robust functional recovery.\n\n### Clinical Interventions\nWhen drills run in parallel with therapeutic local hydration or cooling balms, mucosal elasticity improves rapidly.',
    cover_image_url: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=600&auto=format&fit=crop',
    doctor_discussion_points: [
      'How do I test if my pelvic floor is overly tight versus weak?',
      'Are pelvic training appliances safe for my grade of tissue prolapse?',
      'Can non-hormonal localized moisturizers relieve pelvic tension?'
    ]
  }
];
