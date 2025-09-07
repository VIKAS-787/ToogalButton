import React, { useEffect, useState } from "react";
import { TodoProvider } from "./Contex";
import TodoFrom from "./Components/TodoFrom";
import TodoList from "./Components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleCompelete = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));
    if (todos && todos.length > 0) {
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, removeTodo, toggleCompelete }}
    >
      <div className="min-h-screen bg-gradient-to-br from-[#172842] via-[#1f355d] to-[#172842] py-12 px-4">
        <div className="mx-auto max-w-2xl w-full rounded-2xl shadow-lg bg-white/10 backdrop-blur-lg border border-white/20 p-6 text-white">
          <h1 className="text-3xl font-extrabold text-center mb-8 tracking-wide">
            Manage Your <span className="text-blue-400">Todos</span>
          </h1>
          <div className="mb-6">
            <TodoFrom />
          </div>
          <div className="space-y-3">
            {todos.length > 0 ? (
              todos.map((todo) => (
                <div
                  key={todo.id}
                  className="w-full transition-transform duration-200 hover:scale-[1.01]"
                >
                  <TodoList todo={todo} />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-300">
                No todos yet. Add one above 👆
              </p>
            )}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
