import { useState } from "react";

function TodoInput({ onAddTodo }) {
  const [inputValue, setInputValue] = useState("");

  function handleAdd() {
    onAddTodo(inputValue);
    setInputValue("");
  }

  return (
    <>
      <input
        type="text"
        className="todo-user-input"
        placeholder="What needs to be done?"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
      />

      <button className="button" onClick={handleAdd}>
        Add
      </button>
    </>
  );
}

export default TodoInput;