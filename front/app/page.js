'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const [token, setToken] = useState(null)

  useEffect(() => {
    const stored = localStorage.getItem('token')
    if (!stored) {
      router.replace('/login')
    } else {
      setToken(stored)
    }
  }, [router])

  function handleLogout() {
    localStorage.removeItem('token')
    router.push('/login')
  }

  if (!token) return null

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-semibold tracking-tight">You are in, my friend</h1>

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
  )
}
