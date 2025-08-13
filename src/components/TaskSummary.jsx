import React from 'react';

const TaskSummary = ({ total, active, completed }) => {
  return (
    <div className="task-summary">
      <div className="summary-item">
        <h3>Total</h3>
        <p>{total}</p>
      </div>
      <div className="summary-item">
        <h3>Active</h3>
        <p>{active}</p>
      </div>
      <div className="summary-item">
        <h3>Completed</h3>
        <p>{completed}</p>
      </div>
    </div>
  );
};

export default TaskSummary;
