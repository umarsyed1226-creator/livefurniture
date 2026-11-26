/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type FormEvent } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShoppingCart,
  Mail,
  Phone,
  MapPin,
  Share2,
  Menu,
} from 'lucide-react';
import ProductsPage from './ProductsPage';
import ProductDetailPage from './ProductDetailPage';
import ContactPage from './ContactPage';
import CustomizePage from './CustomizePage';
import AboutPage from './AboutPage';
import {
  ALL_CATALOG_PRODUCTS,
  COT_STANDARD_MEASUREMENTS,
  type SofaProduct,
} from './data/sofaProducts';
import {
  buildSimpleWhatsAppEnquireUrl,
  buildSimpleWhatsAppShareUrl,
} from './utils/whatsapp';
import lookFirstSofaImg from './assets/images/look_first_sofa.jpg';
import lookSecondSofaImg from './assets/images/look_second_sofa.jpg';
import lookThirdSofaImg from './assets/images/look_third_sofa.jpg';
import lookFourthSofaImg from './assets/images/look_fourth_sofa.jpg';
import lookLastSofaImg from './assets/images/look_last_sofa.jpg';
import creationCot19Img from './assets/images/creation_cot_19.jpg';
import creationCot17Img from './assets/images/creation_cot_17.jpg';
import creationCot6Img from './assets/images/creation_cot_6.jpg';
import creationSofa20Img from './assets/images/creation_sofa_20.jpg';
import creationSofa19Img from './assets/images/creation_sofa_19.jpg';
import creationSofa14Img from './assets/images/creation_sofa_14.jpg';

interface BannerSlide {
  id: string;
  image: string;
  alt: string;
  label: string;
}

const BANNER_SLIDES: BannerSlide[] = [
  {
    id: 'living-showroom',
    image: '/assets/furniture-interior-bg-3.jpg',
    alt: 'Sunlit living room showroom with wooden three-seater sofa, two wooden armchairs with patterned cushions, square coffee table, tripod floor lamp, and indoor plants',
    label: 'Living Room Suite',
  },
  {
    id: 'bedroom-showroom',
    image: '/assets/furniture-interior-bg-4.jpg',
    alt: 'Sunlit bedroom showroom with rich wood panel bed frame, grey bedding, patterned rug, framed wall art, tripod floor lamp, and indoor plants',
    label: 'Bedroom Suite',
  },
  {
    id: 'sectional-showroom',
    image: '/assets/furniture-interior-bg-5.jpg',
    alt: 'Sunlit living room showroom with wooden L-shaped sectional sofa, blue upholstered cushions, wood coffee table, tripod floor lamp, and indoor plants',
    label: 'Sectional Living Suite',
  },
];

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  material: string;
}

interface CartItem extends Product {
  quantity: number;
}

type ActivePanel = 'products' | 'about' | 'contact' | 'cart' | null;

type CategoryFilter = 'All' | 'Sofas' | 'Chairs' | 'Tables' | 'Beds';

interface LookProduct {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, 'All'>;
  price: number;
  originalPrice?: number;
  currencySymbol?: string;
  material: string;
  thumb: string;
  x: number;
  y: number;
}

interface LookScene {
  id: string;
  colSpanClass: string;
  image: string;
  alt: string;
  hotspots: LookProduct[];
}

