import './todo.css';
import { useState } from 'react';
import { FaTrash, FaEdit, FaCheck, FaSave } from 'react-icons/fa';

function Todo({ todo, updateTodo, deleteTodo, toggleComplete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleSave = () => {
    updateTodo(todo.id, newText);
    setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
          {todo.text} <em>({todo.category})</em>
        </span>
      )}

      <div className="icons">
        <FaCheck onClick={() => toggleComplete(todo.id)} />
        {isEditing ? (
          <FaSave onClick={handleSave} />
        ) : (
          <FaEdit onClick={() => setIsEditing(true)} />
        )}
        <FaTrash onClick={() => deleteTodo(todo.id)} />
      </div>
    </li>
  );
}

export default Todo;
