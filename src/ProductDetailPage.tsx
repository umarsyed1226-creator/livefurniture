import { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
  Share2,
} from 'lucide-react';
import { ALL_CATALOG_PRODUCTS, type SofaProduct } from './data/sofaProducts';
import {
  buildCatalogWhatsAppEnquireUrl,
  buildCatalogWhatsAppShareUrl,
} from './utils/whatsapp';

interface ProductDetailPageProps {
  product: SofaProduct;
  onBackToProducts: () => void;
  onBackHome: () => void;
  onSelectProduct: (product: SofaProduct) => void;
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.52 2 2.04 6.48 2.04 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A9.94 9.94 0 0 0 12.04 22c5.52 0 10-4.48 10-10S17.56 2 12.04 2Zm5.83 14.12c-.25.7-1.44 1.34-1.99 1.41-.51.07-1.15.1-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.07.91 2.22.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

export default function ProductDetailPage({
  product,
  onBackToProducts,
  onBackHome,
  onSelectProduct,
}: ProductDetailPageProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedBedSize, setSelectedBedSize] = useState<'Queen' | 'King'>('Queen');
  const [selectedLegType, setSelectedLegType] = useState<
    '4*2 Leg' | '4*3 Leg' | '4*4 Leg Heavy'
  >('4*2 Leg');

  useEffect(() => {
    setQuantity(1);
    setSelectedBedSize('Queen');
    const queenGroup = product.bedPricingOptions?.find((opt) => opt.sizeKey === 'Queen');
    const firstAvailable = queenGroup?.variants.find((v) => v.offerPrice !== null);
    setSelectedLegType(firstAvailable?.legType ?? '4*2 Leg');
  }, [product.id, product.bedPricingOptions]);

  const activeSizePricing = useMemo(() => {
    if (!product.bedPricingOptions || product.bedPricingOptions.length === 0) return null;
    return (
      product.bedPricingOptions.find((opt) => opt.sizeKey === selectedBedSize) ??
      product.bedPricingOptions[0]
    );
  }, [product.bedPricingOptions, selectedBedSize]);

  const activeLegVariant = useMemo(() => {
    if (!activeSizePricing) return null;
    const match = activeSizePricing.variants.find(
      (v) => v.legType === selectedLegType && v.offerPrice !== null
    );
    return match ?? activeSizePricing.variants.find((v) => v.offerPrice !== null) ?? null;
  }, [activeSizePricing, selectedLegType]);

  const activeProduct: SofaProduct = useMemo(() => {
    if (!activeSizePricing || !activeLegVariant || activeLegVariant.offerPrice === null) {
      return product;
    }
    return {
      ...product,
      price: activeLegVariant.offerPrice,
      mrp: activeLegVariant.mrp ?? undefined,
      warranty: activeLegVariant.warranty ?? product.warranty,
      configuration: `${activeSizePricing.sizeLabel} · ${activeLegVariant.legType.replace('*', '×')}`,
      dimensions: activeSizePricing.dimensions,
      priceLabel: `${activeSizePricing.sizeKey} Size Offer Price`,
    };
  }, [product, activeSizePricing, activeLegVariant]);

  const isBed = product.productCategory === 'Bed';
  const rawCategory = product.productCategory ?? 'Sofa';
  const categoryLabel =
    rawCategory === 'Bed' ? 'Cot' : rawCategory === 'Corner' ? 'Corner Sofa' : 'Sofa';

  const whatsappHref = useMemo(() => {
    return buildCatalogWhatsAppEnquireUrl(activeProduct, rawCategory, quantity);
  }, [activeProduct, quantity, rawCategory]);

  const whatsappShareHref = useMemo(() => {
    return buildCatalogWhatsAppShareUrl(activeProduct, rawCategory);
  }, [activeProduct, rawCategory]);

  const relatedProducts = useMemo(() => {
    const sameCategory = ALL_CATALOG_PRODUCTS.filter(
      (item) => item.id !== product.id && (item.productCategory ?? 'Sofa') === rawCategory
    );
    const sameStyle = sameCategory.filter((item) => item.style === product.style);
    const others = sameCategory.filter((item) => item.style !== product.style);
    return [...sameStyle, ...others].slice(0, 3);
  }, [product.id, product.style, rawCategory]);

