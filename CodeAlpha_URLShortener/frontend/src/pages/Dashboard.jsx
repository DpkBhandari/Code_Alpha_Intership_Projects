import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import { useAuth } from "../context/AuthContext";
import Loader, { Spinner } from "../components/Loader";
export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [urls, setUrls] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setModal] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPag] = useState({});
  const [form, setForm] = useState({
    originalUrl: "",
    customSlug: "",
    title: "",
  });
  const [creating, setCreating] = useState(false);
  const load = useCallback(async () => {
    try {
      const [u, s] = await Promise.all([
        API.get("/urls", { params: { page, limit: 9, search } }),
        API.get("/analytics/overview"),
      ]);
      setUrls(u.data.urls);
      setPag(u.data.pagination);
      setStats(s.data);
    } catch {
      toast.error("Load failed");
    } finally {
      setLoading(false);
    }
  }, [page, search]);
  useEffect(() => {
    load();
  }, [load]);
  const create = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const r = await API.post("/urls", {
        originalUrl: form.originalUrl,
        ...(form.customSlug && { customSlug: form.customSlug }),
        ...(form.title && { title: form.title }),
      });
      setUrls((u) => [r.data.url, ...u]);
      setModal(false);
      setForm({ originalUrl: "", customSlug: "", title: "" });
      toast.success("Short URL created!");
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed");
    } finally {
      setCreating(false);
    }
  };
  const del = async (id) => {
    if (!window.confirm("Delete?")) return;
    try {
      await API.delete(`/urls/${id}`);
      setUrls((u) => u.filter((x) => x._id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Failed");
    }
  };
  const toggle = async (id, isActive) => {
    try {
      const r = await API.patch(`/urls/${id}`, { isActive: !isActive });
      setUrls((u) => u.map((x) => (x._id === id ? r.data.url : x)));
    } catch {
      toast.error("Failed");
    }
  };
  const copy = async (txt) => {
    await navigator.clipboard.writeText(txt);
    toast.success("Copied!");
  };
  if (loading) return <Loader full />;
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Hey {user?.name.split(" ")[0]} 👋
          </h1>
          <p className="text-slate-500 text-sm">Manage your short links</p>
        </div>
        <button
          onClick={() => setModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium text-sm"
        >
          + New URL
        </button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          ["Total URLs", stats?.totalUrls, "indigo"],
          ["Total Clicks", stats?.totalClicks, "emerald"],
          ["Unique Clicks", stats?.totalUniqueClicks, "blue"],
          ["Active Links", stats?.activeUrls, "amber"],
        ].map(([label, val, c]) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
          >
            <p className="text-2xl font-bold text-slate-900">{val ?? 0}</p>
            <p className="text-sm text-slate-500 mt-1">{label}</p>
          </motion.div>
        ))}
      </div>
      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
        placeholder="Search URLs…"
        className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
      />
      {urls.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-500 mb-4">No URLs yet</p>
          <button
            onClick={() => setModal(true)}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm"
          >
            Create first URL
          </button>
        </div>
      ) : (
        <AnimatePresence>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {urls.map((u) => (
              <motion.div
                key={u._id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`bg-white rounded-2xl border p-5 shadow-sm ${u.isActive ? "border-slate-200" : "border-slate-100 opacity-60"}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 truncate">
                      {u.title || new URL(u.originalUrl).hostname}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {u.originalUrl.substring(0, 50)}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${u.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-500"}`}
                  >
                    {u.isActive ? "Active" : "Paused"}
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-3 py-2 mb-3">
                  <span className="text-indigo-600 font-medium text-sm truncate flex-1">
                    {u.shortUrl}
                  </span>
                  <button
                    onClick={() => copy(u.shortUrl)}
                    className="text-slate-400 hover:text-indigo-600 text-xs p-1"
                  >
                    Copy
                  </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-4">
                  <span>{u.totalClicks} clicks</span>
                  {u.qrCode && (
                    <details className="ml-auto">
                      <summary className="cursor-pointer hover:text-indigo-500">
                        QR
                      </summary>
                      <div className="mt-1">
                        <img src={u.qrCode} alt="QR" className="w-24 h-24" />
                      </div>
                    </details>
                  )}
                </div>
                <div className="flex gap-2 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => navigate(`/analytics/${u._id}`)}
                    className="flex-1 py-2 rounded-xl text-xs font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                  >
                    Analytics
                  </button>
                  <button
                    onClick={() => toggle(u._id, u.isActive)}
                    className={`px-3 py-2 rounded-xl text-xs ${u.isActive ? "bg-amber-50 text-amber-700" : "bg-emerald-50 text-emerald-700"}`}
                  >
                    {u.isActive ? "Pause" : "Resume"}
                  </button>
                  <button
                    onClick={() => del(u._id)}
                    className="px-3 py-2 rounded-xl text-xs bg-red-50 text-red-500 hover:bg-red-100"
                  >
                    Del
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
      {pagination.pages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(
            (pg) => (
              <button
                key={pg}
                onClick={() => setPage(pg)}
                className={`w-9 h-9 rounded-lg text-sm ${pg === page ? "bg-indigo-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-400"}`}
              >
                {pg}
              </button>
            ),
          )}
        </div>
      )}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/40 z-40 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModal(false);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-slate-900">Shorten a URL</h2>
              <button
                onClick={() => setModal(false)}
                className="text-slate-400 hover:text-slate-600 text-xl"
              >
                ×
              </button>
            </div>
            <form onSubmit={create} className="space-y-3">
              <input
                required
                value={form.originalUrl}
                onChange={(e) =>
                  setForm((f) => ({ ...f, originalUrl: e.target.value }))
                }
                placeholder="https://example.com/long-url"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                placeholder="Title (optional)"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <input
                value={form.customSlug}
                onChange={(e) =>
                  setForm((f) => ({ ...f, customSlug: e.target.value }))
                }
                placeholder="Custom slug (optional)"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {creating ? <Spinner size={4} /> : null}
                  {creating ? "Creating…" : "Shorten"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
