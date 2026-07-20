import { useAppContext, ACTION_TYPES } from '../../context/AppContext';
import styles from './Post.module.css';

const Post = ({ post }) => {
  const { dispatch } = useAppContext();
  
  const handleLike = () => {
    dispatch({ type: ACTION_TYPES.TOGGLE_LIKE, payload: post.id });
  };
  
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      dispatch({ type: ACTION_TYPES.DELETE_POST, payload: post.id });
    }
  };
  
  return (
    <article className={`${styles.post} fade-in`}>
      <div className={styles.postHeader}>
        <div className={styles.userInfo}>
          <span className={styles.avatar}>{post.username.charAt(0).toUpperCase()}</span>
          <strong className={styles.username}>{post.username}</strong>
        </div>
        <span className={styles.timestamp}>{post.timestamp}</span>
      </div>
      <p className={styles.postContent}>{post.content}</p>
      <div className={styles.postActions}>
        <button 
          onClick={handleLike}
          className={`${styles.likeButton} ${post.liked ? styles.liked : ''}`}
        >
          <span className={styles.likeIcon}>❤️</span>
          <span>{post.likes} {post.likes === 1 ? 'Like' : 'Likes'}</span>
        </button>
        <button onClick={handleDelete} className={styles.deleteButton}>
          <span>Delete</span>
        </button>
      </div>
    </article>
  );
};

export default Post;