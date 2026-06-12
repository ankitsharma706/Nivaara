/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useThemeLanguage } from '../lib/ThemeLanguageContext';
import { Heart as PhosphorHeart } from 'phosphor-react';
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
  const { t } = useThemeLanguage();

  // Primary navigation views: 'grid' | 'detail'
  const [viewState, setViewState] = useState<'grid' | 'detail'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // States for search, sort and filter parameters
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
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

  // Cart operations
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);
  const [billingAddress, setBillingAddress] = useState({ name: 'Tanuja', phone: '9876543210', pin: '751019', street: 'Panchasakha Nagar, Dumduma Housing Colony, Bhubaneswar, Odisha' });
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [isAddressSaved, setIsAddressSaved] = useState(true);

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
  const handleAddToCart = (prod: Product) => {
    if (!prod.isAvailable) {
      triggerToast("This product is currently out of stock!");
      return;
    }
    setCart(prev => {
      const existing = prev.find(item => item.product.id === prod.id);
      if (existing) {
        return prev.map(item => item.product.id === prod.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product: prod, quantity: 1 }];
    });
    triggerToast(`Added ${prod.name} to your Cart!`);
  };

  const handleRemoveFromCart = (prodId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== prodId));
  };

  const handleUpdateQuantity = (prodId: string, amount: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === prodId) {
        const newQty = Math.max(1, item.quantity + amount);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const calculateSubtotal = () => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  };

  const calculateDiscount = () => {
    return discountApplied ? Math.round(calculateSubtotal() * 0.5) : 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount();
  };

  const handleApplyDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    if (discountCode.trim().toUpperCase() === 'NIVARRA50') {
      setDiscountApplied(true);
      triggerToast("✓ 50% discount registered successfully!");
    } else {
      triggerToast("Invalid promotion code. Try NIVARRA50 for 50% off.");
    }
  };

  // Razorpay simulated payment Gateway States
  const [isRazorpayOpen, setIsRazorpayOpen] = useState(false);
  const [razorpayMethod, setRazorpayMethod] = useState<'upi' | 'card' | 'netbank' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState('tanuja@upi');
  const [cardNumber, setCardNumber] = useState('4111 2222 3333 4444');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('123');
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleCloseCart = () => {
    if (showAddressForm && !isAddressSaved) {
      if (!window.confirm("You have unsaved billing changes. Are you sure you want to discard them?")) {
        return;
      }
    }
    setIsCartOpen(false);
  };

  const handleCloseRazorpay = () => {
    if (!paymentSuccess && isPaying) {
      if (!window.confirm("Payment is in progress. Are you sure you want to cancel?")) {
        return;
      }
    }
    setIsRazorpayOpen(false);
  };

  // Support Keyboard Esc key to close overlay modals or return list
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isRazorpayOpen) {
          handleCloseRazorpay();
        } else if (compareModalOpen) {
          setCompareModalOpen(false);
        } else if (isCartOpen) {
          handleCloseCart();
        } else if (viewState === 'detail') {
          setViewState('grid');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [compareModalOpen, isCartOpen, viewState, isRazorpayOpen, isPaying, paymentSuccess, showAddressForm, isAddressSaved]);

  const initiatePayment = () => {
    if (!isAddressSaved) {
      if (window.confirm("Do you want to discard your unsaved billing information?")) {
        setIsAddressSaved(true);
      } else {
        return;
      }
    }
    setIsRazorpayOpen(true);
  };

  const handleRazorpayPayment = () => {
    setIsPaying(true);
    initializeRazorpayPayment({
      amountInRs: calculateTotal(),
      productName: cart.map(i => i.product.name).join(', ') || 'Bundle of Remedies',
      userEmail: 'demo@nivarra.com',
      userName: billingAddress.name || 'Tanuja User',
      userPhone: billingAddress.phone || '9876543210',
      onSuccess: (paymentId) => {
        setIsPaying(false);
        setPaymentSuccess(true);
        
        // Concurrent dispatch of welcome confirmation email via Resend
        fetch('/api/emails/welcome', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'demo@nivarra.com',
            userName: billingAddress.name || 'Tanuja User',
            stage: 'Active Menopause'
          })
        }).catch(err => console.warn('Resend mail broadcast failed:', err));

        setTimeout(() => {
          setIsRazorpayOpen(false);
          setPaymentSuccess(false);
          setCheckoutComplete(true);
          setCart([]);
          triggerToast(`Payment successful! Reference ID: ${paymentId}`);
          
          setTimeout(() => {
            setCheckoutComplete(false);
            setIsCartOpen(false);
            setDiscountApplied(false);
            setDiscountCode('');
          }, 3500);
        }, 1250);
      },
      onFailure: (reason) => {
        setIsPaying(false);
        triggerToast(`Payment declined: ${reason}`);
      }
    });
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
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

      {/* ======================================= */}
      {/* 1. UNIVERSAL BREADCRUMB trail */}
      {/* ======================================= */}
      <nav id="store-breadcrumb" className="text-[11px] text-nivarra-text-secondary select-none flex items-center gap-1.5 pt-2">
        <span className="hover:text-nivarra-rose cursor-pointer transition-colors" onClick={() => window.location.hash = '#/dashboard'}>Dashboard</span>
        <ChevronRight size={10} className="text-nivarra-text-muted" />
        <span className="hover:text-nivarra-rose cursor-pointer transition-colors" onClick={() => { setViewState('grid'); setActiveCategory('all'); }}>Remedies Store</span>
        {viewState === 'detail' && (
          <>
            <ChevronRight size={10} className="text-nivarra-text-muted" />
            <span className="hover:text-nivarra-rose cursor-pointer transition-colors capitalize" onClick={() => setActiveCategory(selectedProduct?.category || 'all')}>{selectedProduct?.categoryLabel}</span>
            <ChevronRight size={10} className="text-nivarra-text-muted" />
            <span className="text-nivarra-text-primary font-bold truncate max-w-[140px]">{selectedProduct?.name}</span>
          </>
        )}
      </nav>

      {/* ======================================= */}
      {/* DETAIL WORKSPACE VIEW WITH STATE PRESERVATION */}
      {/* ======================================= */}
      {viewState === 'detail' && selectedProduct ? (
        <div id="product-detail-view-container" className="space-y-8 animate-fade-in pb-12">
          
          {/* ← Back Button header content */}
          <button 
            id="detail-back-to-shop-btn"
            onClick={handleBackToGrid}
            className="flex items-center gap-1.5 text-xs font-bold text-[#c4789e] hover:text-[#e8a0b4] transition-colors border border-nivarra-rose/20 hover:border-nivarra-rose/40 px-4 py-2 rounded-xl bg-nivarra-surface/85 shadow-xs cursor-pointer tracking-wider"
          >
            <ArrowLeft size={14} />
            <span>BACK TO REMEDIES SHOP</span>
          </button>

          {/* Product Layout cards structure */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Product image block */}
            <div className="md:col-span-5 bg-nivarra-surface border border-nivarra-border rounded-3xl p-4 shadow-card">
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-nivarra-base/10 relative">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                
                {/* Visual discount stickers */}
                {selectedProduct.originalPrice && (
                  <div className="absolute top-4 left-4 bg-rose-500 font-extrabold text-[10px] text-white px-3 py-1.5 rounded-lg shadow-sm border border-white/10 uppercase tracking-widest flex items-center gap-1">
                    <Percent size={11} />
                    <span>SAVE {Math.round(((selectedProduct.originalPrice - selectedProduct.price)/selectedProduct.originalPrice)*100)}%</span>
                  </div>
                )}

                {/* Stock Tag on Image */}
                <div className={`absolute top-4 right-4 text-[9px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs ${selectedProduct.isAvailable ? 'bg-emerald-500/90 text-white' : 'bg-rose-500/90 text-white'}`}>
                  {selectedProduct.isAvailable ? 'In Stock' : 'Out of Stock'}
                </div>
              </div>

              {/* Delivery Speed Card */}
              <div className="mt-5 p-4 bg-nivarra-base/50 rounded-2xl border border-nivarra-border flex items-center gap-3.5 text-xs">
                <div className="p-2.5 bg-[#E8A0B4]/10 rounded-xl text-nivarra-rose">
                  <Truck size={18} />
                </div>
                <div>
                  <span className="font-bold text-nivarra-text-primary block leading-none">Estimated Delivery Time</span>
                  <span className="text-[10px] text-nivarra-text-secondary block mt-1 font-normal">Delivered to New Delhi / NHM within <strong className="text-emerald-600 dark:text-emerald-400 font-bold">2-3 Standard Business Days</strong>. No-contact discreet wrapping active.</span>
                </div>
              </div>
            </div>

            {/* Product details and purchase blocks */}
            <div className="md:col-span-7 bg-nivarra-surface border border-nivarra-border rounded-3xl p-6 md:p-8 shadow-card space-y-6">
              
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[9px] font-bold text-nivarra-rose bg-nivarra-rose/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {selectedProduct.categoryLabel}
                  </span>
                  <span className="text-[10px] text-[#5faf97] bg-[#5faf97]/10 px-2.5 py-1 rounded-full font-bold uppercase tracking-wider">
                    {selectedProduct.benefitLabel}
                  </span>
                </div>
                
                <h1 className="text-2xl md:text-3xl font-black tracking-tight text-nivarra-text-primary mt-1 leading-tight select-all">
                  {selectedProduct.name}
                </h1>

                {/* Star rating summaries */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[1,2,3,4,5].map(step => (
                      <Star key={step} size={15} fill={step <= Math.floor(selectedProduct.rating) ? 'currentColor' : 'none'} />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-nivarra-text-primary">{selectedProduct.rating} out of 5</span>
                  <span className="text-nivarra-text-muted text-xs font-normal">({selectedProduct.reviewsCount} verified customer reviews)</span>
                </div>
              </div>

              <div className="py-4 border-y border-nivarra-border flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-nivarra-text-secondary uppercase tracking-wider block font-bold">Remittance Fee</span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-extrabold text-nivarra-text-primary select-all">₹{selectedProduct.price}</span>
                    {selectedProduct.originalPrice && (
                      <span className="text-sm font-semibold text-nivarra-text-muted line-through">₹{selectedProduct.originalPrice}</span>
                    )}
                  </div>
                </div>

                <div className="text-right text-[11px] text-nivarra-text-secondary font-normal">
                  <span className="block italic">Secure local packaging</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5">Government Covered Subsidies</span>
                </div>
              </div>

              {/* Formulation specification details */}
              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-extrabold uppercase text-nivarra-text-secondary tracking-wider">Formulation &amp; Main Ingredients</h3>
                <div className="p-4 bg-nivarra-base/80 rounded-2xl border border-nivarra-border space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] text-nivarra-text-muted block">Product Classification</span>
                      <span className="font-bold text-nivarra-text-primary">{selectedProduct.productTypeLabel}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-nivarra-text-muted block">Active Bio-Ingredients</span>
                      <span className="font-bold text-nivarra-text-primary truncate block" title={selectedProduct.ingredients}>{selectedProduct.ingredients}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product description overview */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase text-nivarra-text-secondary tracking-wider">Clinical Description</h3>
                <p className="text-xs md:text-sm text-nivarra-text-secondary font-normal leading-relaxed select-text">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Immediate interaction buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-nivarra-border/60">
                <button
                  type="button"
                  onClick={() => handleAddToCart(selectedProduct)}
                  className="w-full bg-nivarra-rose hover:bg-[#b06087] dark:hover:bg-[#d68fb0] text-white font-extrabold text-xs py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all border-none select-none shadow-xs"
                >
                  <ShoppingBag size={14} />
                  <span>ADD TO SHOPPING BASKET</span>
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleWishlist(selectedProduct.id, selectedProduct.name)}
                    className={`flex-1 font-bold text-xs py-4 rounded-xl border flex items-center justify-center gap-1.5 transition-all cursor-pointer bg-nivarra-surface ${wishlist.includes(selectedProduct.id) ? 'border-red-500 text-red-500 font-black shadow-xs bg-red-500/[0.04]' : 'border-nivarra-border hover:border-red-500/40 text-nivarra-text-secondary'}`}
                  >
                    <Heart size={14} fill={wishlist.includes(selectedProduct.id) ? '#ef4444' : 'none'} className={wishlist.includes(selectedProduct.id) ? 'text-red-500' : ''} />
                    <span>{wishlist.includes(selectedProduct.id) ? 'FAVORITED' : 'ADD FAVORITES'}</span>
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => handleToggleCompare(selectedProduct)}
                    className={`p-3 border rounded-xl flex items-center justify-center transition-all cursor-pointer ${compareList.some(p => p.id === selectedProduct.id) ? 'border-amber-500 bg-amber-500/5 text-amber-500' : 'border-nivarra-border hover:border-amber-500/30 text-nivarra-text-secondary'}`}
                    title="Compare product"
                  >
                    <Scale size={15} />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Dedicated reviews breakdown and details section */}
          <div className="bg-nivarra-surface rounded-3xl border border-nivarra-border p-6 shadow-card space-y-6">
            <h3 className="text-xs font-black uppercase text-[#c4789e] bg-[#c4789e]/10 px-3 py-1 rounded-full w-fit tracking-wider">VERIFIED CLINICAL REVIEWS</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Ratings breakdown stats row */}
              <div className="space-y-4 md:border-r border-nivarra-border md:pr-8 py-2 text-left">
                <div className="space-y-0.5">
                  <span className="text-4xl font-extrabold text-nivarra-text-primary leading-none block">{selectedProduct.rating}</span>
                  <span className="text-[10px] text-nivarra-text-muted block uppercase font-bold tracking-wider">System Average Index</span>
                </div>
                
                {/* 5, 4, 3 star bar rows */}
                <div className="space-y-2 text-[11px] text-nivarra-text-secondary font-normal">
                  {[
                    { stars: 5, pct: '85%' },
                    { stars: 4, pct: '12%' },
                    { stars: 3, pct: '3%' }
                  ].map(spec => (
                    <div key={spec.stars} className="flex items-center gap-2">
                      <span className="w-8 shrink-0">{spec.stars} star</span>
                      <div className="flex-1 h-2 bg-nivarra-base border border-nivarra-border rounded-full overflow-hidden">
                        <div className="h-full bg-amber-400 rounded-full" style={{ width: spec.pct }} />
                      </div>
                      <span className="w-8 text-right font-bold text-nivarra-text-primary">{spec.pct}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Mock Patient reviews lists */}
              <div className="md:col-span-2 space-y-4">
                <div className="p-4 bg-nivarra-base rounded-2xl border border-nivarra-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-nivarra-text-primary">Tanuja Sharma (Active Menopause, New Delhi)</span>
                    <span className="text-[10px] text-nivarra-text-muted">June 4, 2026</span>
                  </div>
                  <div className="text-amber-400 flex gap-0.5 text-[10px]"><Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /></div>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    This is absolutely incredible. I switched to this cooling adaptogenic remedy daily can mitigate evening sweats so naturally. Standard packaging was totally discrete. High recommendation limits!
                  </p>
                </div>

                <div className="p-4 bg-nivarra-base rounded-2xl border border-nivarra-border space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-nivarra-text-primary">Aarti Saxena (Pre-Menopause, Bangalore)</span>
                    <span className="text-[10px] text-nivarra-text-muted">May 21, 2026</span>
                  </div>
                  <div className="text-amber-400 flex gap-0.5 text-[10px]"><Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /> <Star size={11} fill="currentColor" /></div>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed font-normal">
                    Felt extremely secure using this together with my national covered NHM tests. The herbal components match my endocrine logs perfectly. Restoring my restorative REM sleep periods is a daily relief!
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      ) : (
        
        // =======================================
        // GRID CATALOG SYSTEM WITH ADVANCED SIDEBAR & SIDE-DRAWER
        // =======================================
        <div id="remedies-grid-view" className="space-y-6">
          
          {/* APOTHECARY BANNER */}
          <div className="bg-nivarra-surface border border-nivarra-border p-6 md:p-8 rounded-3xl shadow-card flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1">
              <span className="text-[9px] uppercase tracking-widest text-[#c4789e] font-extrabold bg-[#E8A0B4]/10 px-3 py-1 rounded-full">WELLNESS STORE</span>
              <h1 className="text-2xl md:text-3xl font-black mt-2 text-nivarra-text-primary tracking-tight">Menopause Store</h1>
              <p className="text-xs md:text-sm text-nivarra-text-secondary leading-relaxed font-normal max-w-2xl mt-1.5">
                Explore medically supervised bio-remediations: cooling phytoestrogen herbs, thermal Phase-change sleep inserts, and estrogen-free membrane lipids.
              </p>
            </div>

            {/* Float Compare / Cart Button summaries */}
            <div className="flex select-none items-center gap-2">
              {compareList.length > 0 && (
                <button 
                  onClick={() => setCompareModalOpen(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-white p-3 rounded-xl flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer shadow-xs border-none"
                >
                  <Scale size={16} />
                  <span>Compare ({compareList.length})</span>
                </button>
              )}

              <button 
                id="btn-view-cart"
                onClick={() => setIsCartOpen(true)}
                className="relative bg-nivarra-surface border border-nivarra-border/80 hover:border-nivarra-rose/40 hover:text-nivarra-rose p-3 rounded-xl shadow-card flex items-center gap-2.5 text-xs font-bold transition-all cursor-pointer text-nivarra-text-primary"
              >
                <ShoppingBag size={18} className="text-nivarra-rose shrink-0" />
                <span>My Cart</span>
                <span className="bg-nivarra-rose text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-xs">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </button>
            </div>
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
                    onChange={(e) => setSearchQuery(e.target.value)}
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
                      step="50"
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
                      step="50"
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
                              <div className="flex items-center gap-1 text-[11px] font-bold text-nivarra-text-secondary">
                                <Star size={11} fill="currentColor" className="text-amber-400 shrink-0" />
                                <span>{prod.rating}</span>
                              </div>
                            </div>
                            
                            <h3 
                              onClick={() => handleProductClick(prod)}
                              className="text-[16px] font-[500] text-nivarra-text-primary hover:text-nivarra-rose leading-snug cursor-pointer block select-text transition-colors mt-1"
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

                            <p className="text-[13px] text-nivarra-text-secondary leading-[1.6] font-normal line-clamp-2 mt-[6px]">
                              {prod.description}
                            </p>
                          </div>

                          {/* Pricing and cart triggers */}
                          <div className="pt-3 border-t border-nivarra-border/50">
                            <div className="mt-[12px] flex items-center">
                              <span className="text-[18px] font-[600] text-nivarra-text-primary select-all">₹{prod.price}</span>
                              {prod.originalPrice && (
                                <span className="text-[13px] font-normal text-nivarra-text-muted line-through ml-[8px]">₹{prod.originalPrice}</span>
                              )}
                            </div>

                            {/* Core Action triggers */}
                            {prod.isAvailable ? (
                              <div className="flex gap-[10px] mt-[14px]">
                                <button 
                                  id={`btn-add-to-cart-${prod.id}`}
                                  type="button"
                                  onClick={() => handleAddToCart(prod)}
                                  className="flex-1 bg-nivarra-rose/10 hover:bg-nivarra-rose/20 dark:bg-nivarra-rose/15 dark:hover:bg-nivarra-rose/25 border border-nivarra-rose/25 text-nivarra-rose text-[11px] font-extrabold rounded-xl transition-all h-[44px] flex items-center justify-center text-center cursor-pointer select-none"
                                >
                                  Add to Cart
                                </button>
                                <button
                                  id={`btn-buy-now-${prod.id}`}
                                  type="button"
                                  onClick={() => { handleAddToCart(prod); setIsCartOpen(true); }}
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
                          <span className="font-extrabold text-nivarra-rose">₹{item.price}</span>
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

      {/* ======================================= */}
      {/* SHOPPING CART DRAWER / OVERLAY */}
      {/* ======================================= */}
      {isCartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/45 backdrop-blur-xs animate-fade-in">
          <div className="bg-nivarra-surface w-full max-w-md h-full shadow-2xl border-l border-nivarra-border/20 flex flex-col justify-between p-6 md:p-8 animate-slide-in relative text-left">
            
            {/* Header with Close Pill */}
            <div className="flex items-center justify-between border-b border-nivarra-border pb-4 pt-2">
              <div className="text-left">
                <span className="text-[9px] font-black tracking-widest text-[#C4789E] uppercase block mb-0.5 select-none">SECURE VERIFIED REMITTANCE</span>
                <h3 className="text-base md:text-lg text-nivarra-text-primary font-black">Your Cart</h3>
              </div>
              
              <button 
                onClick={handleCloseCart}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-nivarra-base hover:bg-nivarra-rose/15 text-nivarra-text-secondary hover:text-nivarra-rose transition-all cursor-pointer border border-nivarra-border focus:outline-none"
                title="Close cart"
              >
                <span>Exit</span>
                <X size={14} className="shrink-0" />
              </button>
            </div>

            {checkoutComplete ? (
              
              // SUCCESS NOTIFICATION STEP
              <div className="text-center flex-1 flex flex-col items-center justify-center p-4 space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-500 rounded-full flex items-center justify-center animate-bounce border border-emerald-500/10">
                  <Check size={30} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl text-nivarra-text-primary font-black">Package Securely Registered!</h4>
                  <p className="text-xs text-nivarra-text-secondary leading-relaxed max-w-xs mx-auto font-normal">
                    Assigned transit track id: <code className="bg-nivarra-base px-1.5 py-0.5 rounded-sm">pay_NIV_R5078</code>. Your remedies will arrive safely wrapped.
                  </p>
                </div>
                
                <div className="p-3.5 bg-emerald-500/5 border border-emerald-500/10 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 rounded-xl leading-relaxed">
                  Estimated Delivery: 2-3 Standard Business Days
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-nivarra-rose text-white text-xs font-bold px-6 py-2.5 rounded-full border-none cursor-pointer mt-4"
                >
                  Continue Exploring Remedies
                </button>
              </div>

            ) : (

              // DYNAMIC BASKET
              <>
                <div className="flex-1 overflow-y-auto py-6 space-y-4 scrollbar-none">
                  {cart.map(item => (
                    <div key={item.product.id} className="p-3 bg-nivarra-base rounded-xl border border-nivarra-border flex gap-3 items-center justify-between">
                      <div className="flex items-center gap-3 min-w-0">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-xl object-cover border border-nivarra-border shrink-0"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-nivarra-text-primary truncate max-w-[140px]">{item.product.name}</h4>
                          <span className="text-[10.5px] text-nivarra-rose font-black block">₹{item.product.price}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center border border-nivarra-border rounded-xl bg-nivarra-surface overflow-hidden">
                          <button 
                            type="button"
                            onClick={() => handleUpdateQuantity(item.product.id, -1)}
                            className="px-2 py-1 text-xs hover:bg-nivarra-base text-nivarra-text-secondary border-none cursor-pointer bg-transparent"
                          >
                            -
                          </button>
                          <span className="px-1 text-xs font-extrabold text-nivarra-text-primary">{item.quantity}</span>
                          <button 
                            type="button"
                            onClick={() => handleUpdateQuantity(item.product.id, 1)}
                            className="px-2 py-1 text-xs hover:bg-nivarra-base text-nivarra-text-secondary border-none cursor-pointer bg-transparent"
                          >
                            +
                          </button>
                        </div>

                        <button 
                          type="button"
                          onClick={() => handleRemoveFromCart(item.product.id)}
                          className="p-1.5 hover:bg-rose-500/10 text-nivarra-text-muted hover:text-rose-500 rounded-xl transition-all cursor-pointer border-none bg-transparent"
                          title="Remove item"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}

                  {cart.length === 0 && (
                    <div className="text-center py-20 text-xs text-nivarra-text-muted font-normal space-y-2">
                      <ShoppingBag size={35} className="mx-auto text-nivarra-text-muted/40 mb-2" />
                      <p>Your remedies cart is currently empty.</p>
                      <button
                        onClick={() => setIsCartOpen(false)}
                        className="text-[10px] uppercase tracking-wider font-extrabold text-nivarra-rose hover:underline border-none bg-transparent cursor-pointer"
                      >
                        Keep Browsing Solutions
                      </button>
                    </div>
                  )}

                  {cart.length > 0 && (
                    <div className="pt-4 border-t border-nivarra-border space-y-4">
                      {/* PROMO */}
                      <form onSubmit={handleApplyDiscount} className="flex gap-2">
                        <input 
                          type="text" 
                          placeholder="PROMO CODE (NIVARRA50)" 
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                          className="bg-nivarra-base border border-nivarra-border rounded-xl px-3 py-2 text-xs font-bold text-nivarra-text-primary flex-1 outline-none font-mono uppercase"
                        />
                        <button 
                          type="submit" 
                          className="bg-nivarra-rose hover:bg-[#b06087] text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border-none"
                        >
                          Apply
                        </button>
                      </form>

                      {discountApplied && (
                        <p className="text-[10px] text-emerald-800 dark:text-emerald-400 font-extrabold bg-emerald-500/10 p-2.5 rounded-xl text-center">
                          ✓ Promo activated ! 50% checkout reduction has been applied.
                        </p>
                      )}

                      {/* BILLING SECTION & ALERT OPTION */}
                      <div className="p-4 bg-nivarra-base/80 rounded-2xl border border-nivarra-border space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-nivarra-text-secondary uppercase">Delivering Address info</span>
                          <button 
                            type="button"
                            onClick={() => { setShowAddressForm(!showAddressForm); setIsAddressSaved(false); }}
                            className="text-[10px] font-bold text-nivarra-rose hover:underline bg-transparent border-none cursor-pointer"
                          >
                            {showAddressForm ? 'Close Edit' : 'Edit Info'}
                          </button>
                        </div>

                        {showAddressForm ? (
                          <div className="space-y-2 text-xs">
                            <input 
                              type="text"
                              value={billingAddress.name}
                              placeholder="Name"
                              onChange={(e) => setBillingAddress({ ...billingAddress, name: e.target.value })}
                              className="w-full bg-nivarra-surface border border-nivarra-border rounded-lg px-2 py-1.5 text-xs text-nivarra-text-primary outline-none"
                            />
                            <input 
                              type="text"
                              value={billingAddress.street}
                              placeholder="Street Address"
                              onChange={(e) => setBillingAddress({ ...billingAddress, street: e.target.value })}
                              className="w-full bg-nivarra-surface border border-nivarra-border rounded-lg px-2 py-1.5 text-xs text-nivarra-text-primary outline-none"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <input 
                                type="text"
                                value={billingAddress.pin}
                                placeholder="PIN Code"
                                onChange={(e) => setBillingAddress({ ...billingAddress, pin: e.target.value })}
                                className="w-full bg-nivarra-surface border border-nivarra-border rounded-lg px-2 py-1.5 text-xs text-nivarra-text-primary outline-none"
                              />
                              <input 
                                type="text"
                                value={billingAddress.phone}
                                placeholder="Phone"
                                onChange={(e) => setBillingAddress({ ...billingAddress, phone: e.target.value })}
                                className="w-full bg-nivarra-surface border border-nivarra-border rounded-lg px-2 py-1.5 text-xs text-nivarra-text-primary outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => { setIsAddressSaved(true); setShowAddressForm(false); triggerToast("Billing details updated!"); }}
                              className="w-full bg-nivarra-rose/10 text-nivarra-rose hover:bg-nivarra-rose/25 font-bold text-[10px] py-1.5 rounded-lg transition-colors border-none cursor-pointer"
                            >
                              Save Billing Details
                            </button>
                          </div>
                        ) : (
                          <div className="text-[11px] text-nivarra-text-secondary space-y-1">
                            <p className="font-bold text-nivarra-text-primary">{billingAddress.name}</p>
                            <p>{billingAddress.street}</p>
                            <p>PIN: {billingAddress.pin} | Phone: {billingAddress.phone}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Subtotals footer */}
                {cart.length > 0 && (
                  <div className="border-t border-nivarra-border pt-4 mt-4 space-y-3">
                    <div className="space-y-1.5 text-xs text-nivarra-text-secondary leading-normal font-normal">
                      <div className="flex justify-between">
                        <span>Items Subtotal</span>
                        <span>₹{calculateSubtotal()}</span>
                      </div>
                      {discountApplied && (
                        <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                          <span>Promo Reduction (50%)</span>
                          <span>-₹{calculateDiscount()}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-sm font-extrabold text-nivarra-text-primary border-t border-nivarra-border/20 pt-1.5">
                        <span>Grand Total</span>
                        <span>₹{calculateTotal()}</span>
                      </div>
                    </div>

                    <button 
                      onClick={initiatePayment}
                      className="w-full bg-nivarra-rose hover:opacity-95 text-white font-extrabold text-xs py-4 rounded-full shadow-card flex items-center justify-center gap-1.5 cursor-pointer border-none"
                    >
                      <CreditCard size={14} />
                      <span>INITIATE SAFE PAYMENT GATEWAY</span>
                    </button>
                    
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="w-full text-center text-[10px] uppercase font-bold text-nivarra-text-muted hover:text-nivarra-rose cursor-pointer border-none bg-transparent"
                    >
                      CONTINUE SHOPPING SHORTCUT
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* ======================================= */}
      {/* MOBILE COLLAPSIBLE FILTER DRAWER */}
      {/* ======================================= */}
      {showFiltersMobile && (
        <div 
          onClick={() => setShowFiltersMobile(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-xs flex justify-end animate-fade-in text-left"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="bg-nivarra-surface-raised w-[320px] h-full p-6 shadow-2xl overflow-y-auto relative flex flex-col justify-between"
            style={{ borderRadius: '0px' }}
          >
            <div>
              <div className="flex items-center justify-between border-b border-nivarra-border pb-4">
                <h3 className="text-sm font-black uppercase text-nivarra-text-primary select-none">Filters</h3>
                <button 
                  onClick={() => setShowFiltersMobile(false)}
                  className="text-nivarra-text-secondary hover:text-nivarra-text-primary bg-transparent border-none cursor-pointer"
                  title="Close filters"
                >
                  <X size={20} />
                </button>
              </div>

              {/* SECTIONS */}
              <div className="space-y-4 mt-4 divide-y divide-nivarra-border">
                
                {/* Search */}
                <div className="space-y-1.5 pb-4 mt-2">
                  <span className="text-xs font-bold text-nivarra-text-secondary block select-none">Search Remedies</span>
                  <input 
                    type="text"
                    placeholder="Organic herb, oils, PCM..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-nivarra-base border border-nivarra-border rounded-xl px-3 py-2 text-xs text-nivarra-text-primary outline-none"
                  />
                </div>

                {/* Categories */}
                <div className="space-y-1.5 py-4">
                  <span className="text-xs font-bold text-nivarra-text-secondary block mb-1 select-none">Categories</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'All Products' },
                      { id: 'wellness', label: 'Cooling Teas' },
                      { id: 'sleep', label: 'Barrier Mists' },
                      { id: 'intimate', label: 'Phase-change Liners' },
                      { id: 'nutrition', label: 'Soothe Supplements' }
                    ].map(cat => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border-none cursor-pointer transition-all ${activeCategory === cat.id ? 'text-white' : 'bg-nivarra-base text-nivarra-text-secondary'}`}
                        style={activeCategory === cat.id ? { backgroundColor: 'var(--accent-rose)', color: 'white', borderRadius: '9999px' } : undefined}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Type */}
                <div className="space-y-1.5 py-4">
                  <span className="text-xs font-bold text-nivarra-text-secondary block mb-1 select-none">Product Formulation</span>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { id: 'all', label: 'All formulation' },
                      { id: 'herbal', label: 'Herb Blends' },
                      { id: 'comfort', label: 'Topical Oils' },
                      { id: 'lifestyle', label: 'Textiles' },
                      { id: 'supplements', label: 'Capsules' }
                    ].map(pt => {
                      const isSelected = productTypeFilter === pt.id;
                      return (
                        <button
                          key={pt.id}
                          type="button"
                          onClick={() => setProductTypeFilter(pt.id)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold border-none cursor-pointer transition-all ${
                            isSelected 
                              ? 'bg-nivarra-rose text-white' 
                              : 'bg-nivarra-base text-nivarra-text-secondary hover:bg-nivarra-base/80'
                          }`}
                        >
                          {pt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price Track Slider Sector */}
                <div className="py-4 space-y-3">
                  <span className="text-sans text-xs font-bold text-nivarra-text-secondary uppercase tracking-wider block select-none">Price Range</span>
                  
                  <div id="dual-price-slider-container-mobile" className="space-y-4 pt-1">
                    <div className="flex justify-between items-center text-xs select-none">
                      <span className="text-nivarra-text-secondary font-medium">Min: <strong className="text-[#E8A94A] font-black">₹{priceMin}</strong></span>
                      <span className="text-nivarra-text-secondary font-medium">Max: <strong className="text-[#E8A94A] font-black">₹{priceMax >= 5000 ? '5,000+' : priceMax}</strong></span>
                    </div>
                    
                    <div className="relative w-full h-8 flex items-center">
                      {/* Clear track */}
                      <div className="absolute left-0 right-0 h-1.5 bg-nivarra-base rounded-full" />
                      
                      {/* Colored selection fill band */}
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
                        step="50"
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
                        step="50"
                        value={priceMax}
                        onChange={(e) => {
                          const val = Math.max(Number(e.target.value), priceMin + 50);
                          setPriceMax(val);
                        }}
                        className="absolute pointer-events-none appearance-none w-full bg-transparent h-1.5 focus:outline-none accent-[#E8A94A] z-20 range-handle"
                      />
                    </div>

                    <div className="flex justify-between text-[10px] text-nivarra-text-muted font-bold font-mono px-0.5 select-none font-sans">
                      <span>₹0</span>
                      <span>₹5,000+</span>
                    </div>

                    {/* Quick-select range pills */}
                    <div className="space-y-1.5 pt-1">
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
                              key={`mobile-pills-${range.label}`}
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

              </div>
            </div>

            <div className="space-y-2 mt-auto pt-4 border-t border-nivarra-border">
              <button
                type="button"
                onClick={() => setShowFiltersMobile(false)}
                className="w-full bg-nivarra-rose font-bold text-white py-3 rounded-full border-none cursor-pointer"
              >
                Apply Filters
              </button>
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-full bg-nivarra-base text-nivarra-text-primary font-bold py-3 rounded-full border-none cursor-pointer"
              >
                Reset All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================= */}
      {/* PRODUCT COMPARISON SCREEN OVERLAY */}
      {/* ======================================= */}
      {compareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in text-left">
          <div className="bg-nivarra-surface w-full max-w-4xl rounded-3xl p-6 md:p-8 shadow-2xl border border-nivarra-border overflow-y-auto max-h-[90vh]">
            
            <div className="flex justify-between items-center border-b border-nivarra-border pb-4 mb-4">
              <div>
                <h3 className="text-lg md:text-xl font-black text-nivarra-text-primary">Compare Remedies</h3>
                <p className="text-xs text-nivarra-text-secondary font-normal">Side-by-side formulation matrix assessment.</p>
              </div>
              <button 
                onClick={() => setCompareModalOpen(false)}
                className="p-1.5 bg-nivarra-base hover:bg-nivarra-border rounded-full text-nivarra-text-secondary hover:text-nivarra-text-primary transition-all border-none cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {compareList.length === 0 ? (
              <div className="text-center py-12 text-xs text-nivarra-text-muted space-y-2">
                <p>No products selected for comparison.</p>
                <p className="text-[10px]">Add products to compare using the scale button on catalog items.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                {/* Labels column */}
                <div className="hidden md:flex flex-col gap-6 pt-40 font-bold text-nivarra-text-secondary">
                  <div className="h-10 leading-none">Category</div>
                  <div className="h-10 leading-none">Price</div>
                  <div className="h-10 leading-none font-bold">Main Active Ingredients</div>
                  <div className="h-10 leading-none">Primary Benefit Relief</div>
                  <div className="h-10 leading-none">Rating Score</div>
                  <div className="h-10 leading-none">Availability</div>
                </div>

                {/* Compared items list columns */}
                {compareList.map(item => (
                  <div key={item.id} className="border border-nivarra-border rounded-2xl p-4 bg-nivarra-base/30 space-y-4 text-left flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="aspect-square w-full rounded-xl overflow-hidden bg-nivarra-base relative">
                        <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <button 
                          onClick={() => setCompareList(prev => prev.filter(p => p.id !== item.id))}
                          className="absolute top-2 right-2 p-1 bg-black/50 hover:bg-black/80 rounded-full text-white border-none cursor-pointer"
                          title="Remove item"
                        >
                          <X size={12} />
                        </button>
                      </div>
                      <h4 className="font-bold text-nivarra-text-primary truncate">{item.name}</h4>
                    </div>

                    <div className="space-y-4 border-t border-nivarra-border/60 pt-3 flex-1">
                      <div className="md:hidden font-bold text-[9px] uppercase tracking-wider text-nivarra-text-muted block mt-1">Category</div>
                      <div className="h-10 text-nivarra-text-primary font-medium">{item.categoryLabel}</div>
                      
                      <div className="md:hidden font-bold text-[9px] uppercase tracking-wider text-nivarra-text-muted block mt-1">Price</div>
                      <div className="h-10 text-nivarra-rose font-extrabold text-sm">₹{item.price}</div>
                      
                      <div className="md:hidden font-bold text-[9px] uppercase tracking-wider text-nivarra-text-muted block mt-1">Ingredients</div>
                      <div className="h-10 text-nivarra-text-primary text-[11px] line-clamp-2 md:line-clamp-none font-medium text-left" title={item.ingredients}>{item.ingredients}</div>
                      
                      <div className="md:hidden font-bold text-[9px] uppercase tracking-wider text-nivarra-text-muted block mt-1">Benefit</div>
                      <div className="h-10 text-[#5faf97] font-semibold">{item.benefitLabel}</div>
                      
                      <div className="md:hidden font-bold text-[9px] uppercase tracking-wider text-nivarra-text-muted block mt-1">Rating</div>
                      <div className="h-10 font-bold flex items-center gap-1">⭐ {item.rating}</div>
                      
                      <div className="md:hidden font-bold text-[9px] uppercase tracking-wider text-nivarra-text-muted block mt-1">Status</div>
                      <div className="h-10">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.isAvailable ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/10 text-rose-500'}`}>
                          {item.isAvailable ? 'In Stock' : 'Sold Out'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={!item.isAvailable}
                      onClick={() => handleAddToCart(item)}
                      className={`w-full py-2.5 rounded-xl font-bold border-none transition-colors select-none text-[10.5px] ${item.isAvailable ? 'bg-nivarra-rose hover:bg-[#b06087] text-white cursor-pointer' : 'bg-nivarra-base text-nivarra-text-muted cursor-not-allowed'}`}
                    >
                      {item.isAvailable ? 'Add To Cart' : 'Out of Stock'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ======================================= */}
      {/* 4. SIMULATED PAYMENT GATEWAY MODAL (RAZORPAY) */}
      {/* ======================================= */}
      {isRazorpayOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in text-left">
          <div className="bg-[#0f111e] text-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-800 p-6 space-y-5 flex flex-col justify-between overflow-hidden relative font-sans">
            <span className="absolute -right-12 -top-12 w-28 h-28 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Razorpay Header */}
            <div className="flex justify-between items-center border-b border-slate-800 pb-3.5 relative z-10">
              <div className="flex items-center gap-1.5 select-none">
                <span className="bg-blue-600 text-white p-1 px-2 rounded-md text-xs font-black tracking-wide leading-none uppercase">R</span>
                <div>
                  <h4 className="text-xs font-black tracking-wider text-slate-100">Razorpay SECURED</h4>
                  <span className="text-[8px] text-gray-400 block -mt-0.5">MID: <code className="bg-slate-900/60 px-1 py-0.5 rounded-xs">nivarra_active_live</code></span>
                </div>
              </div>
              <button 
                onClick={handleCloseRazorpay}
                className="text-gray-400 hover:text-white hover:bg-slate-800 p-1.5 rounded-lg transition-all focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer border-none bg-transparent"
                title="Cancel and close payment gateway"
              >
                <X size={16} />
              </button>
            </div>

            {paymentSuccess ? (
              
              // SUCCESS
              <div className="text-center py-10 space-y-4 relative z-10 animate-fade-in">
                <div className="w-14 h-14 bg-emerald-500/15 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                  <Check size={26} />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-100">SIMULATED PAYMENT SUCCESS</h4>
                  <p className="text-[10px] text-gray-400 mt-1 font-normal">Ref ID: <code>pay_NIV_90756782</code>. Syncing state...</p>
                </div>
              </div>

            ) : (

              // PAYMENT IN PROGRESS / GATEWAY CHOICES
              <>
                <div className="text-center py-2 bg-blue-600/10 border border-blue-500/20 rounded-xl relative z-10">
                  <span className="text-[10px] text-blue-400 block uppercase font-black tracking-widest leading-none mb-1">Amount to Remit</span>
                  <span className="text-2xl font-black tracking-wider text-slate-200 select-all">₹{calculateTotal()}</span>
                </div>

                {/* Razorpay Tabs */}
                <div className="grid grid-cols-4 gap-1 relative z-10 select-none">
                  {[
                    { id: 'upi', label: 'UPI / GPay', icon: QrCode },
                    { id: 'card', label: 'Card Payment', icon: CreditCard },
                    { id: 'netbank', label: 'NetBank', icon: Landmark },
                    { id: 'wallet', label: 'Wallet', icon: Wallet }
                  ].map(tab => {
                    const TabIcon = tab.icon;
                    const isActive = razorpayMethod === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setRazorpayMethod(tab.id as any)}
                        className={`py-2 p-1 rounded-xl text-[9px] font-bold flex flex-col items-center justify-center gap-1 transition-all border-none cursor-pointer ${isActive ? 'bg-blue-600 text-white' : 'bg-[#181B2E] text-gray-400 hover:bg-[#20253F]'}`}
                      >
                        <TabIcon size={12} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-4 bg-[#141727] rounded-xl border border-slate-800 relative z-10 min-h-[96px] flex flex-col justify-center">
                  
                  {/* UPI METHOD */}
                  {razorpayMethod === 'upi' && (
                    <div className="space-y-2.5 animate-fade-in text-[10px]">
                      <label className="text-gray-400 uppercase tracking-wider font-extrabold block">UPI Virtual Payment ID</label>
                      <input 
                        type="text" 
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="w-full bg-[#1A1F35] border border-slate-700 px-3 py-2 text-xs font-bold text-slate-100 rounded-lg outline-none font-mono focus:border-blue-500"
                      />
                      <span className="text-[8.5px] text-slate-500 block">Sends safe, simulated validation ping back immediately.</span>
                    </div>
                  )}

                  {/* CARD METHOD */}
                  {razorpayMethod === 'card' && (
                    <div className="space-y-3 animate-fade-in text-[10px]">
                      <div className="space-y-1">
                        <label className="text-gray-400 uppercase tracking-wider font-extrabold block">Debit / Credit Card Number</label>
                        <input 
                          type="text" 
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full bg-[#1A1F35] border border-slate-700 px-3 py-2 text-xs font-bold text-slate-100 rounded-lg outline-none font-mono focus:border-blue-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label className="text-gray-400 uppercase tracking-wider font-extrabold block">Expiry Date</label>
                          <input 
                            type="text" 
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full bg-[#1A1F35] border border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-100 rounded-lg outline-none font-mono focus:border-blue-500"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-gray-400 uppercase tracking-wider font-extrabold block">CVV</label>
                          <input 
                            type="password" 
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value)}
                            className="w-full bg-[#1A1F35] border border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-100 rounded-lg outline-none font-mono focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NET BANKING */}
                  {razorpayMethod === 'netbank' && (
                    <div className="space-y-2 animate-fade-in text-[10px]">
                      <label className="text-gray-400 uppercase tracking-wider font-extrabold block">Select Relational Bank</label>
                      <select className="w-full bg-[#1A1F35] border border-slate-700 px-3 py-2 text-xs font-bold text-slate-100 rounded-lg focus:ring-0 focus:outline-none cursor-pointer">
                        <option>State Bank of India (SBI)</option>
                        <option>HDFC Bank</option>
                        <option>ICICI Institution</option>
                        <option>Axis Bank Limited</option>
                      </select>
                    </div>
                  )}

                  {/* WALLETS */}
                  {razorpayMethod === 'wallet' && (
                    <div className="space-y-2 animate-fade-in text-[11px] text-gray-300">
                      <p>Securer sandbox triggers for Paytm, PhonePe and AmazonPay wallets.</p>
                      <span className="text-[9px] text-slate-500 block">Deducts simulated funds securely immediately upon verification.</span>
                    </div>
                  )}

                </div>

                <button 
                  onClick={handleRazorpayPayment}
                  disabled={isPaying}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs py-3.5 rounded-xl shadow-xl flex items-center justify-center gap-1.5 cursor-pointer relative z-10 border-none uppercase tracking-wider select-none disabled:opacity-50"
                >
                  {isPaying ? (
                    <div className="flex items-center gap-2">
                      <RefreshCw size={13} className="animate-spin" />
                      <span>Verifying Biometrics...</span>
                    </div>
                  ) : (
                    <span>CONFIRM SANDBOX PAYMENT</span>
                  )}
                </button>
              </>
            )}

            {/* Disclaimer */}
            <div className="text-[8.5px] text-center text-gray-500 pt-1.5 border-t border-slate-900 leading-normal">
              This is a secure simulated e-commerce billing terminal. Under the NHM partnership, biometric assets are encrypted locally. No real currency is charged.
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
