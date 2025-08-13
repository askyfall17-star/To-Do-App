import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';

const TodoItem = ({ task, toggleComplete, deleteTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);

  const handleSave = () => {
    editTask(task.id, { title: editedTitle, description: editedDescription });
    setIsEditing(false);
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date();
  const countdownText = task.dueDate
    ? isOverdue
      ? `Overdue by ${formatDistanceToNow(new Date(task.dueDate))}`
      : `${formatDistanceToNow(new Date(task.dueDate))} left`
    : null;

  return (
    <li className={`todo-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="edit-title"
          />
          <textarea
            value={editedDescription}
            onChange={(e) => setEditedDescription(e.target.value)}
            className="edit-description"
          ></textarea>
          <button onClick={handleSave} className="save-button">Save</button>
          <button onClick={() => setIsEditing(false)} className="cancel-button">Cancel</button>
        </div>
      ) : (
        <div className="view-mode">
          <h3 className="task-title">{task.title}</h3>
          <p className="task-description">{task.description}</p>
          {task.dueDate && <p className="task-due-date">Due: {new Date(task.dueDate).toLocaleDateString()}</p>}
          {countdownText && <p className="task-countdown">{countdownText}</p>}
          <div className="actions">
            <button onClick={() => toggleComplete(task.id)} className="complete-button">
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button onClick={() => setIsEditing(true)} className="edit-button">Edit</button>
            <button onClick={() => deleteTask(task.id)} className="delete-button">Delete</button>
          </div>
        </div>
      )}
    </li>
  );
};

export default TodoItem;
