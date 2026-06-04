'use client';

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle, Download, Heart, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import api from '@/lib/api';
import { formatCurrency } from '@/lib/utils';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const donationId = searchParams.get('id');

  const [donation, setDonation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDonation = async () => {
      if (!donationId || donationId === 'success') {
        setLoading(false);
        return;
      }
      try {
        const token = localStorage.getItem('navdisha_token');
        const response = await api.get(`/donations`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        const list = response.data.data || response.data;
        if (Array.isArray(list)) {
          const match = list.find((d: any) => d.id === donationId);
          if (match) setDonation(match);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDonation();
  }, [donationId]);

  return (
    <Card className="max-w-md w-full text-center p-8 md:p-12 shadow-2xl bg-white border-primary-100 flex flex-col items-center gap-6">

        
        {/* Animated Check */}
        <div className="h-16 w-16 bg-green-50 rounded-full flex items-center justify-center text-green-600 shadow-inner">
          <CheckCircle className="h-10 w-10 fill-current text-green-100 stroke-green-600" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight">
            Thank You for Supporting!
          </h1>
          <p className="text-sm text-slate-400 max-w-xs mx-auto">
            Your transaction was approved and processed successfully.
          </p>
        </div>

        {donation ? (
          <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col gap-2 text-sm text-slate-500 font-medium">
            <div className="flex justify-between">
              <span>Amount Paid:</span>
              <span className="text-slate-800 font-bold">{formatCurrency(donation.amount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Payment ID:</span>
              <span className="text-slate-800 font-semibold truncate max-w-[150px]">{donation.razorpay_payment_id || 'N/A'}</span>
            </div>
            {donation.receipt?.pdf_url && (
              <a
                href={donation.receipt.pdf_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 text-primary-700 hover:text-primary-800 font-bold cursor-pointer text-xs uppercase tracking-wider"
              >
                <Download className="h-4 w-4" />
                Download Tax Certificate
              </a>
            )}
          </div>
        ) : (
          <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col gap-2 text-sm text-slate-500 font-medium">
            <div className="flex justify-between">
              <span>Status:</span>
              <span className="text-green-600 font-bold">Paid & Verified</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-normal mt-1">Tax receipt certificate has been compiled and dispatched to your email address.</p>
          </div>
        )}

        <div className="flex flex-col gap-3 w-full mt-2">
          <Link href="/campaigns">
            <Button variant="primary" fullWidth className="py-2.5">
              Support Other Causes
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" fullWidth className="py-2.5">
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-semibold border-t border-slate-100 pt-4 w-full justify-center">
          <Heart className="h-3.5 w-3.5 fill-current text-primary-500" />
          Lighting the Path of Hope
        </div>
      </Card>
  );
}

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-16 px-4">
      <Suspense fallback={<div>Loading payment details...</div>}>
        <PaymentSuccessContent />
      </Suspense>
    </div>
  );
}
