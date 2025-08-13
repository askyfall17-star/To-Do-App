import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TodoItem from './TodoItem';

const TodoList = ({ tasks, setTasks, toggleComplete, deleteTask, editTask }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedTasks = Array.from(tasks);
    const [removed] = reorderedTasks.splice(result.source.index, 1);
    reorderedTasks.splice(result.destination.index, 0, removed);

    setTasks(reorderedTasks);
    localStorage.setItem('tasks', JSON.stringify(reorderedTasks));
  };

  return (
    <div className="todo-list-container bg-gray-100 dark:bg-gray-800 p-4 rounded-md shadow-md">
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="collapse-button px-4 py-2 rounded-md bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
      >
        {isCollapsed ? 'Expand Tasks' : 'Collapse Tasks'}
      </button>
      {!isCollapsed && (
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="todo-list">
            {(provided) => (
              <ul
                className="todo-list mt-4 space-y-4"
                {...provided.droppableProps}
                ref={provided.innerRef}
              >
                {tasks.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                    {(provided) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <TodoItem
                          task={task}
                          toggleComplete={toggleComplete}
                          deleteTask={deleteTask}
                          editTask={editTask}
                        />
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      )}
    </div>
  );
};

export default TodoList;
