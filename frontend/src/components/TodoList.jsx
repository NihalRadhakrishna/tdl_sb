import TodoForm from './TodoForm.jsx'
import TodoItem from './TodoItem.jsx'
import { useContext } from 'react'
import { TodoContext } from '../context/TodoContext.jsx'

function TodoList() {
  const {todos} = useContext(TodoContext)
  return (
    <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
      <header className="mb-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
          Today
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">Todo List</h1>
        <p className="mt-1 text-sm text-slate-500">
          Hardcoded items for now. Wire the actions when you are ready.
        </p>
      </header>

      <TodoForm />

      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </section>
  )
}

export default TodoList
