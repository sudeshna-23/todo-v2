import Todo from "./pages/Todo/Todo"
import AddOrEditTodo from "./pages/Todo/AddOrEditTodo"
import './App.css'
import { TodoProvider } from "./context/TodoContext"
import { BrowserRouter, Routes, Route } from "react-router-dom"

function App() {

  return (
    <TodoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Todo />} />
          <Route path="/add" element={<AddOrEditTodo />} />
          <Route path="/edit/:id" element={<AddOrEditTodo />} />
        </Routes>
      </BrowserRouter>
    </TodoProvider>
  )
}

export default App
