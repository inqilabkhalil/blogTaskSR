import { useState } from 'react';
import { Search, Mail, Bell, Menu, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../../../theme/ThemeContext';
import useMediaQuery from '../../../hooks/useMediaQuery';
import styles from './Header.module.css';

const Header = ({ onMenuClick, onSearchChange }) => {
  const { darkMode, toggleDarkMode } = useTheme();
  const isDesktop = useMediaQuery('(min-width: 900px)');
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearchChange?.(input);
  };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {!isDesktop && (
          <button className={styles.iconBtn} onClick={onMenuClick} title="Menu">
            <Menu size={22} />
          </button>
        )}
        <span className={styles.logo}>Social Network</span>
      </div>

      <form className={styles.searchBox} onSubmit={handleSubmit}>
        <input
          className={styles.searchInput}
          placeholder="Search posts…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit" className={styles.searchBtn} title="Search">
          <Search size={15} />
        </button>
      </form>

      <div className={styles.actions}>
        <button className={styles.iconBtn} onClick={toggleDarkMode} title={darkMode ? 'Light mode' : 'Dark mode'}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className={styles.badgeWrap}>
          <button className={styles.iconBtn} title="Messages"><Mail size={21} /></button>
          <span className={styles.badge}>1</span>
        </div>

        <div className={styles.badgeWrap}>
          <button className={styles.iconBtn} title="Notifications"><Bell size={21} /></button>
          <span className={styles.badge}>7</span>
        </div>

        <div className={styles.avatar}>SR</div>
      </div>
    </header>
  );
};

export default Header;
