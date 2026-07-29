export const EXTERNAL_LINKS = {
  bookHotmart:
    'https://antoniovinhas.hotmart.host/guia-astrologico-2026-o-ano-da-conquista-5392fefa-0a2d-4d5b-823c-ca5b05d47017',
  bookAmazon: 'https://a.co/d/0h7KvSSZ',
  bioSite: 'https://bio.site/astrologo.joseantonio',
  instagram: 'https://www.instagram.com/astrologojoseantonio',
  tiktok: 'https://www.tiktok.com/@astrologojoseantonio',
  facebook: 'https://www.facebook.com/share/1CyLx6i4vx/',
  youtube: 'https://www.youtube.com/@astrologojoseantonio',
  // whatsapp: 'https://wa.me/message/GCA4IAN43PJIF1',
  whatsapp: 'https://wa.me/5561991941326',
} as const;

export function extractInstagramShortcode(url: string): string | null {
  if (!url) return null;
  const match = url.match(/instagram\.com\/(?:reel|p|tv)\/([^/?#]+)/i);
  return match?.[1] ?? null;
}

export function extractGoogleDriveFileId(url: string): string | null {
  if (!url) return null;
  const match = url.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  return match?.[1] ?? null;
}

export const FEATURED_REELS: { shortcode: string; caption: string }[] = [
  {
    shortcode: 'DSYXQLBlA7V',
    caption: '',
  },
  {
    shortcode: 'DWUwHEYAG9N',
    caption: '',
  },
  {
    shortcode: 'DTRA1xTipMC',
    caption: '',
  },
];

export const BOOK_REELS: { shortcode: string; caption: string }[] = [
  { shortcode: 'Da1JIF8EhVM', caption: '' },
  { shortcode: 'Da7xN-cgPYM', caption: '' },
  { shortcode: 'DbBZD3pCF2P', caption: '' },
  { shortcode: 'DbEAMyBDHRz', caption: '' },
  { shortcode: 'DbMUUa6AONI', caption: '' },
  { shortcode: 'DbUFRkGvvuV', caption: '' },
];
