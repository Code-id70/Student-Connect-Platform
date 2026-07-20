import { useAppContext } from '../../context/AppContext';
import CreatePost from './CreatePost';
import Post from './Post';
import styles from './Feed.module.css';

const Feed = () => {
  const { state } = useAppContext();
  
  return (
    <div className={`${styles.feed} fade-in`}>
      <div className={styles.feedContainer}>
        <h1 className={styles.feedTitle}>Community Feed</h1>
        <CreatePost />
        
        <div className={styles.postsList}>
          {state.posts.length === 0 ? (
            <div className={styles.emptyFeed}>
              <p>No posts yet. Be the first to share something!</p>
            </div>
          ) : (
            state.posts.map(post => (
              <Post key={post.id} post={post} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Feed;