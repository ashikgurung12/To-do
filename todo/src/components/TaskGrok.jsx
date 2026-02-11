import React, { useState } from "react";

const TaskGrok = () => {
  // 1. One input field → one piece of state
  const [input, setInput] = useState("");          // current text box value
  const [tasks, setTasks] = useState([]);          // array of tasks

  // 2. Add the current input to the list
  const addTask = () => {
    if (input.trim() === "") return;               // don’t add empty tasks
    setTasks((prev) => [...prev, input.trim()]);   // spread + new task
    setInput("");                                  // clear the box
  };

  // 3. Optional: delete a task
  const deleteTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-blue-500 rounded-lg text-white">
      <h1 className="text-2xl font-bold mb-4">Grok's version of:To Do List</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          type="text"
          placeholder="Enter a task..."
          className="flex-1 px-3 py-2 text-gray-800 rounded"
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded transition"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-blue-600 p-2 rounded"
          >
            <span>{task}</span>
            <button
              onClick={() => deleteTask(index)}
              className="text-red-300 hover:text-red-100"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskGrok;