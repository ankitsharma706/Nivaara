import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { ProductGallery } from './ProductGallery';
import { ProductInfo } from './ProductInfo';
import { ProductActions } from './ProductActions';
import { WhyItHelps } from './WhyItHelps';
import { HowItWorks } from './HowItWorks';
import { HowToUse } from './HowToUse';
import { IngredientBreakdown } from './IngredientBreakdown';
import { ClinicalDetails } from './ClinicalDetails';
import { CustomerReviews } from './CustomerReviews';
import { ProductFAQs } from './ProductFAQs';
import { ComparisonTable } from './ComparisonTable';
import { RelatedProducts } from './RelatedProducts';
import { ExpertRecommendation } from './ExpertRecommendation';
import { TrustBanner } from './TrustBanner';
import { pdpMockData } from './mockPdpData';

interface ProductDetailPageProps {
  onBack: () => void;
}

export function ProductDetailPage({ onBack }: ProductDetailPageProps) {
  const product = pdpMockData;

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-6 relative">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-nivarra-text-secondary hover:text-nivarra-text-primary transition-colors bg-transparent border-none cursor-pointer mb-6"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-bold">Back to Store</span>
      </button>

      {/* Top Section: Gallery & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 mb-12">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 xl:col-span-7">
          <ProductGallery images={product.images} />
        </div>

        {/* Right Column: Product Details */}
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col">
          <ProductInfo data={product} />
          <ProductActions product={product} />
          
          <div className="mt-8 pt-6 border-t border-nivarra-border/50 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-xs font-bold text-nivarra-text-primary">High Demand: 237 women purchased in the last 7 days</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <span className="text-xs font-bold text-nivarra-text-primary">18 people are currently viewing this product</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Sections */}
      <div className="max-w-4xl mx-auto space-y-4">
        <WhyItHelps benefits={product.benefits} />
        <HowItWorks steps={product.howItWorks} />
        <HowToUse usageCards={product.usageCards} />
        <IngredientBreakdown ingredients={product.ingredients} />
        <ClinicalDetails />
        <ExpertRecommendation />
        <ComparisonTable />
        <CustomerReviews 
          reviews={product.reviews} 
          stats={product.ratingStats} 
          totalCount={product.reviewsCount} 
          averageRating={product.rating} 
        />
        <ProductFAQs faqs={product.faqs} />
        <TrustBanner />
        <RelatedProducts />
      </div>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-nivarra-surface border-t border-nivarra-border md:hidden z-50 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
        <div>
          <div className="text-xs font-bold text-nivarra-text-primary line-clamp-1">{product.name}</div>
          <div className="text-lg font-black text-nivarra-text-primary">₹{product.price}</div>
        </div>
        <button className="bg-nivarra-rose text-white font-extrabold text-sm px-6 py-3 rounded-xl border-none cursor-pointer">
          Buy Now
        </button>
      </div>
    </div>
  );
}
