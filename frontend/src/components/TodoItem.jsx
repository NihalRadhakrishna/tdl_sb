import { useContext, useState } from 'react'
import { TodoContext } from '../context/TodoContext.jsx'
import { deleteTodo } from '../api/todoService'
import { updateTodo } from '../api/todoService'


function TodoItem({ todo }) {
  const {todos, setTodos} = useContext(TodoContext)
  const [draftTitle, setDraftTitle] = useState(null)
  
  const isEditing = draftTitle !== null
  const error = draftTitle !== null && draftTitle.trim() === ''

  async function handleDeleteTodo(id) {
    try {
      await deleteTodo(id)
      setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id))
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  }

  function handleTitleChange(event) {
    setDraftTitle(event.target.value)
  }

  async function handleSaveTodo(id) {
    
    if(error) return
    
    try {
      const updatedTodo = await updateTodo(id, {title: draftTitle, completed: todo.completed})
      setTodos((prevTodos) => prevTodos.map((todo) => todo.id === id ? updatedTodo : todo))
      setDraftTitle(null)
    } catch (error) {
      console.error('Error saving todo:', error);
    }
  }

  function handleCancelEdit() {
    setDraftTitle(null)
  }

  async function handleCompleteChange(id) {
    try {
      const updatedTodo = await updateTodo(id, {completed: !todo.completed})
      setTodos((prevTodos) => prevTodos.map((todo) => todo.id === id ? updatedTodo : todo))
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  }

  return (
    <li className="rounded-xl border border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <input
          checked={todo.completed}
          onChange={() => handleCompleteChange(todo.id)}
          type="checkbox"
          defaultChecked={todo.completed}
          className="size-4 accent-indigo-600"
        />
        {isEditing ? (
          <div className="flex-1">
            <input
              value={draftTitle}
              onChange={handleTitleChange}
              type="text"
              defaultValue={todo.title}
              className={`w-full rounded-lg border px-2 py-1 text-left text-sm text-slate-800 outline-none ${
                error
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-slate-200 focus:border-indigo-400'
              }`}
            />
            {error && (
              <p className="mt-1 text-xs text-red-500">Please enter a title</p>
            )}
          </div>
        ) : (
          <span
            className={`flex-1 text-left text-sm ${
              todo.completed ? 'text-slate-400 line-through' : 'text-slate-800'
            }`}
          >
            {todo.title}
          </span>
        )}
        <button
          type="button"
          onClick={() => setDraftTitle(todo.title)}
          className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          Edit
        </button>
        <button
          onClick={() => handleDeleteTodo(todo.id)}
          type="button"
          className="rounded-lg px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
        >
          Delete
        </button>
      </div>
      {isEditing && (
        <div className="mt-2 flex gap-2 pl-7">
          <button
            onClick={() => handleSaveTodo(todo.id)}
            type="button"
            className="rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-indigo-700"
          >
            Save
          </button>
          <button
            onClick={handleCancelEdit}
            type="button"
            className="rounded-lg px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
          >
            Cancel
          </button>
        </div>
      )}
    </li>
  )
}

export default TodoItem
