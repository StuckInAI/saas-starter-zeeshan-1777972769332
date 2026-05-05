import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import type { Category, ListingFormData } from '@/types';
import { getCategories, createListing } from '@/lib/store';
import ListingForm from '@/components/listings/ListingForm';
import styles from './FormPage.module.css';

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  function handleSubmit(data: ListingFormData) {
    setIsSubmitting(true);
    const listing = createListing(data);
    setIsSubmitting(false);
    setSuccess(true);
    setTimeout(() => {
      navigate(`/listings/${listing.id}`);
    }, 800);
  }

  return (
    <div className={styles.page}>
      <div className={styles.breadcrumb}>
        <Link to="/listings" className={styles.backLink}>
          <ArrowLeft size={16} />
          Back to Listings
        </Link>
      </div>

      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Create New Listing</h1>
        <p className={styles.pageSubtitle}>Fill in the details below to add your product listing.</p>
      </div>

      <div className={styles.card}>
        {success ? (
          <div className={styles.successState}>
            <CheckCircle size={48} className={styles.successIcon} />
            <p className={styles.successText}>Listing created successfully! Redirecting...</p>
          </div>
        ) : (
          <ListingForm
            categories={categories}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitLabel="Create Listing"
          />
        )}
      </div>
    </div>
  );
}