const SHOP_THE_LOOK_SCENES: LookScene[] = [
  {
    id: 'terracotta-teak-suite',
    colSpanClass: 'lg:col-span-4',
    image: lookFirstSofaImg,
    alt: 'Sunlit living room with terracotta tufted three-seater solid teakwood sofa, slatted glass coffee table, and matching armchair',
    hotspots: [
      {
        id: 'look-terracotta-teak-sofa',
        name: 'Aurelia 3 Seater Solid Teak & Terracotta Sofa',
        category: 'Sofas',
        price: 42000,
        originalPrice: 63800,
        currencySymbol: '₹',
        material: 'Sculpted kiln-dried teak frame & matte terracotta suede',
        thumb: '/assets/look-thumbs/terracotta-teak-sofa.jpg',
        x: 28,
        y: 58,
      },
      {
        id: 'look-teak-slat-table',
        name: 'Vana Solid Teak & Smoked Glass Coffee Table',
        category: 'Tables',
        price: 7500,
        originalPrice: 10500,
        currencySymbol: '₹',
        material: 'Inset tempered glass top & slatted teak lower shelf',
        thumb: '/assets/look-thumbs/teak-slat-coffee-table.jpg',
        x: 51,
        y: 78,
      },
      {
        id: 'look-terracotta-teak-armchair',
        name: 'Aurelia High-Back Teak Lounge Armchair',
        category: 'Chairs',
        price: 11500,
        originalPrice: 15800,
        currencySymbol: '₹',
        material: 'Slatted solid teakwood arms & plush tufted upholstery',
        thumb: '/assets/look-thumbs/terracotta-teak-armchair.jpg',
        x: 82,
        y: 63,
      },
    ],
  },
  {
    id: 'scandi-teak-panorama',
    colSpanClass: 'sm:col-span-2 lg:col-span-8',
    image: lookSecondSofaImg,
    alt: 'Panoramic sunlit Scandinavian living room with solid teak and slate grey linen three-seater sofa, woven cane sled-arm chairs, and slatted teak coffee table',
    hotspots: [
      {
        id: 'look-scandi-teak-chair',
        name: 'Oslo Woven-Side Teak & Slate Linen Lounge Chair',
        category: 'Chairs',
        price: 12500,
        originalPrice: 17200,
        currencySymbol: '₹',
        material: 'Bent solid teak sled frame, handwoven rattan & linen cushions',
        thumb: '/assets/look-thumbs/scandi-teak-chair.jpg',
        x: 16,
        y: 63,
      },
      {
        id: 'look-scandi-teak-sofa',
        name: 'Oslo 3 Seater Solid Teak & Slate Linen Sofa',
        category: 'Sofas',
        price: 52000,
        originalPrice: 72500,
        currencySymbol: '₹',
        material: 'Sculpted Scandinavian teak frame & removable slate linen upholstery',
        thumb: '/assets/look-thumbs/scandi-teak-sofa.jpg',
        x: 41,
        y: 45,
      },
      {
        id: 'look-scandi-teak-table',
        name: 'Oslo Rounded-Edge Slatted Solid Teak Coffee Table',
        category: 'Tables',
        price: 7800,
        originalPrice: 10800,
        currencySymbol: '₹',
        material: 'Radius-corner kiln-dried teakwood with lower slatted shelf',
        thumb: '/assets/look-thumbs/scandi-teak-table.jpg',
        x: 54,
        y: 71,
      },
    ],
  },
  {
    id: 'teal-quilted-teak-suite',
    colSpanClass: 'lg:col-span-4',
    image: lookThirdSofaImg,
    alt: 'Garden-view sunlit living room with deep teal diamond-quilted velvet three-seater solid teakwood sofa, carved spindle coffee table, and matching armchairs',
    hotspots: [
      {
        id: 'look-teal-teak-armchair',
        name: 'Verona Teal Quilted Velvet & Teak Spindle Armchair',
        category: 'Chairs',
        price: 10500,
        originalPrice: 14200,
        currencySymbol: '₹',
        material: 'Curved solid teak armrests & diamond-quilted teal velvet',
        thumb: '/assets/look-thumbs/teal-teak-armchair.jpg',
        x: 20,
        y: 63,
      },
      {
        id: 'look-teal-teak-sofa',
        name: 'Verona 3 Seater Teal Quilted Solid Teak Sofa',
        category: 'Sofas',
        price: 37000,
        originalPrice: 49200,
        currencySymbol: '₹',
        material: 'Sculpted kiln-dried teakwood & deep teal plush velvet cushions',
        thumb: '/assets/look-thumbs/teal-teak-sofa.jpg',
        x: 45,
        y: 51,
      },
      {
        id: 'look-teal-spindle-table',
        name: 'Tala Carved Spindle Solid Teak Coffee Table',
        category: 'Tables',
        price: 6800,
        originalPrice: 9500,
        currencySymbol: '₹',
        material: 'Planked teakwood top & turned spindle lower gallery shelf',
        thumb: '/assets/look-thumbs/teal-spindle-coffee-table.jpg',
        x: 61,
        y: 74,
      },
    ],
  },
  {
    id: 'charcoal-channel-teak-suite',
    colSpanClass: 'lg:col-span-4',
    image: lookFourthSofaImg,
    alt: 'Minimalist sunlit living room with charcoal vertical channel-tufted three-seater solid teakwood sofa, carved spindle armchairs, and turned-leg glass coffee table',
    hotspots: [
      {
        id: 'look-charcoal-teak-armchair',
        name: 'Devon Spindle-Side Teak & Charcoal Suede Armchair',
        category: 'Chairs',
        price: 11000,
        originalPrice: 14800,
        currencySymbol: '₹',
        material: 'Turned solid teak balustrades & ribbed charcoal suede',
        thumb: '/assets/look-thumbs/charcoal-teak-armchair.jpg',
        x: 16,
        y: 58,
      },
      {
        id: 'look-charcoal-teak-sofa',
        name: 'Devon 3 Seater Channel-Tufted Solid Teak Sofa',
        category: 'Sofas',
        price: 39000,
        originalPrice: 53500,
        currencySymbol: '₹',
        material: 'Heritage carved teak frame & fluted charcoal suede cushions',
        thumb: '/assets/look-thumbs/charcoal-teak-sofa.jpg',
        x: 47,
        y: 42,
      },
      {
        id: 'look-turned-leg-teak-table',
        name: 'Nora Turned-Leg Teak & Glass Coffee Table',
        category: 'Tables',
        price: 7200,
        originalPrice: 9900,
        currencySymbol: '₹',
        material: 'Beveled glass inset top, turned teak posts & slatted shelf',
        thumb: '/assets/look-thumbs/turned-leg-teak-table.jpg',
        x: 56,
        y: 71,
      },
    ],
  },
  {
    id: 'cocoa-quilted-teak-suite',
    colSpanClass: 'lg:col-span-4',
    image: lookLastSofaImg,
    alt: 'Sunlit living room with diamond-quilted cocoa three-seater solid teakwood sofa, carved spindle coffee table, and matching armchairs',
    hotspots: [
      {
        id: 'look-cocoa-teak-armchair',
        name: 'Sienna Quilted Suede & Teak Spindle Armchair',
        category: 'Chairs',
        price: 10200,
        originalPrice: 14500,
        currencySymbol: '₹',
        material: 'Turned solid teak spindles & diamond-stitched cocoa suede',
        thumb: '/assets/look-thumbs/cocoa-teak-armchair.jpg',
        x: 19,
        y: 66,
      },
      {
        id: 'look-cocoa-teak-sofa',
        name: 'Sienna 3 Seater Diamond-Quilted Solid Teak Sofa',
        category: 'Sofas',
        price: 34500,
        originalPrice: 56500,
        currencySymbol: '₹',
        material: 'Hand-rubbed plantation teak & tailored quilted suede cushions',
        thumb: '/assets/look-thumbs/cocoa-teak-sofa.jpg',
        x: 45,
        y: 56,
      },
      {
        id: 'look-teak-spindle-table',
        name: 'Tala Carved Spindle Solid Teak Coffee Table',
        category: 'Tables',
        price: 6800,
        originalPrice: 9500,
        currencySymbol: '₹',
        material: 'Planked solid teak top & sculpted spindle gallery shelf',
        thumb: '/assets/look-thumbs/teak-spindle-coffee-table.jpg',
        x: 64,
        y: 79,
      },
    ],
  },
];

interface RoomShowcase {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  filterCategory: CategoryFilter;
}

const ROOM_SHOWCASES: RoomShowcase[] = [
  {
    number: '01',
    title: 'Living Room',
    description:
      'Bespoke sofas and teak wood credenzas designed for warm family conversations.',
    image: '/assets/room-living.jpg',
    alt: 'Warm architectural living room with cream linen sofas, solid teak credenza, brass chandelier, and sheer curtains',
    filterCategory: 'Sofas',
  },
  {
    number: '02',
    title: 'Bedroom',
    description:
      'Platform bedsteads and side drawer units milled in solid timbers.',
    image: '/assets/room-bedroom.jpg',
    alt: 'Serene luxury bedroom with solid wood platform bedstead, matching timber nightstands, and linen bedding',
    filterCategory: 'Beds',
  },
  {
    number: '03',
    title: 'Dining',
    description:
      'Monolithic dining slabs hewn from plantation teakwood blocks for long dinners.',
    image: '/assets/room-dining.jpg',
    alt: 'Architectural dining room with monolithic solid teak dining table, wooden chairs, and glass globe chandelier',
    filterCategory: 'Tables',
  },
  {
    number: '04',
    title: 'Office',
    description:
      'Ergonomic workstations and leather executive chairs engineered for modern boardrooms.',
    image: '/assets/room-office.jpg',
    alt: 'Executive office with solid wood desk workstation, cognac leather chair, and warm backlit timber bookshelves',
    filterCategory: 'Chairs',
  },
  {
    number: '05',
    title: 'Modular Kitchen',
    description:
      'Bespoke modular layouts, premium finishes, and soft-close ergonomic cabinet storage.',
    image: '/assets/room-kitchen.jpg',
    alt: 'Modern modular kitchen with matte charcoal and oak cabinetry, marble waterfall island, and warm pendant lighting',
    filterCategory: 'All',
  },
];

type CreationFilter = 'All' | 'Beds' | 'Sofas';

interface TimberCreation {
  id: string;
  name: string;
  timber: string;
  category: 'Beds' | 'Sofas';
  price: number;
  originalPrice?: number;
  material: string;
  image: string;
  alt: string;
}

