import { useState, type FormEvent } from 'react';
import {
  Sparkles,
  Layers,
  User,
  Phone,
  Mail,
  MapPin,
  Plus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  HelpCircle,
} from 'lucide-react';
import { WHATSAPP_BUSINESS_NUMBER } from './utils/whatsapp';

const FURNITURE_CATEGORIES = [
  {
    id: 'sofa',
    name: 'Sofa / Living Room',
    desc: '3+1+1 suites, L-sectional sofas, luxury loungers & armchairs',
    image: '/assets/images/look_first_sofa.jpg',
  },
  {
    id: 'bed',
    name: 'Cot',
    desc: 'Solid teak platform beds, hydraulic storage & carved headboards',
    image: '/assets/images/creation_cot_19.jpg',
  },
  {
    id: 'kitchen',
    name: 'Modular Kitchen',
    desc: 'Custom island kitchens, acrylic shutters & teak cabinetry',
    image: '/assets/furniture-interior-bg-3.jpg',
  },
  {
    id: 'dining',
    name: 'Dining Table',
    desc: '4, 6, 8-seater solid teak dining sets with upholstered chairs',
    image: '/assets/furniture-interior-bg-5.jpg',
  },
  {
    id: 'office',
    name: 'Office Table',
    desc: 'Executive desks, L-shaped workstations & conference tables',
    image: '/assets/furniture-interior-bg-4.jpg',
  },
  {
    id: 'wardrobe',
    name: 'Wardrobe',
    desc: 'Sliding, swing-door & walk-in closets with custom internal layouts',
    image: '/assets/furniture-interior-bg-3.jpg',
  },
  {
    id: 'other',
    name: 'Other Furniture',
    desc: 'TV units, display cabinets, console tables, pooja units & more',
    image: '/assets/furniture-interior-bg-5.jpg',
  },
];

