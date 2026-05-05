import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Tag, Clock, Calendar } from 'lucide-react';
import type { Listing } from '@/types';
import { getListingById, deleteListing } from '@/lib/store';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import styles from './ListingDetailPage.module.css';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    if (id) {
      const found = getListingById(id);
      if (found) {
        setListing(found);
      } else {
        setNotFound(true);
      }
    }
  }, [id]);

  function handleDelete() {
    if (!id) return;
    deleteListing(id);
    navigate('/listings');
  }

  if (notFound) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <h2 className={styles.notFoundTitle}>Listing not found</h2>
          <p className={styles.notFoundText}>This listing may have been deleted or does not exist.</p>
          <Link to="/listings" className={styles.backLink}>
            <ArrowLeft size={16} /> Back to Listings
          </Link>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>Loading...</div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/listings" className={styles.backLink}>
          <ArrowLeft size={16} />
          Back to Listings
        </Link>
      </div>

      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.meta}>
            {listing.category_name && (
              <Badge color="primary">
                <Tag size={11} style={{ marginRight: 4 }} />
                {listing.category_name}
              </Badge>
            )}
          </div>
          <div className={styles.cardActions}>
            <Link to={`/listings/${listing.id}/edit`} className={styles.editBtn}>
              <Pencil size={15} />
              Edit
            </Link>
            <Button variant="danger" size="sm" onClick={() => setShowDeleteModal(true)}>
              <Trash2 size={15} />
              Delete
            </Button>
          </div>
        </div>

        <h1 className={styles.title}>{listing.title}</h1>

        <div className={styles.timestamps}>
          <span className={styles.timestamp}>
            <Calendar size={13} />
            Created {formatDate(listing.created_at)}
          </span>
          {listing.updated_at !== listing.created_at && (
            <span className={styles.timestamp}>
              <Clock size={13} />
              Updated {formatDate(listing.updated_at)}
            </span>
          )}
        </div>

        <div className={styles.divider} />

        <div className={styles.descriptionSection}>
          <h2 className={styles.descriptionLabel}>Description</h2>
          <p className={styles.description}>{listing.description}</p>
        </div>
      </div>

      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Listing"
      >
        <div className={styles.deleteModal}>
          <p className={styles.deleteMessage}>
            Are you sure you want to delete <strong>"{listing.title}"</strong>? This action cannot be undone.
          </p>
          <div className={styles.deleteActions}>
            <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDelete}>
              Delete Listing
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
