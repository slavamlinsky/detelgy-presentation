import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Studio } from '@/components/studio';
import { localeDefinitions } from '@/lib/locales.mjs';
import { getValueProposition } from '@/lib/value-proposition';
import { sharingMetadata } from '@/lib/sharing-metadata';

type PageProps = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return localeDefinitions.filter(locale => locale.enabled).map(({ code }) => ({ locale: code }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const deck = getValueProposition(locale);
  if (!deck) notFound();

  const draftDescriptions: Record<string, string> = {
    es: 'Detelgy conecta a profesionales de la poligrafía y clientes, ayudando a los especialistas a desarrollar su práctica y a los clientes a elegir con confianza.',
    uk: 'Detelgy об’єднує поліграфологів і замовників, допомагаючи фахівцям розвивати практику, а клієнтам — упевнено обирати.',
  };
  return sharingMetadata({
    title: `Detelgy — ${deck.title}`,
    description: draftDescriptions[locale] ?? deck.description,
    locale,
    route: 'value-proposition',
  });
}

export default async function ValueProposition({ params }: PageProps) {
  const deck = getValueProposition((await params).locale);
  if (!deck) notFound();
  return <Studio deck={deck} />;
}
