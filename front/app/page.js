"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore } from "react";

function subscribeToTokenChanges(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener("auth-token-changed", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("auth-token-changed", callback);
  };
}

function getTokenSnapshot() {
  return localStorage.getItem("token");
}

function getServerTokenSnapshot() {
  return undefined;
}

function removeStoredToken() {
  localStorage.removeItem("token");
  window.dispatchEvent(new Event("auth-token-changed"));
}

function decodeJwtPayload(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const json = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((character) => `%${`00${character.charCodeAt(0).toString(16)}`.slice(-2)}`)
        .join("")
    );

    return JSON.parse(json);
  } catch {
    return null;
  }
}

export default function Home() {
  const router = useRouter();
  const token = useSyncExternalStore(
    subscribeToTokenChanges,
    getTokenSnapshot,
    getServerTokenSnapshot
  );
  const payload = useMemo(() => (token ? decodeJwtPayload(token) : null), [token]);
  const hasInvalidToken = Boolean(token && !payload);
  const shouldRedirect = token === null || hasInvalidToken;

  useEffect(() => {
    if (token && payload?.exp && Date.now() >= payload.exp * 1000) {
      removeStoredToken();
      router.replace("/login");
      return;
    }

    if (shouldRedirect) {
      if (token) {
        removeStoredToken();
      }

      router.replace("/login");
    }
  }, [payload, router, shouldRedirect, token]);

  function handleLogout() {
    removeStoredToken();
    router.push("/login");
  }

  if (token === undefined || shouldRedirect) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Checking your login...</h1>
        <p className="text-zinc-500">Please log in if you are redirected.</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">
        You are in, {payload?.email || "friend"}
      </h1>

      <p className="max-w-md text-zinc-500">
        This page is protected because the browser found your saved token in localStorage.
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
