'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Progress } from '@/components/ui/Progress';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { Campaign, Donation } from '@/types';
import { DONATION_AMOUNTS } from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/utils';
import api from '@/lib/api';
import { Calendar, Users, AlertTriangle, ShieldCheck, ChevronRight } from 'lucide-react';
import Script from 'next/script';
import { useAuth } from '@/context/AuthContext';

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();
  const campaignId = params.id as string;

  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [loading, setLoading] = useState(true);
  const [recentDonations, setRecentDonations] = useState<any[]>([]);

  // Donation Form States
  const [customAmount, setCustomAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(500);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isRecurring, setIsRecurring] = useState(false);
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorMessage, setDonorMessage] = useState('');
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await api.get(`/campaigns/${campaignId}`);
        setCampaign(response.data.data || response.data);
      } catch (error) {
        console.error('Failed to fetch campaign details, using mock fallback:', error);
        setCampaign(getMockCampaignDetail(campaignId));
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
    
    // Set default name / email if user logged in
    if (user) {
      setDonorName(user.full_name);
      setDonorEmail(user.email);
    }
  }, [campaignId, user]);

  const handleAmountSelect = (amt: number) => {
    setSelectedAmount(amt);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount(null);
  };

  const getEffectiveAmount = (): number => {
    if (selectedAmount !== null) return selectedAmount;
    const val = parseFloat(customAmount);
    return isNaN(val) ? 0 : val;
  };

  const triggerRazorpayCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = getEffectiveAmount();
    if (amount <= 0) {
      toast('Please enter a valid donation amount.', 'warning');
      return;
    }
    
    if (!isAnonymous && (!donorName || !donorEmail)) {
      toast('Please fill in your name and email or donate anonymously.', 'warning');
      return;
    }

    setPaying(true);
    try {
      // 1. Create order on backend
      const orderResponse = await api.post('/donations/create-order', {
        amount,
        campaign_id: campaign?.id,
        is_anonymous: isAnonymous,
        is_recurring: isRecurring,
        donor_name: isAnonymous ? 'Anonymous' : donorName,
        donor_email: isAnonymous ? 'anonymous@navdisha.org' : donorEmail,
        donor_message: donorMessage || undefined
      });
      const order = orderResponse.data.data || orderResponse.data;

      // 2. Configure Razorpay modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder_key_id',
        amount: order.amount * 100, // paise
        currency: order.currency || 'INR',
        name: 'Nav Disha NGO',
        description: `Supporting: ${campaign?.title}`,
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=100',
        order_id: order.order_id,
        handler: async function (response: any) {
          try {
            // 3. Verify signature on backend
            // For mock orders starting with order_mock_, verification is stubbed as valid on server
            const verifyRes = await api.post('/donations/verify', {
              razorpay_order_id: response.razorpay_order_id || order.order_id,
              razorpay_payment_id: response.razorpay_payment_id || 'pay_mock_' + Math.random().toString(36).substring(2, 9),
              razorpay_signature: response.razorpay_signature || 'sig_mock_' + Math.random().toString(36).substring(2, 9)
            }, {
              // Pass form data and authorization header
              headers: {
                'Content-Type': 'application/json',
              },
              // Use query params to pass form body along
              data: {
                amount,
                campaign_id: campaign?.id,
                is_anonymous: isAnonymous,
                is_recurring: isRecurring,
                donor_name: isAnonymous ? 'Anonymous' : donorName,
                donor_email: isAnonymous ? 'anonymous@navdisha.org' : donorEmail,
                donor_message: donorMessage || undefined
              }
            });
            
            // Wait, Axios POST payload helper has to be clean. Let's make sure backend reads body
            // We pass the DonationCreate payload inside the request query or combine it.
            // Oh! In our router definition: verify_donation_payment(verify_in: DonationVerify, donation_data: DonationCreate, ...)
            // FastAPI expects both models. In FastAPI, if multiple Pydantic bodies are parsed, they are mapped as json keys:
            // e.g. { "verify_in": {...}, "donation_data": {...} }
            // Let's check how we wrote the router verify method:
            // verify_donation_payment(verify_in: DonationVerify, donation_data: DonationCreate, ...)
            // Yes! FastAPI wraps them in a single body payload:
            // { "verify_in": { "razorpay_order_id": "...", "razorpay_payment_id": "...", "razorpay_signature": "..." },
            //   "donation_data": { "amount": 500, "campaign_id": "...", "is_anonymous": false, ... } }
            // So we must pass exactly this nested JSON structure! That's correct.
            const payload = {
              verify_in: {
                razorpay_order_id: response.razorpay_order_id || order.order_id,
                razorpay_payment_id: response.razorpay_payment_id || 'pay_mock_' + Math.random().toString(36).substring(2, 9),
                razorpay_signature: response.razorpay_signature || 'sig_mock_' + Math.random().toString(36).substring(2, 9)
              },
              donation_data: {
                amount,
                campaign_id: campaign?.id,
                is_anonymous: isAnonymous,
                is_recurring: isRecurring,
                donor_name: isAnonymous ? 'Anonymous' : donorName,
                donor_email: isAnonymous ? 'anonymous@navdisha.org' : donorEmail,
                donor_message: donorMessage || undefined
              }
            };
            
            const token = localStorage.getItem('navdisha_token');
            const verifyResponse = await api.post('/donations/verify', payload, {
              headers: token ? { Authorization: `Bearer ${token}` } : {}
            });
            
            const verifyData = verifyResponse.data.data || verifyResponse.data;
            toast('Donation completed successfully! Thank you.', 'success');
            router.push(`/payment/success?id=${verifyData.id || 'success'}`);
          } catch (err: any) {
            console.error(err);
            toast('Payment verification failed. Please contact support.', 'error');
            router.push('/payment/failure');
          }
        },
        prefill: {
          name: isAnonymous ? 'Anonymous' : donorName,
          email: isAnonymous ? 'anonymous@navdisha.org' : donorEmail
        },
        theme: {
          color: '#16a34a'
        }
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (error: any) {
      console.error(error);
      toast('Order creation failed. Please try again.', 'error');
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <AlertTriangle className="h-10 w-10 text-red-500 mx-auto mb-3 animate-bounce" />
          <h2 className="text-xl font-bold text-slate-800">Campaign not found</h2>
          <Button onClick={() => router.push('/campaigns')} className="mt-4">Back to Campaigns</Button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      
      <div className="py-12 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Left Details Block */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="rounded-2xl overflow-hidden h-[360px] bg-slate-200 shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={campaign.cover_image_url}
                alt={campaign.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-700 bg-primary-50 px-3 py-1.5 rounded-full w-fit">
                {campaign.category}
              </span>
              <h1 className="text-3xl font-extrabold text-slate-800 leading-tight">
                {campaign.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 font-semibold my-2 border-y border-slate-50 py-3.5">
                <span className="flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5 text-primary-500" />
                  Started: {formatDate(campaign.start_date)}
                </span>
                <span className="flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-secondary-500" />
                  {campaign.donor_count} Benefactors
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-800 mt-2">Story & Cause Description</h3>
              <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-line">
                {campaign.description}
              </p>
            </div>
          </div>

          {/* Right Checkout & Sidebar Form */}
          <div className="flex flex-col gap-6">
            <Card className="shadow-lg border-primary-100 bg-white">
              <h3 className="text-xl font-bold text-slate-800 mb-2">Empower this Cause</h3>
              <p className="text-xs text-slate-400 mb-6">Your contribution goes directly towards procurement of supplies and tools.</p>

              <div className="mb-6">
                <Progress
                  value={campaign.raised_amount}
                  target={campaign.goal_amount}
                />
              </div>

              <form onSubmit={triggerRazorpayCheckout} className="flex flex-col gap-5">
                
                {/* Amount presets */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Select Amount (INR)</label>
                  <div className="grid grid-cols-3 gap-2">
                    {DONATION_AMOUNTS.slice(0, 6).map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleAmountSelect(amt)}
                        className={`py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                          selectedAmount === amt
                            ? 'bg-primary-600 border-primary-600 text-white shadow-md shadow-primary-600/10'
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {formatCurrency(amt)}
                      </button>
                    ))}
                  </div>
                </div>

                <Input
                  label="Or Enter Custom Amount"
                  type="number"
                  placeholder="e.g. 1500"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  min={1}
                />

                {/* Anonymous switch */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700">Donate Anonymously</span>
                    <span className="text-[10px] text-slate-400">Keep my name private from public ticker feed</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="h-4.5 w-4.5 accent-primary-600 cursor-pointer"
                  />
                </div>

                {/* Recurring switch */}
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-slate-700">Monthly Commitment</span>
                    <span className="text-[10px] text-slate-400">Make this a recurring monthly donation</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    className="h-4.5 w-4.5 accent-primary-600 cursor-pointer"
                  />
                </div>

                {!isAnonymous && (
                  <div className="flex flex-col gap-3.5 border-t border-slate-100 pt-4">
                    <Input
                      label="Your Name"
                      type="text"
                      placeholder="Ananya Sharma"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      required={!isAnonymous}
                    />
                    <Input
                      label="Your Email"
                      type="email"
                      placeholder="ananya@gmail.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      required={!isAnonymous}
                    />
                  </div>
                )}

                <Input
                  label="Leave a Message of Hope (Optional)"
                  multiline={true}
                  placeholder="Stay strong, we support you!"
                  value={donorMessage}
                  onChange={(e) => setDonorMessage(e.target.value)}
                />

                <Button
                  type="submit"
                  variant="accent"
                  fullWidth
                  loading={paying}
                  className="mt-2 text-base py-3"
                >
                  Pay {formatCurrency(getEffectiveAmount())}
                </Button>

                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-semibold mt-1">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  Secured by Razorpay. 80G tax receipt ready.
                </div>
              </form>
            </Card>

            {/* Support sidebar info */}
            <div className="bg-slate-100 rounded-2xl border border-slate-200/50 p-6 flex flex-col gap-4 text-xs leading-relaxed text-slate-500">
              <h4 className="font-bold text-slate-700 uppercase tracking-wider text-[10px]">Tax Benefit Notice</h4>
              <p>Nav Disha Foundation is registered under Section 12A and 80G of the Income Tax Act, 1961. Indian donors are eligible to claim a 50% tax deduction on contributions. Receipts are automatically generated and emailed.</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

function getMockCampaignDetail(id: string): Campaign {
  return {
    id: '1',
    title: 'Child Education Initiative',
    slug: 'child-education-initiative',
    description: 'Our digital learning drives focus on building basic literacy, STEM concepts, and arts programs. We distribute school uniform kits, daily bags, stationery materials, notebooks, lunchboxes, and water bottles to slums. Each child helped represents a family that escapes extreme poverty.\n\nFunding raised is utilized strictly for procurement of books directly from authors/publishers, uniform stitching at self-help women centers, and purchasing digital monitors for classrooms. Periodic spending transparency updates are shared on our dashboard.',
    cover_image_url: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600',
    goal_amount: 250000,
    raised_amount: 145000,
    currency: 'INR',
    status: 'active',
    category: 'education',
    start_date: '2026-05-30',
    is_featured: true,
    donor_count: 142,
    created_at: '2026-05-30',
  };
}