const BEST_SELLING_CREATIONS: TimberCreation[] = [
  {
    id: 'creation-crown-heart-teak-cot',
    name: 'Heritage Heart & Diamond Teak Queen Cot',
    timber: 'Nilambur Teak',
    category: 'Beds',
    price: 20000,
    originalPrice: 31000,
    material: 'Hand-carved heart medallions, diamond relief rails & solid Nilambur teakwood',
    image: creationCot19Img,
    alt: 'Handcrafted solid Nilambur teak queen size wooden cot with carved heart motif and diamond relief headboard and footboard',
  },
  {
    id: 'creation-brick-relief-teak-cot',
    name: 'Masonry Relief Solid Teak Double Bed',
    timber: 'Nilambur Teak',
    category: 'Beds',
    price: 20000,
    originalPrice: 31000,
    material: 'Seasoned Nilambur teak joinery & stepped block relief paneling',
    image: creationCot17Img,
    alt: 'Handcrafted Nilambur teak double wooden bed with geometric brick-relief headboard and matching footboard',
  },
  {
    id: 'creation-medallion-ebony-teak-cot',
    name: 'Medallion & Ebony-Inlay Teak Bedstead',
    timber: 'Nilambur Teak',
    category: 'Beds',
    price: 27000,
    originalPrice: 38000,
    material: 'Solid architectural Nilambur teak with hand-set dark hardwood diamond inlays & ring crest',
    image: creationCot6Img,
    alt: 'Solid teakwood bedstead featuring carved circular ring medallion and dark geometric diamond inlays on headboard and footboard',
  },
  {
    id: 'creation-maharaja-carved-teak-sofa',
    name: 'Maharaja Crown-Carved Teak 3+1+1 Living Set',
    timber: 'Carved Teak',
    category: 'Sofas',
    price: 45000,
    originalPrice: 63500,
    material: 'Floral scroll crown carvings, cabriole legs, dusty rose suede & glass coffee table',
    image: creationSofa20Img,
    alt: 'Traditional crown-carved solid teakwood 3+1+1 sofa set with dusty rose tufted cushions and slatted glass coffee table',
  },
  {
    id: 'creation-mission-slat-teak-sofa',
    name: 'Mission Vertical-Slat Teak & Mist Grey Suite',
    timber: 'Architectural Teak',
    category: 'Sofas',
    price: 44000,
    originalPrice: 63000,
    material: 'Clean architectural slats, mist grey box-tufted cushions & slatted teak table',
    image: creationSofa19Img,
    alt: 'Mission architectural solid teak 3+1+1 living room sofa suite with mist grey grid-tufted upholstery and slatted coffee table',
  },
  {
    id: 'creation-oslo-cane-sled-teak-sofa',
    name: 'Oslo Woven-Cane Sled Teak & Slate Linen Set',
    timber: 'Scandi Teak',
    category: 'Sofas',
    price: 52000,
    originalPrice: 72500,
    material: 'Bent solid teak sled armrests, woven cane side panels & slate linen cushions',
    image: creationSofa14Img,
    alt: 'Scandinavian solid teak 3+1+1 sofa set with bentwood sled arms, woven cane panels, slate grey cushions, and teak coffee table',
  },
];

const COLLECTION_ITEMS: Product[] = [
  {
    id: 'velvet-emerald-sofa',
    name: 'Emerald Velvet Sofa',
    category: 'Sofas',
    price: 2490,
    material: 'Deep forest velvet & solid walnut legs',
  },
  {
    id: 'teak-slatted-sofa',
    name: 'Teak Slatted Three-Seater',
    category: 'Sofas',
    price: 2180,
    material: 'Solid teak frame & oatmeal linen cushions',
  },
  {
    id: 'nordic-wood-stool',
    name: 'Nordic Timber Bar Chair',
    category: 'Chairs',
    price: 420,
    material: 'Whitewashed solid ash wood',
  },
  {
    id: 'atelier-lounge-chair',
    name: 'Atelier Lounge Chair',
    category: 'Chairs',
    price: 890,
    material: 'Bouclé upholstery & matte black steel',
  },
  {
    id: 'nordic-round-coffee-table',
    name: 'Nordic Round Side Table',
    category: 'Tables',
    price: 380,
    material: 'Matte lacquer top & natural beechwood legs',
  },
  {
    id: 'travertine-side-table',
    name: 'Travertine Coffee Table',
    category: 'Tables',
    price: 680,
    material: 'Honed stone top & slender iron base',
  },
  {
    id: 'panel-oak-bed',
    name: 'Atelier Timber Panel Bed',
    category: 'Beds',
    price: 2650,
    material: 'Solid mahogany frame & architectural headboard',
  },
  {
    id: 'tufted-linen-bed',
    name: 'Classic Tufted Upholstered Bed',
    category: 'Beds',
    price: 2890,
    material: 'Warm cream linen upholstery & tailored bench',
  },
];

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


