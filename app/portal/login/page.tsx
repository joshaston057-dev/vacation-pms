"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function PortalLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        router.replace("/portal");
      }
    };
    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
      return;
    }

    router.replace("/portal");
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      <div className="pointer-events-none fixed -top-32 left-1/4 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl z-0" />
      <div className="pointer-events-none fixed bottom-0 right-1/4 w-96 h-96 rounded-full bg-orange-400/10 blur-3xl z-0" />

      <div className="w-full max-w-md bg-white/[0.07] backdrop-blur-xl border border-white/10 border-t-white/20 rounded-3xl p-6 sm:p-8 space-y-6 relative z-10 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
        <div className="text-center space-y-2">
          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">
            LA ESTANCIA HOST PORTAL
          </span>
          <h1 className="text-2xl font-extrabold text-white">Host Sign In</h1>
          <p className="text-xs text-neutral-300/85">
            Sign in to manage your properties, bookings, and upsell services.
          </p>
        </div>

        {errorMsg && (
          <div className="bg-red-500/15 border border-red-400/30 text-red-200 text-xs rounded-xl p-3">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[10px] font-medium text-neutral-300 mb-1">
              Host Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="host@example.com"
              className="w-full bg-neutral-950/65 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-[10px] font-medium text-neutral-300 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-neutral-950/65 border border-white/10 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-3 rounded-xl text-xs transition cursor-pointer shadow-lg shadow-amber-500/20"
          >
            {loading ? "Signing In..." : "Sign In to Portal"}
          </button>
        </form>

        <div className="text-center pt-2">
          <Link href="/" className="text-xs text-neutral-300 hover:text-amber-400 transition">
            ← Back to Public Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}