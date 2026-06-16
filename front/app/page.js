"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import { useAuth } from "../context/AuthContext";
import { getProfile } from "../lib/auth-api";

export default function Home() {
  const router = useRouter();
  const { user, token, loading, logout, sessionExpired } = useAuth();
  const [profileEmail, setProfileEmail] = useState("");
  const [profileError, setProfileError] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace(sessionExpired ? "/login?expired=true" : "/login");
    }
  }, [loading, user, router, sessionExpired]);

  useEffect(() => {
    if (!token) {
      return;
    }

    let cancelled = false;

    async function loadProfile() {
      try {
        const profile = await getProfile(token);

        if (!cancelled) {
          setProfileEmail(profile.email);
          setProfileError("");
        }
      } catch (err) {
        if (cancelled) {
          return;
        }

        if (err.status === 401) {
          logout();
          router.replace("/login?expired=true");
          return;
        }

        setProfileError(err.message || "Could not load your profile.");
      }
    }

    loadProfile();

    return () => {
      cancelled = true;
    };
  }, [token, logout, router]);

  function handleLogout() {
    logout();
    router.push("/login");
  }

  if (loading || !user) {
    return null;
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">You are in, my friend</h1>

      {profileError ? (
        <Alert type="error">{profileError}</Alert>
      ) : (
        <p className="text-zinc-500">
          Logged in as{" "}
          <span className="font-medium text-white">{profileEmail || user.email}</span>
        </p>
      )}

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
