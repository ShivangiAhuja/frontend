"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Users, Heart, Megaphone, FileText } from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/hooks/useAuth";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalDonations: 0,
    activeCampaigns: 0,
    totalDonors: 0,
    pendingVolunteers: 0,
  });

  useEffect(() => {
    // Fetch real stats
    api.get("/analytics/admin/stats").then(res => {
      if(res.data) setStats(res.data);
    }).catch(err => {
      console.log("Using mock admin stats");
      setStats({
        totalDonations: 450000,
        activeCampaigns: 12,
        totalDonors: 145,
        pendingVolunteers: 8,
      });
    });
  }, []);

  const statItems = [
    { label: "Total Raised (INR)", value: `₹${stats.totalDonations.toLocaleString()}`, icon: Heart, color: "text-primary-600", bg: "bg-primary-50" },
    { label: "Active Campaigns", value: stats.activeCampaigns, icon: Megaphone, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Total Donors", value: stats.totalDonors, icon: Users, color: "text-green-500", bg: "bg-green-50" },
    { label: "Volunteer Requests", value: stats.pendingVolunteers, icon: FileText, color: "text-orange-500", bg: "bg-orange-50" },
  ];

  return (
    <DashboardLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Admin Overview</h1>
          <p className="text-slate-500">Welcome back, {user?.full_name || "Admin"}. Here's what's happening.</p>
        </div>
        <button className="bg-primary-600 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm hover:bg-primary-700 transition">
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statItems.map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4">
            <div className={`p-3 rounded-xl w-fit ${item.bg}`}>
              <item.icon className={`h-6 w-6 ${item.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{item.label}</p>
              <h3 className="text-2xl font-bold text-slate-800">{item.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <a href="/admin/campaigns" className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-center font-medium text-slate-700 transition">
              Manage Campaigns
            </a>
            <a href="/admin/donations" className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-center font-medium text-slate-700 transition">
              View All Donations
            </a>
            <a href="/admin/volunteers" className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-center font-medium text-slate-700 transition">
              Review Volunteers
            </a>
            <a href="/admin/blogs" className="p-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-center font-medium text-slate-700 transition">
              Publish Blog Post
            </a>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Recent System Activity</h2>
          <ul className="space-y-4 flex-1">
            <li className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <p className="text-sm text-slate-600 flex-1">New donation of ₹5,000 received for <strong>Child Education</strong></p>
              <span className="text-xs text-slate-400">10m ago</span>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <p className="text-sm text-slate-600 flex-1">New volunteer application from <strong>Rahul Sharma</strong></p>
              <span className="text-xs text-slate-400">2h ago</span>
            </li>
            <li className="flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-orange-500"></div>
              <p className="text-sm text-slate-600 flex-1">Campaign <strong>Animal Rescue</strong> reached 80% of goal</p>
              <span className="text-xs text-slate-400">1d ago</span>
            </li>
          </ul>
        </div>
      </div>
    </DashboardLayout>
  );
}