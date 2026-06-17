'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5005/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      // Pass a success message to the login page via query param
      router.push('/login?created=1');
    } else {
      setError(data.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-20 flex flex-col gap-4">
      <h1 className="text-2xl font-semibold">Sign up</h1>
      {error && <p className="text-red-500">{error}</p>}
      <input value={email} onChange={e => setEmail(e.target.value)}
        type="email" placeholder="Email" className="border p-2 rounded" required />
      <input value={password} onChange={e => setPassword(e.target.value)}
        type="password" placeholder="Password" className="border p-2 rounded" required />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded">Create account</button>
    </form>
  );
}