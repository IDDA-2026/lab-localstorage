'use client';
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload && payload.email) {
          setEmail(payload.email);
        }
      } catch (e) {
        console.error("Failed to parse token", e);
      }
      setLoading(false);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) {
    return (
      <main className="flex flex-1 items-center justify-center p-8">
        <p className="text-zinc-500">Loading...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">You are in, my friend</h1>

      {email && <p className="text-lg font-medium text-white">Welcome, {email}!</p>}

      <p className="text-zinc-500">
        This page should only be visible to logged in users.
      </p>

      <button
        type="button"
        onClick={handleLogout}
        className="rounded-full bg-foreground px-6 py-2 font-medium text-background transition-colors hover:opacity-90"
      >
        Log out
      </button>
    </main>
  );
}
