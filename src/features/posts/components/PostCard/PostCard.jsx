import { useState, useMemo, useRef, useEffect } from 'react';
import { Heart, Share2, Trash2, MoreVertical } from 'lucide-react';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import styles from './PostCard.module.css';

dayjs.extend(relativeTime);

const COLORS = ['#1877F2', '#e91e63', '#9c27b0', '#00bcd4', '#ff9800', '#4caf50'];

function hashColor(str = '') {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return COLORS[h % COLORS.length];
}

function getInitials(name = '') {
  return name.trim().split(/\s+/).map((w) => w[0]?.toUpperCase() ?? '').slice(0, 2).join('');
}

export default function PostCard({ post, onDelete }) {
  const [liked,    setLiked]    = useState(false);
  const [likes,    setLikes]    = useState(post.likes ?? 0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const color    = useMemo(() => hashColor(post.title), [post.title]);
  const initials = useMemo(() => getInitials(post.title) || '?', [post.title]);
  const timeAgo  = useMemo(() => (post.date ? dayjs(post.date).fromNow() : 'just now'), [post.date]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikes((prev) => (liked ? prev - 1 : prev + 1));
  };

  const handleDelete = () => {
    setMenuOpen(false);
    onDelete?.(post.id);
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.avatar} style={{ background: color }}>{initials}</div>
        <div className={styles.meta}>
          <strong className={styles.name}>{post.title || 'Untitled'}</strong>
          <span className={styles.time}>{timeAgo}</span>
        </div>
        <div className={styles.menuWrap} ref={menuRef}>
          <button className={styles.iconBtn} onClick={() => setMenuOpen((p) => !p)} title="More">
            <MoreVertical size={18} />
          </button>
          {menuOpen && (
            <div className={styles.dropdown}>
              <button className={`${styles.dropItem} ${styles.danger}`} onClick={handleDelete}>
                <Trash2 size={14} /> Delete post
              </button>
            </div>
          )}
        </div>
      </div>

      {post.image && (
        <img src={post.image} alt="post" className={styles.postImage} />
      )}
      {post.body && <p className={styles.desc}>{post.body}</p>}

      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${liked ? styles.liked : ''}`}
          onClick={handleLike}
          title={liked ? 'Unlike' : 'Like'}
        >
          <Heart size={17} fill={liked ? 'currentColor' : 'none'} />
          <span>{liked ? 'Liked' : 'Like'}{likes > 0 ? ` · ${likes}` : ''}</span>
        </button>

        <button
          className={styles.actionBtn}
          onClick={() => navigator.clipboard?.writeText(window.location.href)}
          title="Share"
        >
          <Share2 size={17} />
          <span>Share</span>
        </button>

        <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={handleDelete} title="Delete">
          <Trash2 size={17} />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
}
