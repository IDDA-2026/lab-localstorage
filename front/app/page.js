"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Alert from "@/components/Alert";
import {
  API_URL,
  getEmailFromToken,
  getToken,
  isTokenExpired,
  removeToken,
} from "@/lib/auth";

export default function Home() {
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [email, setEmail] = useState("");
  const [profileError, setProfileError] = useState("");

  useEffect(() => {
    const token = getToken();

    if (!token) {
      router.replace("/login");
      return;
    }

    if (isTokenExpired(token)) {
      removeToken();
      router.replace("/login?expired=1");
      return;
    }

    async function loadProfile() {
      const fallbackEmail = getEmailFromToken(token);

      try {
        const response = await fetch(`${API_URL}/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();

        if (response.ok) {
          setEmail(data.email);
          setStatus("ready");
          return;
        }

        if (response.status === 401) {
          removeToken();
          router.replace("/login?expired=1");
          return;
        }

        setEmail(fallbackEmail);
        setProfileError(data.message || "Could not load your profile.");
        setStatus("ready");
      } catch {
        setEmail(fallbackEmail);
        setProfileError(
          "Could not reach the server. Showing email from your token."
        );
        setStatus("ready");
      }
    }

    loadProfile();
  }, [router]);

  function handleLogout() {
    removeToken();
    router.push("/login");
  }

  if (status === "loading") {
    return (
      <main className="flex flex-1 flex-col items-center justify-center p-8">
        <p className="text-zinc-500">Checking your session...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        You are in, my friend
      </h1>

      {email ? (
        <Alert variant="success" className="max-w-md text-center">
          Logged in as <span className="font-semibold">{email}</span>
        </Alert>
      ) : null}

      {profileError ? (
        <Alert variant="warning" className="max-w-md text-center">
          {profileError}
        </Alert>
      ) : null}

      <p className="text-zinc-500">
        This page is only visible to logged-in users.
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
