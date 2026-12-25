"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ type: "err", text: data.error || "Unable to send message." });
        return;
      }
      setStatus({ type: "ok", text: "Message sent and saved. Thank you for reaching out!" });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setStatus({ type: "err", text: "Network error. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="hidden" aria-hidden="true">
        <input
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {status && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm border ${
            status.type === "ok"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-300"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 size={16} />}
          {status.text}
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="cms-label">Name</label>
          <input id="contact-name" className="cms-input" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="contact-email" className="cms-label">Email</label>
          <input id="contact-email" type="email" className="cms-input" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="cms-label">Subject</label>
        <input id="contact-subject" className="cms-input" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Infrastructure collaboration / Inquiry" />
      </div>

      <div>
        <label htmlFor="contact-message" className="cms-label">Message</label>
        <textarea id="contact-message" rows={5} className="cms-input" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or inquiry..." />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#2563EB] text-[#080D1A] text-sm font-semibold hover:opacity-95 transition-opacity disabled:opacity-60 cursor-pointer"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {loading ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
