"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

const TOKEN_KEY = "authToken";

function getEmailFromToken(token) {
  try {
    const payload = token.split(".")[1];
    const normalizedPayload = payload.replace(/-/g, "+").replace(/_/g, "/");
    const paddedPayload = normalizedPayload.padEnd(
      normalizedPayload.length + ((4 - (normalizedPayload.length % 4)) % 4),
      "=",
    );
    const decodedPayload = atob(paddedPayload);
    const parsedPayload = JSON.parse(decodedPayload);

    return parsedPayload.email;
  } catch {
    return null;
  }
}

function subscribeToTokenChanges(onStoreChange) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("auth-token-change", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("auth-token-change", onStoreChange);
  };
}

function getTokenSnapshot() {
  return localStorage.getItem(TOKEN_KEY);
}

function getServerTokenSnapshot() {
  return null;
}

export default function Home() {
  const router = useRouter();
  const token = useSyncExternalStore(
    subscribeToTokenChanges,
    getTokenSnapshot,
    getServerTokenSnapshot,
  );
  const email = token ? getEmailFromToken(token) || "friend" : "";

  useEffect(() => {
    if (!token) {
      router.replace("/login");
    }
  }, [router, token]);

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY);
    window.dispatchEvent(new Event("auth-token-change"));
    router.replace("/login");
  }

  if (!token) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center p-8">
        <p className="text-zinc-500">Checking your session...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        You are in, {email}
      </h1>

      <p className="text-zinc-500">
        This page should only be visible to logged in users.
      </p>

      <button
        type="button"
        onClick={handleLogout}
        className="rounded-full bg-black px-6 py-2 font-medium text-white transition-colors hover:bg-zinc-700"
      >
        Log out
      </button>
    </main>
  );
}
