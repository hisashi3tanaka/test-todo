import { TodoItem } from './TodoItem';
import type { Todo, Filter } from '../types';

interface Props {
  todos: Todo[];
  filter: Filter;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const EMPTY_MESSAGES: Record<Filter, string> = {
  all:       'タスクがありません。上に追加してください！',
  active:    '残タスクなし — すべて完了！',
  completed: 'まだ完了したタスクはありません。',
};

export function TodoList({ todos, filter, onToggle, onDelete }: Props) {
  if (todos.length === 0) {
    return <div className="empty">{EMPTY_MESSAGES[filter]}</div>;
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </div>
  );
}
