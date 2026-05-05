import { Link } from 'react-router-dom';
import { Pencil, Trash2, Tag } from 'lucide-react';
import type { Listing } from '@/types';
import Badge from '@/components/ui/Badge';
import styles from './ListingCard.module.css';

type ListingCardProps = {
  listing: Listing;
  onDelete: (listing: Listing) => void;
};

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function ListingCard({ listing, onDelete }: ListingCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        {listing.category_name && (
          <Badge color="primary">
            <Tag size={10} style={{ marginRight: 4 }} />
            {listing.category_name}
          </Badge>
        )}
        <span className={styles.time}>{timeAgo(listing.created_at)}</span>
      </div>
      <Link to={`/listings/${listing.id}`} className={styles.title}>
        {listing.title}
      </Link>
      <p className={styles.description}>{listing.description}</p>
      <div className={styles.actions}>
        <Link to={`/listings/${listing.id}/edit`} className={styles.editBtn}>
          <Pencil size={14} />
          Edit
        </Link>
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(listing)}
          aria-label="Delete listing"
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </div>
  );
}
