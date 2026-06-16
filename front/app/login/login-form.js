"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const TOKEN_KEY = "authToken";

export default function LoginForm({ accountCreated }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(
    accountCreated ? "Account created. You can log in now." : "",
  );
  const [isSuccessMessage, setIsSuccessMessage] = useState(accountCreated);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setIsSuccessMessage(false);
    setIsSubmitting(true);
    localStorage.removeItem(TOKEN_KEY);

    try {
      const response = await fetch("http://localhost:5005/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Unable to log in.");
        return;
      }

      localStorage.setItem(TOKEN_KEY, data.token);
      router.push("/");
    } catch {
      setMessage("Unable to reach the auth API. Is the backend running?");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8">
      <div className="w-full max-w-sm">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight">Log in</h1>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            className="rounded-lg border border-zinc-300 px-4 py-2 outline-none focus:border-black"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            className="rounded-lg border border-zinc-300 px-4 py-2 outline-none focus:border-black"
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-black px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
          >
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
        </form>

        {message ? (
          <p
            className={`mt-4 rounded-lg border px-4 py-2 text-sm ${
              isSuccessMessage
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {message}
          </p>
        ) : null}

        <p className="mt-6 text-sm text-zinc-500">
          No account yet?{" "}
          <Link
            href="/signup"
            className="font-medium text-black underline dark:text-white"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
