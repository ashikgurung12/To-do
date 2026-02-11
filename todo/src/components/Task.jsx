import React, { useState } from "react";

const Task = () => {
  const [inputs, setInputs] = useState("");
  const [tasks, setTasks] = useState([]);

  const submit = () => {
    setTasks([...tasks, inputs]);
    setInputs(" ");
  };
  return (
    <div>
      <p>To Do list</p>
      <input
        value={inputs}
        onChange={(e) => setInputs(e.target.value)}
        type="text"
        className="bg-green-500"
      />
      <button
        onClick={submit}
        className="bg-gray-500 ml-2 rounded hover:text-blue-500 hover:bg-white-500"
      >
        Add Task
      </button>

      {/* ... //three dots is a spread Operator */}
      {/*  <p>{inputs} </p> */}
      {/* <p>{tasks}</p>      //all in one place without a spacing */}
      <ul className="space-y-3">
        {tasks.map((task, index) => (
          <li
            key={index}
            className="bg-gradient-to-r from-blue-50 to-indigo-50 p-3 rounded-lg border-l-4 border-blue-500"
          >
            {task}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task;
