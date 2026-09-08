import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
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
    <html lang="en" className="dark">
      <body className="bg-zinc-950 text-slate-200 antialiased h-screen flex flex-col overflow-hidden font-sans">
        <PersonaProvider>
          <Navbar />
          <main className="flex-1 min-h-0 overflow-hidden">
            {children}
          </main>
        </PersonaProvider>
      </body>
    </html>
  );
}
