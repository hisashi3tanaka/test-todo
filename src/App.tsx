import { useTodos } from './hooks/useTodos';
import { TodoInput } from './components/TodoInput';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';
import './App.css';

export default function App() {
  const { todos, filter, setFilter, add, toggle, remove, clearCompleted, activeCount, completedCount } = useTodos();

  return (
    <div className="container">
      <div className="card">
        <h1 className="title">Todos</h1>
        <TodoInput onAdd={add} />
        <FilterBar
          filter={filter}
          activeCount={activeCount}
          completedCount={completedCount}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
        <TodoList todos={todos} filter={filter} onToggle={toggle} onDelete={remove} />
      </div>
    </div>
  );
}
