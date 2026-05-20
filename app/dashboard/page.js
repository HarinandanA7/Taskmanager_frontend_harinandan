'use client'

import { useRouter } from "next/navigation";

export default function DashboardPage() {

  const router = useRouter();

  const logout = () => {

    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    router.push('/login');
  };

  return (

    <div className="min-h-screen p-10">

      <div className="flex justify-between">

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-5 py-2 rounded"
        >
          Logout
        </button>

      </div>

      <div className="mt-10 flex gap-5">

        <button
          onClick={() => router.push('/tasks')}
          className="bg-blue-500 text-white px-5 py-3 rounded"
        >
          Create Task
        </button>

      </div>

    </div>
  );
}