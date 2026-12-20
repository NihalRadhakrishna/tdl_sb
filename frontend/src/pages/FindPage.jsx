import { useContext, useState } from 'react'
import { TodoContext } from '../context/TodoContext.jsx'

function FindPage() {
  const { todos } = useContext(TodoContext)
  const [title, setTitle] = useState('')
  const [id, setId] = useState('')
  const [completed, setCompleted] = useState('')
  const [results, setResults] = useState([])
  const [hasSearched, setHasSearched] = useState(false)

  function handleFind() {
    const matches = todos.filter((todo) => {
      const titleMatch =
        title.trim() === '' ||
        todo.title.toLowerCase().includes(title.trim().toLowerCase())
      const idMatch = id === '' || todo.id === Number(id)
      const completedMatch =
        completed === '' || todo.completed === (completed === 'true')

      return titleMatch && idMatch && completedMatch
    })

    setResults(matches)
    setHasSearched(true)
  }

  return (
    <main className="flex justify-center px-4 py-10">
      <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
        <header className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
            Search
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">Find Todos</h1>
          <p className="mt-1 text-sm text-slate-500">
            Search by title, id, or completed status.
          </p>
        </header>

        <form className="flex flex-col gap-3">
          <label className="flex flex-col gap-1 text-sm text-slate-700">
            Title
            <input
              type="text"
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Search by title"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-400"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-700">
            Id
            <input
              type="number"
              name="id"
              value={id}
              onChange={(event) => setId(event.target.value)}
              placeholder="Search by id"
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-indigo-400"
            />
          </label>

          <label className="flex flex-col gap-1 text-sm text-slate-700">
            Completed
            <select
              name="completed"
              value={completed}
              onChange={(event) => setCompleted(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-400"
            >
              <option value="">Any</option>
              <option value="true">Completed</option>
              <option value="false">Not completed</option>
            </select>
          </label>

          <button
            type="button"
            onClick={handleFind}
            className="mt-1 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Find
          </button>
        </form>

        <div className="mt-6">
          {!hasSearched ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
              Results will show here.
            </div>
          ) : results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-500">
              No todos matched.
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {results.map((todo) => (
                <li
                  key={todo.id}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800"
                >
                  <span className="font-medium text-slate-500">#{todo.id}</span>{' '}
                  <span className={todo.completed ? 'text-slate-400 line-through' : ''}>
                    {todo.title}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  )
}

export default FindPage
