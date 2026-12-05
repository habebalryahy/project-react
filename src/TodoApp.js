import { useState } from "react";

export default function TodoApp() {

  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    const newTask = { id: Date.now(), text: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

    <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">قائمة المهام</h1>

      {/* إدخال مهمة جديدة */}
      <div className="flex mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="اكتب مهمة جديدة..."
          className="flex-1 border rounded-l-xl p-2 outline-none"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-4 rounded-r-xl hover:bg-blue-600"
        >
          إضافة
        </button>
      </div>

      {/* عرض المهام */}
      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between bg-gray-50 p-2 rounded-xl shadow-sm"
          >
            <span
              onClick={() => toggleTask(task.id)}
              className={`flex-1 cursor-pointer ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.text}
            </span>
            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-500 hover:text-red-700 font-bold px-2"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  </div>
  );
} 