"use client"; 

import { useState } from "react"; 
import { useRouter } from "next/navigation"; 
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError(""); 

    try {
      const response = await fetch("http://localhost:5005/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.status === 201) {
        router.push("/login?message=Account created. You can log in now.");
      } else if (response.status === 409) {
        setError(data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Cannot connect to the server.");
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
            required
            className="rounded-lg border border-zinc-300 px-4 py-2 outline-none focus:border-black text-black"
          />
          <input
            type="password"
            placeholder="Password"
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required
            className="rounded-lg border border-zinc-300 px-4 py-2 outline-none focus:border-black text-black"
          />
          <button
            type="submit"
            className="rounded-lg bg-black px-4 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Create account
          </button>
        </form>

        {error && (
          <p className="mt-4 text-sm text-red-500 font-medium bg-red-50 p-2 rounded border border-red-200">
            {error}
          </p>
        )}

        <div className="mt-6 text-sm text-zinc-400 relative z-50 block w-full text-center">
          Already have an account?{" "}
          <Link 
            href="/login" 
            className="font-semibold text-emerald-500 hover:text-emerald-400 underline cursor-pointer pointer-events-auto inline-block p-1"
          >
            Log in
          </Link>
        </div>
      </div>
    </main>
  );
}