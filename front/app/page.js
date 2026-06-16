'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [userToken, setUserToken] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      router.push('/login');
    } else {
      setUserToken(token);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  if (!userToken) {
    return (
      <main className="flex flex-1 flex-col items-center justify-center p-8 min-h-screen">
        <p className="text-zinc-500 animate-pulse text-sm font-medium">Loading...</p>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col items-center justify-center p-8 min-h-screen bg-zinc-950 text-white">
      <div className="w-full max-w-md text-center bg-zinc-900 border border-zinc-800 p-8 rounded-xl shadow-lg">
        <h1 className="mb-4 text-3xl font-bold tracking-tight text-white">
          Welcome Back!
        </h1>
        <p className="mb-6 text-sm text-zinc-400">
          You have successfully logged into the system.
        </p>

        <div className="mb-8 p-4 bg-zinc-950 rounded-lg border border-zinc-800 text-left">
          <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-1">
            Your Active Session Token
          </span>
          <code className="text-xs text-emerald-400 break-all font-mono block">
            {userToken.substring(0, 30)}...
          </code>
        </div>
        
        <button 
          onClick={handleLogout} 
          className="w-full rounded-lg bg-red-600 hover:bg-red-700 px-4 py-2.5 font-medium text-white transition-colors outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-zinc-900"
        >
          Log Out (Delete Token)
        </button>
      </div>
    </main>
  );
}