import { Outlet } from 'react-router-dom';
import Header from './Header';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <div className={styles.root}>
      <Header />
      <main className={styles.main}>
        <div className={styles.container}>
          <Outlet />
        </div>
      </main>
      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>© {new Date().getFullYear()} ProductListings — All listings are public</p>
        </div>
      </footer>
    </div>
  );
}
