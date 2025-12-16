import { useEffect, useState } from "react";
import "./Todo.css";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";
import { 
    getLocalStorageTodoData, 
    setLocalStorageTodoData } from "./TodoLocalStorage";

  export const Todo = () => {
  const [task, setTask] = useState(() => getLocalStorageTodoData());

  // Add todo
  const handleFormSubmit = (inputValue) => {
    const { id, content, checked } = inputValue;

    if (!content) return;

    const isDuplicate = task.find((t) => t.content === content);
    if (isDuplicate) return;

    setTask((prev) => [...prev, { id, content, checked }]);
  };

  // Delete todo
  const handleDeleteTodo = (value) => {
    const updated = task.filter((t) => t.content !== value);
    setTask(updated);
  };

  // Clear all
  const handleClearTodoData = () => {
    setTask([]);
  };

  // Toggle checked
  const handleCheckedTodo = (content) => {
    const updated = task.map((t) =>
      t.content === content ? { ...t, checked: !t.checked } : t
    );
    setTask(updated);
  };
  // todo add data to localStorage 

  setLocalStorageTodoData(task);

  return (
    <section className="todo-container">
      <header>
        <h1>Todo List</h1>
        <TodoDate />
      </header>

      <TodoForm onAddTodo={handleFormSubmit} />

      <section className="myUnOrderList">
        <ul>
          {task.map((curTask) => (
            <TodoList
              key={curTask.id}
              data={curTask.content}
              checked={curTask.checked}
              onHandleDeleteTodo={handleDeleteTodo}
              onHandleCheckedTodo={handleCheckedTodo}
            />
          ))}
        </ul>
      </section>

      <section>
        <button className="clear-btn" onClick={handleClearTodoData}>
          Clear All
        </button>
      </section>
    </section>
  );
};
