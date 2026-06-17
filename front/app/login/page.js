'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();
  const params = useSearchParams();
  const justCreated = params.get('created') === '1';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5005/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token); // ← the key moment
      router.push('/');
    } else {
      setError(data.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-20 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Log in</h1>
      {justCreated && <p className="text-green-600">Account created — log in below.</p>}
      {error && <p className="text-red-500">{error}</p>}
      <input value={email} onChange={e => setEmail(e.target.value)}
        type="email" placeholder="Email" className="border p-2 rounded" required />
      <input value={password} onChange={e => setPassword(e.target.value)}
        type="password" placeholder="Password" className="border p-2 rounded" required />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded">Log in</button>
    </form>
  );
}