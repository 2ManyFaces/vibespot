"use client";

import { API_URL } from '@/lib/api';
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, ShieldCheck, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/admin-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        login(data.data.token, data.data.user, "admin");
        router.push("/admin/dashboard");
      } else {
        setError(data.message || "Invalid administrator credentials");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[80vh] items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-md rounded-2xl sm:rounded-3xl border p-6 sm:p-10" style={{ borderColor: 'var(--color-accent)', backgroundColor: 'var(--bg-card)' }}>
        <div className="mb-6 sm:mb-8 space-y-2">
          <ShieldCheck className="mb-3 h-6 w-6" style={{ color: 'var(--color-accent)' }} aria-hidden />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Staff portal</h1>
          <p className="text-[var(--text-muted)] font-medium text-sm">Access for platform administrators.</p>
        </div>

        {error && <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-semibold p-3 rounded-xl">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--text-primary)]">Admin Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              placeholder="admin@vibespot.com"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-[var(--text-primary)]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="field"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full" style={{ backgroundColor: 'var(--color-accent)', color: '#fff' }}
          >
            {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Authenticate"}
          </button>
        </form>

        <div className="mt-8 text-center text-sm font-medium text-[var(--text-muted)]">
          <Link href="/login" className="flex items-center justify-center gap-1 hover:text-brand-400 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" /> Return to User Login
          </Link>
        </div>
      </div>
    </div>
  );
}

