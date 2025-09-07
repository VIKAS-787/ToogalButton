import React, { useState } from "react";
import { UseTodo } from "../Contex";

function TodoFrom() {
  const [todo, setTodo] = useState("");
  const { addTodo } = UseTodo();

  const add = (e) => {
    e.preventDefault();
    if (!todo) return alert("Please enter a todo");
    addTodo({ todo, completed: false });
    setTodo("");
  };

  return (
    <form
      onSubmit={add}
      className="flex items-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-2 shadow-md"
    >
      <input
        type="text"
        placeholder="Add a new todo..."
        className="flex-1 bg-transparent font-bold text-white placeholder:text-black/50 px-3 py-2 rounded-lg outline-none border border-transparent focus:border-blue-400 transition-all duration-200"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />

      <button
        type="submit"
        className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium shadow-md transition-colors duration-200"
      >
        Add
      </button>
    </form>
  );
}

export default TodoFrom;
