import { createContext, useState, useEffect } from 'react'
import { getAllTodos } from '../api/todoService'

export const TodoContext = createContext(null)


export function TodoProvider({ children }) {
    const [todos, setTodos] = useState([])

    useEffect(() => {
        getAllTodos().then(setTodos)
    }, [])

    return (
        <TodoContext.Provider value={{ todos, setTodos }}>
            {children}
        </TodoContext.Provider>
    )
}

