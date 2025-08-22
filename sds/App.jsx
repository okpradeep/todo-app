import { useState } from "react";
import { CreateTodo } from "./CreateTodo";
import { Todos } from "./Todos";

function App() {
  const [todos, setTodos] = useState([]);
  return (
    <>
      <CreateTodo />
      <Todos todos={todos} />
    </>
  );
}

export default App;
