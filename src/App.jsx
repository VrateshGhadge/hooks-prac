import { useEffect, useState } from 'react'
import axios from 'axios'
import useTodo from './hooks/todoHook'

function App() {
  const todos = useTodo()
  return (
    <>
      {todos.map(todo => <Track key={todo.id} todo={todo} />)}
    </>
  )
}

function Track({ todo }) {
  return <div>
    {todo.todo}
    <br />
    {todo.completed ? ' Done' : ' Pending'}.
  </div>
}

export default App