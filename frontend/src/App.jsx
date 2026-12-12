import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import TaskList from './TaskList';
import TaskForm from './TaskForm';

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
        <nav style={{ marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Task List</Link>
          <Link to="/new">Create Task</Link>
        </nav>
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/new" element={<TaskForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;