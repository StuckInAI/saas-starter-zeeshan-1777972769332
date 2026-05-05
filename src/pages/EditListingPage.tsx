import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import type { Category, Listing, ListingFormData } from '@/types';
import { getCategories, getListingById, updateListing } from '@/lib/store';
import ListingForm from '@/components/listings/ListingForm';
import styles from './FormPage.module.css';

export default function EditListingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [listing, setListing] = useState<Listing | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setCategories(getCategories());
    if (id) {
      const found = getListingById(id);
      if (found) {
        setListing(found);
      } else {
        setNotFound(true);
      }
    }
  }, [id]);

  function handleSubmit(data: ListingFormData) {
    if (!id) return;
    setIsSubmitting(true);
    updateListing(id, data);
    setIsSubmitting(false);
    setSuccess(true);
    setTimeout(() => {
      navigate(`/listings/${id}`);
    }, 800);
  }

  if (notFound) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <h2>Listing not found</h2>
          <Link to="/listings" className={styles.backLink}><ArrowLeft size={16} /> Back to Listings</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to={id ? `/listings/${id}` : '/listings'} className={styles.backLink}>
          <ArrowLeft size={16} />
          Back to Listing
        </Link>
      </div>

      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Edit Listing</h1>
        <p className={styles.pageSubtitle}>Update the details of your listing below.</p>
      </div>

      <div className={styles.card}>
        {success ? (
          <div className={styles.successState}>
            <CheckCircle size={48} className={styles.successIcon} />
            <p className={styles.successText}>Listing updated successfully! Redirecting...</p>
          </div>
        ) : listing ? (
          <ListingForm
            categories={categories}
            initialData={{
              title: listing.title,
              description: listing.description,
              category_id: listing.category_id,
            }}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitLabel="Save Changes"
          />
        ) : (
          <p className={styles.loading}>Loading...</p>
        )}
      </div>
    </div>
  );
}
