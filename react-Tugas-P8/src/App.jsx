import { useState } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState('semua')

  const addTodo = (text) => {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: Date.now(), text, completed: false },
    ])
  }

  const toggleTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const deleteTodo = (id) => {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== id),
    )
  }

  const completedCount = todos.filter((todo) => todo.completed).length
  const filteredTodos = todos.filter((todo) => {
    if (filter === 'aktif') return !todo.completed
    if (filter === 'selesai') return todo.completed
    return true
  })

  return (
    <main className="todo-app">
      <header className="todo-header">
        <p className="eyebrow">RUANG KECIL UNTUK RENCANA BESAR</p>
        <h1>Daftar Tugas</h1>
        <p className="todo-subtitle">Satu per satu, semua bisa selesai.</p>
      </header>

      <TodoForm onAddTodo={addTodo} />

      <div className="todo-summary" aria-live="polite">
        <span className="summary-card">
          <span>Total tugas</span>
          <strong>{todos.length}</strong>
        </span>
        <span className="summary-card">
          <span>Tugas selesai</span>
          <strong>{completedCount}</strong>
        </span>
      </div>

      <div className="todo-filter" aria-label="Filter tugas">
        {['semua', 'aktif', 'selesai'].map((option) => (
          <button
            key={option}
            type="button"
            className={filter === option ? 'active' : ''}
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
          >
            {option === 'semua' ? 'Semua' : option === 'aktif' ? 'Aktif' : 'Selesai'}
          </button>
        ))}
      </div>

      <TodoList
        todos={filteredTodos}
        totalTodos={todos.length}
        filter={filter}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />
    </main>
  )
}

export default App