export default function App() {
  const [activePage, setActivePage] = useState<
    'home' | 'products' | 'product-detail' | 'contact' | 'customize' | 'about'
  >(() => {
    if (typeof window === 'undefined') return 'home';
    const hash = window.location.hash;
    if (hash.startsWith('#product/')) return 'product-detail';
    if (hash === '#products') return 'products';
    if (hash === '#about') return 'about';
    if (hash === '#contact') return 'contact';
    if (hash === '#customize') return 'customize';
    return 'home';
  });
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    const hash = window.location.hash;
    return hash.startsWith('#product/') ? hash.slice('#product/'.length) : null;
  });
  const [activePanel, setActivePanel] = useState<ActivePanel>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [activeRoom, setActiveRoom] = useState('02');
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<LookProduct | null>(null);
  const [creationFilter, setCreationFilter] = useState<CreationFilter>('All');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => {
      setMobileMenuOpen(false);
      const hash = window.location.hash;
      if (hash.startsWith('#product/')) {
        setSelectedProductId(hash.slice('#product/'.length));
        setActivePage('product-detail');
      } else if (hash === '#products') {
        setSelectedProductId(null);
        setActivePage('products');
      } else if (hash === '#about') {
        setSelectedProductId(null);
        setActivePage('about');
      } else if (hash === '#contact') {
        setSelectedProductId(null);
        setActivePage('contact');
      } else if (hash === '#customize') {
        setSelectedProductId(null);
        setActivePage('customize');
      } else {
        setSelectedProductId(null);
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const filteredProducts =
    selectedCategory === 'All'
      ? COLLECTION_ITEMS
      : COLLECTION_ITEMS.filter((item) => item.category === selectedCategory);

  const filteredCreations =
    creationFilter === 'All'
      ? BEST_SELLING_CREATIONS
      : BEST_SELLING_CREATIONS.filter((item) => item.category === creationFilter);

  useEffect(() => {
    if (isCarouselPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const openProductsPage = () => {
    setMobileMenuOpen(false);
    setActivePanel(null);
    setSelectedProductId(null);
    setActivePage('products');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#products') {
        window.location.hash = 'products';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openProductDetailPage = (product: SofaProduct) => {
    setMobileMenuOpen(false);
    setActivePanel(null);
    setSelectedProductId(product.id);
    setActivePage('product-detail');
    if (typeof window !== 'undefined') {
      const targetHash = `#product/${product.id}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openContactPage = () => {
    setMobileMenuOpen(false);
    setActivePanel(null);
    setSelectedProductId(null);
    setActivePage('contact');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#contact') {
        window.location.hash = 'contact';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openCustomizePage = () => {
    setMobileMenuOpen(false);
    setActivePanel(null);
    setSelectedProductId(null);
    setActivePage('customize');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#customize') {
        window.location.hash = 'customize';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openAboutPage = () => {
    setMobileMenuOpen(false);
    setActivePanel(null);
    setSelectedProductId(null);
    setActivePage('about');
    if (typeof window !== 'undefined') {
      if (window.location.hash !== '#about') {
        window.location.hash = 'about';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleHomeClick = () => {
    setMobileMenuOpen(false);
    setActivePanel(null);
    setSelectedProductId(null);
    setActivePage('home');
    if (typeof window !== 'undefined') {
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    setActivePanel(null);
    if (activePage !== 'home') {
      setActivePage('home');
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    } else if (typeof window !== 'undefined') {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#283C30]">
      {/* Top Navigation */}
      <header className="w-full bg-white border-b border-[#EFEAE0]">
        <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6 h-[79px] flex md:grid md:grid-cols-[1fr_auto_1fr] items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={handleHomeClick}
            className="justify-self-start text-left text-[20px] sm:text-[21.5px] font-bold tracking-[-0.025em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30]"
          >
            <span className="text-[#283C30]">LIVE</span>
            <span className="text-[#A17B4E]">FURNITURE.</span>
          </button>

          {/* Centered Primary Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center gap-8 lg:gap-9 text-[13.5px] font-normal text-[#4E4E4A] justify-self-center"
          >
            <button
              type="button"
              onClick={handleHomeClick}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                activePage === 'home'
                  ? 'text-[#283C30] font-semibold'
                  : 'hover:text-[#283C30]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={openProductsPage}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                activePage === 'products' || activePage === 'product-detail'
                  ? 'text-[#283C30] font-semibold'
                  : 'hover:text-[#283C30]'
              }`}
            >
              Products
            </button>
            <button
              type="button"
              onClick={openAboutPage}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                activePage === 'about'
                  ? 'text-[#283C30] font-semibold'
                  : 'hover:text-[#283C30]'
              }`}
            >
              About
            </button>
            <button
              type="button"
              onClick={openContactPage}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                activePage === 'contact'
                  ? 'text-[#283C30] font-semibold'
                  : 'hover:text-[#283C30]'
              }`}
            >
              Contact
            </button>
            <button
              type="button"
              onClick={openCustomizePage}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                activePage === 'customize'
                  ? 'text-[#283C30] font-semibold'
                  : 'hover:text-[#283C30]'
              }`}
            >
              Customize
            </button>
          </nav>

          {/* Right Corner Explore CTA + Mobile Menu Toggle */}
          <div className="flex items-center justify-end gap-3 justify-self-end shrink-0">
            <button
              type="button"
              onClick={openProductsPage}
              className="hidden md:inline-flex items-center gap-2 px-5 h-[40px] rounded-lg bg-[#283C30] hover:bg-[#1E2E24] text-white text-[12.5px] font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
            >
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden w-10 h-10 rounded-xl border border-[#EAE5DC] bg-[#FAF9F6] text-[#283C30] hover:bg-[#F4F0E8] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Three-Line Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation-menu"
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-t border-[#EFEAE0] px-6 py-4 space-y-1.5 shadow-[0_12px_28px_rgba(40,60,48,0.08)]"
          >
            <button
              type="button"
              onClick={handleHomeClick}
              className={`w-full text-left px-4 py-3 rounded-xl text-[14px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                activePage === 'home'
                  ? 'bg-[#F4F0E8] text-[#283C30] font-semibold border-l-2 border-[#A17B4E]'
                  : 'text-[#4E4E4A] hover:bg-[#FAF9F6] hover:text-[#283C30]'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={openProductsPage}
              className={`w-full text-left px-4 py-3 rounded-xl text-[14px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                activePage === 'products' || activePage === 'product-detail'
                  ? 'bg-[#F4F0E8] text-[#283C30] font-semibold border-l-2 border-[#A17B4E]'
                  : 'text-[#4E4E4A] hover:bg-[#FAF9F6] hover:text-[#283C30]'
              }`}
            >
              Products
            </button>

            <button
              type="button"
              onClick={openAboutPage}
              className={`w-full text-left px-4 py-3 rounded-xl text-[14px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                activePage === 'about'
                  ? 'bg-[#F4F0E8] text-[#283C30] font-semibold border-l-2 border-[#A17B4E]'
                  : 'text-[#4E4E4A] hover:bg-[#FAF9F6] hover:text-[#283C30]'
              }`}
            >
              About
            </button>

            <button
              type="button"
              onClick={openContactPage}
              className={`w-full text-left px-4 py-3 rounded-xl text-[14px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-[#F4F0E8] text-[#283C30] font-semibold border-l-2 border-[#A17B4E]'
                  : 'text-[#4E4E4A] hover:bg-[#FAF9F6] hover:text-[#283C30]'
              }`}
            >
              Contact
            </button>

            <button
              type="button"
              onClick={openCustomizePage}
              className={`w-full text-left px-4 py-3 rounded-xl text-[14px] tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                activePage === 'customize'
                  ? 'bg-[#F4F0E8] text-[#283C30] font-semibold border-l-2 border-[#A17B4E]'
                  : 'text-[#4E4E4A] hover:bg-[#FAF9F6] hover:text-[#283C30]'
              }`}
            >
              Customize Furniture
            </button>
          </nav>
        )}
      </header>

      {/* Main Content Switch: Contact vs Product Detail vs Dedicated Products Catalog vs Home */}
      <main className="flex-1 flex flex-col bg-[#FAF9F6]">
        {activePage === 'contact' ? (
          <ContactPage />
        ) : activePage === 'about' ? (
          <AboutPage
            onBackHome={handleHomeClick}
            onExploreProducts={openProductsPage}
            onContactUs={openContactPage}
          />
        ) : activePage === 'customize' ? (
          <CustomizePage />
        ) : activePage === 'product-detail' &&
        selectedProductId &&
        ALL_CATALOG_PRODUCTS.some((p) => p.id === selectedProductId) ? (
          <ProductDetailPage
            product={ALL_CATALOG_PRODUCTS.find((p) => p.id === selectedProductId)!}
            onBackToProducts={openProductsPage}
            onBackHome={handleHomeClick}
            onSelectProduct={openProductDetailPage}
          />
        ) : activePage === 'products' || activePage === 'product-detail' ? (
          <ProductsPage
            onBackHome={handleHomeClick}
            onViewProduct={openProductDetailPage}
          />
        ) : (
          <>
        <section
          aria-roledescription="carousel"
          aria-label="Furniture & Interiors Showroom Banner"
          onMouseEnter={() => setIsCarouselPaused(true)}
          onMouseLeave={() => setIsCarouselPaused(false)}
          onFocusCapture={() => setIsCarouselPaused(true)}
          onBlurCapture={() => setIsCarouselPaused(false)}
          className="relative flex flex-col sm:flex-row sm:items-center w-full max-w-[1920px] mx-auto overflow-hidden bg-[#F4F0E8] sm:aspect-[1983/793]"
        >
          {/* Left Typography & CTA Content (stacks above image on mobile) */}
          <div className="relative order-1 sm:order-none z-20 w-full px-6 sm:px-[8.2%] pt-8 pb-5 sm:py-0 sm:pointer-events-none">
            <div className="max-w-[340px] sm:max-w-[420px] md:max-w-[500px] lg:max-w-[580px] mx-auto sm:mx-0 text-center sm:text-left sm:pointer-events-auto">
              <h1 className="font-display-serif font-bold uppercase text-[#283C30] text-[26px] sm:text-[32px] md:text-[40px] lg:text-[48px] xl:text-[56px] leading-[1.02] tracking-[-0.015em]">
                LIVE FURNITURE &amp;
                <br />
                HOME APPLIANCES
              </h1>

              {/* Subtitle with Subtle Horizontal Rules */}
              <div className="mt-3 sm:mt-4 flex items-center gap-3 sm:gap-4 max-w-[280px] sm:max-w-[350px] lg:max-w-[410px] mx-auto sm:mx-0">
                <span className="h-[1px] flex-1 bg-[#283C30]/35" aria-hidden="true" />
                <p className="text-[10.5px] sm:text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#283C30]/90 whitespace-nowrap">
                  WHOLESALE &amp; RETAIL
                </p>
                <span className="h-[1px] flex-1 bg-[#283C30]/35" aria-hidden="true" />
              </div>

              {/* Premium Dark Green CTA Button */}
              <div className="mt-5 sm:mt-6">
                <button
                  type="button"
                  onClick={openProductsPage}
                  className="group inline-flex items-center gap-2.5 bg-[#283C30] hover:bg-[#1E2E24] text-white text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] px-6 sm:px-7 h-[42px] sm:h-[46px] rounded-full shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                >
                  <span>VISIT OUR SHOWROOM</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Showroom Image Carousel Stage (full clear visual below text on mobile, full-bleed background on sm+) */}
          <div className="relative order-2 sm:order-none sm:absolute sm:inset-0 w-full aspect-[16/9] sm:aspect-auto sm:h-full overflow-hidden">
            {BANNER_SLIDES.map((slide, index) => {
              const isActive = index === activeSlide;
              return (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  aria-hidden={!isActive}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover object-[78%_center] sm:object-center transition-opacity duration-700 ease-out ${
                    isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                />
              );
            })}

            {/* Left / Right Carousel Navigation Arrows */}
            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label="Previous showroom slide"
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-[#283C30] text-[#283C30] hover:text-white border border-[#283C30]/15 flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label="Next showroom slide"
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/85 hover:bg-[#283C30] text-[#283C30] hover:text-white border border-[#283C30]/15 flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Bottom Slider Indicators */}
            <div
              role="tablist"
              aria-label="Select showroom slide"
              className="absolute bottom-2 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-1 rounded-full"
            >
              {BANNER_SLIDES.map((slide, index) => {
                const isSelected = index === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show ${slide.label}`}
                    onClick={() => setActiveSlide(index)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      isSelected
                        ? 'w-6 bg-white'
                        : 'w-2 bg-white/45 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>

            {/* Smooth Curved Dark Green Wave at Bottom */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1983 96"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 left-0 w-full h-[28px] sm:h-[52px] lg:h-[68px] z-20"
            >
              <path
                d="M0,76 C360,26 780,68 1240,54 C1580,44 1800,20 1983,0 L1983,96 L0,96 Z"
                fill="#283C30"
              />
            </svg>
          </div>
        </section>

        {/* Shop The Look Editorial Hotspot Section */}
        <section
          aria-labelledby="shop-the-look-heading"
          className="w-full bg-[#FAF9F6] py-10 sm:py-12"
        >
          <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6">
            <h2
              id="shop-the-look-heading"
              className="font-display-serif font-bold text-[#24241F] text-[26px] sm:text-[32px] leading-[1.15]"
            >
              Shop The Look
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4">
              {SHOP_THE_LOOK_SCENES.map((scene) => {
                const hasActiveHotspot = scene.hotspots.some((h) => h.id === activeHotspotId);
                return (
                  <div
                    key={scene.id}
                    onMouseLeave={() => {
                      if (hasActiveHotspot) setActiveHotspotId(null);
                    }}
                    className={`relative h-[280px] sm:h-[310px] lg:h-[330px] bg-[#EAE5DC] ${
                      scene.colSpanClass
                    } ${hasActiveHotspot ? 'z-30' : 'z-10'}`}
                  >
                    <div className="w-full h-full overflow-hidden">
                      <img
                        src={scene.image}
                        alt={scene.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>

                    {/* Interactive Product Hotspots */}
                    {scene.hotspots.map((spot) => {
                      const isOpen = activeHotspotId === spot.id;
                      const mobileHorizontalAlign =
                        spot.x < 32
                          ? 'left-0'
                          : spot.x > 66
                            ? 'right-0'
                            : 'left-1/2 -translate-x-1/2 sm:translate-x-0';
                      const desktopHorizontalAlign =
                        spot.x > 58 ? 'sm:left-auto sm:right-0' : 'sm:right-auto sm:left-0';
                      const placeAbove = spot.y > 55;
                      return (
                        <div
                          key={spot.id}
                          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                          className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                            isOpen ? 'z-40' : 'z-20'
                          }`}
                          onMouseEnter={() => setActiveHotspotId(spot.id)}
                        >
                          <button
                            type="button"
                            aria-label={`Inspect ${spot.name}`}
                            aria-expanded={isOpen}
                            onClick={() =>
                              setActiveHotspotId((prev) => (prev === spot.id ? null : spot.id))
                            }
                            className={`w-7 h-7 rounded-full border border-white flex items-center justify-center shadow-md transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30] ${
                              isOpen
                                ? 'bg-[#283C30] scale-110'
                                : 'bg-white/75 hover:bg-white hover:scale-110'
                            }`}
                          >
                            <span
                              className={`w-2.5 h-2.5 rounded-full ${
                                isOpen ? 'bg-white' : 'bg-[#283C30]'
                              }`}
                            />
                          </button>

                          {/* Floating Product Popover Card */}
                          {isOpen && (
                            <div
                              role="dialog"
                              aria-label={spot.name}
                              className={`absolute w-[216px] sm:w-[232px] bg-white border border-[#EAE5DC] shadow-2xl p-3 text-left z-50 ${
                                placeAbove ? 'bottom-9' : 'top-9'
                              } ${mobileHorizontalAlign} ${desktopHorizontalAlign}`}
                            >
                              <button
                                type="button"
                                aria-label="Close product preview"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setActiveHotspotId(null);
                                }}
                                className="absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center text-[#666668] hover:text-[#24241F] bg-white/90 cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>

                              <div className="w-full aspect-[4/3] overflow-hidden bg-[#F4F0E8]">
                                <img
                                  src={spot.thumb}
                                  alt={spot.name}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover object-center"
                                />
                              </div>

                              <h3 className="mt-2.5 text-[12.5px] font-medium text-[#24241F] leading-snug line-clamp-2">
                                {spot.name}
                              </h3>

                              <div className="mt-1.5 flex items-baseline gap-2">
                                <span className="text-[13.5px] font-bold text-[#24241F] tabular-nums">
                                  {spot.currencySymbol ?? '₹'}{spot.price.toLocaleString()}
                                </span>
                                {spot.originalPrice != null && (
                                  <span className="text-[11.5px] text-[#8E8E8A] line-through tabular-nums">
                                    {spot.currencySymbol ?? '₹'}{spot.originalPrice.toLocaleString()}
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => {
                                  setQuickViewProduct(spot);
                                  setActiveHotspotId(null);
                                }}
                                className="mt-2.5 w-full h-[34px] bg-[#283C30] hover:bg-[#1E2E24] text-white text-[10.5px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
                              >
                                VIEW PRODUCT
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Customized Home Furniture by Room Accordion Section */}
        <section
          aria-labelledby="furniture-by-room-heading"
          className="w-full bg-white py-12 sm:py-16"
        >
          <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <h2
                id="furniture-by-room-heading"
                className="font-display-serif font-bold text-[#24241F] text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.12] tracking-[-0.015em]"
              >
                Customized Home Furniture by Room
              </h2>
              <p className="text-[13.5px] leading-[1.55] text-[#666664] max-w-[360px]">
                Explore furniture settings designed to form the backdrop to specific architectural
                spaces within your home.
              </p>
            </div>

            <div className="mt-8 sm:mt-9 flex flex-col lg:flex-row gap-3 lg:h-[490px]">
              {ROOM_SHOWCASES.map((room) => {
                const isExpanded = activeRoom === room.number;
                return (
                  <article
                    key={room.number}
                    onMouseEnter={() => setActiveRoom(room.number)}
                    onClick={() => {
                      if (!isExpanded) {
                        setActiveRoom(room.number);
                      } else {
                        setSelectedCategory(room.filterCategory);
                        setActivePanel('products');
                      }
                    }}
                    className={`group relative overflow-hidden cursor-pointer select-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isExpanded
                        ? 'h-[360px] sm:h-[400px] lg:h-full lg:flex-[2.65]'
                        : 'h-[150px] sm:h-[170px] lg:h-full lg:flex-1'
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={room.alt}
                      referrerPolicy="no-referrer"
                      className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                        isExpanded ? 'scale-[1.03]' : 'scale-100'
                      }`}
                    />

                    {/* Contrast Scrim */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isExpanded
                          ? 'bg-gradient-to-t from-black/85 via-black/35 to-black/15'
                          : 'bg-gradient-to-t from-black/85 via-black/45 to-black/25'
                      }`}
                    />

                    {/* Content */}
                    <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-between text-left">
                      <span className="text-[12px] font-medium tracking-[0.1em] text-[#E5C996] tabular-nums">
                        {room.number}
                      </span>

                      <div>
                        <h3 className="font-display-serif font-bold text-white text-[22px] sm:text-[26px] leading-[1.15]">
                          {room.title}
                        </h3>

                        <p
                          className={`mt-2 text-[12.5px] sm:text-[13px] leading-[1.55] text-white/85 transition-all duration-300 ${
                            isExpanded
                              ? 'max-w-[340px] opacity-100'
                              : 'line-clamp-3 opacity-90'
                          }`}
                        >
                          {room.description}
                        </p>

                        <button
                          type="button"
                          onFocus={() => setActiveRoom(room.number)}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCategory(room.filterCategory);
                            setActivePanel('products');
                          }}
                          className="mt-4 inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#D8B47C] hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47C]"
                        >
                          <span>EXPLORE COLLECTION</span>
                          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Popular Timbers — Best Selling Creations Section */}
        <section
          aria-labelledby="best-selling-creations-heading"
          className="w-full bg-[#FAF9F6] pt-10 pb-16 sm:pb-20"
        >
          <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.26em] text-[#A17B4E]">
                  Popular Timbers
                </p>
                <h2
                  id="best-selling-creations-heading"
                  className="mt-1.5 font-display-serif font-bold text-[#24241F] text-[26px] sm:text-[32px] leading-[1.15]"
                >
                  Best Selling Creations
                </h2>
              </div>

              {/* Clean Architectural Category Tabs */}
              <div
                role="tablist"
                aria-label="Filter best selling creations"
                className="flex items-center gap-6 border-b border-[#E5DFD3]"
              >
                {(
                  [
                    { value: 'All', label: 'All Creations' },
                    { value: 'Beds', label: 'Teak Cots' },
                    { value: 'Sofas', label: 'Sofa Suites' },
                  ] as const
                ).map((tab) => {
                  const isActive = creationFilter === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCreationFilter(tab.value)}
                      className={`pb-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap border-b-2 -mb-[1px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#283C30] ${
                        isActive
                          ? 'border-[#283C30] text-[#283C30]'
                          : 'border-transparent text-[#6E6E68] hover:text-[#24241F]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-9">
              {filteredCreations.map((item) => (
                <article key={item.id} className="group flex flex-col">
                  <button
                    type="button"
                    aria-label={`Quick view ${item.name}`}
                    onClick={() =>
                      setQuickViewProduct({
                        id: item.id,
                        name: item.name,
                        category: item.category,
                        price: item.price,
                        originalPrice: item.originalPrice,
                        currencySymbol: '₹',
                        material: item.material,
                        thumb: item.image,
                        x: 50,
                        y: 50,
                      })
                    }
                    className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F3EEE6] cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="pt-3.5 flex flex-col">
                    <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E8A82]">
                      {item.timber}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        setQuickViewProduct({
                          id: item.id,
                          name: item.name,
                          category: item.category,
                          price: item.price,
                          originalPrice: item.originalPrice,
                          currencySymbol: '₹',
                          material: item.material,
                          thumb: item.image,
                          x: 50,
                          y: 50,
                        })
                      }
                      title={item.name}
                      className="mt-1 text-left text-[15px] font-normal text-[#24241F] hover:text-[#283C30] leading-snug truncate transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                    >
                      {item.name}
                    </button>

                    {item.category === 'Beds' && (
                      <p className="mt-1 text-[12px] font-medium text-[#5C655E] tabular-nums truncate">
                        {COT_STANDARD_MEASUREMENTS}
                      </p>
                    )}

                    <div className="mt-1.5 flex items-baseline gap-2.5">
                      <span className="text-[17px] font-bold text-[#24241F] tabular-nums">
                        ₹{item.price.toLocaleString()}
                      </span>
                      {item.originalPrice != null && (
                        <span className="text-[13px] text-[#8E8E8A] line-through tabular-nums">
                          ₹{item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5 flex items-center gap-2">
                      <a
                        href={buildSimpleWhatsAppEnquireUrl({
                          id: item.id,
                          name: item.name,
                          category: item.category,
                          price: item.price,
                          mrp: item.originalPrice,
                          currencySymbol: '₹',
                          material: item.material,
                          timber: item.timber,
                          image: item.image,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 h-[44px] rounded-xl bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8A4B]"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>WhatsApp Enquire</span>
                      </a>

                      <a
                        href={buildSimpleWhatsAppShareUrl({
                          id: item.id,
                          name: item.name,
                          category: item.category,
                          price: item.price,
                          mrp: item.originalPrice,
                          currencySymbol: '₹',
                          material: item.material,
                          timber: item.timber,
                          image: item.image,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Share ${item.name} on WhatsApp`}
                        title="Share on WhatsApp"
                        className="w-[44px] h-[44px] rounded-xl border border-[#DCD6CA] bg-white hover:border-[#1B8A4B] hover:text-[#1B8A4B] text-[#283C30] inline-flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B8A4B]"
                      >
                        <Share2 className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={openProductsPage}
                className="group inline-flex items-center gap-2.5 h-[46px] px-8 rounded-xl bg-[#283C30] hover:bg-[#1E2E24] text-white text-[13px] font-semibold uppercase tracking-[0.14em] shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
              >
                <span>View More</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
          </>
        )}
      </main>

      {/* Brand Footer on Dark Forest Green Canvas */}
      <footer className="w-full bg-[#283C30] text-white border-t border-white/10">
        <div className="max-w-[1348px] mx-auto px-6 sm:px-10 lg:px-6 pt-14 pb-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            {/* Brand Bio & Social Icons */}
            <div className="sm:col-span-2 lg:col-span-5">
              <button
                type="button"
                onClick={handleHomeClick}
                className="text-left text-[20px] sm:text-[21.5px] font-bold tracking-[-0.025em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47C]"
              >
                <span className="text-white">LIVE</span>
                <span className="text-[#D8B47C]">FURNITURE.</span>
              </button>

              <p className="mt-3.5 text-[13.5px] leading-[1.65] text-white/75 max-w-[260px]">
                Crafted destination for timeless solid teakwood furniture and architectural home
                interiors.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.facebook.com/share/1Hi4f1MeZZ/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow LIVEFURNITURE on Facebook"
                  className="w-8 h-8 rounded-full bg-[#A17B4E] hover:bg-[#D8B47C] text-white hover:text-[#1E2E24] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B47C]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.4l.6-3H13V9.5c0-.28.22-.5.5-.5Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/livefurniturehomeappliances?fqnt=MWpvOGgwMng5d3ZhNg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow LIVEFURNITURE on Instagram"
                  className="w-8 h-8 rounded-full bg-[#A17B4E] hover:bg-[#D8B47C] text-white hover:text-[#1E2E24] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B47C]"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                  </svg>
                </a>
                <a
                  href="#pinterest"
                  onClick={(e) => {
                    e.preventDefault();
                    setActivePanel('products');
                  }}
                  aria-label="Explore LIVEFURNITURE lookbook"
                  className="w-8 h-8 rounded-full bg-[#A17B4E] hover:bg-[#D8B47C] text-white hover:text-[#1E2E24] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B47C]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12.2 3C7.1 3 4.5 6.4 4.5 9.6c0 1.8.8 3.4 2.2 4 .2.1.4 0 .4-.2.1-.2.2-.7.2-.9.1-.2 0-.4-.1-.6-.4-.5-.7-1.1-.7-2 0-2.5 1.9-4.7 5-4.7 2.7 0 4.3 1.6 4.3 3.9 0 2.9-1.3 5.2-3.2 5.2-1 0-1.8-.9-1.6-2 .3-1.3.9-2.7.9-3.6 0-.8-.5-1.5-1.4-1.5-1.1 0-2 1.1-2 2.6 0 .9.3 1.6.3 1.6s-1.1 4.6-1.3 5.4c-.3 1.2-.1 2.7 0 2.9 0 .1.1.1.2.1.1-.1 1.4-1.7 1.8-3.2.1-.5.8-2.9.8-2.9.4.8 1.5 1.4 2.7 1.4 3.5 0 5.9-3.1 5.9-7.2C19 5.8 16.2 3 12.2 3Z" />
                  </svg>
                </a>
                <a
                  href="https://youtube.com/@livefurniturehomeappliances?si=OMI7IJ_tyxB7IIux"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch LIVEFURNITURE stories on YouTube"
                  className="w-8 h-8 rounded-full bg-[#A17B4E] hover:bg-[#D8B47C] text-white hover:text-[#1E2E24] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8B47C]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M21.2 7.2a2.6 2.6 0 0 0-1.8-1.8C17.8 5 12 5 12 5s-5.8 0-7.4.4A2.6 2.6 0 0 0 2.8 7.2 27 27 0 0 0 2.4 12a27 27 0 0 0 .4 4.8 2.6 2.6 0 0 0 1.8 1.8c1.6.4 7.4.4 7.4.4s5.8 0 7.4-.4a2.6 2.6 0 0 0 1.8-1.8 27 27 0 0 0 .4-4.8 27 27 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* About LiveFurniture */}
            <div className="lg:col-span-3">
              <h3 className="font-display-serif text-[13px] font-bold uppercase tracking-[0.12em] text-[#D8B47C]">
                ABOUT LIVEFURNITURE
              </h3>
              <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/80">
                <li>
                  <button
                    type="button"
                    onClick={openProductsPage}
                    className="hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    Sofas &amp; Cots Catalog
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('shop-the-look-heading')}
                    className="hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    Shop The Look
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('furniture-by-room-heading')}
                    className="hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    Furniture by Room
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleNavigateSection('best-selling-creations-heading')}
                    className="hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    Best Selling Creations
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openAboutPage}
                    className="hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openContactPage}
                    className="hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Us */}
            <div className="lg:col-span-4">
              <h3 className="font-display-serif text-[13px] font-bold uppercase tracking-[0.12em] text-[#D8B47C]">
                CONTACT US
              </h3>
              <ul className="mt-4 space-y-3.5 text-[13.5px] text-white/85">
                <li>
                  <a
                    href="mailto:livefurnitureandhomeappliances@gmail.com"
                    className="flex items-center gap-3 hover:text-[#D8B47C] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#D8B47C]/15 text-[#D8B47C] flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>livefurnitureandhomeappliances@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+919994612613"
                    className="flex items-start gap-3 hover:text-[#D8B47C] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-lg bg-white/10 text-white/90 flex items-center justify-center shrink-0 mt-0.5">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="leading-snug">
                      +91 99946 12613
                      <span className="block text-[12px] text-white/70 mt-0.5">
                        +91 70946 12613 &bull; +91 93446 12613
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openContactPage}
                    className="flex items-center gap-3 hover:text-[#D8B47C] transition-colors cursor-pointer text-left"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#A17B4E]/20 text-[#E5C996] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span>Showroom Locator</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-7 pt-6 border-t border-white/15 text-[12.5px] text-white/70">
            <p className="leading-relaxed">
              &copy; {new Date().getFullYear()} LIVEFURNITURE. All rights reserved. Crafted from
              seasoned solid timbers for discerning homes.
            </p>
          </div>
        </div>
      </footer>

      {/* Interactive Slide-over Panels (triggered only on user click) */}
      {activePanel && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/35"
          onClick={() => setActivePanel(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md bg-white h-full overflow-y-auto p-7 flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#E7E2D8]">
                <h2 className="font-display-serif text-2xl font-bold text-[#24241F]">
                  {activePanel === 'products' && 'Our Collection'}
                  {activePanel === 'about' && 'About LiveFurniture'}
                  {activePanel === 'contact' && 'Get in Touch'}
                  {activePanel === 'cart' && 'Your Cart'}
                </h2>
                <button
                  type="button"
                  onClick={() => setActivePanel(null)}
                  aria-label="Close panel"
                  className="p-2 text-[#666668] hover:text-[#24241F] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activePanel === 'products' && (
                <div className="mt-5">
                  <div className="flex flex-wrap items-center gap-1.5 pb-4 border-b border-[#EFEAE0]">
                    {(['All', 'Sofas', 'Chairs', 'Tables', 'Beds'] as CategoryFilter[]).map(
                      (cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer ${
                            selectedCategory === cat
                              ? 'bg-[#283C30] text-white'
                              : 'bg-[#FAF9F6] text-[#555553] hover:text-[#24241F]'
                          }`}
                        >
                          {cat === 'Beds' ? 'Cots' : cat}
                        </button>
                      )
                    )}
                  </div>

                  <div className="mt-5 space-y-5">
                    {filteredProducts.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 bg-[#FAF9F6] border border-[#EAE5DC] flex items-start justify-between gap-4"
                      >
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.16em] text-[#A17B4E] font-semibold">
                            {item.category}
                          </p>
                          <h3 className="mt-1 text-[16px] font-semibold text-[#24241F]">
                            {item.name}
                          </h3>
                          <p className="mt-1 text-[13px] text-[#666668]">{item.material}</p>
                          <p className="mt-2 text-[15px] font-semibold text-[#24241F] tabular-nums">
                            ${item.price.toLocaleString()}
                          </p>
                        </div>
                        <a
                          href={buildSimpleWhatsAppEnquireUrl({
                            id: item.id,
                            name: item.name,
                            category: item.category,
                            price: item.price,
                            material: item.material,
                          })}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[12.5px] font-medium px-4 py-2 rounded-lg whitespace-nowrap shrink-0 transition-colors"
                        >
                          WhatsApp Enquire
                        </a>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={openProductsPage}
                    className="mt-6 w-full h-[44px] rounded-xl border border-[#283C30] text-[#283C30] hover:bg-[#283C30] hover:text-white text-[12.5px] font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Open Full Products Page</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {activePanel === 'about' && (
                <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#555553]">
                  <p>
                    LIVEFURNITURE crafts enduring pieces designed around warmth, honest materials,
                    and quiet architectural proportions.
                  </p>
                  <p>
                    From full-grain leather seating to kiln-dried white oak tables, every object is
                    built to age gracefully in sunlit, lived-in homes.
                  </p>
                </div>
              )}

              {activePanel === 'contact' && (
                <div className="mt-6">
                  {contactSubmitted ? (
                    <div className="p-5 bg-[#FAF9F6] border border-[#EAE5DC]">
                      <p className="font-semibold text-[#283C30]">Message received</p>
                      <p className="mt-1 text-[14px] text-[#666668]">
                        Thank you for reaching out. Our showroom team will reply within one business day.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#666668] mb-1.5">
                          Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full border border-[#DCD6CA] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#283C30]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#666668] mb-1.5">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="you@example.com"
                          className="w-full border border-[#DCD6CA] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#283C30]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#666668] mb-1.5">
                          Message
                        </label>
                        <textarea
                          rows={4}
                          required
                          placeholder="Tell us about your space..."
                          className="w-full border border-[#DCD6CA] px-3.5 py-2.5 text-[14px] focus:outline-none focus:border-[#283C30]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full bg-[#283C30] hover:bg-[#1E2E24] text-white text-[13.5px] font-medium h-[44px] cursor-pointer transition-colors"
                      >
                        Send Message
                      </button>
                    </form>
                  )}
                </div>
              )}

              {activePanel === 'cart' && (
                <div className="mt-6">
                  {cart.length === 0 ? (
                    <div className="py-12 text-center">
                      <p className="text-[15px] text-[#666668]">Your cart is currently empty.</p>
                      <button
                        type="button"
                        onClick={openProductsPage}
                        className="mt-4 bg-[#283C30] hover:bg-[#1E2E24] text-white text-[13px] font-medium px-5 py-2.5 cursor-pointer transition-colors"
                      >
                        Browse Collection
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="p-4 bg-[#FAF9F6] border border-[#EAE5DC] flex items-center justify-between gap-3"
                        >
                          <div>
                            <h3 className="text-[15px] font-semibold text-[#24241F]">
                              {item.name}
                            </h3>
                            <p className="text-[13.5px] text-[#666668] tabular-nums">
                              ${item.price.toLocaleString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-7 h-7 border border-[#DCD6CA] flex items-center justify-center text-[#24241F] hover:bg-[#EEE9DF] cursor-pointer"
                            >
                              {item.quantity === 1 ? (
                                <Trash2 className="w-3.5 h-3.5" />
                              ) : (
                                <Minus className="w-3.5 h-3.5" />
                              )}
                            </button>
                            <span className="w-6 text-center text-[14px] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleUpdateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-7 h-7 border border-[#DCD6CA] flex items-center justify-center text-[#24241F] hover:bg-[#EEE9DF] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {activePanel === 'cart' && cart.length > 0 && (
              <div className="pt-5 border-t border-[#E7E2D8]">
                <div className="flex items-center justify-between text-[15px] font-semibold mb-4">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${totalAmount.toLocaleString()}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCart([]);
                    setActivePanel(null);
                  }}
                  className="w-full bg-[#283C30] hover:bg-[#1E2E24] text-white text-[13.5px] font-medium h-[46px] cursor-pointer transition-colors"
                >
                  Complete Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Shop The Look Product Quick View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-view-product-title"
            className="relative w-full max-w-2xl bg-white border border-[#EAE5DC] shadow-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close product quick view"
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center bg-white/90 text-[#666668] hover:text-[#24241F] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="sm:col-span-6 bg-[#F4F0E8] aspect-[16/10] sm:aspect-auto sm:min-h-[280px] overflow-hidden flex items-center justify-center">
              <img
                src={quickViewProduct.thumb}
                alt={quickViewProduct.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain object-center"
              />
            </div>

            <div className="sm:col-span-6 p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#A17B4E]">
                  {quickViewProduct.category}
                </p>
                <h2
                  id="quick-view-product-title"
                  className="mt-1.5 font-display-serif text-[22px] font-bold text-[#24241F] leading-snug pr-6"
                >
                  {quickViewProduct.name}
                </h2>
                <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#666668]">
                  {quickViewProduct.material}
                </p>

                {quickViewProduct.category === 'Beds' && (
                  <p className="mt-2 text-[12.5px] font-semibold text-[#283C30] tabular-nums">
                    {COT_STANDARD_MEASUREMENTS}
                  </p>
                )}

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="text-[20px] font-bold text-[#24241F] tabular-nums">
                    {quickViewProduct.currencySymbol ?? (quickViewProduct.category === 'Sofas' ? '₹' : '$')}
                    {quickViewProduct.price.toLocaleString()}
                  </span>
                  {quickViewProduct.originalPrice != null && (
                    <span className="text-[14px] text-[#8E8E8A] line-through tabular-nums">
                      {quickViewProduct.currencySymbol ?? (quickViewProduct.category === 'Sofas' ? '₹' : '$')}
                      {quickViewProduct.originalPrice.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5">
                <a
                  href={buildSimpleWhatsAppEnquireUrl({
                    id: quickViewProduct.id,
                    name: quickViewProduct.name,
                    category: quickViewProduct.category,
                    price: quickViewProduct.price,
                    mrp: quickViewProduct.originalPrice,
                    currencySymbol:
                      quickViewProduct.currencySymbol ??
                      (quickViewProduct.category === 'Sofas' ? '₹' : '$'),
                    material: quickViewProduct.material,
                    image: quickViewProduct.thumb,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[12px] font-semibold uppercase tracking-[0.14em] h-[44px] px-5 inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  WhatsApp Enquire
                </a>
                <a
                  href={buildSimpleWhatsAppShareUrl({
                    id: quickViewProduct.id,
                    name: quickViewProduct.name,
                    category: quickViewProduct.category,
                    price: quickViewProduct.price,
                    mrp: quickViewProduct.originalPrice,
                    currencySymbol:
                      quickViewProduct.currencySymbol ??
                      (quickViewProduct.category === 'Sofas' ? '₹' : '$'),
                    material: quickViewProduct.material,
                    image: quickViewProduct.thumb,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Share ${quickViewProduct.name} on WhatsApp`}
                  title="Share on WhatsApp"
                  className="w-[44px] h-[44px] rounded-xl border border-[#DCD6CA] bg-white hover:border-[#1B8A4B] hover:text-[#1B8A4B] text-[#283C30] inline-flex items-center justify-center transition-colors shrink-0"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
