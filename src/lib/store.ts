import { Category, Listing } from '@/types';

const CATEGORIES_KEY = 'pls_categories';
const LISTINGS_KEY = 'pls_listings';

function generateId(): string {
  return Math.random().toString(36).substring(2, 11) + Date.now().toString(36);
}

const DEFAULT_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Electronics' },
  { id: 'cat-2', name: 'Clothing & Apparel' },
  { id: 'cat-3', name: 'Home & Garden' },
  { id: 'cat-4', name: 'Sports & Outdoors' },
  { id: 'cat-5', name: 'Books & Media' },
  { id: 'cat-6', name: 'Toys & Games' },
  { id: 'cat-7', name: 'Automotive' },
  { id: 'cat-8', name: 'Health & Beauty' },
  { id: 'cat-9', name: 'Food & Grocery' },
  { id: 'cat-10', name: 'Office Supplies' },
];

const SEED_LISTINGS: Listing[] = [
  {
    id: 'lst-1',
    category_id: 'cat-1',
    title: 'Wireless Bluetooth Headphones',
    description: 'Premium over-ear headphones with 30-hour battery life and active noise cancellation. Crystal clear audio for music, calls, and gaming.',
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: 'lst-2',
    category_id: 'cat-1',
    title: 'Mechanical Keyboard',
    description: 'Compact tenkeyless mechanical keyboard with Cherry MX switches. RGB backlight, USB-C, and durable aluminum frame for daily use.',
    created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 4).toISOString(),
  },
  {
    id: 'lst-3',
    category_id: 'cat-2',
    title: 'Classic Denim Jacket',
    description: 'Timeless denim jacket made from 100% organic cotton. Available in multiple sizes and washes. Perfect for layering in any season.',
    created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 3).toISOString(),
  },
  {
    id: 'lst-4',
    category_id: 'cat-3',
    title: 'Indoor Herb Garden Kit',
    description: 'All-in-one starter kit for growing basil, mint, and parsley indoors. Includes pots, soil pellets, and seed packets for a thriving kitchen garden.',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'lst-5',
    category_id: 'cat-4',
    title: 'Adjustable Dumbbells Set',
    description: 'Space-saving adjustable dumbbell set ranging from 5 to 52.5 lbs per hand. Quick-change weight selector, ideal for home gym workouts.',
    created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
    updated_at: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
];

function initStore(): void {
  if (!localStorage.getItem(CATEGORIES_KEY)) {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem(LISTINGS_KEY)) {
    localStorage.setItem(LISTINGS_KEY, JSON.stringify(SEED_LISTINGS));
  }
}

export function getCategories(): Category[] {
  initStore();
  try {
    return JSON.parse(localStorage.getItem(CATEGORIES_KEY) || '[]') as Category[];
  } catch {
    return [];
  }
}

export function getListings(params?: { category_id?: string; search?: string }): Listing[] {
  initStore();
  try {
    const categories = getCategories();
    const catMap: Record<string, string> = {};
    categories.forEach((c) => { catMap[c.id] = c.name; });

    let listings = JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]') as Listing[];
    listings = listings.map((l) => ({ ...l, category_name: catMap[l.category_id] || '' }));

    if (params?.category_id) {
      listings = listings.filter((l) => l.category_id === params.category_id);
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      listings = listings.filter(
        (l) => l.title.toLowerCase().includes(q) || l.description.toLowerCase().includes(q)
      );
    }
    return listings.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  } catch {
    return [];
  }
}

export function getListingById(id: string): Listing | null {
  initStore();
  try {
    const categories = getCategories();
    const catMap: Record<string, string> = {};
    categories.forEach((c) => { catMap[c.id] = c.name; });

    const listings = JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]') as Listing[];
    const found = listings.find((l) => l.id === id);
    if (!found) return null;
    return { ...found, category_name: catMap[found.category_id] || '' };
  } catch {
    return null;
  }
}

export function createListing(data: { title: string; description: string; category_id: string }): Listing {
  initStore();
  const now = new Date().toISOString();
  const listing: Listing = {
    id: 'lst-' + generateId(),
    category_id: data.category_id,
    title: data.title,
    description: data.description,
    created_at: now,
    updated_at: now,
  };
  const listings = JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]') as Listing[];
  listings.push(listing);
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
  return listing;
}

export function updateListing(id: string, data: { title: string; description: string; category_id: string }): Listing | null {
  initStore();
  const listings = JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]') as Listing[];
  const idx = listings.findIndex((l) => l.id === id);
  if (idx === -1) return null;
  const updated: Listing = {
    ...listings[idx],
    title: data.title,
    description: data.description,
    category_id: data.category_id,
    updated_at: new Date().toISOString(),
  };
  listings[idx] = updated;
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
  return updated;
}

export function deleteListing(id: string): boolean {
  initStore();
  const listings = JSON.parse(localStorage.getItem(LISTINGS_KEY) || '[]') as Listing[];
  const filtered = listings.filter((l) => l.id !== id);
  if (filtered.length === listings.length) return false;
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(filtered));
  return true;
}
