'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';
import {
  Heart,
  LayoutDashboard,
  Calendar,
  BookOpen,
  FileText,
  Users,
  Award,
  CircleDollarSign,
  TrendingUp,
  FolderKanban,
  FileSpreadsheet,
  Images,
  LogOut,
  User,
} from 'lucide-react';

interface SidebarProps {
  isAdmin?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ isAdmin = false }) => {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const donorLinks = [
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { href: '/dashboard/donations', label: 'My Donations', icon: CircleDollarSign },
    { href: '/dashboard/subscriptions', label: 'Recurring Subscriptions', icon: TrendingUp },
    { href: '/dashboard/profile', label: 'Profile Settings', icon: User },
  ];

  const adminLinks = [
    {
      title: 'Overview',
      items: [
        { href: '/admin', label: 'Analytics', icon: LayoutDashboard },
        { href: '/admin/transparency', label: 'Transparency Tracker', icon: TrendingUp },
      ],
    },
    {
      title: 'Content Management',
      items: [
        { href: '/admin/campaigns', label: 'Campaigns CMS', icon: FolderKanban },
        { href: '/admin/events', label: 'Events Manager', icon: Calendar },
        { href: '/admin/blog', label: 'Blog Posts', icon: BookOpen },
        { href: '/admin/stories', label: 'Impact Stories', icon: Award },
        { href: '/admin/gallery', label: 'Media Gallery', icon: Images },
      ],
    },
    {
      title: 'Involvement & Reports',
      items: [
        { href: '/admin/donors', label: 'Donors List', icon: CircleDollarSign },
        { href: '/admin/volunteers', label: 'Volunteers List', icon: Users },
        { href: '/admin/team', label: 'Team Members', icon: Users },
        { href: '/admin/reports', label: 'Donation Reports', icon: FileSpreadsheet },
        { href: '/admin/documents', label: 'NGO Documents', icon: FileText },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-400 border-r border-slate-800 flex flex-col h-screen fixed top-0 left-0 z-30">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800 flex items-center gap-2.5">
        <div className="bg-primary-600 p-1.5 rounded-lg text-white">
          <Heart className="h-4.5 w-4.5 fill-current" />
        </div>
        <div className="flex flex-col">
          <span className="text-white font-bold text-base leading-tight">Nav Disha</span>
          <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest leading-tight">
            {isAdmin ? 'Admin Panel' : 'Donor Portal'}
          </span>
        </div>
      </div>

      {/* Nav Content */}
      <div className="flex-grow py-6 overflow-y-auto px-4">
        {isAdmin ? (
          <div className="flex flex-col gap-7">
            {adminLinks.map((group, gIndex) => (
              <div key={`group-${gIndex}`} className="flex flex-col gap-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider px-3 select-none">
                  {group.title}
                </span>
                <nav className="flex flex-col gap-1">
                  {group.items.map((link) => {
                    const isActive = pathname === link.href;
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 text-sm rounded-xl font-medium transition-all group',
                          isActive
                            ? 'bg-primary-600 text-white shadow-md shadow-primary-600/10'
                            : 'hover:bg-slate-800 hover:text-slate-200'
                        )}
                      >
                        <Icon className={cn('h-4.5 w-4.5 flex-shrink-0', isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300')} />
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            ))}
          </div>
        ) : (
          <nav className="flex flex-col gap-1.5">
            {donorLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl font-medium transition-all group',
                    isActive
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-600/10'
                      : 'hover:bg-slate-800 hover:text-slate-200'
                  )}
                >
                  <Icon className={cn('h-4.5 w-4.5 flex-shrink-0', isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-300')} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        )}
      </div>

      {/* Footer / Sign Out */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-xl font-semibold hover:bg-red-950/20 text-red-400 hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut className="h-4.5 w-4.5" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
