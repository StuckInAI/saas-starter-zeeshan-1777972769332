import { Link, useLocation } from 'react-router-dom';
import { Package, PlusCircle } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/listings" className={styles.brand}>
          <Package size={24} />
          <span>ProductListings</span>
        </Link>
        <nav className={styles.nav}>
          <Link
            to="/listings"
            className={`${styles.navLink} ${location.pathname === '/listings' ? styles.active : ''}`}
          >
            Browse
          </Link>
          <Link to="/listings/new" className={styles.createBtn}>
            <PlusCircle size={16} />
            <span>New Listing</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
