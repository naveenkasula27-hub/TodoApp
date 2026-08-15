function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className="todo-item-container d-flex flex-row">
      <input
        type="checkbox"
        className="checkbox-input"
        checked={todo.isChecked}
        onChange={() => onToggleTodo(todo.uniqueNo)}
      />

      <div className="label-container d-flex flex-row">
        <label
          className={`checkbox-label ${todo.isChecked ? "checked" : ""}`}
        >
          {todo.text}
        </label>

        <div className="delete-icon-container">
          <i
            className="fa-solid fa-trash delete-icon"
            onClick={() => onDeleteTodo(todo.uniqueNo)}
          ></i>
        </div>
      </div>
    </li>
  );
}

export default TodoItem;