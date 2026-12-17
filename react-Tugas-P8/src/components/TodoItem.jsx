function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Tandai ${todo.text} selesai`}
      />
      <span className={todo.completed ? 'todo-text completed' : 'todo-text'}>
        {todo.text}
      </span>
      <button
        type="button"
        className="delete-button"
        onClick={() => onDelete(todo.id)}
      >
        Hapus
      </button>
    </li>
  )
}

export default TodoItem
