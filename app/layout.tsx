import type { Metadata } from 'next';
import './global.css';

export const metadata: Metadata = {
  title: 'Suyash Mishra',
  description:
    "I'm Suyash — a Full-stack developer who turns complicated technology into things you can feel, use, and remember.",
  icons: {
    icon: '/pf.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
