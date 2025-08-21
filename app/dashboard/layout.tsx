// src/app/dashboard/layout.tsx
import { AppSidebar } from '@/components/app-sidebar';
import {ClerkProvider} from '@clerk/nextjs'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <ClerkProvider>
      <AppSidebar />
      <main className="flex-1 p-8">
        {children}
      </main>
      </ClerkProvider>
    </div>
  );
}