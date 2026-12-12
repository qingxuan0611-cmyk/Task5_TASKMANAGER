import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from './api';

export default function TaskForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 客户端验证
    if (!title.trim()) {
      setError('Title is required and cannot be empty.');
      return;
    }

    setIsSubmitting(true);
    createTask({ title, description, completed: false, user_id: 1 })
      .then(() => {
        navigate('/'); // 成功后跳回列表页
      })
      .catch(err => {
        // 显示后端返回的错误
        const details = err.response?.data?.error?.details;
        setError(details ? details.join(', ') : 'Error creating task. Please retry.');
        setIsSubmitting(false);
      });
  };

  return (
    <div>
      <h2>Create New Task</h2>
      {error && <p style={{ color: 'red', padding: '10px', background: '#fee' }}>{error}</p >}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', maxWidth: '400px', gap: '15px' }}>
        <div>
          <label style={{ fontWeight: 'bold' }}>Title: *</label><br/>
          <input 
            style={{ width: '100%', padding: '8px' }}
            value={title} 
            onChange={(e) => setTitle(e.target.value)} 
            disabled={isSubmitting} 
            placeholder="e.g., Buy groceries"
          />
        </div>
        
        <div>
          <label style={{ fontWeight: 'bold' }}>Description:</label><br/>
          <textarea 
            style={{ width: '100%', padding: '8px', height: '100px' }}
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            disabled={isSubmitting}
            placeholder="Optional details..."
          />
        </div>
        
        <button 
          type="submit" 
          disabled={isSubmitting} 
          style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          {isSubmitting ? 'Saving...' : 'Create Task'}
        </button>
      </form>
    </div>
  );
}