export default function CustomizePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('sofa');

  // Customer Information
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');

  // Customization fields (free text input for dimensions and colour)
  const [customFields, setCustomFields] = useState<Record<string, string>>({
    sofaType: '',
    dimensions: '',
    material: '',
    fabric: '',
    colour: '',
    seatingCapacity: '',
    budget: '',
    additionalReqs: '',

    bedSize: '',
    storageType: '',
    headboardStyle: '',
    woodType: '',

    kitchenLayout: '',
    cabinetMaterial: '',
    shutterFinish: '',
    countertop: '',

    diningSeating: '',
    tableShape: '',
    chairStyle: '',

    officeDeskType: '',
    cableManagement: '',

    wardrobeType: '',
    internalLayout: '',
    doorFinish: '',

    itemName: '',
    itemDesc: '',
  });

  // Reference Image URLs
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleFieldChange = (key: string, value: string) => {
    setCustomFields((prev) => ({ ...prev, [key]: value }));
  };

  const handleAddImageUrl = () => {
    const trimmed = imageUrlInput.trim();
    if (!trimmed) return;
    setImageUrls((prev) => [...prev, trimmed]);
    setImageUrlInput('');
  };

  const handleRemoveImageUrl = (index: number) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const categoryObj = FURNITURE_CATEGORIES.find((c) => c.id === selectedCategory);
    const categoryName = categoryObj ? categoryObj.name : selectedCategory;

    // Build WhatsApp message
    const lines = [
      `*LIVEFURNITURE — CUSTOM FURNITURE REQUEST*`,
      '────────────────────────',
      `*Category:* ${categoryName}`,
      '',
      '*CUSTOMER INFORMATION*',
      `• *Full Name:* ${fullName}`,
      `• *Phone Number:* ${phone}`,
      `• *WhatsApp Number:* ${whatsappNumber || phone}`,
      `• *Email:* ${email}`,
      `• *City / Location:* ${city}`,
      '',
      '*CUSTOMIZATION DETAILS*',
    ];

    if (selectedCategory === 'sofa') {
      if (customFields.sofaType) lines.push(`• *Sofa Type:* ${customFields.sofaType}`);
      if (customFields.dimensions) lines.push(`• *Dimensions:* ${customFields.dimensions}`);
      if (customFields.material) lines.push(`• *Wood/Material:* ${customFields.material}`);
      if (customFields.fabric) lines.push(`• *Fabric/Leather:* ${customFields.fabric}`);
      if (customFields.colour) lines.push(`• *Preferred Colour/Polish:* ${customFields.colour}`);
      if (customFields.seatingCapacity) lines.push(`• *Seating Capacity:* ${customFields.seatingCapacity}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
      if (customFields.additionalReqs) lines.push(`• *Additional Requirements:* ${customFields.additionalReqs}`);
    } else if (selectedCategory === 'bed') {
      if (customFields.bedSize) lines.push(`• *Bed Size / Dimensions:* ${customFields.bedSize}`);
      if (customFields.storageType) lines.push(`• *Storage Mechanism:* ${customFields.storageType}`);
      if (customFields.headboardStyle) lines.push(`• *Headboard Style:* ${customFields.headboardStyle}`);
      if (customFields.woodType) lines.push(`• *Wood Type:* ${customFields.woodType}`);
      if (customFields.colour) lines.push(`• *Preferred Colour / Polish:* ${customFields.colour}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
      if (customFields.additionalReqs) lines.push(`• *Additional Requirements:* ${customFields.additionalReqs}`);
    } else if (selectedCategory === 'kitchen') {
      if (customFields.kitchenLayout) lines.push(`• *Kitchen Layout:* ${customFields.kitchenLayout}`);
      if (customFields.dimensions) lines.push(`• *Dimensions / Area:* ${customFields.dimensions}`);
      if (customFields.cabinetMaterial) lines.push(`• *Cabinet Material:* ${customFields.cabinetMaterial}`);
      if (customFields.shutterFinish) lines.push(`• *Shutter Finish:* ${customFields.shutterFinish}`);
      if (customFields.colour) lines.push(`• *Preferred Colour:* ${customFields.colour}`);
      if (customFields.countertop) lines.push(`• *Countertop:* ${customFields.countertop}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
      if (customFields.additionalReqs) lines.push(`• *Additional Requirements:* ${customFields.additionalReqs}`);
    } else if (selectedCategory === 'dining') {
      if (customFields.diningSeating) lines.push(`• *Seating / Table Type:* ${customFields.diningSeating}`);
      if (customFields.dimensions) lines.push(`• *Dimensions:* ${customFields.dimensions}`);
      if (customFields.tableShape) lines.push(`• *Table Shape:* ${customFields.tableShape}`);
      if (customFields.chairStyle) lines.push(`• *Chair Style:* ${customFields.chairStyle}`);
      if (customFields.colour) lines.push(`• *Preferred Colour / Polish:* ${customFields.colour}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
      if (customFields.additionalReqs) lines.push(`• *Additional Requirements:* ${customFields.additionalReqs}`);
    } else if (selectedCategory === 'office') {
      if (customFields.officeDeskType) lines.push(`• *Desk Type:* ${customFields.officeDeskType}`);
      if (customFields.dimensions) lines.push(`• *Dimensions:* ${customFields.dimensions}`);
      if (customFields.material) lines.push(`• *Wood & Material:* ${customFields.material}`);
      if (customFields.colour) lines.push(`• *Preferred Colour / Polish:* ${customFields.colour}`);
      if (customFields.cableManagement) lines.push(`• *Cable Management:* ${customFields.cableManagement}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
      if (customFields.additionalReqs) lines.push(`• *Additional Requirements:* ${customFields.additionalReqs}`);
    } else if (selectedCategory === 'wardrobe') {
      if (customFields.wardrobeType) lines.push(`• *Wardrobe Type:* ${customFields.wardrobeType}`);
      if (customFields.dimensions) lines.push(`• *Dimensions:* ${customFields.dimensions}`);
      if (customFields.internalLayout) lines.push(`• *Internal Layout:* ${customFields.internalLayout}`);
      if (customFields.doorFinish) lines.push(`• *Door Finish:* ${customFields.doorFinish}`);
      if (customFields.colour) lines.push(`• *Preferred Colour:* ${customFields.colour}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
      if (customFields.additionalReqs) lines.push(`• *Additional Requirements:* ${customFields.additionalReqs}`);
    } else {
      if (customFields.itemName) lines.push(`• *Item Name:* ${customFields.itemName}`);
      if (customFields.dimensions) lines.push(`• *Dimensions:* ${customFields.dimensions}`);
      if (customFields.material) lines.push(`• *Material & Finish:* ${customFields.material}`);
      if (customFields.colour) lines.push(`• *Preferred Colour:* ${customFields.colour}`);
      if (customFields.itemDesc) lines.push(`• *Description:* ${customFields.itemDesc}`);
      if (customFields.budget) lines.push(`• *Approx. Budget:* ${customFields.budget}`);
    }

    if (imageUrls.length > 0) {
      lines.push('', '*REFERENCE IMAGE URLS*');
      imageUrls.forEach((url, i) => {
        lines.push(`${i + 1}. ${url}`);
      });
    }

    lines.push(
      '────────────────────────',
      'Please review my custom requirements and share quotation & timeline.'
    );

    const fullMessage = lines.join('\n');
    const encodedUrl = `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(
      fullMessage
    )}`;
    setSubmittedUrl(encodedUrl);

    // Open WhatsApp
    const link = document.createElement('a');
    link.href = encodedUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setFullName('');
    setPhone('');
    setWhatsappNumber('');
    setEmail('');
    setCity('');
    setImageUrls([]);
    setCustomFields({
      sofaType: '',
      dimensions: '',
      material: '',
      fabric: '',
      colour: '',
      seatingCapacity: '',
      budget: '',
      additionalReqs: '',
      bedSize: '',
      storageType: '',
      headboardStyle: '',
      woodType: '',
      kitchenLayout: '',
      cabinetMaterial: '',
      shutterFinish: '',
      countertop: '',
      diningSeating: '',
      tableShape: '',
      chairStyle: '',
      officeDeskType: '',
      cableManagement: '',
      wardrobeType: '',
      internalLayout: '',
      doorFinish: '',
      itemName: '',
      itemDesc: '',
    });
  };

  return (
    <div className="w-full bg-[#FAF9F6] flex-1 pb-24">
      {/* 1. Customization Banner */}
      <section className="relative w-full bg-[#283C30] text-white py-16 sm:py-24 px-6 sm:px-12 overflow-hidden">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
          <img
            src="/assets/furniture-interior-bg-3.jpg"
            alt="Custom furniture workshop showcase"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#283C30] via-[#283C30]/90 to-transparent" />

        <div className="relative max-w-[1140px] mx-auto z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#A17B4E]/30 border border-[#A17B4E]/40 text-[#F5E6CC] text-[11.5px] font-semibold uppercase tracking-[0.2em] mb-4">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            Bespoke Crafted For You
          </div>
          <h1 className="font-display-serif font-bold text-[36px] sm:text-[54px] tracking-tight leading-[1.1] max-w-[800px]">
            CUSTOMIZE YOUR FURNITURE
          </h1>
          <p className="mt-3 text-[18px] sm:text-[20px] text-[#E5DFD3] font-light tracking-wide max-w-[650px]">
            Design Your Furniture, Your Way.
          </p>
          <p className="mt-2 text-[14.5px] sm:text-[15.5px] text-white/80 leading-relaxed max-w-[700px]">
            Bring your dream furniture to life. Choose your furniture category, type your custom dimensions, preferred colors, and send us your reference images.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#customization-form"
              className="h-[50px] px-8 rounded-xl bg-[#A17B4E] hover:bg-[#8E6A43] text-white text-[12.5px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors shadow-lg shadow-black/10"
            >
              Get Started <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <div id="customization-form" className="max-w-[1140px] mx-auto px-6 sm:px-10 pt-12 sm:pt-16">
        {submittedUrl ? (
          <div className="bg-white border border-[#DFD8CA] rounded-2xl p-8 sm:p-12 shadow-[0_10px_40px_rgba(40,60,48,0.08)] text-center max-w-[750px] mx-auto">
            <div className="w-16 h-16 bg-[#1B8A4B]/15 text-[#1B8A4B] rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="font-display-serif font-bold text-[#283C30] text-[26px] sm:text-[32px]">
              Customization Request Ready on WhatsApp!
            </h2>
            <p className="mt-3 text-[15px] text-[#666668] leading-relaxed max-w-[600px] mx-auto">
              Your bespoke specifications for <strong className="text-[#283C30]">{fullName}</strong> have
              been formatted with your typed dimensions, preferred colors, options, and reference image links.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto h-[50px] px-8 rounded-xl bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[13px] font-semibold uppercase tracking-[0.15em] inline-flex items-center justify-center gap-2 transition-colors shadow-md"
              >
                Open WhatsApp Chat <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto h-[50px] px-8 rounded-xl border border-[#283C30] text-[#283C30] hover:bg-[#283C30] hover:text-white text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Create Another Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-12">
            {/* 2. Furniture Categories Selection */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-[#283C30] text-white font-bold text-[12px] flex items-center justify-center">
                  1
                </span>
                <h2 className="font-display-serif font-bold text-[#283C30] text-[22px] sm:text-[25px]">
                  Select Furniture Category
                </h2>
              </div>
              <p className="text-[14px] text-[#78746C] mb-6">
                Choose the primary category you wish to customize.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FURNITURE_CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                        isSelected
                          ? 'bg-[#283C30] text-white border-[#283C30] shadow-lg shadow-[#283C30]/15'
                          : 'bg-white text-[#24241F] border-[#E5DFD3] hover:border-[#A17B4E] hover:shadow-md'
                      }`}
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 opacity-15 overflow-hidden rounded-bl-full pointer-events-none">
                        <img src={cat.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-[13px] ${
                              isSelected
                                ? 'bg-[#A17B4E] text-white'
                                : 'bg-[#F4F0E8] text-[#283C30]'
                            }`}
                          >
                            <Layers className="w-4 h-4" aria-hidden="true" />
                          </span>
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                              isSelected
                                ? 'border-white bg-white text-[#283C30]'
                                : 'border-[#DCD6CA] bg-transparent'
                            }`}
                          >
                            {isSelected && <span className="w-2.5 h-2.5 rounded-full bg-[#283C30]" />}
                          </span>
                        </div>
                        <h3 className="font-display-serif font-bold text-[17px] leading-snug">
                          {cat.name}
                        </h3>
                        <p
                          className={`mt-1 text-[12.5px] leading-relaxed ${
                            isSelected ? 'text-white/80' : 'text-[#666668]'
                          }`}
                        >
                          {cat.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Customer Information */}
            <div className="bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-9 shadow-[0_8px_30px_rgba(40,60,48,0.04)]">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-[#283C30] text-white font-bold text-[12px] flex items-center justify-center">
                  2
                </span>
                <h2 className="font-display-serif font-bold text-[#283C30] text-[22px] sm:text-[25px]">
                  Customer Information
                </h2>
              </div>
              <p className="text-[14px] text-[#78746C] mb-6">
                Enter your contact details so our showroom team can send you the quote and drawings.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="cust-fullname"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9A968E]">
                      <User className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      id="cust-fullname"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full h-[46px] pl-10 pr-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9A968E]">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      id="cust-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full h-[46px] pl-10 pr-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-whatsapp"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    WhatsApp Number
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9A968E]">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      id="cust-whatsapp"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="Same as phone (optional)"
                      className="w-full h-[46px] pl-10 pr-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9A968E]">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      id="cust-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-[46px] pl-10 pr-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cust-city"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    City / Location *
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9A968E]">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <input
                      id="cust-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Coimbatore, Chennai, Bangalore..."
                      className="w-full h-[46px] pl-10 pr-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Furniture Customization Details (Free typing for dimensions and color) */}
            <div className="bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-9 shadow-[0_8px_30px_rgba(40,60,48,0.04)]">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-[#283C30] text-white font-bold text-[12px] flex items-center justify-center">
                  3
                </span>
                <h2 className="font-display-serif font-bold text-[#283C30] text-[22px] sm:text-[25px]">
                  Customization Specs —{' '}
                  <span className="text-[#A17B4E]">
                    {FURNITURE_CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                  </span>
                </h2>
              </div>
              <p className="text-[14px] text-[#78746C] mb-6">
                Type your preferred dimensions, colors, materials, and custom requirements freely.
              </p>

              {/* Dynamic Form Fields per Category with Free Text Input for Dimensions and Colour */}
              {selectedCategory === 'sofa' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Sofa Type / Configuration *
                    </label>
                    <select
                      value={customFields.sofaType}
                      onChange={(e) => handleFieldChange('sofaType', e.target.value)}
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    >
                      <option value="">Select Sofa Type</option>
                      <option value="3+1+1 Seater Suite (Most Popular)">3+1+1 Seater Suite (Most Popular)</option>
                      <option value="L-Shaped Sectional Sofa">L-Shaped Sectional Sofa</option>
                      <option value="3-Seater Sofa">3-Seater Sofa</option>
                      <option value="2-Seater Loveseat">2-Seater Loveseat</option>
                      <option value="Single Armchair">Single Armchair</option>
                      <option value="Custom Sofa Configuration">Custom Sofa Configuration</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Dimensions (Length × Width × Height) *
                    </label>
                    <input
                      type="text"
                      value={customFields.dimensions}
                      onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                      placeholder="Type your required dimensions (e.g. 7ft length)"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Timber / Wood Type *
                    </label>
                    <select
                      value={customFields.material}
                      onChange={(e) => handleFieldChange('material', e.target.value)}
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    >
                      <option value="">Select Timber Type</option>
                      <option value="Nilambur Seasoned Teak Wood">Nilambur Seasoned Teak Wood</option>
                      <option value="Burma Teak Wood">Burma Teak Wood</option>
                      <option value="Indian Rosewood (Sheesham)">Indian Rosewood (Sheesham)</option>
                      <option value="Solid Hardwood">Solid Hardwood</option>
                      <option value="Custom Timber">Custom Timber</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Fabric / Upholstery Type
                    </label>
                    <input
                      type="text"
                      value={customFields.fabric}
                      onChange={(e) => handleFieldChange('fabric', e.target.value)}
                      placeholder="e.g. Velvet, Cotton Linen, Leatherette"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour / Polish *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type your preferred colour or wood polish"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹40,000 - ₹50,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              )}

              {selectedCategory === 'bed' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Bed Size / Dimensions *
                    </label>
                    <input
                      type="text"
                      value={customFields.bedSize}
                      onChange={(e) => handleFieldChange('bedSize', e.target.value)}
                      placeholder="Type your bed size (e.g. King 72x78 inches)"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Storage Mechanism
                    </label>
                    <input
                      type="text"
                      value={customFields.storageType}
                      onChange={(e) => handleFieldChange('storageType', e.target.value)}
                      placeholder="e.g. Hydraulic lift, box drawers, non-storage"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Headboard Style
                    </label>
                    <input
                      type="text"
                      value={customFields.headboardStyle}
                      onChange={(e) => handleFieldChange('headboardStyle', e.target.value)}
                      placeholder="e.g. Tufted upholstered, slatted, carved"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Wood Type *
                    </label>
                    <select
                      value={customFields.woodType}
                      onChange={(e) => handleFieldChange('woodType', e.target.value)}
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    >
                      <option value="">Select Wood Type</option>
                      <option value="Nilambur Seasoned Teak Wood">Nilambur Seasoned Teak Wood</option>
                      <option value="Burma Teak Wood">Burma Teak Wood</option>
                      <option value="Indian Rosewood (Sheesham)">Indian Rosewood (Sheesham)</option>
                      <option value="Solid Hardwood">Solid Hardwood</option>
                      <option value="Custom Timber">Custom Timber</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour / Polish *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type your preferred colour or wood polish"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹35,000 - ₹50,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              )}

              {selectedCategory === 'kitchen' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Kitchen Layout
                    </label>
                    <input
                      type="text"
                      value={customFields.kitchenLayout}
                      onChange={(e) => handleFieldChange('kitchenLayout', e.target.value)}
                      placeholder="e.g. L-Shaped, U-Shaped, Island"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Dimensions / Area *
                    </label>
                    <input
                      type="text"
                      value={customFields.dimensions}
                      onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                      placeholder="Type your kitchen dimensions (e.g. 10ft x 8ft)"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Cabinet Material
                    </label>
                    <input
                      type="text"
                      value={customFields.cabinetMaterial}
                      onChange={(e) => handleFieldChange('cabinetMaterial', e.target.value)}
                      placeholder="e.g. Teak Plywood, Marine Ply"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Shutter Finish
                    </label>
                    <input
                      type="text"
                      value={customFields.shutterFinish}
                      onChange={(e) => handleFieldChange('shutterFinish', e.target.value)}
                      placeholder="e.g. High Gloss Acrylic, Matte Laminate"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type preferred colour scheme"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹1,50,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              )}

              {selectedCategory === 'dining' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Seating Capacity / Type
                    </label>
                    <input
                      type="text"
                      value={customFields.diningSeating}
                      onChange={(e) => handleFieldChange('diningSeating', e.target.value)}
                      placeholder="e.g. 6-Seater, 8-Seater"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Dimensions *
                    </label>
                    <input
                      type="text"
                      value={customFields.dimensions}
                      onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                      placeholder="Type your dining table dimensions"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Table Shape
                    </label>
                    <input
                      type="text"
                      value={customFields.tableShape}
                      onChange={(e) => handleFieldChange('tableShape', e.target.value)}
                      placeholder="e.g. Rectangular, Round, Oval"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Chair Style
                    </label>
                    <input
                      type="text"
                      value={customFields.chairStyle}
                      onChange={(e) => handleFieldChange('chairStyle', e.target.value)}
                      placeholder="e.g. Upholstered cushions, spindle back"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour / Polish *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type your preferred polish/colour"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹45,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              )}

              {selectedCategory === 'office' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Desk Type
                    </label>
                    <input
                      type="text"
                      value={customFields.officeDeskType}
                      onChange={(e) => handleFieldChange('officeDeskType', e.target.value)}
                      placeholder="e.g. Executive Desk, L-Workstation"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Dimensions *
                    </label>
                    <input
                      type="text"
                      value={customFields.dimensions}
                      onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                      placeholder="Type desk dimensions (e.g. 5ft x 2.5ft)"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour / Finish *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type preferred polish or finish"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹30,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              )}

              {selectedCategory === 'wardrobe' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Wardrobe Type
                    </label>
                    <input
                      type="text"
                      value={customFields.wardrobeType}
                      onChange={(e) => handleFieldChange('wardrobeType', e.target.value)}
                      placeholder="e.g. 3-Door Sliding, Walk-in Closet"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Dimensions *
                    </label>
                    <input
                      type="text"
                      value={customFields.dimensions}
                      onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                      placeholder="Type wardrobe dimensions (e.g. 6ft W x 7ft H)"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour / Finish *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type preferred door finish or colour"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹60,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>
              )}

              {selectedCategory === 'other' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Furniture Item Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customFields.itemName}
                      onChange={(e) => handleFieldChange('itemName', e.target.value)}
                      placeholder="e.g. TV Console Unit, Pooja Mandir"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Dimensions *
                    </label>
                    <input
                      type="text"
                      value={customFields.dimensions}
                      onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                      placeholder="Type your required dimensions freely"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Preferred Colour / Polish *
                    </label>
                    <input
                      type="text"
                      value={customFields.colour}
                      onChange={(e) => handleFieldChange('colour', e.target.value)}
                      placeholder="Type your preferred color or polish"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Approximate Budget
                    </label>
                    <input
                      type="text"
                      value={customFields.budget}
                      onChange={(e) => handleFieldChange('budget', e.target.value)}
                      placeholder="e.g. ₹25,000"
                      className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-3">
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                      Item Description &amp; Details
                    </label>
                    <textarea
                      rows={3}
                      value={customFields.itemDesc}
                      onChange={(e) => handleFieldChange('itemDesc', e.target.value)}
                      placeholder="Describe wood finish, drawers, glass doors, carving details, etc."
                      className="w-full p-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30] resize-y"
                    />
                  </div>
                </div>
              )}

              {/* Additional Requirements for all categories except other */}
              {selectedCategory !== 'other' && (
                <div className="mt-5">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5">
                    Additional Requirements or Custom Notes
                  </label>
                  <textarea
                    rows={3}
                    value={customFields.additionalReqs}
                    onChange={(e) => handleFieldChange('additionalReqs', e.target.value)}
                    placeholder="Any specific wood polish shade, cushion firmness, storage requirements, or delivery timeline..."
                    className="w-full p-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] focus:outline-none focus:border-[#283C30] resize-y"
                  />
                </div>
              )}
            </div>

            {/* 5. Reference Image URL Section */}
            <div className="bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-9 shadow-[0_8px_30px_rgba(40,60,48,0.04)]">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-7 h-7 rounded-full bg-[#283C30] text-white font-bold text-[12px] flex items-center justify-center">
                  4
                </span>
                <h2 className="font-display-serif font-bold text-[#283C30] text-[22px] sm:text-[25px]">
                  Reference Furniture Image URL
                </h2>
              </div>
              <p className="text-[14px] text-[#78746C] mb-4">
                Have a reference photo from Pinterest, Instagram, Google Drive, or Google Photos? Paste
                the image link here so our artisans can match your exact design.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <input
                    type="url"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Paste your Google Drive / Google Photos / Pinterest / Image URL here."
                    className="w-full h-[46px] px-3.5 bg-white border border-[#DCD6CA] rounded-xl text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="h-[46px] px-6 rounded-xl bg-[#283C30] hover:bg-[#1E2E24] text-white text-[12px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" /> Add Link
                </button>
              </div>

              {imageUrls.length > 0 ? (
                <div className="mt-5 space-y-2.5">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#A17B4E]">
                    Added Reference Links ({imageUrls.length}):
                  </p>
                  <div className="space-y-2">
                    {imageUrls.map((url, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between gap-3 p-3 bg-[#FAF9F6] border border-[#E5DFD3] rounded-xl"
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          <ExternalLink className="w-4 h-4 text-[#A17B4E] shrink-0" aria-hidden="true" />
                          <a
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[13.5px] text-[#283C30] font-medium hover:underline truncate"
                          >
                            {url}
                          </a>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveImageUrl(index)}
                          className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                          title="Remove link"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex items-center gap-2 text-[13px] text-[#8C877D]">
                  <HelpCircle className="w-4 h-4 text-[#A17B4E] shrink-0" aria-hidden="true" />
                  <span>No reference links added yet (optional, but helps our craftsmen design better).</span>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full h-[56px] rounded-xl bg-[#283C30] hover:bg-[#1E2E24] text-white text-[13.5px] font-semibold uppercase tracking-[0.18em] transition-all shadow-xl shadow-[#283C30]/20 inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                Submit Customization Request &amp; Open WhatsApp <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <p className="mt-3 text-center text-[12.5px] text-[#78746C]">
                Clicking this will instantly format your custom request into WhatsApp for our showroom team (+91 99946 12613).
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
