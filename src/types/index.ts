export type Category = {
  id: string;
  name: string;
};

export type Listing = {
  id: string;
  category_id: string;
  category_name?: string;
  title: string;
  description: string;
  created_at: string;
  updated_at: string;
};

export type ListingFormData = {
  title: string;
  description: string;
  category_id: string;
};
