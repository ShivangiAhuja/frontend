"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card } from "@/components/ui/Card";
import { Heart, FileText, CalendarCheck, TrendingUp } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

export default function DonorDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalDonated: 0,
    donationCount: 0,
    campaignsSupported: 0,
  });

  useEffect(() => {
    // Fetch real stats
    api.get("/analytics/donor/stats").then(res => {
      if(res.data) setStats(res.data);
    }).catch(err => {
      console.log("Using mock stats");
      setStats({
        totalDonated: 12500,
        donationCount: 5,
        campaignsSupported: 3,
      });
    });
  }, []);

  const statItems = [
    { label: "Total Donated", value: `₹${stats.totalDonated.toLocaleString()}`, icon: Heart, color: "text-red-500", bg: "bg-red-50" },
    { label: "Donations Made", value: stats.donationCount, icon: FileText, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Campaigns Supported", value: stats.campaignsSupported, icon: TrendingUp, color: "text-green-500", bg: "bg-green-50" },
    { label: "Events Joined", value: 1, icon: CalendarCheck, color: "text-purple-500", bg: "bg-purple-50" },
  ];

  return (
    <DashboardLayout>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Welcome back, {user?.full_name || "Donor"}</h1>
        <p className="text-slate-500">Here's the impact you've made so far.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statItems.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`p-4 rounded-xl ${item.bg}`}>
              <item.icon className={`h-6 w-6 ${item.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Recent Donations</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
              <div>
                <h4 className="font-semibold text-slate-800">Child Education Initiative</h4>
                <p className="text-sm text-slate-500">Jan 12, 2026</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-slate-800">₹5,000</span>
                <p className="text-xs text-green-600 font-medium">Successful</p>
              </div>
            </div>
            <div className="flex justify-between items-center p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
              <div>
                <h4 className="font-semibold text-slate-800">Animal Rescue Shelter</h4>
                <p className="text-sm text-slate-500">Nov 05, 2025</p>
              </div>
              <div className="text-right">
                <span className="font-bold text-slate-800">₹2,500</span>
                <p className="text-xs text-green-600 font-medium">Successful</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col items-center text-center justify-center">
          <Heart className="h-12 w-12 text-primary-500 mb-4" />
          <h3 className="font-bold text-slate-800 mb-2">Thank you for your generosity!</h3>
          <p className="text-sm text-slate-500 mb-6">Your contributions are lighting up lives and creating sustainable change.</p>
          <a href="/campaigns" className="text-primary-600 font-semibold text-sm hover:underline">Explore More Causes</a>
        </div>
      </div>
    </DashboardLayout>
  );
}