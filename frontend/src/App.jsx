import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import { TodoProvider } from './context/TodoContext.jsx'
import FindPage from './pages/FindPage.jsx'
import HomePage from './pages/HomePage.jsx'

function App() {
  return (
    <TodoProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-slate-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/find" element={<FindPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </TodoProvider>
  )
}

export default App
