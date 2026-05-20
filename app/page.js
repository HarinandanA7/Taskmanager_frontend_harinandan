'use client'

import { useRouter } from "next/navigation";

export default function HomePage() {

  const router = useRouter();

  return (

    <div className="min-h-screen flex flex-col justify-center items-center gap-5">

      <h1 className="text-5xl font-bold">
        Task Manager
      </h1>

      <button
        onClick={() => router.push('/login')}
        className="bg-black text-white px-6 py-3 rounded"
      >
        Login
      </button>

      <button
        onClick={() => router.push('/register')}
        className="bg-blue-500 text-white px-6 py-3 rounded"
      >
        Register
      </button>

    </div>
  );
}