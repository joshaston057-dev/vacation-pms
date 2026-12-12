"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/portal");
  }, [router]);

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl px-6 py-5 text-center space-y-2 shadow-xl">
        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
          LA ESTANCIA
        </span>
        <p className="text-xs text-neutral-300">Redirecting to the Host Portal...</p>
      </div>
    </div>
  );
}