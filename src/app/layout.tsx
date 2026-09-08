import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import LiveIntelDrawer from '@/components/LiveIntelDrawer';
import { PersonaProvider } from '@/context/PersonaContext';

export const metadata: Metadata = {
  title: 'Operation ShadowLink | NCRB Intelligence Workbench',
  description: 'AI-Powered Criminal Network Analysis System — SIH26189',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-zinc-950 text-slate-200 antialiased min-h-screen flex flex-col font-sans overflow-x-hidden w-full max-w-[100vw]">
        <PersonaProvider>
          <Navbar />
          <main className="flex-1 flex flex-col w-full overflow-x-hidden">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
          <LiveIntelDrawer />
        </PersonaProvider>
      </body>
    </html>
  );
}
