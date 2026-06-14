import { useState } from "react";
import Header from "./component/Header";
import ToDoList from "./component/ToDoList";
import './component/style.css'

function App() {
  //use state fot task
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  //add task
  function addTask(){
    if (!task) return;

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);

    setTask("");
  };

  //delete task
  function deleteTask(id){
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  //complete task
  const completeTask = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  //edit task
  function editTask(id){
    const newText = prompt("Edit Task");

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  return (
    <div className="container">
      <div className="inner"><Header /></div>

      <div className="inner">
          <input className="input-section"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter Task"
        />

        <button className="btn add-btn" onClick={addTask}>Add</button>
      </div>

      <ToDoList
        todos={todos}
        deleteTask={deleteTask}
        completeTask={completeTask}
        editTask={editTask}
      />
    </div>
  );
}

export default App;