import styles from './Badge.module.css';

type BadgeProps = {
  children: React.ReactNode;
  color?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
};

export default function Badge({ children, color = 'default' }: BadgeProps) {
  return (
    <span className={`${styles.badge} ${styles[color]}`}>
      {children}
    </span>
  );
}
