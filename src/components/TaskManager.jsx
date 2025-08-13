import React, { useState, useEffect } from 'react';

const TaskManager = () => {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (taskInput.trim()) {
      setTasks([...tasks, { id: Date.now(), text: taskInput, completed: false }]);
      setTaskInput('');
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleCompletion = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  return (
    <div className="task-manager bg-gradient-to-r from-green-400 to-blue-500 min-h-screen flex flex-col items-center py-10">
      <h1 className="text-5xl font-extrabold text-white mb-10">Enhanced To-Do App</h1>
      <div className="mb-8 flex w-full max-w-2xl">
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Add a new task"
          className="flex-grow border border-gray-300 rounded-l-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addTask}
          className="bg-blue-500 text-white px-8 py-4 rounded-r-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>
      <div className="mb-6 flex space-x-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-white text-blue-500' : 'bg-blue-500 text-white'} transition`}
        >
          All
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={`px-4 py-2 rounded-lg ${filter === 'completed' ? 'bg-white text-green-500' : 'bg-green-500 text-white'} transition`}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`px-4 py-2 rounded-lg ${filter === 'pending' ? 'bg-white text-yellow-500' : 'bg-yellow-500 text-white'} transition`}
        >
          Pending
        </button>
      </div>
      <ul className="task-list grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {filteredTasks.map(task => (
          <li
            key={task.id}
            className="flex items-center justify-between bg-white shadow-lg rounded-lg p-6"
          >
            <span className={task.completed ? 'line-through text-gray-500' : 'text-gray-800'}>
              {task.text}
            </span>
            <div className="flex items-center">
              <button
                onClick={() => toggleCompletion(task.id)}
                className={`mr-3 px-6 py-3 rounded-lg text-white ${task.completed ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500 hover:bg-gray-600'} transition`}
              >
                {task.completed ? 'Undo' : 'Complete'}
              </button>
              <button
                onClick={() => deleteTask(task.id)}
                className="px-6 py-3 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskManager;
