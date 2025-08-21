// app/layout.tsx
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';

import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppSidebar } from '@/components/app-sidebar';
import { ClerkProvider, SignedIn, UserButton } from '@clerk/nextjs';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Pictoria AI',
  description: 'AI-powered image generation',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
    <html lang="en">
      {/* The body tag should not have any overflow classes */}
      <body className={inter.className}>
      <SidebarProvider>
            <SignedIn>
              <UserButton />
            </SignedIn>
      <main>
        {children}
      </main>
    </SidebarProvider>
      </body>
    </html>
    </ClerkProvider>
  );
}