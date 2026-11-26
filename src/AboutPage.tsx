import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import aboutInteriorFallbackImg from './assets/images/about_luxury_interior_1795694320822.jpg';

const ABOUT_IMAGE_URL =
  'https://ik.imagekit.io/72dmudtmj/WhatsApp%20Image%202026-11-26%20at%207.03.00%20PM.jpeg';

interface AboutPageProps {
  onBackHome: () => void;
  onExploreProducts: () => void;
  onContactUs: () => void;
}

function useCountUp(target: number, durationMs = 1100): number {
  const [value, setValue] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setValue(target);
      return;
    }

    let frameId = 0;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return value;
}

const EXPERIENCE_HIGHLIGHTS = [
  {
    index: '01',
    title: '25+ Years of Wholesale Experience',
    detail: 'Deep manufacturing partnerships and bulk-grade timber selection built over a quarter century.',
  },
  {
    index: '02',
    title: '15+ Years of Retail Experience',
    detail: 'Direct showroom guidance helping families and studios furnish lasting spaces with confidence.',
  },
  {
    index: '03',
    title: 'Quality Furniture Solutions',
    detail: 'Thoughtfully crafted living, bedroom, dining, and workspace pieces built for everyday longevity.',
  },
  {
    index: '04',
    title: 'Customer-Focused Service',
    detail: 'Transparent pricing, attentive consultation, and dependable after-sales support at every step.',
  },
];

