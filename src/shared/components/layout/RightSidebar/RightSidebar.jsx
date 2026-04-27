import { memo } from 'react';
import useMediaQuery from '../../../hooks/useMediaQuery';
import styles from './RightSidebar.module.css';

const PHOTOS = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&q=80',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=200&q=80',
  'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=200&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=200&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200&q=80',
];

const FRIENDS = [
  { id: 1, initials: 'AJ', color: '#e91e63', name: 'Alice Johnson' },
  { id: 2, initials: 'BS', color: '#9c27b0', name: 'Bob Smith' },
  { id: 3, initials: 'CW', color: '#00bcd4', name: 'Carol White' },
  { id: 4, initials: 'DB', color: '#ff9800', name: 'Dan Brown' },
];

const RightSidebar = memo(() => {
  const isWide = useMediaQuery('(min-width: 1200px)');
  if (!isWide) return null;

  return (
    <aside className={styles.sidebar}>

      <div className={styles.section}>
        <div className={styles.title}>Online Friends</div>
        {FRIENDS.map((f) => (
          <div key={f.id} className={styles.row}>
            <div className={styles.avatar} style={{ background: f.color }}>{f.initials}</div>
            <div className={styles.info}>
              <div className={styles.name}>{f.name}</div>
              <div className={styles.status}>Active now</div>
            </div>
            <span className={styles.dot} />
          </div>
        ))}
      </div>

      <hr className={styles.divider} />

      <div className={styles.section}>
        <div className={styles.title}>Recent Photos</div>
        <div className={styles.photoGrid}>
          {PHOTOS.map((src, i) => (
            <img key={i} src={src} alt={`photo ${i + 1}`} className={styles.photo} />
          ))}
        </div>
      </div>

    </aside>
  );
});

RightSidebar.displayName = 'RightSidebar';
export default RightSidebar;
