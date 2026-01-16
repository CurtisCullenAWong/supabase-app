import { Suspense } from "react";
import { ProtectedNav } from "@/components/protected-nav";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen flex flex-col">
      <Suspense fallback={
        <nav className="w-full border-b border-border">
          <div className="container mx-auto flex justify-between items-center h-16 px-4">
            <div className="h-6 w-24 animate-pulse rounded bg-muted" />
            <div className="flex items-center gap-4">
              <div className="h-4 w-32 animate-pulse rounded bg-muted" />
              <div className="h-9 w-20 animate-pulse rounded bg-muted" />
              <div className="h-9 w-9 animate-pulse rounded bg-muted" />
            </div>
          </div>
        </nav>
      }>
        <ProtectedNav />
      </Suspense>
      <div className="flex-1 container mx-auto px-4 py-8">
        {children}
      </div>
    </main>
  );
}
