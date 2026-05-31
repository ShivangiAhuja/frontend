'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { APP_NAME, APP_TAGLINE, NAV_LINKS } from '@/lib/constants';
import { Heart, Facebook, Twitter, Instagram, Linkedin, Youtube, Send, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '../ui/Button';
import { useToast } from '../ui/Toast';

export const Footer: React.FC = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast('Thank you for subscribing to our newsletter!', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t-4 border-primary-600">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary-600 p-2 rounded-xl text-white">
                <Heart className="h-5 w-5 fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              {APP_NAME} is {APP_TAGLINE.toLowerCase()}. We work tirelessly to bring hope, support, and resource solutions to communities in need across India.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-primary-600 hover:text-white transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-primary-600 hover:text-white transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-primary-600 hover:text-white transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-primary-600 hover:text-white transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-primary-600 hover:text-white transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wider uppercase text-sm">Quick Links</h3>
            <ul className="flex flex-col gap-3.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/transparency" className="text-sm hover:text-primary-400 transition-colors">
                  Transparency Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6 tracking-wider uppercase text-sm">Contact Info</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span>Sector-15, Rohini, New Delhi, Delhi 110089</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary-500 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary-500 flex-shrink-0" />
                <span>info@navdisha.org</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-white font-semibold mb-2 tracking-wider uppercase text-sm">Newsletter</h3>
              <p className="text-xs text-slate-400">Subscribe for impact stories, monthly newsletters, and event updates.</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2 w-full">
              <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm transition-all"
                required
              />
              <Button type="submit" variant="primary" size="sm" className="px-4 py-2.5 h-auto">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <hr className="my-12 border-slate-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Nav Disha Foundation. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400">Terms of Use</a>
            <a href="#" className="hover:text-slate-400">Refund Policy</a>
            <a href="#" className="hover:text-slate-400">80G Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
