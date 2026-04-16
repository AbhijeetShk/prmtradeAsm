"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Task = {
  id: string;
  title: string;
};

export default function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/");
      return;
    }

    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const token = localStorage.getItem("token");

    const res = await fetch("http://localhost:5001/api/v1/tasks", {
      headers: { Authorization: "Bearer " + token },
    });

    const data = await res.json();
    setTasks(data);
  };

  const createTask = async () => {
    const token = localStorage.getItem("token");

    await fetch("http://localhost:5001/api/v1/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id: string) => {
    const token = localStorage.getItem("token");

    await fetch(`http://localhost:5001/api/v1/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: "Bearer " + token },
    });

    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-gray-400 p-6 rounded-xl shadow">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <button
            className="text-sm text-red-500"
            onClick={logout}
          >
            Logout
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          <input
            className="flex-1 border p-2 rounded"
            placeholder="New task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button
            className="bg-black text-white px-4 rounded"
            onClick={createTask}
          >
            Add
          </button>
        </div>

        <ul className="space-y-2">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center border p-2 rounded"
            >
              <span>{t.title}</span>
              <button
                className="text-red-500 text-sm"
                onClick={() => deleteTask(t.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}