'use client'

import { useState } from "react";
import API from "@/services/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {

  const router = useRouter();

  const [formData, setFormData] = useState({
    username: "",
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

      await API.post('/auth/register/', formData);

      toast.success("Registration Successful");

      router.push('/login');

    } catch (error) {

      console.log(error);

      toast.error("Registration Failed");
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="border p-10 rounded flex flex-col gap-4 w-[400px]"
      >

        <h1 className="text-3xl font-bold text-center">
          Register
        </h1>

        <input
          type="text"
          name="username"
          placeholder="Username"
          className="border p-3"
          onChange={handleChange}
        />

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

        <button className="bg-blue-500 text-white p-3 rounded">

          Register

        </button>

      </form>

    </div>
  );
}