  return (
    <div className="w-full bg-[#FAF9F6] flex-1">
      {/* Top Breadcrumb Bar */}
      <div className="w-full bg-[#F4F0E8] border-b border-[#E5DFD3] py-4">
        <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em]">
            <button
              type="button"
              onClick={onBackToProducts}
              className="inline-flex items-center gap-2 text-[#283C30] hover:text-[#A17B4E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Products</span>
            </button>
            <span className="text-[#BDB6A8]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={onBackHome}
              className="text-[#78746C] hover:text-[#283C30] transition-colors cursor-pointer"
            >
              Home
            </button>
          </div>

          <span className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#A17B4E]">
            {product.modelNumber ? `${product.modelNumber} · ` : ''}
            {product.style} &middot; {product.timber}
          </span>
        </div>
      </div>

      {/* Main Product Showcase & Details */}
      <section aria-label={product.name} className="py-10 sm:py-14">
        <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Large Gallery Stage */}
            <div className="lg:col-span-7">
              <div className="relative w-full aspect-[16/9] rounded-2xl bg-[#F3EEE6] border border-[#E7E0D3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    product.imagePosition ?? 'object-center'
                  } ${product.studioCutout ? 'mix-blend-multiply' : ''}`}
                />
              </div>

              {/* Craftsmanship Highlights */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="p-4 rounded-xl bg-white border border-[#EAE5DC] flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#283C30] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#24241F]">
                      Seasoned {product.timber}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#666668] leading-snug">
                      Kiln-dried solid timber frame with mortise-and-tenon joinery.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#EAE5DC] flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-[#A17B4E] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#24241F]">
                      Custom Upholstery
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#666668] leading-snug">
                      Custom fabric shades, polish tones &amp; sizing available.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#EAE5DC] flex items-start gap-3">
                  <Truck className="w-5 h-5 text-[#283C30] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-[#24241F]">
                      Wholesale &amp; Retail
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#666668] leading-snug">
                      Direct factory dispatch for homes, villas &amp; bulk orders.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Product Details, Size/Leg Selector, Price & WhatsApp Enquire */}
            <div className="lg:col-span-5 bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-8 shadow-sm">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#A17B4E]">
                {product.modelNumber ? `${product.modelNumber} · ` : ''}
                {product.style} &middot; Wholesale &amp; Retail
              </p>

              <h1 className="mt-2 font-display-serif font-bold text-[#283C30] text-[26px] sm:text-[32px] leading-[1.15] tracking-[-0.01em]">
                {product.name}
              </h1>

              {/* Price */}
              <div className="mt-4 pb-5 border-b border-[#EFEAE0] flex items-baseline justify-between gap-4">
                {activeProduct.price !== undefined ? (
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="text-[28px] sm:text-[32px] font-bold text-[#24241F] tabular-nums">
                      {activeProduct.currencySymbol ?? '$'}
                      {activeProduct.price.toLocaleString()}
                    </span>
                    {activeProduct.mrp && (
                      <span className="text-[15px] text-[#78746C] line-through tabular-nums">
                        MRP {activeProduct.currencySymbol ?? '$'}
                        {activeProduct.mrp.toLocaleString()}
                      </span>
                    )}
                    <span className="text-[12.5px] font-medium text-[#A17B4E]">
                      {activeProduct.priceLabel
                        ? `${activeProduct.priceLabel} · ${activeProduct.configuration}`
                        : `Complete ${activeProduct.configuration}`}
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="text-[24px] sm:text-[26px] font-bold text-[#24241F]">
                      Price on Enquiry
                    </span>
                    <span className="text-[12.5px] font-medium text-[#A17B4E]">
                      {activeProduct.priceLabel
                        ? `${activeProduct.priceLabel} · ${activeProduct.configuration}`
                        : activeProduct.configuration}
                    </span>
                  </div>
                )}
              </div>

              {/* Interactive Queen / King Size & Leg Options (for Beds with dual-size pricing) */}
              {product.bedPricingOptions && activeSizePricing && (
                <div className="mt-5 pb-5 border-b border-[#EFEAE0] space-y-4">
                  {/* Bed Size Selector */}
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#283C30] mb-2">
                      Select Bed Size
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {product.bedPricingOptions.map((sizeOpt) => {
                        const isSelected = selectedBedSize === sizeOpt.sizeKey;
                        return (
                          <button
                            key={sizeOpt.sizeKey}
                            type="button"
                            onClick={() => {
                              setSelectedBedSize(sizeOpt.sizeKey);
                              const hasCurrentLeg = sizeOpt.variants.some(
                                (v) => v.legType === selectedLegType && v.offerPrice !== null
                              );
                              if (!hasCurrentLeg) {
                                const firstAvail = sizeOpt.variants.find(
                                  (v) => v.offerPrice !== null
                                );
                                if (firstAvail) setSelectedLegType(firstAvail.legType);
                              }
                            }}
                            className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#283C30] border-[#283C30] text-white shadow-sm'
                                : 'bg-[#FAF9F6] border-[#DCD6CA] text-[#24241F] hover:border-[#A17B4E]'
                            }`}
                          >
                            <span className="block text-[13px] font-semibold">
                              {sizeOpt.sizeKey} Size
                            </span>
                            <span
                              className={`block text-[11px] mt-0.5 ${
                                isSelected ? 'text-white/80' : 'text-[#78746C]'
                              }`}
                            >
                              {sizeOpt.sizeKey === 'Queen' ? '75" × 60"' : '75" × 72"'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Leg Thickness Selector */}
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#283C30] mb-2">
                      Select Leg Thickness &amp; Warranty
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {activeSizePricing.variants.map((variant) => {
                        const isAvailable = variant.offerPrice !== null;
                        const isSelected =
                          isAvailable && activeLegVariant?.legType === variant.legType;
                        return (
                          <button
                            key={variant.legType}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => {
                              if (isAvailable) setSelectedLegType(variant.legType);
                            }}
                            className={`px-2.5 py-2.5 rounded-xl border text-center transition-all ${
                              !isAvailable
                                ? 'bg-[#F4F2EE] border-[#E5DFD3] text-[#A8A39A] cursor-not-allowed opacity-70'
                                : isSelected
                                  ? 'bg-[#283C30] border-[#283C30] text-white shadow-sm cursor-pointer'
                                  : 'bg-[#FAF9F6] border-[#DCD6CA] text-[#24241F] hover:border-[#A17B4E] cursor-pointer'
                            }`}
                          >
                            <span className="block text-[12.5px] font-semibold">
                              {variant.legType.replace('*', '×')}
                            </span>
                            <span
                              className={`block text-[11px] font-medium mt-0.5 tabular-nums ${
                                !isAvailable
                                  ? 'text-[#9A958D]'
                                  : isSelected
                                    ? 'text-[#E5C996]'
                                    : 'text-[#A17B4E]'
                              }`}
                            >
                              {isAvailable
                                ? `₹${variant.offerPrice!.toLocaleString()}`
                                : 'NILL'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Clean Rate Breakdown for Selected Size */}
                  <div className="rounded-xl bg-[#FAF9F6] border border-[#E7E0D3] overflow-hidden">
                    <div className="px-3.5 py-2 bg-[#F4F0E8] border-b border-[#E7E0D3] flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#283C30]">
                        {activeSizePricing.sizeLabel} Price List
                      </span>
                      <span className="text-[11px] font-medium text-[#A17B4E]">
                        Nilambur Teak Wood
                      </span>
                    </div>
                    <div className="divide-y divide-[#EAE5DC]">
                      {activeSizePricing.variants.map((variant) => {
                        const isAvailable = variant.offerPrice !== null;
                        const isSelected =
                          isAvailable && activeLegVariant?.legType === variant.legType;
                        return (
                          <button
                            key={variant.legType}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => {
                              if (isAvailable) setSelectedLegType(variant.legType);
                            }}
                            className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left transition-colors ${
                              !isAvailable
                                ? 'opacity-60 cursor-not-allowed'
                                : isSelected
                                  ? 'bg-[#283C30]/5 cursor-pointer'
                                  : 'hover:bg-[#F4F0E8]/60 cursor-pointer'
                            }`}
                          >
                            <div>
                              <span className="text-[12.5px] font-semibold text-[#24241F]">
                                {variant.legType.replace('*', '×')}
                              </span>
                              <span className="block text-[11px] text-[#78746C]">
                                {variant.warranty ?? 'Not Available'}
                              </span>
                            </div>
                            {isAvailable ? (
                              <div className="text-right tabular-nums">
                                <span className="text-[13.5px] font-bold text-[#283C30]">
                                  ₹{variant.offerPrice!.toLocaleString()}
                                </span>
                                {variant.mrp && (
                                  <span className="block text-[11px] text-[#8E8A82] line-through">
                                    MRP ₹{variant.mrp.toLocaleString()}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-[12px] font-semibold text-[#8E8A82]">NILL</span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Overview & Product Details */}
              <div className="mt-5">
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#283C30]">
                  {categoryLabel} Details &amp; Specifications
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#4E4E4A]">
                  {product.material}. Hand-finished in our workshop for balanced structural strength,
                  long-lasting frame rigidity, and everyday home comfort.
                </p>

                <dl className="mt-5 divide-y divide-[#EFEAE0] border-y border-[#EFEAE0] text-[13.5px]">
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#78746C]">Model Code</dt>
                    <dd className="font-semibold text-[#24241F] uppercase tabular-nums">
                      {product.modelNumber ? `${product.modelNumber} (${product.id})` : product.id}
                    </dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#78746C]">Timber Grade</dt>
                    <dd className="font-semibold text-[#24241F]">{product.timber}</dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#78746C]">Configuration</dt>
                    <dd className="font-semibold text-[#24241F] text-right">
                      {activeProduct.configuration}
                    </dd>
                  </div>
                  {(activeProduct.dimensions || isBed) && (
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-[#78746C] shrink-0">Measurements</dt>
                      <dd className="font-semibold text-[#24241F] text-right tabular-nums">
                        {activeProduct.dimensions ?? 'King: 75" × 72" | Queen: 75" × 60"'}
                      </dd>
                    </div>
                  )}
                  {activeProduct.warranty && (
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-[#78746C] shrink-0">Warranty</dt>
                      <dd className="font-semibold text-[#24241F] text-right">
                        {activeProduct.warranty}
                      </dd>
                    </div>
                  )}
                  {product.colorOptions && (
                    <div className="py-2.5 flex items-center justify-between gap-4">
                      <dt className="text-[#78746C] shrink-0">Colour Options</dt>
                      <dd className="font-semibold text-[#24241F] text-right">
                        {product.colorOptions}
                      </dd>
                    </div>
                  )}
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#78746C]">Design Style</dt>
                    <dd className="font-semibold text-[#24241F]">{product.style}</dd>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-4">
                    <dt className="text-[#78746C] shrink-0">{isBed ? 'Finish' : 'Cushioning'}</dt>
                    <dd className="font-semibold text-[#24241F] text-right">
                      {product.cushioning ??
                        (isBed ? 'Hand-Rubbed Satin Lacquer' : 'High-Density HR Foam')}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Quantity Stepper */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.12em] text-[#24241F]">
                  Quantity
                </span>
                <div className="inline-flex items-center border border-[#DCD6CA] rounded-xl bg-[#FAF9F6]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-10 flex items-center justify-center text-[#24241F] hover:bg-[#EEE9DF] rounded-l-xl cursor-pointer transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-11 text-center text-[15px] font-semibold tabular-nums text-[#24241F]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-10 flex items-center justify-center text-[#24241F] hover:bg-[#EEE9DF] rounded-r-xl cursor-pointer transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Primary Actions: WhatsApp Enquire & Share on WhatsApp */}
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-[48px] rounded-xl bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8A4B]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Enquire</span>
                </a>

                <a
                  href={whatsappShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-[44px] rounded-xl border border-[#283C30] text-[#283C30] hover:bg-[#283C30] hover:text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                >
                  <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Share on WhatsApp</span>
                </a>
              </div>

              <p className="mt-4 text-[12px] text-[#78746C] text-center leading-relaxed">
                Sends structured {categoryLabel.toLowerCase()} specs, timber grade, pricing &amp;
                direct product link cleanly formatted for WhatsApp.
              </p>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16 pt-12 border-t border-[#E5DFD3]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A17B4E]">
                  More {categoryLabel} Designs
                </p>
                <h2 className="mt-1 font-display-serif font-bold text-[#24241F] text-[24px] sm:text-[28px]">
                  You May Also Like
                </h2>
              </div>
              <button
                type="button"
                onClick={onBackToProducts}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#283C30] hover:text-[#A17B4E] transition-colors cursor-pointer"
              >
                <span>All {categoryLabel}s</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <article key={item.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F3EEE6] cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${
                        item.imagePosition ?? 'object-center'
                      } transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                        item.studioCutout ? 'mix-blend-multiply' : ''
                      }`}
                    />
                  </button>
                  <div className="pt-3 flex flex-col">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E8A82]">
                      {item.timber} &middot; {item.configuration}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="mt-1 text-left text-[15px] font-normal text-[#24241F] hover:text-[#283C30] truncate cursor-pointer"
                    >
                      {item.name}
                    </button>
                    <div className="mt-1.5 flex items-center justify-between gap-3">
                      <span className="text-[16px] font-bold text-[#24241F] tabular-nums">
                        {item.price !== undefined
                          ? `${item.currencySymbol ?? '$'}${item.price.toLocaleString()}`
                          : 'Price on Enquiry'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#283C30] hover:text-[#A17B4E] cursor-pointer"
                      >
                        View More &rarr;
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
