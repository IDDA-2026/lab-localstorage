"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(false);

    if (!email || !password) {
      setError("Zəhmət olmasa bütün xanaları doldurun.");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5005/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Uğurlu qeydiyyatdan sonra istifadəçini mesajla birgə login səhifəsinə göndəririk
        router.push(`/login?message=${encodeURIComponent(data.message || "Account created, now log in.")}`);
      } else {
        // Serverdən gələn xəta mesajını (məsələn, 409) ekranda göstəririk
        setError(data.message || "Qeydiyyat zamanı xəta baş verdi.");
      }
    } catch (err) {
      setError("Serverlə əlaqə saxlanıla bilmədi. Backend-in işlədiyindən əmin olun.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight">Sign up</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-lg border border-zinc-300 px-4 py-2 outline-none focus:border-black text-black"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-lg border border-zinc-300 px-4 py-2 outline-none focus:border-black text-black"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-black px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700 disabled:bg-zinc-400"
          >
            {loading ? "Creating..." : "Create account"}
          </button>
        </form>

        {/* Serverdən gələn xəta mesajı burada göstərilir */}
        {error && (
          <div className="mt-4 rounded-lg bg-red-100 p-3 text-sm text-red-600 font-medium">
            {error}
          </div>
        )}

        <p className="mt-6 text-sm text-zinc-500">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-black underline">
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}