import { useEffect, useState } from "react";
import "./App.css";

import TodoHeader from "./components/TodoHeader";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [todoList, setTodoList] = useState(() => {
    const savedTodos = localStorage.getItem("todoList");
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  useEffect(() => {
    localStorage.setItem("todoList", JSON.stringify(todoList));
  }, [todoList]);

  function addTodo(text) {
    if (text.trim() === "") {
      alert("Enter Valid Text");
      return;
    }

    const newTodo = {
      text: text,
      uniqueNo: Date.now(),
      isChecked: false,
    };

    setTodoList((previousTodos) => [...previousTodos, newTodo]);
  }

  function toggleTodo(uniqueNo) {
    setTodoList((previousTodos) =>
      previousTodos.map((todo) =>
        todo.uniqueNo === uniqueNo
          ? { ...todo, isChecked: !todo.isChecked }
          : todo
      )
    );
  }

  function deleteTodo(uniqueNo) {
    setTodoList((previousTodos) =>
      previousTodos.filter((todo) => todo.uniqueNo !== uniqueNo)
    );
  }

  return (
    <div className="todos-bg-container">
      <div className="container">
        <div className="row">
          <div className="col-12">

            <TodoHeader />

            <TodoInput onAddTodo={addTodo} />

            <TodoList
              todos={todoList}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
            />

            <button className="button">
              Save
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;