import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = { title: 'An Mộc Interior | Timeless spaces', description: 'Nội thất đương đại được tạo tác với sự tinh tế.', openGraph: { title: 'An Mộc Interior' } };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="vi"><body>{children}</body></html>; }
