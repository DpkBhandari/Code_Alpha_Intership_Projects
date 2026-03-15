import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import API from "../utils/api";
import { useAuth } from "../context/AuthContext";
import { Spinner } from "../components/Loader";
export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const shorten = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const r = await API.post("/urls", { originalUrl: url });
      setResult(r.data.url);
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed");
    } finally {
      setLoading(false);
    }
  };
  const copy = async () => {
    await navigator.clipboard.writeText(result.shortUrl);
    setCopied(true);
    toast.success("Copied!");
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div>
      <section className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white py-24 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-bold mb-4">
              Shorten any URL
              <br />
              <span className="text-yellow-300">instantly</span>
            </h1>
            <p className="text-white/80 text-lg mb-8">
              Track clicks, create custom links, generate QR codes.
            </p>
          </motion.div>
          <motion.form
            onSubmit={shorten}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex gap-2 bg-white/10 border border-white/20 p-2 rounded-2xl"
          >
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
              placeholder="Paste your long URL here…"
              className="flex-1 bg-white text-slate-900 placeholder-slate-400 px-4 py-3 rounded-xl text-sm focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-semibold rounded-xl text-sm flex items-center gap-2 disabled:opacity-70"
            >
              {loading ? <Spinner size={4} /> : null}
              {loading ? "Shortening…" : "Shorten"}
            </button>
          </motion.form>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-4 bg-white/10 border border-white/20 rounded-xl p-4 flex items-center justify-between gap-3"
            >
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="text-yellow-300 font-semibold text-sm hover:underline truncate"
              >
                {result.shortUrl}
              </a>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={copy}
                  className="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-medium"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
                {user && (
                  <button
                    onClick={() => navigate("/dashboard")}
                    className="px-3 py-1.5 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-900 text-xs font-semibold"
                  >
                    Dashboard
                  </button>
                )}
              </div>
            </motion.div>
          )}
          {!user && (
            <p className="mt-4 text-white/60 text-sm">
              <button
                onClick={() => navigate("/register")}
                className="text-yellow-300 hover:underline font-medium"
              >
                Sign up free
              </button>{" "}
              to track analytics & custom slugs
            </p>
          )}
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-4 py-16 grid sm:grid-cols-3 gap-6">
        {[
          ["⚡", "Instant", "Shorten URLs in milliseconds"],
          ["📊", "Analytics", "Track clicks, browsers & devices"],
          ["🔗", "Custom slugs", "Brand your links"],
        ].map(([icon, title, desc]) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow text-center"
          >
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className="font-semibold text-slate-900 mb-2">{title}</h3>
            <p className="text-sm text-slate-500">{desc}</p>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
