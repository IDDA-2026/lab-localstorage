"use client";

import { useRouter } from "next/navigation";
import { useEffect, useReducer } from "react";

const TOKEN_KEY = "authToken";

function getTokenPayload(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(
      base64.length + ((4 - (base64.length % 4)) % 4),
      "=",
    );

    return JSON.parse(window.atob(padded));
  } catch {
    return null;
  }
}

export default function Home() {
  const router = useRouter();
  const [authState, setAuthState] = useReducer((state, action) => {
    if (action.type === "signed-in") {
      return { email: action.email, isCheckingToken: false };
    }

    return state;
  }, {
    email: "",
    isCheckingToken: true,
  });

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      router.replace("/login");
      return;
    }

    const payload = getTokenPayload(token);
    const isExpired = payload?.exp && payload.exp * 1000 <= Date.now();

    if (!payload || isExpired) {
      localStorage.removeItem(TOKEN_KEY);
      router.replace("/login");
      return;
    }

    setAuthState({ type: "signed-in", email: payload.email });
  }, [router]);

  function handleLogout() {
    localStorage.removeItem(TOKEN_KEY);
    router.push("/login");
  }

  if (authState.isCheckingToken) {
    return (
      <main className="flex flex-1 items-center justify-center p-8">
        <p className="text-zinc-500">Checking your login...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        You are in, {authState.email}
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
