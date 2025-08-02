import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './App.css';
import axios from 'axios';
import Todo from './todocomponent/todo';

function App() {
  const [task, setTask] = useState('');
  const [category, setCategory] = useState('General');
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const formattedDate = selectedDate.toISOString().split('T')[0];

  const fetchTasks = () => {
    axios
      .get('http://localhost:5000/api/tasks')
      .then((res) => setTasks(res.data))
      .catch((err) => console.error('Error loading tasks:', err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (task.trim()) {
      const newTask = {
        text: task,
        category,
        completed: false,
        date: formattedDate,
      };

      axios
        .post('http://localhost:5000/api/tasks', newTask)
        .then((res) => {
          setTasks([...tasks, res.data]);
          setTask('');
        })
        .catch((err) => console.error('Error adding task:', err));
    }
  };

  const deleteTodo = (id) => {
    axios
      .delete(`http://localhost:5000/api/tasks/${id}`)
      .then(() => {
        setTasks(tasks.filter((t) => t.id !== id));
      })
      .catch((err) => console.error('Error deleting task:', err));
  };

  const updateTodo = (id, newText) => {
    axios
      .put(`http://localhost:5000/api/tasks/${id}`, { text: newText })
      .then(() => {
        setTasks(
          tasks.map((t) => (t.id === id ? { ...t, text: newText } : t))
        );
      })
      .catch((err) => console.error('Error updating task:', err));
  };

  const toggleComplete = (id) => {
    axios
      .patch(`http://localhost:5000/api/tasks/${id}/toggle`)
      .then(() => {
        setTasks(
          tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          )
        );
      })
      .catch((err) => console.error('Error toggling completion:', err));
  };

  const tasksForSelectedDate = tasks.filter(
    (t) => new Date(t.date).toISOString().split('T')[0] === formattedDate
  );

  const tileContent = ({ date, view }) => {
    const thisDate = date.toISOString().split('T')[0];
    const hasTasks = tasks.some(
      (t) => new Date(t.date).toISOString().split('T')[0] === thisDate
    );
    return view === 'month' && hasTasks ? <div className="dot" /> : null;
  };

  return (
    <div className="planner">
      <h1>⭐ Task Planner</h1>
      <div className="task-input">
        <input
          type="text"
          placeholder="Add a new task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>General</option>
          <option>Work</option>
          <option>Personal</option>
        </select>
        <button onClick={addTask}>Add</button>
      </div>

      <h4>Tasks for: {selectedDate.toDateString()}</h4>
      <ul className="task-list">
        {tasksForSelectedDate.length > 0 ? (
          tasksForSelectedDate.map((t) => (
            <Todo
              key={t.id}
              todo={t}
              updateTodo={updateTodo}
              deleteTodo={deleteTodo}
              toggleComplete={toggleComplete}
            />
          ))
        ) : (
          <li className="no-task">No tasks for this day</li>
        )}
      </ul>

      <h3>📅 Calendar</h3>
      <Calendar
        onChange={setSelectedDate}
        value={selectedDate}
        tileContent={tileContent}
      />
    </div>
  );
}

export default App;
