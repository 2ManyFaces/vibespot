"use client";

import { API_URL } from '@/lib/api';
import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  ExternalLink,
  Loader2,
  CheckCircle,
  XCircle,
  Eye,
  X
} from "lucide-react";
import Link from "next/link";
import TablePagination from "@/components/admin/TablePagination";
import { DHAKA_THANAS } from "@/constants/areas";

interface Place {
  id: number;
  name: string;
  category: string;
  area_name: string;
  average_rating: number;
  total_reviews: number;
  is_published: boolean;
  created_at: string;
}

export default function AdminPlacesPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<any>({
    name: "",
    category: "Food & Drinks",
    area_name: DHAKA_THANAS[0],
    address: "",
    description: "",
    cover_image_url: "",
    budget_tier: "৳৳",
    budget_label: "Medium",
    budget_range: "500-2000",
    is_published: true
  });

  const [sortBy, setSortBy] = useState("id-desc");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const fetchPlaces = async () => {
    setLoading(true);
    const token = Cookies.get('auth_token');
    try {
      const res = await fetch(`${API_URL}/admin/places`, {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      const data = await res.json();
      if (data.status === 'success') {
        setPlaces(data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sortBy]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = Cookies.get('auth_token');
    const method = formData.id ? 'PUT' : 'POST';
    const url = formData.id
      ? `${API_URL}/admin/places/${formData.id}`
      : `${API_URL}/admin/places`;

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.status === 'success') {
        setIsModalOpen(false);
        fetchPlaces();
      } else {
        alert("Error saving place: " + JSON.stringify(data.errors));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this place?")) return;
    const token = Cookies.get('auth_token');
    try {
      const res = await fetch(`${API_URL}/admin/places/${id}`, {
        method: 'DELETE',
        headers: {
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        }
      });
      if (res.ok) {
        setPlaces(places.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filteredPlaces = places
    .filter(p =>
      (p.name?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (p.category?.toLowerCase() || "").includes(search.toLowerCase()) ||
      (p.area_name?.toLowerCase() || "").includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "id-desc") return b.id - a.id;
      if (sortBy === "id-asc") return a.id - b.id;
      return 0;
    });

  const totalPages = Math.ceil(filteredPlaces.length / itemsPerPage);
  const paginatedPlaces = filteredPlaces.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const openForm = (place: any = null) => {
    if (place) {
      // Ensure tags and operating_hours are arrays if they came back as strings
      const sanitizedPlace = { ...place };
      if (typeof sanitizedPlace.tags === 'string') {
        try { sanitizedPlace.tags = JSON.parse(sanitizedPlace.tags); } catch (e) { sanitizedPlace.tags = []; }
      }
      if (typeof sanitizedPlace.operating_hours === 'string') {
        try { sanitizedPlace.operating_hours = JSON.parse(sanitizedPlace.operating_hours); } catch (e) { sanitizedPlace.operating_hours = {}; }
      }

      setFormData({
        ...sanitizedPlace,
        is_published: !!sanitizedPlace.is_published
      });
    } else {
      setFormData({
        name: "",
        category: "Food & Drinks",
        area_name: DHAKA_THANAS[0],
        address: "",
        description: "",
        budget_tier: "৳৳",
        budget_range: "",
        cover_image_url: "",
        is_published: false,
        tags: [],
        operating_hours: {}
      });
    }
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-3 sm:gap-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 lg:flex-initial">
          <div className="relative w-full sm:w-72 lg:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Search places..."
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="w-full sm:w-auto bg-[var(--bg-elevated)] border border-[var(--border)] rounded-xl px-4 py-2 text-sm outline-none font-bold"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="id-desc">Newest First (ID)</option>
            <option value="id-asc">Oldest First (ID)</option>
          </select>
        </div>
        <button
          onClick={() => openForm()}
          className="flex w-full sm:w-auto items-center justify-center gap-2 px-5 py-2.5 bg-red-500 text-white rounded-xl font-bold text-sm hover:bg-red-600 transition-all shrink-0"
        >
          <Plus className="h-4 w-4" /> Add New Place
        </button>
      </div>

      {/* Table / Cards Section */}
      <div className="admin-card overflow-hidden">
        {/* Mobile Card View */}
        <div className="md:hidden divide-y divide-[var(--border)]">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="p-4 animate-pulse space-y-3">
                <div className="h-5 bg-[var(--bg-default)] rounded w-2/3" />
                <div className="h-4 bg-[var(--bg-default)] rounded w-1/2" />
              </div>
            ))
          ) : filteredPlaces.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[var(--text-muted)]">No places found matching your search.</div>
          ) : (
            paginatedPlaces.map((place: any) => (
              <div key={place.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-bold text-[var(--text-primary)] truncate">{place.name}</div>
                    <div className="text-xs text-[var(--text-muted)] mt-0.5">
                      <span className="font-mono">#{place.id}</span> · {place.category} · {place.area_name}
                    </div>
                  </div>
                  {place.is_published ? (
                    <span className="shrink-0 inline-flex items-center gap-1 text-emerald-500 text-xs font-bold">
                      <CheckCircle className="h-3.5 w-3.5" /> Published
                    </span>
                  ) : (
                    <span className="shrink-0 inline-flex items-center gap-1 text-amber-500 text-xs font-bold">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" /> Draft
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-xs text-[var(--text-muted)]">
                    {new Date(place.created_at).toLocaleDateString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/places/${place.id}`}
                      target="_blank"
                      aria-label="View place"
                      className="p-2 h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-blue-500 hover:bg-blue-500/10 transition-all"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <button
                      onClick={() => openForm(place)}
                      aria-label="Edit place"
                      className="p-2 h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-emerald-500 hover:bg-emerald-500/10 transition-all"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(place.id)}
                      aria-label="Delete place"
                      className="p-2 h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-red-500 hover:bg-red-500/10 transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse">
            <thead>
              <tr className="bg-[var(--bg-default)] ">
                <th className="px-6 py-4 text-xs font-bold text-[var(--text-muted)]">ID & Place</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--text-muted)]">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--text-muted)]">Location</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--text-muted)]">Created At</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--text-muted)]">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-[var(--text-muted)] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="space-y-0">
              {loading ? (
                Array(5).fill(0).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={6} className="px-6 py-4"><div className="h-8 bg-[var(--bg-default)] rounded-lg w-full" /></td>
                  </tr>
                ))
              ) : filteredPlaces.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-[var(--text-muted)]">No places found matching your search.</td>
                </tr>
              ) : (
                paginatedPlaces.map((place: any) => (
                  <tr key={place.id} className="hover:bg-[var(--bg-elevated)] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-[var(--text-primary)]">{place.name}</div>
                      <div className="text-xs text-[var(--text-muted)] font-mono">#{place.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                        {place.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-[var(--text-primary)]">{place.area_name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-[var(--text-muted)]">
                        {new Date(place.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {place.is_published ? (
                        <div className="flex items-center gap-1.5 text-emerald-500 text-xs font-bold">
                          <CheckCircle className="h-3.5 w-3.5" /> Published
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-amber-500 text-xs font-bold">
                          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Draft
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/places/${place.id}`}
                          target="_blank"
                          className="p-2 h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-blue-500 hover:bg-blue-500/10 transition-all shadow-sm"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                        <button
                          onClick={() => openForm(place)}
                          className="p-2 h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-emerald-500 hover:bg-emerald-500/10 transition-all shadow-sm"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(place.id)}
                          className="p-2 h-9 w-9 flex items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-muted)] hover:text-red-500 hover:bg-red-500/10 transition-all shadow-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          totalItems={filteredPlaces.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* Place Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[var(--bg-elevated)] w-full max-w-3xl rounded-2xl p-5 sm:p-8 shadow-2xl border border-[var(--border)] animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh]">
            <div className="flex items-center justify-between gap-2 mb-5 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {formData.id ? 'Edit Place' : 'Discover New Spot'}
              </h2>
              <button type="button" onClick={() => setIsModalOpen(false)} aria-label="Close" className="p-2 rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-default)]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Place Name</label>
                <input
                  required
                  value={formData.name ?? ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                  placeholder="e.g. Star Kabab"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Category</label>
                <select
                  value={formData.category ?? "Food & Drinks"}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                >
                  <option>Food & Drinks</option>
                  <option>Entertainment</option>
                  <option>Culture</option>
                  <option>Landmarks & Heritage</option>
                  <option>Outdoors</option>
                  <option>Cinema & Screenings</option>
                  <option>Shopping</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Area Name (Thana)</label>
                <select
                  required
                  value={formData.area_name ?? DHAKA_THANAS[0]}
                  onChange={(e) => setFormData({ ...formData, area_name: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all font-bold"
                >
                  {DHAKA_THANAS.map(thana => (
                    <option key={thana} value={thana}>{thana}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Address</label>
                <input
                  required
                  value={formData.address ?? ""}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                  placeholder="Full physical address..."
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Description</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description ?? ""}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                  placeholder="Tell the story of this place..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Budget Tier</label>
                <select
                  value={formData.budget_tier ?? "৳৳"}
                  onChange={(e) => setFormData({ ...formData, budget_tier: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                >
                  <option>৳</option>
                  <option>৳৳</option>
                  <option>৳৳৳</option>
                  <option>৳৳৳৳</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Budget BDT Range</label>
                <input
                  value={formData.budget_range ?? ""}
                  onChange={(e) => setFormData({ ...formData, budget_range: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                  placeholder="e.g. 500-2000"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="text-xs font-bold text-[var(--text-muted)]">Cover Image URL</label>
                <input
                  value={formData.cover_image_url ?? ""}
                  onChange={(e) => setFormData({ ...formData, cover_image_url: e.target.value })}
                  className="w-full px-4 py-3 bg-[var(--bg-default)] border border-[var(--border)] rounded-xl outline-none focus:border-red-500 transition-all"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_published"
                  checked={formData.is_published}
                  onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                />
                <label htmlFor="is_published" className="text-sm font-bold">Publish immeditely</label>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 md:col-span-2 pt-4 sm:pt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-5 py-3 sm:px-6 sm:py-4 rounded-2xl border border-[var(--border)] font-bold text-xs hover:bg-[var(--bg-default)] transition-all">Cancel</button>
                <button type="submit" className="flex-1 px-5 py-3 sm:px-6 sm:py-4 rounded-2xl bg-red-500 text-white font-bold text-xs hover:bg-red-600 transition-all">Save {formData.id ? 'Changes' : 'Place'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

