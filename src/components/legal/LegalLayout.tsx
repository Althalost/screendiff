import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

interface LegalLayoutProps {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function LegalLayout({
  title,
  lastUpdated,
  children,
}: LegalLayoutProps) {
  return (
    <div className="min-h-screen bg-[#0c0c0e] text-zinc-100 font-sans flex flex-col justify-between">
      <Navbar />

      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-12">
        <div className="mb-8 border-b border-neutral-900 pb-4">
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100">
            {title}
          </h1>
          <p className="text-xs font-mono text-neutral-500 mt-2">
            Last updated: {lastUpdated}
          </p>
        </div>

        <div className="flex flex-col gap-8 text-sm leading-relaxed text-neutral-300">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
