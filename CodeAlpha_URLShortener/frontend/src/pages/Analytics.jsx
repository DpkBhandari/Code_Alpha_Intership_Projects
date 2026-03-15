import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import toast from "react-hot-toast";
import API from "../utils/api";
import Loader from "../components/Loader";
const COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
];
export default function Analytics() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    API.get(`/analytics/${id}`)
      .then((r) => setData(r.data))
      .catch(() => {
        toast.error("Load failed");
        navigate("/dashboard");
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);
  if (loading) return <Loader full />;
  if (!data) return null;
  const { url, analytics: a } = data;
  const shortUrl = `${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5001"}/${url.effectiveCode}`;
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate("/dashboard")}
        className="text-sm text-slate-500 hover:text-indigo-600 mb-6"
      >
        ← Back
      </button>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-200 p-6 mb-6 shadow-sm"
      >
        <h1 className="text-xl font-bold text-slate-900">
          {url.title || url.effectiveCode}
        </h1>
        <p className="text-slate-400 text-sm truncate mt-1">
          {url.originalUrl}
        </p>
        <div className="flex items-center gap-3 bg-slate-50 rounded-xl px-3 py-2 mt-3">
          <span className="text-indigo-600 font-medium text-sm">
            {shortUrl}
          </span>
          <button
            onClick={async () => {
              await navigator.clipboard.writeText(shortUrl);
              toast.success("Copied!");
            }}
            className="ml-auto text-xs text-slate-400 hover:text-indigo-600"
          >
            Copy
          </button>
        </div>
      </motion.div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          ["Total Clicks", a.totalClicks],
          ["Unique Clicks", a.uniqueClicks],
          ["Top Browser", a.browsers[0]?.name || "—"],
          ["Top Device", a.devices[0]?.name || "—"],
        ].map(([l, v]) => (
          <div
            key={l}
            className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm"
          >
            <p className="text-xl font-bold text-slate-900">{v}</p>
            <p className="text-xs text-slate-500 mt-1">{l}</p>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4 text-sm">
            Clicks over 30 days
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={a.daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 10 }}
                tickFormatter={(d) => d.slice(5)}
              />
              <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Line
                type="monotone"
                dataKey="count"
                name="Clicks"
                stroke="#6366f1"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="font-semibold text-slate-800 mb-4 text-sm">
            By hour of day
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={a.hourly.map((c, h) => ({ hour: `${h}:00`, clicks: c }))}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="hour" tick={{ fontSize: 9 }} interval={3} />
              <YAxis tick={{ fontSize: 10 }} allowDecimals={false} />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="clicks" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        {[
          ["Browsers", a.browsers.slice(0, 5)],
          ["Devices", a.devices.slice(0, 5)],
        ].map(([label, items]) => (
          <div
            key={label}
            className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm"
          >
            <h3 className="font-semibold text-slate-800 mb-4 text-sm">
              {label}
            </h3>
            {items.length === 0 ? (
              <p className="text-slate-400 text-sm text-center py-8">
                No data yet
              </p>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={140}>
                  <PieChart>
                    <Pie
                      data={items}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={60}
                      innerRadius={35}
                    >
                      {items.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-1 mt-2">
                  {items.map((item, i) => (
                    <div
                      key={item.name}
                      className="flex justify-between text-xs"
                    >
                      <span className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: COLORS[i % COLORS.length] }}
                        />
                        {item.name}
                      </span>
                      <span className="text-slate-400">{item.count}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
