import type { Metadata } from 'next';

export const metadataBase = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vision.detelgy.com');

export function sharingMetadata({ title, description, locale, route }: {
  title: string;
  description: string;
  locale: string;
  route: 'vision' | 'value-proposition';
}): Metadata {
  const url = `/${locale}/${route}`;
  const image = {
    url: '/assets/detelgy-og-image.png',
    width: 1200,
    height: 630,
    alt: 'Detelgy logo',
    type: 'image/png',
  };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Detelgy',
      title,
      description,
      url,
      locale: { en: 'en_US', es: 'es_ES', uk: 'uk_UA', ru: 'ru_RU' }[locale],
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
