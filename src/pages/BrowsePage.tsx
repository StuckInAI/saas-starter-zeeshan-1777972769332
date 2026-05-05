import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, Package } from 'lucide-react';
import type { Category, Listing } from '@/types';
import { getCategories, getListings, deleteListing } from '@/lib/store';
import ListingCard from '@/components/listings/ListingCard';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import styles from './BrowsePage.module.css';

export default function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [categories, setCategories] = useState<Category[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<Listing | null>(null);
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');

  const categoryFilter = searchParams.get('category') || '';
  const searchQuery = searchParams.get('q') || '';

  const loadData = useCallback(() => {
    setCategories(getCategories());
    setListings(getListings({ category_id: categoryFilter || undefined, search: searchQuery || undefined }));
  }, [categoryFilter, searchQuery]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      next.set('q', searchInput.trim());
    } else {
      next.delete('q');
    }
    setSearchParams(next);
  }

  function handleCategoryChange(catId: string) {
    const next = new URLSearchParams(searchParams);
    if (catId) {
      next.set('category', catId);
    } else {
      next.delete('category');
    }
    setSearchParams(next);
  }

  function handleClearFilters() {
    setSearchInput('');
    setSearchParams({});
  }

  function handleDeleteRequest(listing: Listing) {
    setDeleteTarget(listing);
  }

  function handleDeleteConfirm() {
    if (!deleteTarget) return;
    deleteListing(deleteTarget.id);
    setDeleteTarget(null);
    loadData();
  }

  const hasFilters = categoryFilter || searchQuery;

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Browse Listings</h1>
          <p className={styles.pageSubtitle}>{listings.length} listing{listings.length !== 1 ? 's' : ''} found</p>
        </div>
      </div>

      <div className={styles.controls}>
        <form onSubmit={handleSearchSubmit} className={styles.searchForm}>
          <div className={styles.searchWrapper}>
            <Search size={16} className={styles.searchIcon} />
            <input
              type="text"
              value={searchInput}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchInput(e.target.value)}
              placeholder="Search listings by title or description..."
              className={styles.searchInput}
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => { setSearchInput(''); const next = new URLSearchParams(searchParams); next.delete('q'); setSearchParams(next); }}
                className={styles.clearSearch}
              >
                <X size={14} />
              </button>
            )}
          </div>
          <Button type="submit" size="md">
            Search
          </Button>
        </form>

        <div className={styles.filterRow}>
          <div className={styles.filterLabel}>
            <SlidersHorizontal size={14} />
            <span>Filter:</span>
          </div>
          <div className={styles.categoryChips}>
            <button
              onClick={() => handleCategoryChange('')}
              className={`${styles.chip} ${!categoryFilter ? styles.chipActive : ''}`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`${styles.chip} ${categoryFilter === cat.id ? styles.chipActive : ''}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
          {hasFilters && (
            <button onClick={handleClearFilters} className={styles.clearFilters}>
              <X size={12} /> Clear all
            </button>
          )}
        </div>
      </div>

      {listings.length === 0 ? (
        <div className={styles.empty}>
          <Package size={48} className={styles.emptyIcon} />
          <h2 className={styles.emptyTitle}>No listings found</h2>
          <p className={styles.emptyText}>
            {hasFilters ? 'Try adjusting your filters or search terms.' : 'Be the first to create a listing!'}
          </p>
          {hasFilters && (
            <Button variant="secondary" onClick={handleClearFilters} size="md">
              Clear filters
            </Button>
          )}
        </div>
      ) : (
        <div className={styles.grid}>
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} onDelete={handleDeleteRequest} />
          ))}
        </div>
      )}

      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete Listing"
      >
        <div className={styles.deleteModal}>
          <p className={styles.deleteMessage}>
            Are you sure you want to delete <strong>"{deleteTarget?.title}"</strong>? This action cannot be undone.
          </p>
          <div className={styles.deleteActions}>
            <Button variant="secondary" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleDeleteConfirm}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
