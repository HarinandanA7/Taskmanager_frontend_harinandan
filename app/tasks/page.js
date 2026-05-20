'use client'

import { useState } from "react";
import API from "@/services/api";
import toast from "react-hot-toast";

export default function TaskPage() {

  const [task, setTask] = useState({
    title: "",
    description: "",
    deadline: "",
    team: 1,
    assigned_users: "",
  });

  const handleChange = (e) => {

    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const createTask = async (e) => {

    e.preventDefault();

    try {

      const payload = {
        ...task,
        assigned_users: task.assigned_users
          .split(',')
          .map(Number),
      };

      await API.post('/tasks/create/', payload);

      toast.success("Task Created");

    } catch (error) {

      console.log(error);

      toast.error("Task Creation Failed");
    }
  };

  return (

    <div className="min-h-screen flex justify-center items-center">

      <form
        onSubmit={createTask}
        className="border p-10 rounded flex flex-col gap-4 w-[500px]"
      >

        <h1 className="text-3xl font-bold text-center">
          Create Task
        </h1>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          className="border p-3"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Task Description"
          className="border p-3"
          onChange={handleChange}
        />

        <input
          type="datetime-local"
          name="deadline"
          className="border p-3"
          onChange={handleChange}
        />

        <input
          type="number"
          name="team"
          placeholder="Team ID"
          className="border p-3"
          onChange={handleChange}
        />

        <input
          type="text"
          name="assigned_users"
          placeholder="Assigned User IDs (example: 2,3)"
          className="border p-3"
          onChange={handleChange}
        />

        <button className="bg-green-500 text-white p-3 rounded">

          Create Task

        </button>

      </form>

    </div>
  );
}