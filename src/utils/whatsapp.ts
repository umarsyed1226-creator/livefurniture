import type { SofaProduct, ProductCategory } from '../data/sofaProducts';

export const WHATSAPP_BUSINESS_NUMBER = '919994612613';

function getOrigin(): string {
  return typeof window !== 'undefined' ? window.location.origin : '';
}

function resolveAssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const origin = getOrigin();
  return origin ? `${origin}${path.startsWith('/') ? path : `/${path}`}` : path;
}

function resolveProductPageUrl(productId: string): string {
  const origin = getOrigin();
  return origin ? `${origin}/#product/${productId}` : `#product/${productId}`;
}

export function buildCatalogWhatsAppEnquireUrl(
  item: SofaProduct,
  categoryOverride?: ProductCategory,
  quantity = 1
): string {
  const categoryLabel = item.productCategory ?? categoryOverride ?? 'Sofa';
  const productLink = resolveProductPageUrl(item.id);
  const imageLink = resolveAssetUrl(item.image);
  const currency = item.currencySymbol ?? '$';
  const totalEstimate = item.price !== undefined ? item.price * quantity : undefined;
  const measurements =
    item.dimensions ??
    (categoryLabel === 'Bed' ? 'King: 75" × 72" | Queen: 75" × 60"' : undefined);

  const lines = [
    `*LIVEFURNITURE — ${categoryLabel} Enquiry*`,
    '────────────────────────',
    `*Product:* ${item.name}`,
    `*Category:* ${categoryLabel}`,
    `*Model Code:* ${item.modelNumber ? `${item.modelNumber} (${item.id.toUpperCase()})` : item.id.toUpperCase()}`,
    `*Style:* ${item.style}`,
    `*Timber:* ${item.timber}`,
    `*Configuration:* ${item.configuration}`,
    ...(measurements ? [`*Measurements:* ${measurements}`] : []),
    ...(item.cushioning ? [`*Cushioning:* ${item.cushioning}`] : []),
    ...(item.warranty ? [`*Warranty:* ${item.warranty}`] : []),
    ...(item.colorOptions ? [`*Colours:* ${item.colorOptions}`] : []),
    ...(item.mrp ? [`*MRP:* ${currency}${item.mrp.toLocaleString()}`] : []),
    ...(item.price !== undefined
      ? [
          `*${item.priceLabel ?? 'Unit Price'}:* ${currency}${item.price.toLocaleString()}`,
          ...(quantity > 1 && totalEstimate !== undefined
            ? [`*Quantity:* ${quantity} (Est. Total: ${currency}${totalEstimate.toLocaleString()})`]
            : [`*Quantity:* 1`]),
        ]
      : [
          `*Pricing:* ${item.priceLabel ?? 'Wholesale & Retail'} — Price on Enquiry`,
          `*Quantity:* ${quantity}`,
        ]),
    `*Specifications:* ${item.material}`,
    '────────────────────────',
    `*Product Link:* ${productLink}`,
    `*Reference Photo:* ${imageLink}`,
    '',
    'Please share customization options, wholesale/retail pricing, and delivery availability.',
  ];

  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCatalogWhatsAppShareUrl(
  item: SofaProduct,
  categoryOverride?: ProductCategory
): string {
  const categoryLabel = item.productCategory ?? categoryOverride ?? 'Sofa';
  const productLink = resolveProductPageUrl(item.id);
  const imageLink = resolveAssetUrl(item.image);
  const currency = item.currencySymbol ?? '$';
  const measurements =
    item.dimensions ??
    (categoryLabel === 'Bed' ? 'King: 75" × 72" | Queen: 75" × 60"' : undefined);

  const lines = [
    `*LIVEFURNITURE — Solid Teakwood Collection*`,
    '────────────────────────',
    `*${item.name}*`,
    `• *Category:* ${categoryLabel} (${item.style})`,
    `• *Model Code:* ${item.modelNumber ? `${item.modelNumber} (${item.id.toUpperCase()})` : item.id.toUpperCase()}`,
    `• *Timber:* ${item.timber}`,
    `• *Configuration:* ${item.configuration}`,
    ...(measurements ? [`• *Measurements:* ${measurements}`] : []),
    ...(item.cushioning ? [`• *Cushioning:* ${item.cushioning}`] : []),
    ...(item.warranty ? [`• *Warranty:* ${item.warranty}`] : []),
    ...(item.colorOptions ? [`• *Colours:* ${item.colorOptions}`] : []),
    ...(item.mrp ? [`• *MRP:* ${currency}${item.mrp.toLocaleString()}`] : []),
    ...(item.price !== undefined
      ? [`• *${item.mrp ? 'Offer Price' : 'Price'}:* ${currency}${item.price.toLocaleString()}`]
      : [`• *Pricing:* ${item.priceLabel ?? 'Wholesale & Retail'} — Price on Enquiry`]),
    `• *Details:* ${item.material}`,
    '────────────────────────',
    `*View Full Details:* ${productLink}`,
    `*Reference Photo:* ${imageLink}`,
    `*Wholesale & Retail Enquiry:* https://wa.me/${WHATSAPP_BUSINESS_NUMBER}`,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface SimpleWhatsAppProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  mrp?: number;
  currencySymbol?: string;
  material: string;
  timber?: string;
  dimensions?: string;
  image?: string;
}

export function buildSimpleWhatsAppEnquireUrl(item: SimpleWhatsAppProduct): string {
  const imageLink = item.image ? resolveAssetUrl(item.image) : '';
  const currency = item.currencySymbol ?? '$';
  const measurements =
    item.dimensions ??
    (item.category === 'Bed' || item.category === 'Beds'
      ? 'King: 75" × 72" | Queen: 75" × 60"'
      : undefined);

  const lines = [
    `*LIVEFURNITURE — Product Enquiry*`,
    '────────────────────────',
    `*Product:* ${item.name}`,
    `*Category:* ${item.category}`,
    ...(item.timber ? [`*Timber:* ${item.timber}`] : []),
    ...(measurements ? [`*Measurements:* ${measurements}`] : []),
    ...(item.mrp ? [`*MRP:* ${currency}${item.mrp.toLocaleString()}`] : []),
    `*${item.mrp ? 'Offer Price' : 'Price'}:* ${currency}${item.price.toLocaleString()}`,
    `*Details:* ${item.material}`,
    ...(imageLink ? ['────────────────────────', `*Reference Photo:* ${imageLink}`] : []),
    '',
    'Please share customization options, wholesale/retail pricing, and delivery availability.',
  ];

  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildSimpleWhatsAppShareUrl(item: SimpleWhatsAppProduct): string {
  const imageLink = item.image ? resolveAssetUrl(item.image) : '';
  const origin = getOrigin();
  const currency = item.currencySymbol ?? '$';
  const measurements =
    item.dimensions ??
    (item.category === 'Bed' || item.category === 'Beds'
      ? 'King: 75" × 72" | Queen: 75" × 60"'
      : undefined);

  const lines = [
    `*LIVEFURNITURE — Handcrafted Furniture*`,
    '────────────────────────',
    `*${item.name}*`,
    `• *Category:* ${item.category}`,
    ...(item.timber ? [`• *Timber:* ${item.timber}`] : []),
    ...(measurements ? [`• *Measurements:* ${measurements}`] : []),
    ...(item.mrp ? [`• *MRP:* ${currency}${item.mrp.toLocaleString()}`] : []),
    `• *${item.mrp ? 'Offer Price' : 'Price'}:* ${currency}${item.price.toLocaleString()}`,
    `• *Details:* ${item.material}`,
    ...(imageLink ? [`• *Photo:* ${imageLink}`] : []),
    ...(origin ? [`• *Website:* ${origin}`] : []),
    `*Wholesale & Retail Enquiry:* https://wa.me/${WHATSAPP_BUSINESS_NUMBER}`,
  ];

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface ContactEnquiryInput {
  fullName: string;
  email: string;
  whatsappPhone: string;
  details: string;
}

export function buildContactEnquiryWhatsAppUrl(input: ContactEnquiryInput): string {
  const lines = [
    `*LIVEFURNITURE — Showroom Enquiry*`,
    '────────────────────────',
    `*Full Name:* ${input.fullName.trim()}`,
    `*Email Address:* ${input.email.trim()}`,
    `*WhatsApp Phone:* ${input.whatsappPhone.trim()}`,
    '────────────────────────',
    `*Product / Size / Room Details:*`,
    input.details.trim(),
  ];

  return `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

