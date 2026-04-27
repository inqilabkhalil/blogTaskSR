import { memo } from 'react';
import PostCard from '../PostCard/PostCard';
import styles from './PostList.module.css';

const PostList = memo(({ posts, loading, error, onDelete }) => {
  if (loading) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner} />
      </div>
    );
  }

  if (error) {
    return <div className={styles.error}>{error}</div>;
  }

  if (!posts.length) {
    return (
      <div className={styles.empty}>
        <h3>No posts yet</h3>
        <p>Be the first to share something!</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onDelete={onDelete} />
      ))}
    </div>
  );
});

PostList.displayName = 'PostList';
export default PostList;
