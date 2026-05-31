'use client';

import React from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { XCircle, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function PaymentFailurePage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-16 px-4">
      <Card className="max-w-md w-full text-center p-8 md:p-12 shadow-2xl bg-white border-red-100 flex flex-col items-center gap-6">
        
        {/* Animated Check */}
        <div className="h-16 w-16 bg-red-50 rounded-full flex items-center justify-center text-red-600">
          <XCircle className="h-10 w-10 fill-current text-red-100 stroke-red-600" />
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 leading-tight">
            Donation Failed
          </h1>
          <p className="text-sm text-slate-400 max-w-xs mx-auto">
            Unfortunately, the payment gateway rejected this transaction. No funds were debited.
          </p>
        </div>

        <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col gap-2 text-xs text-slate-500 text-left leading-relaxed">
          <div className="flex gap-2">
            <AlertCircle className="h-4 w-4 text-orange-500 flex-shrink-0 mt-0.5" />
            <span>Common resolution items:</span>
          </div>
          <ul className="list-disc list-inside pl-1 flex flex-col gap-1 text-[11px] text-slate-400">
            <li>Ensure sufficient balance / credit limit exists.</li>
            <li>Double-check UPI PIN or OTP verification codes.</li>
            <li>Do not close checkout popups before flow completes.</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 w-full mt-2">
          <Link href="/campaigns">
            <Button variant="primary" fullWidth className="py-2.5">
              Try Again
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" fullWidth className="py-2.5">
              Back to Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
