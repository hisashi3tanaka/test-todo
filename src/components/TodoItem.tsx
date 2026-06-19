import type { Todo } from '../types';

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: Props) {
  return (
    <div className={`todo-item border-${todo.priority}${todo.completed ? ' completed' : ''}`}>
      <input
        type="checkbox"
        className="todo-checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span className="todo-text">{todo.text}</span>
      <span className={`badge badge-${todo.priority}`}>{todo.priority}</span>
      <button className="delete-btn" onClick={() => onDelete(todo.id)} aria-label="Delete">
        ×
      </button>
    </div>
  );
}
