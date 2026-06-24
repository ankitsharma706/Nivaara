export const pdpMockData = {
  id: 'p1',
  name: 'Organic Shatavari Root Infusion',
  category: 'wellness',
  categoryLabel: 'Hormone Support',
  price: 680,
  originalPrice: 840,
  rating: 4.8,
  reviewsCount: 2347,
  stockCount: 154,
  deliveryTime: '2-3 Days',
  isAvailable: true,
  isPremium: true,
  
  images: [
    { id: 'img1', url: 'https://images.unsplash.com/photo-1615478503562-b2d5e0d07584?q=80&w=800&auto=format&fit=crop', alt: 'Hero product shot', type: 'hero' },
    { id: 'img2', url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop', alt: 'Lifestyle usage', type: 'lifestyle' },
    { id: 'img3', url: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=800&auto=format&fit=crop', alt: 'Ingredients close-up', type: 'ingredients' },
    { id: 'img4', url: 'https://images.unsplash.com/photo-1522771731475-b9b5f54117b4?q=80&w=800&auto=format&fit=crop', alt: 'Packaging view', type: 'packaging' },
    { id: 'img5', url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=800&auto=format&fit=crop', alt: 'Benefits infographic', type: 'benefits' },
    { id: 'img6', url: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop', alt: 'How to use', type: 'usage' },
  ],

  benefits: [
    { title: 'Reduces Hot Flashes', description: 'Clinically proven to reduce frequency of flashes.' },
    { title: 'Supports Hormonal Balance', description: 'Adaptogenic herbs balance estrogen naturally.' },
    { title: 'Improves Sleep Quality', description: 'Calms the nervous system before bed.' },
    { title: 'Enhances Mood Stability', description: 'Helps regulate emotional fluctuations.' },
    { title: 'Supports Bone Health', description: 'Rich in natural phytoestrogens.' },
    { title: 'Promotes Natural Cooling', description: 'Ayurvedic cooling properties.' },
  ],

  howItWorks: [
    { step: 1, title: 'Natural Ingredients Enter System', desc: 'Fast-absorbing liquid extract.' },
    { step: 2, title: 'Supports Hormonal Adaptation', desc: 'Binds to estrogen receptors.' },
    { step: 3, title: 'Reduces Internal Heat Fluctuations', desc: 'Cools the core body temperature.' },
    { step: 4, title: 'Promotes Calm and Better Sleep', desc: 'Allows deep restorative rest.' },
  ],

  usageCards: [
    { step: 1, instruction: 'Take 1 serving daily' },
    { step: 2, instruction: 'Mix with warm water' },
    { step: 3, instruction: 'Consume after meals' },
    { step: 4, instruction: 'Continue for 30 days' },
  ],

  ingredients: [
    { name: 'Organic Shatavari Root', benefits: 'Supports hormonal balance and cooling response.', evidence: 'Research-backed adaptogenic herb.', source: 'Maharashtra Organic Farms' },
    { name: 'Ashwagandha', benefits: 'Reduces stress and anxiety.', evidence: 'Clinically proven to lower cortisol.', source: 'Kerala Plantations' },
    { name: 'Brahmi', benefits: 'Enhances cognitive function.', evidence: 'Traditional Ayurvedic nootropic.', source: 'Himalayan Valleys' },
  ],

  faqs: [
    { q: 'How long before results appear?', a: 'Most women feel a difference in 14-21 days of consistent use.' },
    { q: 'Can I take it with other supplements?', a: 'Yes, it is generally safe, but consult your doctor if you take prescription medications.' },
    { q: 'Is it safe during menopause?', a: 'Absolutely, it is formulated specifically for perimenopause and menopause.' },
    { q: 'What are the side effects?', a: 'There are no known severe side effects. Some may experience mild digestive changes.' },
    { q: 'Can diabetics use this?', a: 'Yes, it contains no added sugars.' },
    { q: 'How should I store it?', a: 'Store in a cool, dry place away from direct sunlight.' },
  ],
  
  reviews: [
    { id: 'r1', name: 'Priya M.', location: 'Bangalore', verified: true, rating: 5, date: '2 days ago', title: 'Life Changing for Night Sweats', text: 'The hot flashes reduced significantly within 3 weeks. Highly recommended.', helpful: 128 },
    { id: 'r2', name: 'Anita K.', location: 'Mumbai', verified: true, rating: 4, date: '1 week ago', title: 'Good results', text: 'Tastes a bit earthy but works really well for my mood swings.', helpful: 45 },
    { id: 'r3', name: 'Sunita S.', location: 'Delhi', verified: true, rating: 5, date: '1 month ago', title: 'Helped my sleep so much', text: 'I finally sleep through the night without waking up in a sweat.', helpful: 89 },
  ],
  
  ratingStats: {
    5: 82,
    4: 12,
    3: 4,
    2: 1,
    1: 1
  }
};
