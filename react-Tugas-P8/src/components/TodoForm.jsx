import { useState } from 'react'

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedText = text.trim()

    if (!trimmedText) {
      setError('Tugas tidak boleh kosong.')
      return
    }

    onAddTodo(trimmedText)
    setText('')
    setError('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Masukkan tugas baru..."
        aria-label="Tugas baru"
      />
      <button type="submit">Tambah</button>
      {error ? <p className="form-error">{error}</p> : null}
    </form>
  )
}

export default TodoForm
