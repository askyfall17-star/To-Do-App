import React from 'react';

const Header = ({ toggleTheme, isDarkMode, streak }) => {
  return (
    <header className="header flex justify-between items-center p-4 bg-gray-100 dark:bg-gray-800 shadow-md">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">To-Do Dashboard</h1>
      <div className="flex items-center space-x-4">
        <div className="streak-tracker text-lg text-red-500">
          🔥 {streak} Day{streak !== 1 ? 's' : ''} Streak
        </div>
        <button
          onClick={toggleTheme}
          className="theme-toggle px-4 py-2 rounded-full bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-400 dark:hover:bg-gray-600 transition"
        >
          {isDarkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </header>
  );
};

export default Header;
