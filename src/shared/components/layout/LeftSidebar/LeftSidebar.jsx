import { memo } from 'react';
import { Home, FileText, Users, ShoppingBag, UserRound, Settings, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../../../theme/ThemeContext';
import useMediaQuery from '../../../hooks/useMediaQuery';
import styles from './LeftSidebar.module.css';

const NAV_ITEMS = [
  { icon: Home,        label: 'Home' },
  { icon: FileText,    label: 'Pages' },
  { icon: Users,       label: 'Groups' },
  { icon: ShoppingBag, label: 'Marketplace' },
  { icon: UserRound,   label: 'Friends' },
  { icon: Settings,    label: 'Settings' },
];

const LeftSidebar = memo(({ open, onClose }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const isDesktop = useMediaQuery('(min-width: 900px)');

  const content = (
    <>
      <nav className={styles.nav}>
        {NAV_ITEMS.map(({ icon: Icon, label }, i) => (
          <div key={label} className={`${styles.navItem} ${i === 0 ? styles.active : ''}`}>
            <Icon size={20} />
            <span>{label}</span>
          </div>
        ))}
      </nav>

      <div className={styles.footer}>
        <span className={styles.themeLabel}>
          {darkMode ? <Moon size={15} /> : <Sun size={15} />}
          {darkMode ? 'Dark' : 'Light'}
        </span>
        <button
          className={styles.toggle}
          onClick={toggleDarkMode}
          data-on={darkMode}
          aria-label="Toggle theme"
        >
          <span className={styles.thumb} data-on={darkMode} />
        </button>
      </div>
    </>
  );

  if (isDesktop) {
    return <aside className={styles.sidebar}>{content}</aside>;
  }

  return (
    <>
      {open && <div className={styles.overlay} onClick={onClose} />}
      <aside className={`${styles.sidebar} ${open ? '' : styles.closed}`}>{content}</aside>
    </>
  );
});

LeftSidebar.displayName = 'LeftSidebar';
export default LeftSidebar;
