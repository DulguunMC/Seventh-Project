"use client";
import { useState } from "react";
export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const addTodo = () => {
    setTodos([
      ...todos,
      {
        id: todos.length + 1,
        name: text,
        isCompleted: false,
      },
    ]);
    setText("");
  };
  const deleteTodo = (id) => {
    const saveTodos = todos.filter((todo) => {
      return todo.id !== id;
    });

    setTodos(saveTodos);
  };
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") {
      return !todo.isCompleted;
    }
    if (filter === "completed") {
      return todo.isCompleted;
    }

    return true;
  });

  return (
    <div className="w-200 min-h-159 h-auto bg-zinc-100 pt-20 pr-16 pb-20 pl-16 flex flex-wrap">
      <div className="w-2xl min-h-119 h-auto rounded-3xl bg-white">
        <header className="flex items-center flex-wrap g-3 pt-8 pr-8 pb-6 pl-8">
          <img className="w-6 h-6" src="/list.png" alt="" />
          <h1 className="w-28 h-9 text-2xl text-emerald-900">My tasks</h1>
        </header>
        <div className="w-2xl h-18.5 pr-8 pl-8">
          <div className="w-152 h-18.5 rounded-2xl border p-2 g-2 bg-neutral-200">
            <input
              onChange={(event) => setText(event.target.value)}
              value={text}
              type="text"
              className="w-113.5 h-14 rounded-xl p-4 text-teal-900"
              placeholder="Plan this week's projects"
              name=""
              id=""
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  addTodo();
                }
              }}
            ></input>
            <button
              onClick={addTodo}
              className="w-32 h-12 rounded-xl g-2 bg-teal-800"
            >
              + Add task
            </button>
          </div>
        </div>
        <div className="w-2xl h-14.25 pt-3 pr-9 pb-7 g-1.5 flex justify-end">
          <p className="g-1.5 text-[11px] w-27.5 h-4.25 text-zinc-500">
            ⮐ Enter to add task
          </p>
        </div>
        <div className="w-2xl h-12 pr-8 pl-8 g-[14px] flex border">
          <button
            onClick={() => setFilter("all")}
            className={`w-5.5 h-12 text-[14px] flex items-center text-teal-800 ${filter === "all" ? "underline text-teal-800" : "text-teal-800"}`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`w-12 h-12 text-[14px] flex items-center text-teal-800 ${filter === "active" ? "underline text-teal-800" : "text-teal-800"}`}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`w-21.25 h-12 text-[14px] flex items-center text-teal-800 ${filter === "completed" ? "underline text-teal-800" : "text-teal-800"}`}
          >
            Completed
          </button>
          <p></p>
        </div>
        <div className="w-169 h-auto flex flex-col pt-2 pr-5 pb-2 pl-5">
          <div className="w-158 min-h-15 h-auto flex flex-wrap g-3">
            {filteredTodos.map((todo) => {
              return (
                <div
                  key={todo.id}
                  className="text-teal-800 w-158 h-15 p-2 g-3 flex items-center border justify-between rounded-xl bg-white"
                >
                  <input
                    onChange={(event) => {
                      setTodos(
                        todos.map((item) =>
                          item.id === todo.id
                            ? { ...item, isCompleted: event.target.checked }
                            : item,
                        ),
                      );
                    }}
                    type="checkbox"
                    checked={todo.isCompleted}
                    className="w-5.5 h-5.5 rounded-full bg-white border border-stone-300"
                  ></input>
                  <span
                    className={
                      todo.isCompleted
                        ? "line-through text-gray-400"
                        : "text-teal-800"
                    }
                  >
                    {todo.name}
                  </span>

                  <button
                    onClick={() => deleteTodo(todo.id)}
                    className="w-5.5 h-5.5"
                  >
                    🗑️
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
