import React from 'react';

const ProgressBar = ({ total, completed }) => {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="progress-bar-container bg-gray-100 dark:bg-gray-800 p-4 rounded-md shadow-md">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-800 dark:text-gray-200">Progress</span>
        <span className="text-gray-800 dark:text-gray-200">{percentage}%</span>
      </div>
      <div className="w-full bg-gray-300 dark:bg-gray-700 rounded-full h-4">
        <div
          className="bg-blue-500 h-4 rounded-full"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