export default function AboutPage({
  onBackHome,
  onExploreProducts,
  onContactUs,
}: AboutPageProps) {
  const wholesaleYears = useCountUp(25, 1150);
  const retailYears = useCountUp(15, 950);
  const [entered, setEntered] = useState(false);
  const [heroSrc, setHeroSrc] = useState(ABOUT_IMAGE_URL);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section
      aria-labelledby="about-life-furnitures-heading"
      className="w-full flex-1 bg-[#FAF7F2] text-[#24241F]"
    >
      <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6 pt-6 pb-16 sm:pt-8 sm:pb-20">
        {/* Clean Unboxed Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[12.5px] text-[#787166] mb-6 sm:mb-8"
        >
          <button
            type="button"
            onClick={onBackHome}
            className="hover:text-[#24241F] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5836]"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#24241F] font-medium">About Life Furnitures</span>
        </nav>

        {/* Two-Column Split Architectural Showcase */}
        <div className="bg-white border border-[#E8E0D4] shadow-[0_24px_60px_rgba(36,36,31,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: High-Quality Premium Furniture Interior Photograph */}
          <div className="lg:col-span-5 xl:col-span-6 relative group bg-gradient-to-br from-[#EAE3D5] via-[#DFD4C2] to-[#CBBBA3] min-h-[360px] sm:min-h-[480px] lg:min-h-full overflow-hidden">
            <img
              src={heroSrc}
              alt="Life Furnitures luxury showroom and crafted interior furniture showcase"
              referrerPolicy="no-referrer"
              onError={() => {
                if (heroSrc !== aboutInteriorFallbackImg) {
                  setHeroSrc(aboutInteriorFallbackImg);
                }
              }}
              className={`w-full h-full lg:absolute lg:inset-0 object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025] ${
                entered ? 'opacity-100' : 'opacity-95'
              }`}
            />
          </div>

          {/* Right Column: Editorial About Us Story, Counters, Highlights, Mission & Vision */}
          <div
            className={`lg:col-span-7 xl:col-span-6 p-7 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              entered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            }`}
          >
            <div>
              {/* Kicker */}
              <p className="text-[13px] font-semibold tracking-[0.06em] text-[#8B633B]">
                About Life Furnitures
              </p>

              {/* Main Display Headline */}
              <h1
                id="about-life-furnitures-heading"
                className="mt-3 font-display-serif font-bold text-[#1F201D] text-[28px] sm:text-[36px] xl:text-[42px] leading-[1.14] tracking-[-0.015em] text-balance"
              >
                25 Years of Wholesale Excellence. 15 Years of Retail Trust.
              </h1>

              {/* Editorial Narrative */}
              <div className="mt-6 space-y-4 text-[15px] sm:text-[15.5px] leading-[1.75] text-[#4E4B45] max-w-[62ch]">
                <p>
                  At Life Furnitures, we believe furniture is more than just a product – it&apos;s
                  a part of every beautiful home and workspace.
                </p>
                <p>
                  With 25 years of experience in the wholesale furniture industry and 15 years of
                  experience in retail, we have built our reputation through quality, reliability
                  and customer satisfaction.
                </p>
                <p>
                  We offer a wide range of furniture solutions designed to bring comfort,
                  functionality and elegance to every space.
                </p>
              </div>

              {/* Large Animated Number Counters */}
              <div
                aria-label="Years of industry experience"
                className="mt-8 py-7 border-y border-[#E8E0D4] grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8"
              >
                <div className="group rounded-lg bg-[#FAF7F2] px-6 py-5 border border-[#EDE6DA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBB69A]">
                  <div className="font-display-serif text-[46px] sm:text-[54px] font-bold leading-none text-[#1F201D] tabular-nums">
                    {wholesaleYears}
                    <span className="text-[#8B633B]">+</span>
                  </div>
                  <p className="mt-2.5 text-[14px] font-semibold text-[#2E2D29]">
                    Years of Wholesale Excellence
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#6F6A62]">
                    Trusted trade and bulk timber craftsmanship since day one.
                  </p>
                </div>

                <div className="group rounded-lg bg-[#FAF7F2] px-6 py-5 border border-[#EDE6DA] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBB69A]">
                  <div className="font-display-serif text-[46px] sm:text-[54px] font-bold leading-none text-[#1F201D] tabular-nums">
                    {retailYears}
                    <span className="text-[#8B633B]">+</span>
                  </div>
                  <p className="mt-2.5 text-[14px] font-semibold text-[#2E2D29]">
                    Years of Retail Trust
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[#6F6A62]">
                    Serving homeowners, architects, and modern workspaces directly.
                  </p>
                </div>
              </div>

              {/* Experience Highlights */}
              <div className="mt-8">
                <h2 className="font-display-serif text-[21px] sm:text-[23px] font-bold text-[#1F201D]">
                  Experience Highlights
                </h2>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {EXPERIENCE_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.index}
                      className="p-4 bg-[#FAF7F2]/75 hover:bg-[#F3EDE3] border border-[#EAE2D6] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[12px] font-semibold text-[#8B633B] tabular-nums shrink-0">
                          {item.index}.
                        </span>
                        <h3 className="text-[14.5px] font-semibold text-[#1F201D] leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 pl-6 text-[13px] leading-[1.55] text-[#646058]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Mission & Our Vision */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <article className="p-6 bg-[#2A2622] text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(31,32,29,0.12)]">
                  <h2 className="font-display-serif text-[19px] font-bold text-[#E6CCB0]">
                    Our Mission
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#F5EFE6]/90">
                    To provide quality furniture that combines comfort, durability, style and
                    affordability.
                  </p>
                </article>

                <article className="p-6 bg-[#F5EFE6] border border-[#E4D9C8] text-[#1F201D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(124,88,54,0.08)]">
                  <h2 className="font-display-serif text-[19px] font-bold text-[#7C5836]">
                    Our Vision
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-[#45413B]">
                    To become a trusted furniture destination by delivering exceptional products and
                    building long-lasting customer relationships.
                  </p>
                </article>
              </div>
            </div>

            {/* Subtle Navigation Footer Actions */}
            <div className="mt-8 pt-6 border-t border-[#E8E0D4] flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreProducts}
                className="group inline-flex items-center gap-2.5 bg-[#2A2622] hover:bg-[#7C5836] text-white text-[13px] font-semibold px-6 h-[44px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5836]"
              >
                <span>Explore Furniture Collection</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onContactUs}
                className="inline-flex items-center justify-center border border-[#D4C7B5] hover:border-[#7C5836] bg-white text-[#24241F] hover:text-[#7C5836] text-[13px] font-semibold px-6 h-[44px] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5836]"
              >
                Visit Our Showroom
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
