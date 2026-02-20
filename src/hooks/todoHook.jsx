import { useEffect, useState } from 'react'
import axios from 'axios'


function useTodo(){
    const [todos, setTodos] = useState([])

    useEffect(() => {
    axios.get("https://dummyjson.com/todos")
      .then(res => {
        setTodos(res.data.todos);
      })
  }, [])
  return todos
}

export default useTodo