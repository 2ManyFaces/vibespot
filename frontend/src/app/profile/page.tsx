"use client";
export const dynamic = 'force-dynamic';

import { API_URL } from '@/lib/api';
import { useState, useEffect, useRef, Suspense } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import Cookies from "js-cookie";
import {
  Camera,
  MapPin,
  Star,
  Edit3,
  Check,
  Loader2,
} from "lucide-react";
import Link from "next/link";
import { DHAKA_THANAS } from "@/constants/areas";
import { motion, AnimatePresence } from "motion/react";

function ProfileContent() {
  const { user, role, isLoading, login, logout } = useAuth();
  const isAdmin = role === 'admin';
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") as "reviews" | "wishlist" | "checkins";

  // Activity State
  const [activityData, setActivityData] = useState<any>(null);
  const [stats, setStats] = useState({ reviews: 0, wishlist: 0, checkins: 0 });
  const [activeTab, setActiveTab] = useState<"reviews" | "wishlist" | "checkins">(initialTab || "reviews");
  const [loadingActivity, setLoadingActivity] = useState(true);

  // Edit State
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    display_name: "",
    bio: "",
    location: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user && !activityData) {
      fetchActivity();
    }
    // Set initial form state when user loads
    if (user && !isEditing) {
      setEditForm({
        display_name: user?.display_name || "",
        bio: user?.bio || "",
        location: user?.location || "",
      });
      setPreviewUrl(user?.profile_photo_url ? (user.profile_photo_url.startsWith('http') ? user.profile_photo_url : `${process.env.NEXT_PUBLIC_BACKEND_URL}${user.profile_photo_url}`) : null);
    }
  }, [user, isEditing]);

  useEffect(() => {
    if (initialTab && ["reviews", "wishlist", "checkins"].includes(initialTab)) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const fetchActivity = async () => {
    try {
      const token = Cookies.get("auth_token");
      const res = await fetch(`${API_URL}/profile/activity`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (res.ok) {
        const json = await res.json();
        setActivityData(json.data);
        setStats({
          reviews: json.data.stats.review_count,
          wishlist: json.data.stats.wishlist_count,
          checkins: json.data.stats.check_in_count,
        });
      }
    } catch (err) {
      console.error("Failed to load activity", err);
    } finally {
      setLoadingActivity(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setError("");
    const token = Cookies.get("auth_token");

    try {
      const formData = new FormData();
      formData.append("display_name", editForm.display_name);
      formData.append("bio", editForm.bio);
      formData.append("location", editForm.location);
      
      if (selectedFile) {
        formData.append("profile_photo", selectedFile);
      }

      const res = await fetch(`${API_URL}/profile`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        },
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        setIsEditing(false);
        if (token && role) login(token, data.data, role);
        setSelectedFile(null);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        setError(data.message || "Failed to update profile.");
      }
    } catch (err) {
      setError("An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-brand-500" />
      </div>
    );
  }

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const tabs = [
    { id: "reviews", label: "Reviews", count: stats.reviews },
    { id: "wishlist", label: "Saved", count: stats.wishlist },
    { id: "checkins", label: "History", count: stats.checkins },
  ] as const;
  const accent = isAdmin ? "var(--color-accent)" : "var(--accent-brand)";
  const Empty = ({ children }: { children: React.ReactNode }) => (
    <p className="rounded-2xl px-6 py-12 text-center text-[15px]" style={{ backgroundColor: "var(--bg-card)", color: "var(--text-muted)" }}>{children}</p>
  );
  const thumb = (src?: string) => (
    <div className="h-12 w-12 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl" style={{ backgroundColor: "var(--bg-elevated)" }}>
      {src && <img src={src} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />}
    </div>
  );

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 sm:pb-24 pt-8 sm:pt-12 sm:px-6 lg:px-8">
      <header className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-center">
        <div className="relative self-start shrink-0">
          <div className="h-20 w-20 overflow-hidden rounded-full sm:h-28 sm:w-28" style={{ backgroundColor: "var(--bg-card)" }}>
            {previewUrl ? (
              <img src={previewUrl} alt="Avatar" className="h-full w-full object-cover" />
            ) : user.profile_photo_url ? (
              <img src={user.profile_photo_url} alt="Avatar" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-3xl sm:text-4xl font-bold" style={{ color: accent }}>
                {user.display_name?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>
          {isEditing && (
            <button
              onClick={() => fileInputRef.current?.click()}
              aria-label="Change photo"
              className="absolute -bottom-1 -right-1 rounded-full p-2.5 text-white"
              style={{ backgroundColor: accent }}
            >
              <Camera className="h-4 w-4" />
            </button>
          )}
          <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl break-words" style={{ color: "var(--text-primary)" }}>{user.display_name}</h1>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm sm:text-[15px]" style={{ color: "var(--text-muted)" }}>
            <span>{isAdmin ? "Administrator" : "Member"} since {formatDate(user.created_at)}</span>
            {user.location && <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 shrink-0" aria-hidden /> {user.location}</span>}
            <span className="break-all">{user.email}</span>
          </p>
          {!isEditing && user.bio && <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed break-words" style={{ color: "var(--text-primary)" }}>{user.bio}</p>}
        </div>

        <div className="flex flex-wrap shrink-0 gap-2 w-full md:w-auto">
          {isAdmin && (
            <Link href="/admin/dashboard" className="btn-ghost flex-1 md:flex-initial">Admin panel</Link>
          )}
          {!isEditing ? (
            <button onClick={() => setIsEditing(true)} className="btn-ghost flex-1 md:flex-initial gap-2"><Edit3 className="h-4 w-4" aria-hidden /> Edit profile</button>
          ) : (
            <>
              <button onClick={() => { setIsEditing(false); setError(""); }} className="btn-ghost flex-1 md:flex-initial">Cancel</button>
              <button onClick={handleSaveProfile} disabled={saving} className="btn-primary flex-1 md:flex-initial gap-2" style={isAdmin ? { backgroundColor: "var(--color-accent)" } : undefined}>
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                {showSuccess ? "Saved" : "Save"}
              </button>
            </>
          )}
        </div>
      </header>

      {isEditing && (
        <section className="mt-6 sm:mt-8 grid gap-4 sm:gap-5 rounded-2xl sm:rounded-3xl p-5 sm:p-8 sm:grid-cols-2" style={{ backgroundColor: "var(--bg-card)" }}>
          <label className="space-y-2 text-sm font-medium" style={{ color: "var(--text-muted)" }}>
            Display name
            <input type="text" value={editForm.display_name} onChange={(e) => setEditForm({ ...editForm, display_name: e.target.value })} className="field" />
          </label>
          <label className="space-y-2 text-sm font-medium" style={{ color: "var(--text-muted)" }}>
            Area
            <select value={editForm.location} onChange={(e) => setEditForm({ ...editForm, location: e.target.value })} className="field">
              <option value="">Select your area</option>
              {DHAKA_THANAS.map((area) => (<option key={area} value={area}>{area}</option>))}
            </select>
          </label>
          <label className="space-y-2 text-sm font-medium sm:col-span-2" style={{ color: "var(--text-muted)" }}>
            Bio
            <textarea value={editForm.bio} onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })} rows={3} className="field resize-none" placeholder="A line or two about you" />
          </label>
          {error && <p className="text-sm font-medium sm:col-span-2" style={{ color: "var(--color-accent)" }}>{error}</p>}
        </section>
      )}

      <nav className="mt-8 sm:mt-12 flex gap-2 overflow-x-auto hide-scrollbar" aria-label="Your activity">
        {tabs.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              aria-current={active ? "true" : undefined}
              className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-sm sm:text-[15px] font-medium"
              style={{
                backgroundColor: active ? (isAdmin ? "var(--color-accent)" : "var(--color-brand-600)") : "var(--bg-card)",
                color: active ? "#ffffff" : "var(--text-muted)",
                transition: "background-color 160ms var(--ease-out), color 160ms var(--ease-out)",
              }}
            >
              {tab.label}
              <span className="tabular-nums opacity-70">{tab.count}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-8 min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div key={activeTab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            {loadingActivity ? (
              <div className="flex justify-center py-20"><Loader2 className="h-7 w-7 animate-spin" style={{ color: "var(--text-muted)" }} /></div>
            ) : (
              <>
                {activeTab === "reviews" && (activityData?.reviews?.length > 0 ? (
                  <ul className="space-y-3">
                    {activityData.reviews.map((review: any) => (
                      <li key={review.id}>
                        <Link href={`/places/${review.place?.id}`} className="block space-y-3 rounded-2xl p-5 sm:p-6" style={{ backgroundColor: "var(--bg-card)" }}>
                          <div className="flex items-start justify-between gap-4">
                            <div className="min-w-0">
                              <p className="truncate text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{review.place?.name}</p>
                              <p className="text-sm" style={{ color: "var(--text-muted)" }}>{[review.place?.area_name, formatDate(review.created_at)].filter(Boolean).join(", ")}</p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 text-[15px] font-semibold tabular-nums" style={{ color: "var(--text-primary)" }}>
                              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden /> {review.rating}
                            </span>
                          </div>
                          <p className="leading-relaxed" style={{ color: "var(--text-muted)" }}>{review.body}</p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (<Empty>You have not reviewed anywhere yet.</Empty>))}

                {activeTab === "wishlist" && (activityData?.wishlist?.length > 0 ? (
                  <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                    {activityData.wishlist.map((item: any) => {
                      const entity = item.place || item.event;
                      if (!entity) return null;
                      return (
                        <li key={item.id}>
                          <Link href={item.place ? `/places/${entity.id}` : `/events/${entity.id}`} className="group block">
                            <div className="aspect-[4/3] overflow-hidden rounded-2xl" style={{ backgroundColor: "var(--bg-elevated)" }}>
                              {entity.cover_image_url && <img src={entity.cover_image_url} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />}
                            </div>
                            <p className="mt-3 truncate text-lg font-semibold" style={{ color: "var(--text-primary)" }}>{item.place ? entity.name : entity.title}</p>
                            <p className="text-sm" style={{ color: "var(--text-muted)" }}>{[entity.area_name, entity.category].filter(Boolean).join(", ")}</p>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : (<Empty>Nothing saved yet. Tap the bookmark on any place or event.</Empty>))}

                {activeTab === "checkins" && (activityData?.check_ins?.length > 0 ? (
                  <ul className="space-y-3">
                    {activityData.check_ins.map((ci: any) => {
                      const entity = ci.place || ci.event;
                      if (!entity) return null;
                      return (
                        <li key={ci.id}>
                          <Link href={ci.place ? `/places/${entity.id}` : `/events/${entity.id}`} className="flex items-center gap-3 sm:gap-4 rounded-2xl p-3 pr-4 sm:pr-5" style={{ backgroundColor: "var(--bg-card)" }}>
                            {thumb(entity.cover_image_url)}
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm sm:text-base font-semibold" style={{ color: "var(--text-primary)" }}>{ci.place ? entity.name : entity.title}</p>
                              <p className="truncate text-xs sm:text-sm" style={{ color: "var(--text-muted)" }}>Visited {formatDate(ci.checked_in_at)}</p>
                            </div>
                            <span className="shrink-0 text-xs sm:text-sm font-medium" style={{ color: accent }}>Revisit</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : (<Empty>No visits yet. Check in at a place and it shows up here.</Empty>))}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin text-brand-500" /></div>}>
      <ProfileContent />
    </Suspense>
  );
}
