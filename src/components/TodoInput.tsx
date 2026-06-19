import { useState } from 'react';
import type { Priority } from '../types';

interface Props {
  onAdd: (text: string, priority: Priority) => void;
}

const PRIORITIES: { value: Priority; label: string }[] = [
  { value: 'low',    label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high',   label: 'High' },
];

export function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const submit = () => {
    onAdd(text, priority);
    setText('');
  };

  return (
    <div className="input-area">
      <div className="input-row">
        <input
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          autoFocus
        />
        <button className="add-btn" onClick={submit}>Add</button>
      </div>
      <div className="priority-row">
        {PRIORITIES.map(p => (
          <button
            key={p.value}
            className={`priority-btn priority-${p.value}${priority === p.value ? ' active' : ''}`}
            onClick={() => setPriority(p.value)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
