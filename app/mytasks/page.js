'use client'

import { useEffect, useState } from "react";
import API from "@/services/api";

export default function MyTasks() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    fetchTasks();

  }, []);

  const fetchTasks = async () => {

    const response = await API.get('/tasks/');

    setTasks(response.data);
  };

  return (

    <div className="p-10">

      <h1 className="text-3xl font-bold mb-5">
        My Tasks
      </h1>

      <div className="space-y-4">

        {tasks.map((task) => (

          <div
            key={task.id}
            className="border p-5 rounded"
          >

            <h2 className="text-xl font-bold">
              {task.title}
            </h2>

            <p>{task.description}</p>

            <p>Status: {task.status}</p>

          </div>
        ))}

      </div>

    </div>
  );
}