import ToDoItem from "./ToDoItem";

function ToDoList({
  todos,
  deleteTask,
  completeTask,
  editTask,
}) {
  return (
    <>
      {todos.map((todo) => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          deleteTask={deleteTask}
          completeTask={completeTask}
          editTask={editTask}
        />
      ))}
    </>
  );
}

export default ToDoList;