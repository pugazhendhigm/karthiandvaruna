import type { Metadata } from 'next';
import { Allura, Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

const display = Cormorant_Garamond({ subsets: ['latin'], variable: '--font-display', weight: ['400','500','600'] });
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans', weight: ['400','500','600'] });
const badge = Allura({ subsets: ['latin'], variable: '--font-badge', weight: ['400'] });

export const metadata: Metadata = {
  title: 'Karthi & Varuna — Together, Always',
  description: 'Please join us for the wedding reception of Karthi and Varuna on 13 February 2027 at Annalakshmi, Chetpet.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${display.variable} ${sans.variable} ${badge.variable}`}>{children}</body></html>;
}
