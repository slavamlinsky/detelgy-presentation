import { notFound } from 'next/navigation';
import { getDeck } from '@/lib/decks';
import { Studio } from '@/components/studio';
import { sharingMetadata } from '@/lib/sharing-metadata';
export async function generateMetadata({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;
 const deck=getDeck(locale);
 if(!deck)notFound();
 return sharingMetadata({title:deck.title,description:deck.description,locale,route:'vision'});
}
export default async function Vision({params}:{params:Promise<{locale:string}>}) {
 const {locale}=await params;
 const deck=getDeck(locale);
 if(!deck)notFound();
 const viewerDeck={...deck,slides:deck.slides.map(slide=>({...slide,note:'',sources:[]}))};
 return <Studio deck={viewerDeck}/>;
}
