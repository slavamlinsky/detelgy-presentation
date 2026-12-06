import type { Metadata } from 'next';
import '@/app/globals.css';
import { metadataBase, sharingMetadata } from '@/lib/sharing-metadata';
export const metadata: Metadata = {
  metadataBase,
  ...sharingMetadata({ title: 'Detelgy Vision', description: 'A professional growth ecosystem for polygraph examiners.', locale: 'en', route: 'vision' }),
  applicationName: 'Detelgy',
  robots: { index: false, follow: false },
  icons: { icon: '/assets/favicon.svg' },
};
export function DocumentLayout({children,locale}:{children:React.ReactNode;locale:string}) {
  return <html lang={locale}><body>{children}</body></html>;
}
