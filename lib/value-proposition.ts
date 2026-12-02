import 'server-only';
import english from '@/content/value-proposition/en.json';
import russian from '@/content/value-proposition/ru.json';
import spanish from '@/content/value-proposition/es.json';
import ukrainian from '@/content/value-proposition/uk.json';
import { getDeck } from './decks';
import type { Deck, Locale } from './presentation';

const fallbackLocale = 'ru';
const content: Partial<Record<Locale, typeof russian>> = { en: english, ru: russian };

const draftContent: Partial<Record<Locale, Pick<typeof russian, 'title' | 'slides'>>> = {
  es: spanish,
  uk: ukrainian,
};

const draftLabels = {
  es: {
    title: spanish.title,
    slideFallback: 'Esta diapositiva se muestra en ruso mientras se prepara su traducción.',
  },
  uk: {
    title: ukrainian.title,
    slideFallback: 'Цей слайд поки відображається російською — переклад ще готується.',
  },
};

export function getValueProposition(locale: string): Deck | undefined {
  const viewer = getDeck(locale);
  if (!viewer) return undefined;

  const translation = content[locale as Locale];
  const source = translation ?? russian;
  const draft = translation ? undefined : draftLabels[locale as keyof typeof draftLabels];
  const fallbackSlideIds: string[] = [];
  const slides = source.slides.map(sourceSlide => {
    const localizedSlide = draft
      ? draftContent[locale as Locale]?.slides.find(slide => slide.id === sourceSlide.id)
      : undefined;
    if (draft && !localizedSlide) fallbackSlideIds.push(sourceSlide.id);
    const slide = localizedSlide ?? sourceSlide;
    return { ...slide, footer: slide.footer ?? '', eyebrow: '', note: '', sources: [] };
  });

  return {
    route: 'value-proposition',
    locale,
    title: draft?.title ?? source.title,
    viewerTitle: draft?.title ?? source.title,
    description: source.description,
    revision: source.revision,
    ui: { ...viewer.ui, slideFallback: draft?.slideFallback ?? viewer.ui.slideFallback },
    translationStatus: translation ? 'released' : 'draft',
    fallbackLocale,
    fallbackSlideIds,
    translatedSlideCount: slides.length - fallbackSlideIds.length,
    downloadHref: translation ? `/downloads/detelgy-value-proposition-${locale}.pdf` : undefined,
    slides,
  };
}
