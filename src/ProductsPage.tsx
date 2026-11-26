import { useState, useMemo } from 'react';
import { ArrowLeft, ArrowRight, Search, Share2, X } from 'lucide-react';
import {
  SOFA_CATALOG_PRODUCTS,
  BED_CATALOG_PRODUCTS,
  CORNER_CATALOG_PRODUCTS,
  type SofaProduct,
  type ProductCategory,
} from './data/sofaProducts';
import {
  buildCatalogWhatsAppEnquireUrl,
  buildCatalogWhatsAppShareUrl,
} from './utils/whatsapp';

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

interface ProductsPageProps {
  onBackHome: () => void;
  onViewProduct: (product: SofaProduct) => void;
}

const CATEGORY_TABS: { value: ProductCategory; label: string; count: number }[] = [
  { value: 'Sofa', label: 'Sofa', count: SOFA_CATALOG_PRODUCTS.length },
  { value: 'Bed', label: 'Cot', count: BED_CATALOG_PRODUCTS.length },
  { value: 'Corner', label: 'Corner', count: CORNER_CATALOG_PRODUCTS.length },
];

export default function ProductsPage({
  onBackHome,
  onViewProduct,
}: ProductsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Sofa');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryProducts = useMemo(() => {
    if (selectedCategory === 'Sofa') return SOFA_CATALOG_PRODUCTS;
    if (selectedCategory === 'Corner') return CORNER_CATALOG_PRODUCTS;
    return BED_CATALOG_PRODUCTS;
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return categoryProducts;
    return categoryProducts.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        (item.modelNumber && item.modelNumber.toLowerCase().includes(query)) ||
        item.timber.toLowerCase().includes(query) ||
        item.material.toLowerCase().includes(query) ||
        item.configuration.toLowerCase().includes(query) ||
        item.style.toLowerCase().includes(query) ||
        (item.dimensions && item.dimensions.toLowerCase().includes(query)) ||
        (item.cushioning && item.cushioning.toLowerCase().includes(query)) ||
        (item.warranty && item.warranty.toLowerCase().includes(query))
    );
  }, [categoryProducts, searchQuery]);

  return (
    <div className="w-full bg-[#FAF9F6] flex-1">
      {/* Compact Catalog Toolbar Header */}
      <section className="w-full bg-[#F4F0E8] border-b border-[#E5DFD3] pt-6 pb-0">
        <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#283C30] hover:text-[#A17B4E] transition-colors cursor-pointer w-fit focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </button>

            {/* Search Input */}
            <div className="w-full sm:w-[340px] relative">
              <label htmlFor="product-catalog-search" className="sr-only">
                Search furniture products
              </label>
              <Search
                className="w-4 h-4 text-[#7A776F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="product-catalog-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${
                  selectedCategory === 'Bed'
                    ? 'cot'
                    : selectedCategory === 'Corner'
                      ? 'corner sofa'
                      : 'sofa'
                } wood, color, or model...`}
                className="w-full h-[44px] pl-10 pr-9 bg-white border border-[#DCD6CA] rounded-xl text-[13.5px] text-[#24241F] placeholder:text-[#8E8A82] focus:outline-none focus:border-[#283C30]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A776F] hover:text-[#24241F] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Categories Filter Bar: Sofa & Cot */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#DED7C9]">
            <div className="flex items-center gap-6 overflow-x-auto pb-0.5">
              <span className="pb-3 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#A17B4E] whitespace-nowrap shrink-0">
                Categories
              </span>

              <div
                role="tablist"
                aria-label="Product categories"
                className="flex items-center gap-6"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = selectedCategory === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(tab.value)}
                      className={`pb-3 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                        isActive
                          ? 'border-[#283C30] text-[#283C30]'
                          : 'border-transparent text-[#6E6E68] hover:text-[#24241F]'
                      }`}
                    >
                      {tab.label} ({tab.count})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pb-2.5 flex items-center gap-4 shrink-0">
              <p className="text-[12.5px] font-medium text-[#666668] whitespace-nowrap tabular-nums">
                Showing {filteredProducts.length} of {categoryProducts.length}{' '}
                {selectedCategory === 'Sofa'
                  ? 'sofas'
                  : selectedCategory === 'Corner'
                    ? 'corner sofas'
                    : 'cots'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Grid */}
      <section
        aria-label={`${
          selectedCategory === 'Bed'
            ? 'Cot'
            : selectedCategory === 'Corner'
              ? 'Corner'
              : 'Sofa'
        } Catalog Grid`}
        className="py-10 sm:py-14"
      >
        <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6">
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-white border border-[#EAE5DC] rounded-2xl px-6">
              <p className="font-display-serif text-[22px] font-bold text-[#24241F]">
                No{' '}
                {selectedCategory === 'Bed'
                  ? 'cot'
                  : selectedCategory === 'Corner'
                    ? 'corner sofa'
                    : 'sofa'}{' '}
                models match your search
              </p>
              <p className="mt-2 text-[14px] text-[#666668]">
                Try clearing your search term or switching between Sofa, Cot, and Corner categories.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-5 bg-[#283C30] hover:bg-[#1E2E24] text-white text-[12.5px] font-semibold uppercase tracking-[0.14em] px-6 h-[42px] rounded-xl transition-colors cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9">
              {filteredProducts.map((item) => {
                const normalizedItem: SofaProduct = {
                  ...item,
                  productCategory: item.productCategory ?? selectedCategory,
                };
                return (
                  <article key={item.id} className="group flex flex-col">
                    <button
                      type="button"
                      aria-label={`View more about ${item.name}`}
                      onClick={() => onViewProduct(normalizedItem)}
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

                    <div className="pt-3.5 flex flex-col">
                      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E8A82] truncate">
                        {item.modelNumber ? `${item.modelNumber} · ` : ''}
                        {item.timber} &middot; {item.configuration}
                      </p>

                      <button
                        type="button"
                        onClick={() => onViewProduct(normalizedItem)}
                        title={item.name}
                        className="mt-1 text-left text-[15px] font-normal text-[#24241F] hover:text-[#283C30] leading-snug truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                      >
                        {item.name}
                      </button>

                      {(item.dimensions || item.cushioning || item.warranty || item.colorOptions) && (
                        <p
                          title={
                            item.dimensions ??
                            [item.cushioning, item.warranty, item.colorOptions]
                              .filter(Boolean)
                              .join(' · ')
                          }
                          className="mt-1 text-[12px] font-medium text-[#5C655E] tabular-nums truncate"
                        >
                          {item.dimensions ??
                            [item.cushioning, item.warranty, item.colorOptions]
                              .filter(Boolean)
                              .join(' · ')}
                        </p>
                      )}

                      {item.price !== undefined ? (
                        <div className="mt-1.5 flex items-baseline flex-wrap gap-2">
                          {item.mrp && (
                            <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#A17B4E]">
                              {item.priceLabel ?? 'Offer Price'}
                            </span>
                          )}
                          <span className="text-[17px] font-bold text-[#24241F] tabular-nums">
                            {item.currencySymbol ?? '$'}
                            {item.price.toLocaleString()}
                          </span>
                          {item.mrp && (
                            <span className="text-[13px] text-[#78746C] line-through tabular-nums">
                              MRP {item.currencySymbol ?? '$'}
                              {item.mrp.toLocaleString()}
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="mt-1.5 flex items-baseline flex-wrap gap-2">
                          <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#A17B4E]">
                            {item.priceLabel ?? 'Wholesale & Retail'}
                          </span>
                          <span className="text-[14px] font-semibold text-[#24241F]">
                            Price on Enquiry
                          </span>
                        </div>
                      )}

                      <div className="mt-3.5 flex items-center gap-2">
                        <a
                          href={buildCatalogWhatsAppEnquireUrl(
                            normalizedItem,
                            normalizedItem.productCategory ?? selectedCategory
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 h-[42px] rounded-xl bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8A4B]"
                        >
                          <WhatsAppIcon className="w-4 h-4 shrink-0" />
                          <span>WhatsApp Enquire</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => onViewProduct(normalizedItem)}
                          className="h-[42px] px-3.5 rounded-xl border border-[#283C30] text-[#283C30] hover:bg-[#283C30] hover:text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                        >
                          <span>View More</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </button>

                        <a
                          href={buildCatalogWhatsAppShareUrl(
                            normalizedItem,
                            normalizedItem.productCategory ?? selectedCategory
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Share ${item.name} on WhatsApp`}
                          title="Share on WhatsApp"
                          className="w-[42px] h-[42px] rounded-xl border border-[#DCD6CA] bg-white hover:border-[#1B8A4B] hover:text-[#1B8A4B] text-[#283C30] inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8A4B]"
                        >
                          <Share2 className="w-4 h-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
