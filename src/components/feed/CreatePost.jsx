import { useState } from 'react';
import { useAppContext, ACTION_TYPES } from '../../context/AppContext';
import styles from './CreatePost.module.css';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const { state, dispatch } = useAppContext();
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      setError('Post content cannot be empty');
      return;
    }
    
    const newPost = {
      id: Date.now(),
      username: state.user?.fullName || 'Anonymous Student',
      timestamp: new Date().toLocaleString(),
      content: content.trim(),
      likes: 0,
      liked: false
    };
    
    dispatch({ type: ACTION_TYPES.ADD_POST, payload: newPost });
    setContent('');
    setError('');
  };
  
  return (
    <div className={styles.createPost}>
      <form onSubmit={handleSubmit}>
        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (error) setError('');
          }}
          placeholder="Share your academic thoughts, questions, or resources..."
          rows="4"
          className={error ? styles.error : ''}
        />
        {error && <p className={styles.errorMessage}>{error}</p>}
        <div className={styles.postButton}>
          <button type="submit" className="btn btn-primary">
            Post to Community
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;