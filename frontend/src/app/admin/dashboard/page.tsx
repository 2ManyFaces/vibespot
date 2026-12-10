"use client";

import { API_URL } from '@/lib/api';
import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { ArrowUpRight } from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell, PieChart, Pie, Legend
} from 'recharts';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      const token = Cookies.get('auth_token');
      try {
        const res = await fetch(`${API_URL}/admin/stats`, {
          headers: {
            "Authorization": `Bearer ${token}`,
            "Accept": "application/json"
          }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data.data);
        }
      } catch (err) {
        console.error("error fetching stats", err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 sm:h-32 rounded-2xl bg-[var(--bg-elevated)] animate-pulse border border-[var(--border)]" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-[300px] sm:h-[400px] rounded-2xl bg-[var(--bg-elevated)] animate-pulse border border-[var(--border)]" />
          <div className="h-[300px] sm:h-[400px] rounded-2xl bg-[var(--bg-elevated)] animate-pulse border border-[var(--border)]" />
        </div>
      </div>
    );
  }

  const statCards = [
    { label: "Total Users", value: stats?.total_users || 0, href: "/admin/users", linkText: "View Users" },
    { label: "Total Places", value: stats?.total_places || 0, href: "/admin/places", linkText: "View Places" },
    { label: "Active Events", value: stats?.total_events || 0, href: "/admin/events", linkText: "View Events" },
    { label: "Total Reviews", value: stats?.total_reviews || 0, href: "/admin/reviews", linkText: "View Reviews" },
  ];

  const COLORS = ['#0ea5e9', '#f43f5e', '#38bdf8', '#fb7185', '#0284c7', '#7dd3fc'];

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-700">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {statCards.map((stat, i) => (
          <a key={i} href={stat.href} className="admin-card group flex flex-col justify-between gap-4 sm:gap-6 p-4 sm:p-6 min-w-0">
            <p className="text-xs sm:text-[15px] truncate" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
            <div>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tabular-nums tracking-tight" style={{ color: 'var(--text-primary)' }}>{stat.value}</h3>
              <p className="mt-2 sm:mt-3 inline-flex items-center gap-1 text-xs sm:text-sm font-medium" style={{ color: 'var(--accent-brand)' }}>
                {stat.linkText} <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden />
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
        {/* User Growth Chart */}
        <div className="admin-card p-4 sm:p-8 flex flex-col gap-4 sm:gap-6 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="font-bold text-[var(--text-primary)]">User Growth</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">New Registrations (Last 7 Days)</p>
              </div>
            </div>
          </div>
          <div className="h-[240px] sm:h-[300px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats?.user_growth || []}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-brand)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-brand)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-muted)', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis 
                  hide 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="users" 
                  stroke="var(--accent-brand)" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorUsers)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Review Activity Chart */}
        <div className="admin-card p-4 sm:p-8 flex flex-col gap-4 sm:gap-6 min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h3 className="font-bold text-[var(--text-primary)]">Platform Activity</h3>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">Reviews Posted (Last 7 Days)</p>
              </div>
            </div>
          </div>
          <div className="h-[240px] sm:h-[300px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats?.recent_activity || []}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'var(--text-muted)', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: 'var(--bg-elevated)' }}
                  contentStyle={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar 
                  dataKey="reviews" 
                  fill="var(--accent-brand)" 
                  radius={[6, 6, 0, 0]} 
                  barSize={30}
                  animationDuration={1500}
                >
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row - Pie Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
        <div className="admin-card p-4 sm:p-8 lg:col-span-3 flex flex-col gap-4 sm:gap-6 min-w-0">
          <div className="flex items-center gap-3">
            <div>
              <h3 className="font-bold text-[var(--text-primary)]">Venue Diversity</h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)]">Categories Breakdown</p>
            </div>
          </div>
          <div className="h-[300px] sm:h-[340px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats?.category_distribution || []}
                  cx="50%"
                  cy="45%"
                  innerRadius="42%"
                  outerRadius="72%"
                  paddingAngle={5}
                  dataKey="count"
                  nameKey="category"
                  animationDuration={1500}
                >
                  {(stats?.category_distribution || []).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: '12px', fontSize: '12px' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

