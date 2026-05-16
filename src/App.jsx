import { useEffect, useState } from "react"
import './App.css'
import TodoList from "./componenets/todo.jsx"

function App() {
  const [step, setStep] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const [todoList, setTodoList] = useState(() => {
    const saved = localStorage.getItem("todoList")
    return saved !== null ? JSON.parse(saved) : []
  })

  const [countNumber, setCountNumber] = useState(() => {
    const saved = localStorage.getItem("countNumber")
    return saved !== null ? JSON.parse(saved) : 1
  })



  return (
    < TodoList step={step} setStep={setStep} searchQuery={searchQuery} setSearchQuery={setSearchQuery} countNumber={countNumber}
      setCountNumber={setCountNumber} todoList={todoList} setTodoList={setTodoList} />
  )
}

export default App






























