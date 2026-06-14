function ToDoItem({
  todo,
  deleteTask,
  completeTask,
  editTask,
}) {
  return (
    <div className="todo-item">
      <span
        className={`todo-text ${
          todo.completed ? "completed" : ""
        }`}
      >
        {todo.text}
      </span>

      <div className="btn-group">
        <button
          className="btn complete-btn"
          onClick={() => completeTask(todo.id)}
        >
          ✓
        </button>

        <button
          className="btn edit-btn"
          onClick={() => editTask(todo.id)}
        >
          Edit
        </button>

        <button
          className="btn delete-btn"
          onClick={() => deleteTask(todo.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ToDoItem;