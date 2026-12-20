import { useState, useContext } from 'react'
import { TodoContext } from '../context/TodoContext.jsx'
import { createTodo } from '../api/todoService'

function TodoForm() {


  const {todos, setTodos} = useContext(TodoContext)
  const [title, setTitle] = useState('')
  const [error, setError] = useState(false)

  function handleTitleChange(event) {
    setTitle(event.target.value)
    setError(false)
  }

  async function handleAddTodo() {
    if(title.trim() === '') {
      setError(true)
      return
    }

    try {
      const newTodo = await createTodo({title: title, completed: false})
      setTodos((prevTodos) => [...prevTodos, newTodo])
      setTitle('')
    } catch (error) {
      console.error('Error adding todo:', error);
    }
  }

  return (
    <form className="mb-5 flex items-start gap-2">
      <div className="flex-1">
        <input
          value={title}
          onChange={handleTitleChange}
          type="text"
          placeholder="Add a new todo"
          className={`w-full rounded-xl border bg-white px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 ${
            error
              ? 'border-red-500 focus:border-red-500'
              : 'border-slate-200 focus:border-indigo-400'
          }`}
        />
        {error && (
          <p className="mt-1 text-xs text-red-500">Please enter a title</p>
        )}
      </div>
      <button
        onClick={handleAddTodo}
        type="button"
        className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Add
      </button>
    </form>
  )
}

export default TodoForm
