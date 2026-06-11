import type {Metadata} from 'next';
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/auth-provider';
import { ErrorBoundary } from '@/components/error-boundary';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'NovaStream TV | El Futuro de la Televisión',
  description: 'Disfruta de tus canales favoritos con una interfaz futurista y programación en tiempo real.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}>
      <body suppressHydrationWarning className="font-sans antialiased">
        <ErrorBoundary>
          <AuthProvider>
            <div className="scanline" />
            <div className="grid-overlay fixed inset-0 pointer-events-none opacity-20" />
            {children}
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
