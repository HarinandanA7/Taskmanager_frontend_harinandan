'use client'

import { useState } from "react";
import API from "@/services/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await API.post(
        '/auth/login/',
        formData
      );

      localStorage.setItem(
        "access",
        response.data.access
      );

      localStorage.setItem(
        "refresh",
        response.data.refresh
      );

      toast.success("Login Successful");

      router.push('/dashboard');

    } catch (error) {

      toast.error("Invalid Credentials");
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="border p-10 rounded flex flex-col gap-4 w-[400px]"
      >

        <h1 className="text-3xl font-bold text-center">
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-3"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border p-3"
          onChange={handleChange}
        />

        <button className="bg-black text-white p-3 rounded">

          Login

        </button>

      </form>

    </div>
  );
}