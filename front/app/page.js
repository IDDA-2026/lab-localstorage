"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const parts = token.split(".");
      if (parts.length !== 3) throw new Error("Invalid JWT format");
      
      const base64Url = parts[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        window.atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      
      const decoded = JSON.parse(jsonPayload);
      setUser(decoded);
      setLoading(false);
    } catch (err) {
      console.error("Authentication error:", err);
      localStorage.removeItem("token");
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center p-8 bg-zinc-50 dark:bg-[#0a0a0a] min-h-screen">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-zinc-300 dark:border-zinc-800 border-t-zinc-900 dark:border-t-zinc-100 rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Verifying session...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 bg-zinc-50 dark:bg-[#0a0a0a] min-h-screen">
      <div className="w-full max-w-lg p-8 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-950/40 backdrop-blur-md shadow-xl text-center transition-all">
        <div className="mx-auto w-16 h-16 mb-6 rounded-full bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
          <svg className="w-8 h-8 text-zinc-600 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>

        <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
          You are in, my friend
        </h1>
        
        <p className="mb-6 text-zinc-500 dark:text-zinc-400">
          This is a protected dashboard area that is only accessible to logged in users.
        </p>

        <div className="mb-8 p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-100 dark:border-zinc-800/50 text-left">
          <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Authenticated Account</div>
          <div className="text-base font-semibold text-zinc-800 dark:text-zinc-200 break-all flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            {user?.email}
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg bg-red-600 hover:bg-red-700 active:scale-[0.98] px-6 py-2.5 font-semibold text-white transition-all shadow-md shadow-red-500/10"
        >
          Log out
        </button>
      </div>
    </main>
  );
}

