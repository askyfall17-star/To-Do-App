import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import FilterBar from './components/FilterBar';
import SearchBar from './components/SearchBar';
import ProgressBar from './components/ProgressBar';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-mode' : '';
  }, [isDarkMode]);

  useEffect(() => {
    const savedStreak = JSON.parse(localStorage.getItem('streak')) || { count: 0, lastDate: null };
    const today = new Date().toDateString();

    if (savedStreak.lastDate === today) {
      setStreak(savedStreak.count);
    } else if (savedStreak.lastDate && new Date(savedStreak.lastDate) < new Date(today)) {
      const allCompleted = tasks.every(task => task.completed);
      const newStreak = allCompleted ? savedStreak.count + 1 : 0;

      setStreak(newStreak);
      localStorage.setItem('streak', JSON.stringify({ count: newStreak, lastDate: today }));
    }
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, { id: Date.now(), ...task, completed: false }]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, updatedTask) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updatedTask } : task));
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());

    if (filter === 'active') return !task.completed && matchesSearch;
    if (filter === 'completed') return task.completed && matchesSearch;
    return matchesSearch;
  });

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div id="root">
      <Header
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
        streak={streak}
      />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <FilterBar filter={filter} setFilter={setFilter} />
      <ProgressBar
        total={tasks.length}
        completed={tasks.filter(task => task.completed).length}
      />
      <TodoInput addTask={addTask} />
      <TodoList
        tasks={filteredTasks}
        setTasks={setTasks}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;
