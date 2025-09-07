import React, { useState } from "react";
import { UseTodo } from "../Contex";

function TodoList({ todo }) {
  const [editTodo, setIsEditTodo] = useState(false);
  const [msg, setMsg] = useState(todo.todo);
  const { updateTodo, removeTodo, toggleCompelete } = UseTodo();

  const edit = () => {
    if (msg.trim() === "") return;
    updateTodo(todo.id, { ...todo, todo: msg });
    setIsEditTodo(false);
  };

  return (
    <div
      className={`flex items-center gap-2 rounded-xl px-3 py-2 shadow-md border transition-all duration-200 
        ${
          todo.completed
            ? "bg-green-100/70 border-green-300"
            : "bg-white/10 border-white/20 backdrop-blur-lg"
        }
      `}
    >
      <input
        type="checkbox"
        className="cursor-pointer w-5 h-5 accent-green-600"
        onChange={() => toggleCompelete(todo.id)}
        checked={todo.completed}
      />
      <input
        type="text"
        className={`flex-1 bg-transparent text-black font-bold placeholder:text-gray-400 px-2 py-1 rounded-md outline-none transition-all
          ${editTodo ? "border border-white/30" : "border border-transparent"}
          ${todo.completed ? "line-through text-gray-300" : ""}
        `}
        readOnly={!editTodo}
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />
      <button
        className="inline-flex w-8 h-8 rounded-md justify-center items-center bg-blue-500 hover:bg-blue-600 text-white shadow-sm transition disabled:opacity-50"
        onClick={() => {
          if (todo.completed) return;
          if (editTodo) {
            edit();
          } else {
            setIsEditTodo(true);
          }
        }}
        disabled={todo.completed}
      >
        {editTodo ? "💾" : "✏️"}
      </button>
      <button
        className="inline-flex w-8 h-8 rounded-md justify-center items-center bg-red-500 hover:bg-red-600 text-black shadow-sm transition"
        onClick={() => removeTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  );
}

export default TodoList;
