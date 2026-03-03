
import { useState, useEffect } from "react";
import "./App.css";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => {
    // get the todos from localstorage
    const savedTodos = localStorage.getItem("todos");
    // if there are todos stored
    if (savedTodos) {
      // return the parsed the JSON object back to a javascript object
      return JSON.parse(savedTodos);
      // otherwise
    } else {
      // return an empty array
      return [];
    }
  });


  const addTodo = () => {
    if (todo !== "") {
      setTodos([...todos,  todo]);
      setTodo("");
    }
  };

  const deleteTodo = (text) => {
    const newTodos = todos.filter((todo) => {
      return todo !== text;
    });
    setTodos(newTodos);
  };
  const removeAll =()=>{
    setTodos([]);
  }
useEffect(()=>{
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

  return (
    <div className="App">
      <h1>React Todo App</h1>

        <TodoInput todo={todo} setTodo={setTodo} addTodo={addTodo}/>
        <TodoList todos={todos} deleteTodo={deleteTodo} removeAll={removeAll}/>

    </div>
  );
};

export default App;