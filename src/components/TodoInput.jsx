import React, { useState, useEffect, useRef } from "react";

const TodoInput = ({ addTask }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const titleInputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "N" && !e.target.matches("input, textarea")) {
        e.preventDefault();
        titleInputRef.current.focus();
      } else if (e.key === "Enter" && document.activeElement === titleInputRef.current) {
        e.preventDefault();
        handleAddTask();
      } else if (e.key === "Escape") {
        setTitle("");
        setDescription("");
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleAddTask = () => {
    if (title.trim()) {
      addTask({ title, description });
      setTitle("");
      setDescription("");
    }
  };

  return (
    <div className="todo-input flex flex-col space-y-4 bg-gray-100 dark:bg-gray-800 p-4 rounded-md shadow-md">
      <input
        ref={titleInputRef}
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
      />
      <textarea
        placeholder="Task Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="p-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400"
      ></textarea>
      <button
        onClick={handleAddTask}
        className="add-task-button px-4 py-2 rounded-md bg-blue-500 text-white font-medium hover:bg-blue-600 transition"
      >
        Add Task
      </button>
    </div>
  );
};

export default TodoInput;
