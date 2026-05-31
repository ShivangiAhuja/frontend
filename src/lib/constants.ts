export const APP_NAME = 'Nav Disha';
export const APP_TAGLINE = 'Lighting the Path of Hope';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
export const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '';

export const DONATION_AMOUNTS = [100, 500, 1000, 2500, 5000, 10000];

export const CAMPAIGN_CATEGORIES = [
  { value: 'education', label: 'Child Education', icon: 'GraduationCap', color: '#2563eb' },
  { value: 'elderly', label: 'Old Age Support', icon: 'Heart', color: '#dc2626' },
  { value: 'animal', label: 'Animal Welfare', icon: 'PawPrint', color: '#16a34a' },
  { value: 'women', label: 'Women Empowerment', icon: 'Users', color: '#9333ea' },
  { value: 'food', label: 'Food Distribution', icon: 'UtensilsCrossed', color: '#ea580c' },
  { value: 'emergency', label: 'Emergency Relief', icon: 'AlertTriangle', color: '#dc2626' },
];

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/campaigns', label: 'Campaigns' },
  { href: '/impact', label: 'Impact' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const STATS = [
  { label: 'Children Helped', value: 12500, icon: 'GraduationCap', suffix: '+' },
  { label: 'Meals Distributed', value: 85000, icon: 'UtensilsCrossed', suffix: '+' },
  { label: 'Animals Rescued', value: 3200, icon: 'PawPrint', suffix: '+' },
  { label: 'Elderly Supported', value: 4800, icon: 'Heart', suffix: '+' },
];

export const TEAM_MEMBERS = [
  { name: 'Dr. Ananya Sharma', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300', bio: 'Visionary leader with 15+ years in social impact.' },
  { name: 'Rajesh Kumar', role: 'Director of Operations', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300', bio: 'Expert in managing large-scale humanitarian projects.' },
  { name: 'Priya Patel', role: 'Head of Programs', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300', bio: 'Dedicated to creating sustainable community programs.' },
  { name: 'Amit Singh', role: 'Finance Director', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=300', bio: 'Ensuring transparent and accountable fund management.' },
];
