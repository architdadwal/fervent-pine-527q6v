import "./styles.css";
import { useState } from "react";
import List from "./components/List/List";

export default function App() {
  const [text, setText] = useState("");
  const [todoList, setTodoList] = useState([]);
  const addItem = () => {
    const newTodoItem = {
      id: "123",
      item: text,
      done: false,
    };
    setTodoList([...todoList, newTodoItem]);
  };
  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
      <h2> this is a todo</h2>
      <div>
        <input
          type="text"
          placeholder="add items"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />{" "}
        <span onClick={addItem}>+ </span>
      </div>
      <List todoList={todoList} />
    </div>
  );
}
