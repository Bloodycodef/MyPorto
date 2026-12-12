import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'Wahyu Saputra — Product Designer & Frontend Developer', description: 'Portfolio of Wahyu Saputra.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
