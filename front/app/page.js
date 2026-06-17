'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // localStorage only exists in the browser — useEffect runs after mount
    const t = localStorage.getItem('token');
    if (!t) {
      router.replace('/login');
    } else {
      setToken(t);
    }
    setLoading(false);
  }, []);

  function handleLogout() {
    localStorage.removeItem('token');
    router.push('/login');
  }

  if (loading) return null; // avoid flash before redirect
  if (!token) return null;

  return (
    <div className="max-w-sm mx-auto mt-20 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Welcome!</h1>
      <p className="text-gray-600">You are logged in.</p>
      <button onClick={handleLogout} className="bg-red-500 text-white p-2 rounded">
        Log out
      </button>
    </div>
  );
}