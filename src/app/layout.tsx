import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bala Sai Krishna — Python Backend Developer',
  description:
    'Python Backend Developer with 1+ year of experience building RESTful APIs and backend applications using Python, FastAPI, MySQL, SQLAlchemy, JWT, RBAC, and AWS S3.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F6EAF2',
};

const PRE_PAINT_GUARD = `(function(){if('scrollRestoration' in history){history.scrollRestoration='manual';}window.scrollTo(0,0);var d=document.documentElement;if(!('animate' in Element.prototype))return;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;}catch(e){}d.setAttribute('data-anim','pending');window.__entryGuard=setTimeout(function(){d.removeAttribute('data-anim');},4000);})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Questrial&display=block"
        />
        <script dangerouslySetInnerHTML={{ __html: PRE_PAINT_GUARD }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
