// front/app/page.js (Home)
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";


function decodeJWT(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export default function Home() {
  const router = useRouter();
  const [userEmail, setUserEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
   
    const token = localStorage.getItem("auth_token");

    if (!token) {
     
      router.push("/login");
      return;
    }

    const payload = decodeJWT(token);
    if (payload && payload.email) {
      setUserEmail(payload.email);
    } else {
      // Invalid token → clear it and redirect
      localStorage.removeItem("auth_token");
      router.push("/login");
    }

    setIsLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    router.push("/login");
  };

  
  if (isLoading) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center p-8">
        <p className="text-zinc-500">Checking authentication...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">You are in, my friend</h1>

      {userEmail && (
        <p className="text-lg text-zinc-700">
          Logged in as <span className="font-medium">{userEmail}</span>
        </p>
      )}

      <p className="text-zinc-500">
        This page should only be visible to logged in users.
      </p>

      <button
        onClick={handleLogout}
        type="button"
        className="rounded-full bg-black px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
      >
        Log out
      </button>
    </main>
  );
}