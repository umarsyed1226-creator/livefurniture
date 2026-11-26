import { useState, type FormEvent } from 'react';
import { MapPin, Clock, Phone, CheckCircle2 } from 'lucide-react';
import { buildContactEnquiryWhatsAppUrl } from './utils/whatsapp';

export default function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [details, setDetails] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildContactEnquiryWhatsAppUrl({
      fullName,
      email,
      whatsappPhone,
      details,
    });
    setSubmittedUrl(url);

    // Trigger opening WhatsApp chat via anchor element without using window.open
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setSubmittedUrl(null);
    setFullName('');
    setEmail('');
    setWhatsappPhone('');
    setDetails('');
  };

  return (
    <div className="w-full bg-[#FAF9F6] flex-1">
      {/* Top Contact Us Showroom Banner */}
      <section aria-label="Contact Us Showroom Banner" className="w-full bg-[#F4F0E8] border-b border-[#E5DFD3]">
        <div className="w-full max-w-[1920px] mx-auto aspect-[1983/793] overflow-hidden">
          <img
            src="/assets/contact-banner.jpg"
            alt="Contact Us - We are here to help you! LIVEFURNITURE handcrafted solid teakwood cot showroom"
            className="w-full h-full object-cover object-center"
          />
        </div>
      </section>

      {/* Header Section */}
      <section className="w-full pt-10 sm:pt-14 pb-8 px-6 sm:px-10">
        <div className="max-w-[780px] mx-auto text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A17B4E]">
            Hotline &amp; Showroom
          </p>
          <h1 className="mt-2 font-display-serif font-bold text-[#283C30] text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.015em]">
            Connect With Us
          </h1>
          <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-[#666668] leading-relaxed">
            Have an inquiry about catalog pricing, sizes, or custom finishes? Reach our showroom
            staff directly.
          </p>
          <div className="mt-7 w-[360px] max-w-[85%] h-[1px] bg-[#E5DFD3] mx-auto" />
        </div>
      </section>

      {/* Main Two-Column Contact Grid */}
      <section aria-label="Contact Enquiry and Showroom Details" className="pb-16 sm:pb-24 px-6 sm:px-10">
        <div className="max-w-[1140px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Column: Enquiry Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-9 shadow-[0_8px_30px_rgba(40,60,48,0.04)]">
            <h2 className="font-display-serif font-bold text-[#283C30] text-[22px] sm:text-[25px] leading-snug">
              Submit Spatial Enquiry
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#78746C] leading-relaxed">
              Enter your specifications, and we will send design catalogs and quotes directly via
              WhatsApp or email.
            </p>

            {submittedUrl ? (
              <div className="mt-6 p-6 rounded-xl bg-[#FAF9F6] border border-[#DFD8CA]">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#1B8A4B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display-serif font-bold text-[#283C30] text-[18px]">
                      Enquiry Ready on WhatsApp
                    </p>
                    <p className="mt-1 text-[13.5px] text-[#666668] leading-relaxed">
                      Your structured enquiry for <strong className="text-[#24241F]">{fullName}</strong>{' '}
                      has been formatted for our showroom team (+91 99946 12613).
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 h-[46px] rounded-xl bg-[#1B8A4B] hover:bg-[#15723D] text-white text-[12px] font-semibold uppercase tracking-[0.15em] inline-flex items-center justify-center transition-colors"
                  >
                    Open WhatsApp Chat
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="h-[46px] px-5 rounded-xl border border-[#283C30] text-[#283C30] hover:bg-[#283C30] hover:text-white text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter full name"
                      className="w-full h-[44px] px-3.5 bg-white border border-[#DCD6CA] rounded-lg text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-[44px] px-3.5 bg-white border border-[#DCD6CA] rounded-lg text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-whatsapp"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    WhatsApp Phone Number
                  </label>
                  <input
                    id="contact-whatsapp"
                    type="tel"
                    required
                    value={whatsappPhone}
                    onChange={(e) => setWhatsappPhone(e.target.value)}
                    placeholder="E.g., +91 80722 43142"
                    className="w-full h-[44px] px-3.5 bg-white border border-[#DCD6CA] rounded-lg text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-details"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C655E] mb-1.5"
                  >
                    Details on Product, Sizes, or Rooms
                  </label>
                  <textarea
                    id="contact-details"
                    rows={5}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe what you are looking for (dimensions, number of seats, wood stains, etc.)"
                    className="w-full p-3.5 bg-white border border-[#DCD6CA] rounded-lg text-[14px] text-[#24241F] placeholder:text-[#9A968E] focus:outline-none focus:border-[#283C30] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-[48px] rounded-xl bg-[#283C30] hover:bg-[#1E2E24] text-white text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
                >
                  Submit &amp; Open WhatsApp Link
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Showroom Coordinates Card */}
          <aside className="lg:col-span-5 bg-white border border-[#EAE5DC] rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(40,60,48,0.04)]">
            <h2 className="font-display-serif font-bold text-[#283C30] text-[22px] sm:text-[24px] leading-snug">
              Showroom Coordinates
            </h2>

            <div className="mt-6 space-y-6">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#F4F0E8] border border-[#E5DFD3] text-[#A17B4E] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display-serif font-bold text-[#283C30] text-[14.5px]">
                    Showroom Address
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#666668] leading-relaxed">
                    SF.No. 223, Door. No. 1B, Gayathiri Nagar,
                    <br />
                    Palakkad Main Road, Sugunapuram, BK Pudur,
                    <br />
                    Coimbatore - 641 008.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#F4F0E8] border border-[#E5DFD3] text-[#A17B4E] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display-serif font-bold text-[#283C30] text-[14.5px]">
                    Showroom Timing
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#666668] leading-relaxed">
                    Monday &ndash; Saturday: 9:30 AM &ndash; 10:00 PM
                  </p>
                  <p className="mt-0.5 text-[13px] font-medium text-[#A17B4E]">
                    Sunday: 10:00 AM &ndash; 10:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-full bg-[#F4F0E8] border border-[#E5DFD3] text-[#A17B4E] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display-serif font-bold text-[#283C30] text-[14.5px]">
                    Contact Hotline
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#666668] leading-relaxed">
                    Phones:{' '}
                    <a
                      href="tel:+919994612613"
                      className="text-[#283C30] font-medium hover:text-[#A17B4E] transition-colors"
                    >
                      +91 99946 12613
                    </a>
                    <span className="block mt-0.5">
                      <a
                        href="tel:+917094612613"
                        className="text-[#283C30] font-medium hover:text-[#A17B4E] transition-colors"
                      >
                        +91 70946 12613
                      </a>{' '}
                      &bull;{' '}
                      <a
                        href="tel:+919344612613"
                        className="text-[#283C30] font-medium hover:text-[#A17B4E] transition-colors"
                      >
                        +91 93446 12613
                      </a>
                    </span>
                    <span className="block mt-1">
                      <a
                        href="mailto:livefurnitureandhomeappliances@gmail.com"
                        className="text-[#283C30] font-medium hover:text-[#A17B4E] transition-colors text-[12.5px]"
                      >
                        livefurnitureandhomeappliances@gmail.com
                      </a>
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="https://maps.google.com/?q=SF.No.+223+Door+No+1B+Gayathiri+Nagar+Palakkad+Main+Road+Sugunapuram+BK+Pudur+Coimbatore+641008"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[46px] rounded-xl bg-[#283C30] hover:bg-[#1E2E24] text-white text-[12px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#283C30]"
              >
                Get Directions
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
