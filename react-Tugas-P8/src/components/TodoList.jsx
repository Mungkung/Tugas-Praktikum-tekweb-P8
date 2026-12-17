import TodoItem from './TodoItem'

function TodoList({ todos, totalTodos, filter, onToggle, onDelete }) {
  if (totalTodos === 0) {
    return <p className="empty-message">Belum ada tugas</p>
  }

  if (todos.length === 0) {
    return (
      <p className="empty-message">
        Tidak ada tugas {filter === 'aktif' ? 'aktif' : 'yang selesai'}
      </p>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
