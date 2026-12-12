import { useEffect, useState } from 'react';
import { getTasks, deleteTask } from './api';

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  const loadTasks = () => {
    setLoading(true);
    const params = {};
    if (filter === 'completed') params.completed = true;
    if (filter === 'pending') params.completed = false;

    getTasks(params)
      .then(res => {
        setTasks(res.data);
        setError(null);
      })
      .catch(err => setError('Failed to load tasks. Please retry.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadTasks(); }, [filter]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(id).then(() => loadTasks());
    }
  };

  if (loading) return <p>Loading tasks...</p >;
  if (error) return <p style={{ color: 'red' }}>{error} <button onClick={loadTasks}>Retry</button></p >;

  return (
    <div>
      <h2>Task List</h2>
      <div style={{ marginBottom: '15px' }}>
        <label>Filter: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {tasks.length === 0 ? (
        <p>No tasks found.</p >
      ) : (
        <ul style={{ paddingLeft: '20px' }}>
          {tasks.map(task => (
            <li key={task.id} style={{ margin: '10px 0', fontSize: '18px' }}>
              <strong>{task.title}</strong> - {task.completed ? '✅ Done' : '⏳ Pending'}
              <button 
                onClick={() => handleDelete(task.id)} 
                style={{ marginLeft: '15px', color: 'red', cursor: 'pointer' }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}