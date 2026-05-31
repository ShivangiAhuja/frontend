export interface User {
  id: string;
  email: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  role: 'donor' | 'volunteer' | 'admin';
  is_active: boolean;
  created_at: string;
}

export interface Campaign {
  id: string;
  title: string;
  slug: string;
  description: string;
  short_description?: string;
  cover_image_url: string;
  goal_amount: number;
  raised_amount: number;
  currency: string;
  status: 'draft' | 'active' | 'completed' | 'paused';
  category: string;
  start_date: string;
  end_date?: string;
  is_featured: boolean;
  donor_count: number;
  created_at: string;
}

export interface Donation {
  id: string;
  amount: number;
  currency: string;
  donor_id?: string;
  donor_name?: string;
  donor_email?: string;
  campaign_id: string;
  campaign?: Campaign;
  payment_status: 'pending' | 'captured' | 'failed' | 'refunded';
  is_anonymous: boolean;
  is_recurring: boolean;
  donor_message?: string;
  created_at: string;
}

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  interests: string;
  availability: string;
  message?: string;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  slug: string;
  description: string;
  cover_image_url: string;
  location: string;
  event_date: string;
  end_date?: string;
  max_participants?: number;
  registered_count: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  category: string;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  cover_image_url: string;
  author_id: string;
  author?: User;
  status: 'draft' | 'published';
  category: string;
  published_at?: string;
  tags: string[];
  created_at: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_role: string;
  author_avatar_url?: string;
  content: string;
  rating: number;
  is_featured: boolean;
}

export interface ImpactStory {
  id: string;
  title: string;
  slug: string;
  content: string;
  cover_image_url: string;
  campaign_id?: string;
  campaign?: Campaign;
  beneficiary_count?: number;
  location?: string;
  is_featured: boolean;
  created_at: string;
}

export interface NGOReport {
  id: string;
  title: string;
  report_type: string;
  financial_year: string;
  description?: string;
  file_url: string;
  is_public: boolean;
  download_count: number;
  created_at: string;
}

export interface Receipt {
  id: string;
  receipt_number: string;
  donation_id: string;
  donor_name: string;
  amount: number;
  pdf_url?: string;
  issued_at: string;
  financial_year: string;
}

export interface DashboardStats {
  total_donations: number;
  total_donors: number;
  total_campaigns: number;
  total_volunteers: number;
  total_events: number;
  total_amount_raised: number;
}

export interface MonthlyDonation {
  month: string;
  amount: number;
  count: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}
