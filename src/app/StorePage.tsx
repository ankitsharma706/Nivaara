/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ProductDetailPage } from '../components/store/pdp/ProductDetailPage';
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCart } from '../lib/CartContext';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { Heart as PhosphorHeart, Lightning, Star as PhosphorStar, TrendUp, Crown } from 'phosphor-react';
import { initializeRazorpayPayment } from '../lib/integrations/razorpay';
import { 
  ShoppingBag, Trash2, Heart, Check, RefreshCw, 
  ChevronRight, Sparkles, Filter, Leaf, CreditCard, SlidersHorizontal, 
  Wallet, Shield, Landmark, QrCode, Smartphone,
  Search, Star, ArrowUpDown, Tag, Percent, Eye, Scale,
  X, CheckCircle, ArrowLeft, Truck
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  category: 'all' | 'wellness' | 'sleep' | 'intimate' | 'nutrition' | 'relaxation' | 'fitness';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  benefit: 'hot_flash' | 'sleep_support' | 'mood_support' | 'joint_comfort' | 'stress_relief';
  benefitLabel: string;
  description: string;
  productType: 'herbal' | 'comfort' | 'supplements' | 'lifestyle';
  productTypeLabel: string;
  isAvailable: boolean;
  isPopular: boolean;
  isRecommended: boolean;
  isNewArrival: boolean;
  isPremium: boolean;
  ingredients: string;
  reviewsCount: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

export function StorePage() {
  const { darkMode, t } = useThemeLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const qParam = searchParams.get('q') || '';

  // Primary navigation views: 'grid' | 'detail'
  const [viewState, setViewState] = useState<'grid' | 'detail'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // States for search, sort and filter parameters
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState(qParam);

  // Sync searchQuery when qParam changes
  useEffect(() => {
    setSearchQuery(qParam);
  }, [qParam]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setSearchParams(prev => {
      if (val) {
        prev.set('q', val);
      } else {
        prev.delete('q');
      }
      return prev;
    }, { replace: true });
  };
  const [productTypeFilter, setProductTypeFilter] = useState<string>('all');
  const [priceRangeFilter, setPriceRangeFilter] = useState<string>('all');
  const [priceMin, setPriceMin] = useState<number>(0);
  const [priceMax, setPriceMax] = useState<number>(5000);
  const [categoriesOpen, setCategoriesOpen] = useState(true);
  const [productTypeOpen, setProductTypeOpen] = useState(true);
  const [ratingsFilter, setRatingsFilter] = useState<number>(0); // 0 = all, 4 = 4★ & Above, 3 = 3★ & Above
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all'); // 'all', 'in_stock', 'out_of_stock'
  const [benefitsFilter, setBenefitsFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  // Interactive extras: Wishlist, Comparison list, Recently viewed
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('niv_wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const { cart, addToCart } = useCart();

  // Temporary Toast Feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2500);
  };

  // Synchronize Wishlist Storage
  useEffect(() => {
    localStorage.setItem('niv_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Track product clicks to establish "Recently Viewed"
  const handleProductClick = (prod: Product) => {
    setSelectedProduct(prod);
    setViewState('detail');
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== prod.id);
      return [prod, ...filtered].slice(0, 4);
    });
  };

  const handleToggleWishlist = (id: string, name: string) => {
    setWishlist(prev => {
      const exists = prev.includes(id);
      if (exists) {
        triggerToast(`Removed ${name} from your Favorites`);
        return prev.filter(item => item !== id);
      } else {
        triggerToast(`Added ${name} directly to your Favorites`);
        return [...prev, id];
      }
    });
  };

  // Compare products control
  const handleToggleCompare = (prod: Product) => {
    setCompareList(prev => {
      const exists = prev.find(p => p.id === prod.id);
      if (exists) {
        triggerToast(`Removed ${prod.name} from comparison checklist`);
        return prev.filter(p => p.id !== prod.id);
      } else {
        if (prev.length >= 3) {
          triggerToast("You can compare up to 3 products at a time!");
          return prev;
        }
        triggerToast(`Added ${prod.name} to compare list`);
        return [...prev, prod];
      }
    });
  };

  // Cart operations
  ;

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSearchParams(prev => {
      prev.delete('q');
      return prev;
    }, { replace: true });
    setProductTypeFilter('all');
    setPriceRangeFilter('all');
    setPriceMin(200);
    setPriceMax(2000);
    setRatingsFilter(0);
    setAvailabilityFilter('all');
    setBenefitsFilter('all');
    setSortBy('featured');
    triggerToast("All store filters have been reset");
  };

  const handleBackToGrid = () => {
    setViewState('grid');
    // Filters, search, and sorting states are preserved!
  };

  // 12 medical wellness products representing accurate categories & pricing
  const products: Product[] = [
    {
      id: 'prod_1',
      name: 'Organic Shatavari Root Infusion',
      category: 'wellness',
      categoryLabel: 'Wellness',
      price: 680,
      originalPrice: 840,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=300&auto=format&fit=crop',
      benefit: 'hot_flash',
      benefitLabel: 'Hot Flash Relief',
      description: 'Sourced from the cleanest organic fields in Maharashtra. Shatavari acts as a cooling adaptogenic system regulator, balancing bodily temperature fluctuations and preventing daytime surges.',
      productType: 'herbal',
      productTypeLabel: 'Herbal Products',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'Organic Shatavari Root Extracts, Saponins, Phytoestrogens',
      reviewsCount: 18
    },
    {
      id: 'prod_2',
      name: 'PCM Active Sleep Cooling Cushion Insert',
      category: 'sleep',
      categoryLabel: 'Sleep Support',
      price: 1850,
      originalPrice: 2400,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?q=80&w=300&auto=format&fit=crop',
      benefit: 'sleep_support',
      benefitLabel: 'Better Sleep',
      description: 'Encased in standard clinical-grade light wicking threads. This phase-change material insert absorbs thermal waves from neck and temples during night sweats to safeguard restful REM cycles.',
      productType: 'comfort',
      productTypeLabel: 'Comfort Products',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      isNewArrival: true,
      isPremium: true,
      ingredients: 'Microencapsulated Phase Change Material (PCM), Antibacterial fabric mesh',
      reviewsCount: 32
    },
    {
      id: 'prod_3',
      name: 'Gotu Kola Intimate Moisture Gels',
      category: 'intimate',
      categoryLabel: 'Intimate Care',
      price: 490,
      originalPrice: 590,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1608248597481-496100c80836?q=80&w=300&auto=format&fit=crop',
      benefit: 'mood_support',
      benefitLabel: 'Mood Support',
      description: 'Hormone-free intimate cream crafted to replenish delicate local skin barriers. Enriched with Gotu Kola and cucumber hydrosol inside a lipid-base compound, cooling localized discomfort.',
      productType: 'lifestyle',
      productTypeLabel: 'Lifestyle Products',
      isAvailable: true,
      isPopular: false,
      isRecommended: false,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'Gotu Kola Hydrosol, Sweet Almond lipids, Cucumber exacts, Aloe base',
      reviewsCount: 9
    },
    {
      id: 'prod_4',
      name: 'Cardamom & Gold Ashwagandha Elixir',
      category: 'nutrition',
      categoryLabel: 'Nutrition',
      price: 1200,
      originalPrice: 1600,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=300&auto=format&fit=crop',
      benefit: 'mood_support',
      benefitLabel: 'Mood Support',
      description: 'High-purity adaptogen tincture containing certified KSM-66 Ashwagandha paired with crushed cardamom essence. Calms active cortisol spikes to retrieve mental clarity and clear brain fog.',
      productType: 'supplements',
      productTypeLabel: 'Supplements',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      isNewArrival: false,
      isPremium: true,
      ingredients: 'Certified KSM-66 Ashwagandha extract, Saffron extracts, Cardamom volatile oils',
      reviewsCount: 22
    },
    {
      id: 'prod_5',
      name: 'Sandalwood Calming Cooling Mist',
      category: 'relaxation',
      categoryLabel: 'Relaxation',
      price: 420,
      originalPrice: 450,
      rating: 4.3,
      image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=300&auto=format&fit=crop',
      benefit: 'stress_relief',
      benefitLabel: 'Stress Relief',
      description: '100% natural, steam-distilled pure Sandalwood mist spray. Lightly spritz over face, neck, and inner wrists during abrupt warmth surges for rapid, tranquil sensory cool down.',
      productType: 'comfort',
      productTypeLabel: 'Comfort Products',
      isAvailable: true,
      isPopular: false,
      isRecommended: false,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'distilled Santalum Album heartwood water, Vetiver hydrosol',
      reviewsCount: 14
    },
    {
      id: 'prod_6',
      name: 'Sea Buckthorn Membrane Balm',
      category: 'intimate',
      categoryLabel: 'Intimate Care',
      price: 1100,
      originalPrice: 1300,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=300&auto=format&fit=crop',
      benefit: 'hot_flash',
      benefitLabel: 'Hot Flash Relief',
      description: 'Extracted from organic Himalayan sea buckthorn berries. High concentration of Omega-7 fatty acids that reinforce cell layers, restoring healthy tissue elasticity and hydration.',
      productType: 'herbal',
      productTypeLabel: 'Herbal Products',
      isAvailable: true,
      isPopular: true,
      isRecommended: false,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'Sea Buckthorn seed lipids, Omega 3, 6, 7 and 9 fatty complexes',
      reviewsCount: 11
    },
    {
      id: 'prod_7',
      name: 'Bamboo Thermostructure Pajamas',
      category: 'sleep',
      categoryLabel: 'Sleep Support',
      price: 2100,
      originalPrice: 2500,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=300&auto=format&fit=crop',
      benefit: 'sleep_support',
      benefitLabel: 'Better Sleep',
      description: 'Ultralight knit from sustainably grown organic bamboo fibers. Engineered with ventilation systems that wick away perspiration instantly, drying 4x faster than standard cotton sheets.',
      productType: 'lifestyle',
      productTypeLabel: 'Lifestyle Products',
      isAvailable: false,
      isPopular: false,
      isRecommended: true,
      isNewArrival: false,
      isPremium: false,
      ingredients: '95% Premium Bamboo Viscose, 5% Elasthane, Hypoallergenic weave',
      reviewsCount: 17
    },
    {
      id: 'prod_8',
      name: 'Estrogen-Free Intimate pH Tablets',
      category: 'intimate',
      categoryLabel: 'Intimate Care',
      price: 850,
      originalPrice: 1100,
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=300&auto=format&fit=crop',
      benefit: 'stress_relief',
      benefitLabel: 'Stress Relief',
      description: 'Supplements targeted to guard localized vaginal flora. Cultivates optimal probiotic balances and maintains moisture structures without interfering with systemic medication plans.',
      productType: 'supplements',
      productTypeLabel: 'Supplements',
      isAvailable: true,
      isPopular: false,
      isRecommended: false,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'Lactobacillus Rhamnosus, Lactobacillus Reuteri, prebiotic fructooligosaccharide',
      reviewsCount: 6
    },
    {
      id: 'prod_9',
      name: 'Satvik Muscle Creak Herbal Rub',
      category: 'fitness',
      categoryLabel: 'Fitness',
      price: 380,
      originalPrice: 450,
      rating: 3.9,
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=300&auto=format&fit=crop',
      benefit: 'joint_comfort',
      benefitLabel: 'Joint Comfort',
      description: 'A traditional Ayurvedic combination of wintergreen oil, eucalyptus essence, and organic sesame lipid bases designed to treat morning joint rigidity and lower back aches.',
      productType: 'comfort',
      productTypeLabel: 'Comfort Products',
      isAvailable: true,
      isPopular: false,
      isRecommended: false,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'Gandhapura Taila (Wintergreen), Nilgiri Taila (Eucalyptus), Til Taila (Sesame oil)',
      reviewsCount: 8
    },
    {
      id: 'prod_10',
      name: 'Brahmi Focus Mind Booster',
      category: 'nutrition',
      categoryLabel: 'Nutrition',
      price: 540,
      originalPrice: 600,
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=300&auto=format&fit=crop',
      benefit: 'mood_support',
      benefitLabel: 'Mood Support',
      description: 'Contains active organic Brahmi leaves to assist central nervous systems. Helps with retrieval recall, stabilizes afternoon fatigue, and aids in emotional stress control.',
      productType: 'herbal',
      productTypeLabel: 'Herbal Products',
      isAvailable: true,
      isPopular: false,
      isRecommended: false,
      isNewArrival: true,
      isPremium: false,
      ingredients: 'Bacopa Monnieri leaf extracts, Bacosides active compounds 20%',
      reviewsCount: 13
    },
    {
      id: 'prod_11',
      name: 'Pelvic Resiliency Flex Resistance Set',
      category: 'fitness',
      categoryLabel: 'Fitness',
      price: 750,
      originalPrice: 950,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=300&auto=format&fit=crop',
      benefit: 'joint_comfort',
      benefitLabel: 'Joint Comfort',
      description: 'Set of three different flex bands from natural organic latex. Includes step-by-step illustrated guides for pelvic floor, balance recovery, and hip joint opening exercises.',
      productType: 'lifestyle',
      productTypeLabel: 'Lifestyle Products',
      isAvailable: true,
      isPopular: true,
      isRecommended: true,
      isNewArrival: false,
      isPremium: true,
      ingredients: 'Natural organic tree rubber latex, Cotton carry bag',
      reviewsCount: 25
    },
    {
      id: 'prod_12',
      name: 'Chamomile Deep Rest Elixir',
      category: 'relaxation',
      categoryLabel: 'Relaxation',
      price: 950,
      originalPrice: 1100,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=300&auto=format&fit=crop',
      benefit: 'stress_relief',
      benefitLabel: 'Stress Relief',
      description: 'Concentrated night tea droppers of pure Chamomile oil, Tagara root, and premium Lavender extract. Promotes tranquility and counters nighttime heart palpitations.',
      productType: 'supplements',
      productTypeLabel: 'Supplements',
      isAvailable: false,
      isPopular: false,
      isRecommended: false,
      isNewArrival: false,
      isPremium: false,
      ingredients: 'Valeriana Wallichii (Tagara), Anthemis Nobilis (Chamomile), Lavandula Angustifolia',
      reviewsCount: 10
    }
  ];

  // Apply Search, Filters, and Sorting Combined
  const filteredProducts = (() => {
    let list = [...products];

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) || 
        p.ingredients.toLowerCase().includes(q)
      );
    }

    // Category Filter
    if (activeCategory !== 'all') {
      list = list.filter(p => p.category === activeCategory);
    }

    // Product Type Filter
    if (productTypeFilter !== 'all') {
      list = list.filter(p => p.productType === productTypeFilter);
    }

    // Price Filter
    list = list.filter(p => p.price >= priceMin && (priceMax >= 5000 ? true : p.price <= priceMax));

    // Ratings Filter
    if (ratingsFilter > 0) {
      list = list.filter(p => p.rating >= ratingsFilter);
    }

    // Availability Filter
    if (availabilityFilter !== 'all') {
      if (availabilityFilter === 'in_stock') {
        list = list.filter(p => p.isAvailable);
      } else if (availabilityFilter === 'out_of_stock') {
        list = list.filter(p => !p.isAvailable);
      }
    }

    // Benefits Filter
    if (benefitsFilter !== 'all') {
      list = list.filter(p => p.benefit === benefitsFilter);
    }

    // Sort Options
    if (sortBy === 'priceLowHigh') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceHighLow') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'popular') {
      list = list.filter(p => p.isPopular);
    } else if (sortBy === 'recommended') {
      list = list.filter(p => p.isRecommended);
    } else if (sortBy === 'newArrivals') {
      list = list.filter(p => p.isNewArrival);
    } else if (sortBy === 'highestRated') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  })();

  return (
    <div id="nivarra-store-container" className="space-y-6 w-full pb-12 animate-fade-in text-nivarra-text-primary px-1">
      
      {/* Toast notification banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#c4789e] text-white font-bold text-xs px-5 py-3.5 rounded-full shadow-2xl border border-white/20 animate-bounce flex items-center gap-2">
          <CheckCircle size={15} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* DETAIL WORKSPACE VIEW WITH STATE PRESERVATION */}
      {/* ======================================= */}
      {viewState === 'detail' && selectedProduct ? (
        <div id="product-detail-view-container" className="animate-fade-in pb-12">
          <ProductDetailPage onBack={() => setViewState('grid')} />
        </div>
      ) : (
        
        // =======================================
        // GRID CATALOG SYSTEM WITH ADVANCED SIDEBAR & SIDE-DRAWER
        // =======================================
        <div id="remedies-grid-view" className="space-y-6">          {/* REDESIGNED APOTHECARY HERO BANNER */}
          <div 
            className="bg-nivarra-surface dark:bg-[#231F2E] border border-nivarra-border/50 dark:border-white/5 rounded-[20px] shadow-card dark:shadow-[0_2px_16px_rgba(0,0,0,0.2)] p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden transition-all duration-300"
            style={{
              background: darkMode
                ? 'linear-gradient(to right, rgba(196, 120, 158, 0.10) 0%, rgba(196, 120, 158, 0) 100%)'
                : 'linear-gradient(to right, rgba(196, 120, 158, 0.06) 0%, rgba(196, 120, 158, 0) 100%)'
            }}
          >
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#C4789E]/5 rounded-full pointer-events-none" />
            
            {/* Left Column Content */}
            <div className="space-y-3.5 text-left max-w-xl relative z-10">
              <span className="inline-block select-none px-3 py-1 text-[#C4789E] font-semibold text-[11px] uppercase tracking-[0.06em] rounded-full border border-[#C4789E]/20 bg-[#C4789E]/10 dark:bg-[#C4789E]/15 dark:border-[#C4789E]/25">
                WELLNESS APOTHECARY
              </span>
              <h1 className="font-sans font-bold text-3xl md:text-[32px] tracking-tight leading-tight select-text text-[var(--text-primary)]" style={{ color: 'var(--text-primary)' }}>
                Menopause Store
              </h1>
              <p className="font-sans font-normal text-sm text-[#6B6578] dark:text-[#A09AAD] leading-relaxed select-text font-normal">
                Explore medically supervised bio-remediations: cooling phytoestrogen herbs, thermal Phase-change sleep inserts, and estrogen-free membrane lipids.
              </p>
            </div>

            {/* Right Column: Actions & Integrated Cart/Compare */}
            <div className="flex flex-col items-center md:items-end gap-3 shrink-0 w-full md:w-auto">
              {compareList.length > 0 && (
                <button 
                  onClick={() => setCompareModalOpen(true)}
                  className="w-[160px] h-[38px] bg-amber-500 hover:bg-amber-600 text-white rounded-xl flex items-center justify-center gap-1.5 text-xs font-bold transition-all cursor-pointer shadow-md border-none"
                >
                  <Scale size={14} />
                  <span>Compare ({compareList.length})</span>
                </button>
              )}

              <button 
                id="btn-view-cart"
                onClick={() => navigate('/cart')}
                className={`w-full md:w-[240px] text-left hover:scale-[1.02] cursor-pointer border transition-all flex items-center justify-between select-none px-5 py-3 rounded-2xl ${
                  darkMode 
                    ? 'bg-white/10 border-white/20 text-[#F4F1F6] hover:bg-white/15' 
                    : 'bg-white border-slate-200 text-slate-800 shadow-xs hover:border-[#c4789e]/40'
                }`}
                style={{
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
              >
                <div className="text-left flex flex-col justify-center">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${
                    darkMode ? 'text-white/60' : 'text-slate-400'
                  }`}>My Cart</span>
                  <span className="text-sm font-black text-black dark:text-white leading-tight mt-0.5">
                    {cart.length === 0 ? 'Empty' : `${cart.reduce((sum, item) => sum + item.quantity, 0)} Items`}
                  </span>
                </div>
                <div className="flex items-center relative">
                  <div className={`p-2.5 rounded-xl shrink-0 ${
                    darkMode ? 'bg-white/20 text-white' : 'bg-[#c4789e]/10 text-[#c4789e]'
                  }`}>
                    <ShoppingBag size={20} className="shrink-0" />
                  </div>
                  {cart.length > 0 && (
                    <span className={`absolute -top-1.5 -right-1.5 text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-sm ${
                      darkMode ? 'bg-nivarra-rose text-white' : 'bg-[#c4789e] text-white'
                    }`}>
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* OFFERS AND QUICK CATEGORIES (FLIPKART/AMAZON ICON-WITH-TEXT STYLE) */}
          <div 
            id="offers-quick-nav-row" 
            className="grid grid-cols-4 gap-2 md:gap-6 py-4 px-1 select-none"
          >
            {[
              {
                id: 'sale',
                label: 'Flash Sale',
                subLabel: 'Up to 30% Off',
                tag: 'Supplements',
                iconColorClass: 'text-amber-600 dark:text-amber-400',
                bgColorClass: 'bg-amber-500/10 border-amber-500/20 dark:bg-amber-500/15 dark:border-amber-500/30',
                icon: Lightning,
                fullText: 'Flash Sale — Up to 30% off Supplements',
              },
              {
                id: 'arrival',
                label: 'New Arrivals',
                subLabel: 'Intimate Care',
                tag: 'Wellness Range',
                iconColorClass: 'text-emerald-600 dark:text-emerald-400',
                bgColorClass: 'bg-emerald-500/10 border-emerald-500/20 dark:bg-emerald-500/15 dark:border-emerald-500/30',
                icon: PhosphorStar,
                fullText: 'New Arrivals — Intimate Wellness Range',
              },
              {
                id: 'trends',
                label: 'Trending Now',
                subLabel: 'PCM Cushion',
                tag: 'Cooling Inserts',
                iconColorClass: 'text-sky-600 dark:text-sky-400',
                bgColorClass: 'bg-sky-500/10 border-sky-500/20 dark:bg-sky-500/15 dark:border-sky-500/30',
                icon: TrendUp,
                fullText: 'Trending — PCM Cooling Inserts',
              },
              {
                id: 'members',
                label: 'Early Access',
                subLabel: 'Plus Members',
                tag: 'Exclusive early benefits',
                iconColorClass: 'text-violet-600 dark:text-violet-400',
                bgColorClass: 'bg-violet-500/10 border-violet-500/20 dark:bg-violet-500/15 dark:border-violet-500/30',
                icon: Crown,
                fullText: 'Plus Members — Exclusive Early Access',
              }
            ].map((offer) => (
              <div
                key={offer.id}
                onClick={() => triggerToast(`Offer activated: ${offer.fullText.split(' — ')[0]}`)}
                className="flex flex-col items-center justify-start text-center cursor-pointer group shrink-0 transition-transform duration-200"
              >
                {/* Premium circular design wrap */}
                <div className="p-1 rounded-full border border-slate-200/55 dark:border-white/10 group-hover:border-[#C4789E]/40 transition-all duration-300">
                  {/* Circular minimalist icon container wrapper */}
                  <div 
                    className={`w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all border shadow-xs group-hover:scale-105 group-hover:shadow-md relative overflow-hidden ${offer.bgColorClass} ${offer.iconColorClass}`}
                  >
                    <div className="absolute top-0 right-0 w-8 h-8 bg-current opacity-[0.06] rounded-full pointer-events-none" />
                    <offer.icon size={18} weight="bold" />
                  </div>
                </div>
                
                {/* Category metadata labels */}
                <div className="mt-2 text-center select-none flex flex-col items-center">
                  <span className="text-[12px] font-bold tracking-tight text-black dark:text-white group-hover:text-[#C4789E] transition-colors leading-tight">
                    {offer.label}
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mt-1 whitespace-nowrap leading-none">
                    {offer.subLabel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-6 items-start w-full">
            
            {/* COLLAPSIBLE SIDEBAR FILTER DECK (STIKY ON DESKTOP) */}
            <aside 
              id="sticky-filter-sidebar" 
              className="hidden lg:block w-[280px] shrink-0 sticky top-24 bg-nivarra-surface-raised p-5 border border-nivarra-border divide-y divide-nivarra-border divide-solid scrollbar-thin select-none" 
              style={{ 
                borderRadius: '0px', 
                maxHeight: 'calc(100vh - 120px)', 
                overflowY: 'auto', 
                WebkitOverflowScrolling: 'touch' 
              }}
            >
              
              {/* SIDEBAR HEADER */}
              <div className="flex items-center justify-between pb-4">
                <h2 className="text-sans text-xs tracking-wider text-nivarra-text-secondary font-bold flex items-center gap-2 select-none">
                  <SlidersHorizontal size={14} className="text-nivarra-rose" />
                  <span>SELECT FILTERS</span>
                </h2>
                <button 
                  onClick={handleResetFilters}
                  className="text-[11px] text-[#c4789e] hover:text-nivarra-rose font-semibold bg-transparent border-none cursor-pointer"
                >
                  CLEAR ALL
                </button>
              </div>

              {/* REMEDY SEARCH */}
              <div className="py-4 space-y-2">
                <span className="text-[10px] font-bold text-nivarra-text-secondary uppercase tracking-widest block select-none">REMEDY SEARCH</span>
                <div className="relative">
                  <input 
                    type="text"
                    placeholder="Search remedies..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full bg-nivarra-base border border-nivarra-border text-[13px] font-normal pl-[36px] pr-[12px] py-2 focus:ring-0 focus:border-nivarra-rose outline-none"
                    style={{ borderRadius: '12px', height: '40px' }}
                  />
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-nivarra-text-muted pointer-events-none" />
                </div>
              </div>

              {/* CUSTOM COLLAPSIBLE ACCORDION DROPDOWNS: CATEGORIES */}
              <div className="py-4 space-y-3">
                <button 
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  className="w-full flex items-center justify-between font-sans text-xs font-bold text-nivarra-text-secondary uppercase tracking-wider bg-transparent border-none cursor-pointer"
                >
                  <span>CATEGORIES</span>
                  <ChevronRight size={14} className={`transform transition-transform text-nivarra-text-muted ${categoriesOpen ? 'rotate-90' : ''}`} />
                </button>
                
                {categoriesOpen && (
                  <div className="space-y-2.5 animate-fade-in pl-1">
                    {[
                      { id: 'all', label: 'All Remedies' },
                      { id: 'wellness', label: 'Cooling Teas' },
                      { id: 'sleep', label: 'Barrier Mists' },
                      { id: 'intimate', label: 'Phase-change Liners' },
                      { id: 'nutrition', label: 'Soothe Supplements' }
                    ].map(cat => {
                      const isSelected = activeCategory === cat.id;
                      return (
                        <label 
                          key={cat.id} 
                          className="flex items-center gap-2.5 text-xs text-nivarra-text-secondary hover:text-nivarra-text-primary cursor-pointer select-none"
                        >
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => setActiveCategory(cat.id)}
                            className="sr-only"
                          />
                          <div 
                            className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                            style={{
                              borderRadius: '6px',
                              border: isSelected ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                              backgroundColor: isSelected ? '#C4789E' : 'transparent',
                            }}
                          >
                            {isSelected && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12l5 5l10 -10" />
                              </svg>
                            )}
                          </div>
                          <span className={isSelected ? 'font-bold text-nivarra-text-primary text-[13px]' : 'text-[13px]'}>{cat.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* CUSTOM COLLAPSIBLE ACCORDION DROPDOWNS: PRODUCT FORM TYPE */}
              <div className="py-4 space-y-3">
                <button 
                  onClick={() => setProductTypeOpen(!productTypeOpen)}
                  className="w-full flex items-center justify-between font-sans text-xs font-bold text-nivarra-text-secondary uppercase tracking-wider bg-transparent border-none cursor-pointer"
                >
                  <span>PRODUCT TYPE</span>
                  <ChevronRight size={14} className={`transform transition-transform text-nivarra-text-muted ${productTypeOpen ? 'rotate-90' : ''}`} />
                </button>

                {productTypeOpen && (
                  <div className="space-y-2.5 animate-fade-in pl-1">
                    {[
                      { id: 'all', label: 'All Types' },
                      { id: 'herbal', label: 'Herb Blends' },
                      { id: 'comfort', label: 'Topical Oils' },
                      { id: 'lifestyle', label: 'Textiles' },
                      { id: 'supplements', label: 'Capsules' }
                    ].map(type => {
                      const isSelected = productTypeFilter === type.id;
                      return (
                        <label 
                          key={type.id} 
                          className="flex items-center gap-2.5 text-xs text-nivarra-text-secondary hover:text-nivarra-text-primary cursor-pointer select-none"
                        >
                          <input 
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => setProductTypeFilter(type.id)}
                            className="sr-only"
                          />
                          <div 
                            className="w-4 h-4 flex items-center justify-center shrink-0 transition-all"
                            style={{
                              borderRadius: '6px',
                              border: isSelected ? '1.5px solid transparent' : '1.5px solid var(--nivarra-border, rgba(155, 132, 196, 0.2))',
                              backgroundColor: isSelected ? '#C4789E' : 'transparent',
                            }}
                          >
                            {isSelected && (
                              <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12l5 5l10 -10" />
                              </svg>
                            )}
                          </div>
                          <span className={isSelected ? 'font-bold text-nivarra-text-primary text-[13px]' : 'text-[13px]'}>{type.label}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* PRICE TRACK SLIDER SECTOR */}
              <div className="py-4 space-y-3">
                <span className="text-sans text-xs font-bold text-nivarra-text-secondary uppercase tracking-wider block select-none">PRICE RANGE</span>
                
                <div id="dual-price-slider-container" className="space-y-4 pt-1">
                  <div className="flex justify-between items-center text-xs select-none">
                    <span className="text-nivarra-text-secondary font-medium">Min: <strong className="text-[#E8A94A] font-black">₹{priceMin}</strong></span>
                    <span className="text-nivarra-text-secondary font-medium">Max: <strong className="text-[#E8A94A] font-black">₹{priceMax >= 5000 ? '5,000+' : priceMax}</strong></span>
                  </div>
                  
                  <div className="relative w-full h-8 flex items-center">
                    {/* Clear track */}
                    <div className="absolute left-0 right-0 h-1.5 bg-nivarra-base rounded-full" />
                    
                    {/* Colored selection fill band (amber fill track) */}
                    <div 
                      className="absolute h-1.5 bg-[#E8A94A] rounded-full" 
                      style={{
                        left: `${(priceMin / 5000) * 100}%`,
                        right: `${100 - (priceMax / 5000) * 100}%`
                      }}
                    />

                    {/* Dual handles overlapping on separate layers */}
                    <input 
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={priceMin}
                      onChange={(e) => {
                        const val = Math.min(Number(e.target.value), priceMax - 50);
                        setPriceMin(val);
                      }}
                      className="absolute pointer-events-none appearance-none w-full bg-transparent h-1.5 focus:outline-none accent-[#E8A94A] z-20 range-handle"
                    />
                    <input 
                      type="range"
                      min="0"
                      max="5000"
                      step="100"
                      value={priceMax}
                      onChange={(e) => {
                        const val = Math.max(Number(e.target.value), priceMin + 50);
                        setPriceMax(val);
                      }}
                      className="absolute pointer-events-none appearance-none w-full bg-transparent h-1.5 focus:outline-none accent-[#E8A94A] z-20 range-handle"
                    />
                  </div>

                  <div className="flex justify-between text-[10px] text-nivarra-text-muted font-bold font-mono px-0.5 select-none">
                    <span>₹0</span>
                    <span>₹5,000+</span>
                  </div>

                  {/* Quick-select range pills */}
                  <div className="space-y-1.5 Pt-1">
                    <span className="text-[10px] font-bold text-nivarra-text-muted uppercase tracking-wider block select-none">Quick Jump</span>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        { label: 'Under ₹500', min: 0, max: 500 },
                        { label: '₹500 - ₹1,500', min: 500, max: 1500 },
                        { label: '₹1.5k - ₹3.0k', min: 1500, max: 3000 },
                        { label: 'All Prices', min: 0, max: 5000 }
                      ].map((range) => {
                        const isActive = priceMin === range.min && priceMax === range.max;
                        return (
                          <button
                            key={range.label}
                            type="button"
                            onClick={() => {
                              setPriceMin(range.min);
                              setPriceMax(range.max);
                            }}
                            className={`px-2.5 py-1 text-[10px] font-bold rounded-full border transition-all cursor-pointer ${
                              isActive
                                ? 'border-[#E8A94A] bg-[#E8A94A]/10 text-[#E8A94A]'
                                : 'border-[#EAE7F0] dark:border-[#24222E] bg-nivarra-base/50 text-nivarra-text-secondary hover:bg-nivarra-base hover:text-nivarra-text-primary'
                            }`}
                          >
                            {range.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* STOCK AVAILABILITY SECTOR */}
              <div className="py-4 space-y-3">
                <span className="text-sans text-xs font-bold text-nivarra-text-secondary uppercase tracking-wider block select-none">AVAILABILITY</span>
                <div className="space-y-2">
                  {[
                    { id: 'all', label: 'All Options' },
                    { id: 'in_stock', label: 'In Stock Only' },
                    { id: 'out_of_stock', label: 'Out of Stock' }
                  ].map(item => (
                    <label key={item.id} className="flex items-center gap-2 text-xs text-nivarra-text-secondary cursor-pointer select-none">
                      <input 
                        type="radio" 
                        name="availability-desktop"
                        checked={availabilityFilter === item.id}
                        onChange={() => setAvailabilityFilter(item.id)}
                        className="accent-nivarra-rose text-nivarra-rose focus:ring-0 cursor-pointer"
                      />
                      <span className="text-[13px]">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

            </aside>

            {/* RIGHT SIDE REMEDIES DISPLAY OR NO PRODUCTS */}
            <main className="flex-1 min-w-0 space-y-6">
              
              {/* COUNT METRICS & SORTING ROW */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-nivarra-surface/90 backdrop-blur-md p-4 rounded-2xl border border-nivarra-border shadow-xs">
                <div className="text-xs text-nivarra-text-secondary">
                  Showing <strong className="text-nivarra-rose font-black">{filteredProducts.length}</strong> remedies matching selected filters
                </div>

                <div className="flex gap-2 items-center w-full sm:w-auto justify-between sm:justify-end">
                  {/* Mobile responsive toggle filter */}
                  <button 
                    onClick={() => setShowFiltersMobile(true)}
                    className="lg:hidden flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nivarra-surface text-xs font-bold border border-nivarra-border hover:text-nivarra-rose transition-all cursor-pointer text-nivarra-text-primary"
                  >
                    <Filter size={14} className="text-nivarra-rose shrink-0" />
                    <span>Filters ({0 + (activeCategory !== 'all' ? 1 : 0) + (productTypeFilter !== 'all' ? 1 : 0) + (priceRangeFilter !== 'all' ? 1 : 0) + (ratingsFilter > 0 ? 1 : 0) + (availabilityFilter !== 'all' ? 1 : 0) + (benefitsFilter !== 'all' ? 1 : 0)})</span>
                  </button>

                  <div className="flex items-center gap-2 bg-nivarra-surface border border-nivarra-border rounded-xl px-2.5 py-1">
                    <ArrowUpDown size={12} className="text-nivarra-rose shrink-0" />
                    <select 
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-transparent border-none text-xs text-nivarra-text-primary focus:ring-0 cursor-pointer py-1 select-none pr-1 focus:outline-none"
                    >
                      <option value="featured" className="dark:bg-[#131219]">Featured Remedies</option>
                      <option value="highestRated" className="dark:bg-[#131219]">Highest Rated</option>
                      <option value="priceLowHigh" className="dark:bg-[#131219]">Price: Low to High</option>
                      <option value="priceHighLow" className="dark:bg-[#131219]">Price: High to Low</option>
                      <option value="popular" className="dark:bg-[#131219]">Popular Products</option>
                      <option value="recommended" className="dark:bg-[#131219]">Certified Recommended</option>
                      <option value="newArrivals" className="dark:bg-[#131219]">New Arrivals</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* TABLET HORIZONTAL FILTER CHIP STRIP */}
              <div 
                className="lg:hidden w-full overflow-x-auto scrollbar-none pb-3 shrink-0" 
                style={{ 
                  msOverflowStyle: 'none', 
                  scrollbarWidth: 'none',
                  WebkitOverflowScrolling: 'touch',
                  scrollBehavior: 'smooth'
                }}
              >
                <div 
                  className="inline-flex items-center"
                  style={{
                    background: 'var(--surface, #FFFFFF)',
                    border: '1px solid rgba(196, 120, 158, 0.2)',
                    borderRadius: '9999px',
                    padding: '4px',
                    gap: '2px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {[
                    { id: 'all', label: 'All Products' },
                    { id: 'wellness', label: 'Wellness Remedies' },
                    { id: 'sleep', label: 'Sleep Support' },
                    { id: 'intimate', label: 'Intimate Care' },
                    { id: 'nutrition', label: 'Nutrition' },
                    { id: 'relaxation', label: 'Relaxation' },
                    { id: 'fitness', label: 'Fitness' }
                  ].map(cat => {
                    const isActive = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className="relative flex items-center justify-center cursor-pointer border-none select-none"
                        style={{
                          padding: '8px 20px',
                          borderRadius: '9999px',
                          fontSize: '14px',
                          fontWeight: isActive ? 500 : 400,
                          color: isActive ? '#FFFFFF' : 'var(--nivarra-text-secondary, #6B6578)',
                          transition: 'color 200ms ease',
                          background: 'transparent',
                          outline: 'none'
                        }}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="store-tab-indicator"
                            className="absolute inset-0"
                            style={{
                              background: 'var(--accent, #C4789E)',
                              borderRadius: '9999px',
                              zIndex: 0
                            }}
                            transition={{
                              type: 'spring',
                              stiffness: 400,
                              damping: 35
                            }}
                          />
                        )}
                        <span className="relative z-10">{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* PRODUCTS FLUID GRID */}
              {filteredProducts.length > 0 ? (
                <div 
                  className="grid gap-[24px]" 
                  style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}
                >
                  {filteredProducts.map(prod => {
                    const isFavorited = wishlist.includes(prod.id);
                    const isCompared = compareList.some(p => p.id === prod.id);

                    return (
                      <div 
                        id={`prod-card-${prod.id}`}
                        key={prod.id} 
                        className="bg-nivarra-surface rounded-2xl border border-nivarra-border shadow-card hover:shadow-float overflow-hidden flex flex-col justify-between hover:border-nivarra-rose/40 transition-all duration-300 group min-w-0"
                        style={{ minWidth: 0 }}
                      >
                        {/* Visual Top Area with image and badge overlay */}
                        <div className="relative h-[220px] rounded-t-[12px] overflow-hidden bg-nivarra-base/15">
                          <img 
                            src={prod.image} 
                            alt={prod.name} 
                            referrerPolicy="no-referrer"
                            onClick={() => handleProductClick(prod)}
                            className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500 cursor-pointer"
                          />

                          {/* Float Badges Tag */}
                          <div className="absolute top-3 left-3 flex flex-col gap-1 select-none pointer-events-none">
                            {prod.originalPrice && (
                              <span 
                                className="text-white rounded-md uppercase shadow-xs w-fit px-2 py-0.5"
                                style={{ 
                                  backgroundColor: 'var(--accent-rose)', 
                                  fontSize: '11px', 
                                  fontWeight: 600,
                                  opacity: 1
                                }}
                              >
                                Save {Math.round(((prod.originalPrice - prod.price)/prod.originalPrice)*100)}%
                              </span>
                            )}

                            {prod.isPremium && (
                              <span className="bg-amber-500 font-bold text-white text-[9.5px] px-2 py-0.5 rounded-md capitalize shadow-xs w-fit">
                                Premium
                              </span>
                            )}
                          </div>

                          {/* Quick Love Heart Button overlay */}
                          <button
                            type="button"
                            onClick={() => handleToggleWishlist(prod.id, prod.name)}
                            className="absolute top-3 right-3 p-2 rounded-full shadow-float transition-all cursor-pointer border-none"
                            style={{ backgroundColor: 'var(--surface)' }}
                          >
                            <PhosphorHeart 
                              size={18} 
                              weight={isFavorited ? 'fill' : 'regular'} 
                              style={{ color: isFavorited ? '#ef4444' : 'var(--nivarra-text-secondary)' }}
                            />
                          </button>

                          {/* Compare Quick Icon */}
                          <button
                            type="button"
                            onClick={() => handleToggleCompare(prod)}
                            className={`absolute bottom-3 left-3 p-2 rounded-md shadow-md transition-all cursor-pointer ${isCompared ? 'bg-amber-500 text-white' : 'bg-black/60 text-white hover:bg-black/80'}`}
                            title="Compare specifications"
                          >
                            <Scale size={13} />
                          </button>
                        </div>

                        {/* Description/Details Block */}
                        <div className="p-4 flex-1 flex flex-col justify-between text-left mt-0">
                          <div className="space-y-1">
                            {/* Category summary and rating */}
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-[600] tracking-[0.06em] uppercase text-[#C4789E] block select-none">
                                {prod.categoryLabel}
                              </span>
                              <div className="flex items-center gap-1 text-[11px] font-bold text-slate-800 dark:text-slate-300">
                                <Star size={11} fill="currentColor" className="text-amber-400 shrink-0" />
                                <span>{prod.rating}</span>
                              </div>
                            </div>
                            
                            <h3 
                              onClick={() => handleProductClick(prod)}
                              className="text-[16px] font-bold text-black dark:text-white hover:text-[#c4789e] dark:hover:text-rose-400 leading-snug cursor-pointer block select-text transition-colors mt-1"
                              style={{
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                wordBreak: 'break-word',
                              }}
                            >
                              {prod.name}
                            </h3>

                            <p className="text-[13px] text-slate-800 dark:text-[#A09AAD] leading-[1.6] font-normal line-clamp-2 mt-[6px]">
                              {prod.description}
                            </p>
                          </div>

                          {/* Pricing and cart triggers */}
                          <div className="pt-3 border-t border-nivarra-border/50">
                            <div className="mt-[12px] flex items-center">
                              <span className="text-[18px] font-black text-black dark:text-[#F0EDF7] select-all">₹{prod.price}</span>
                              {prod.originalPrice && (
                                <span className="text-[13px] font-normal text-slate-500 dark:text-slate-400 line-through ml-[8px]">₹{prod.originalPrice}</span>
                              )}
                            </div>

                            {/* Core Action triggers */}
                            {prod.isAvailable ? (
                              <div className="flex gap-[10px] mt-[14px]">
                                <button 
                                  id={`btn-add-to-cart-${prod.id}`}
                                  type="button"
                                  onClick={() => addToCart(prod, 1)}
                                  className="flex-1 bg-nivarra-rose/10 hover:bg-nivarra-rose/20 dark:bg-nivarra-rose/15 dark:hover:bg-nivarra-rose/25 border border-nivarra-rose/25 text-nivarra-rose text-[11px] font-extrabold rounded-xl transition-all h-[44px] flex items-center justify-center text-center cursor-pointer select-none"
                                >
                                  Add to Cart
                                </button>
                                <button
                                  id={`btn-buy-now-${prod.id}`}
                                  type="button"
                                  onClick={() => { addToCart(prod, 1); triggerToast('Added to Cart'); }}
                                  className="flex-1 bg-nivarra-rose hover:opacity-95 text-white text-[11px] font-extrabold rounded-xl transition-all h-[44px] flex items-center justify-center text-center cursor-pointer border-none select-none shadow-xs"
                                >
                                  Buy Now
                                </button>
                              </div>
                            ) : (
                              <div className="mt-[14px]">
                                <button 
                                  disabled
                                  className="w-full text-center"
                                  style={{
                                    background: 'var(--surface-raised)',
                                    color: 'var(--text-muted)',
                                    border: '1px solid var(--border)',
                                    borderRadius: '9999px',
                                    height: '44px',
                                    fontSize: '14px',
                                    fontWeight: 400,
                                    cursor: 'not-allowed',
                                    width: '100%'
                                  }}
                                >
                                  Sold Out
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              ) : (
                
                // EMPTY STATE
                <div className="text-center py-20 bg-nivarra-surface rounded-3xl border border-dashed border-nivarra-border space-y-4">
                  <ShoppingBag size={45} className="text-nivarra-text-muted/40 mx-auto" />
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-nivarra-text-primary">No Matching Remedies Found</h4>
                    <p className="text-xs text-nivarra-text-secondary max-w-xs mx-auto leading-relaxed">
                      We couldn't locate any products aligning with those exact specifications. Try adjusting your filters.
                    </p>
                  </div>
                  <button
                    onClick={handleResetFilters}
                    className="text-xs font-bold bg-[#c4789e] hover:bg-[#b06087] text-white px-5 py-2.5 rounded-xl cursor-pointer border-none shadow-xs uppercase tracking-wider"
                  >
                    Clear Filters
                  </button>
                </div>

              )}

              {/* RECENTLY VIEWED PRODUCTS BLOCK */}
              {recentlyViewed.length > 0 && (
                <div id="recently-viewed-shelf" className="border-t border-nivarra-border pt-8 mt-4 space-y-4 text-left">
                  <span className="text-[10px] font-black text-[#c4789e] uppercase block tracking-widest bg-[#E8A0B4]/10 w-fit px-3 py-1 rounded-full">Recently Viewed</span>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {recentlyViewed.map(item => (
                      <div 
                        key={item.id}
                        onClick={() => handleProductClick(item)}
                        className="bg-nivarra-surface p-3 rounded-2xl border border-nivarra-border cursor-pointer hover:border-nivarra-rose/30 transition-all text-xs space-y-2 flex flex-col justify-between"
                      >
                        <div className="aspect-square w-full rounded-xl overflow-hidden bg-nivarra-base/10">
                          <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="font-bold text-nivarra-text-primary truncate block">{item.name}</h4>
                          <span className="font-extrabold text-black dark:text-[#F0EDF7]">₹{item.price}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </main>

          </div>

        </div>
      )}
    </div>
  );
}
