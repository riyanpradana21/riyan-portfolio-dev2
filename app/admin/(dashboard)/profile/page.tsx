"use client";

import { useEffect, useState } from "react";
import { Save, Loader2 } from "lucide-react";

interface ProfileData {
  fullName: string;
  professionalTitle: string;
  tagline: string;
  shortBio: string;
  fullBio: string;
  engineeringPhilosophy: string;
  location: string;
  email: string;
  phone: string;
  profilePhotoUrl: string;
  cvFileUrl: string;
  availabilityStatus: string;
  availabilityText: string;
  githubUsername: string;
  educationTitle: string;
  educationInstitution: string;
  educationStatus: string;
}

const emptyProfile: ProfileData = {
  fullName: "",
  professionalTitle: "DevOps Engineer",
  tagline: "",
  shortBio: "",
  fullBio: "",
  engineeringPhilosophy: "",
  location: "Bali, Indonesia",
  email: "",
  phone: "",
  profilePhotoUrl: "",
  cvFileUrl: "",
  availabilityStatus: "OPEN_TO_OPPORTUNITIES",
  availabilityText: "",
  githubUsername: "riyanpradana21",
  educationTitle: "",
  educationInstitution: "",
  educationStatus: "",
};

export default function AdminProfilePage() {
  const [form, setForm] = useState<ProfileData>(emptyProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/admin/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d.profile) {
          setForm({
            ...emptyProfile,
            ...Object.fromEntries(
              Object.entries(d.profile).map(([k, v]) => [k, v ?? ""])
            ),
          });
        }
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    const res = await fetch("/api/admin/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setSaving(false);
    if (!res.ok) {
      setMsg({ type: "err", text: data.error || "Failed to save profile" });
      return;
    }
    setMsg({ type: "ok", text: "Profile saved to MySQL successfully." });
  }

  if (loading) return <div className="text-sm text-slate-400">Loading profile...</div>;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl font-bold">Profile Management</h1>
        <p className="text-sm text-slate-400 mt-1">
          Controls your public identity, biography, availability, and CV link.
        </p>
      </div>

      {msg && (
        <div
          className={`px-4 py-3 rounded-lg text-sm border ${
            msg.type === "ok"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-rose-500/10 border-rose-500/30 text-rose-300"
          }`}
        >
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="rounded-xl bg-[#101A2B] border border-slate-800 p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="cms-label">Full Name</label>
            <input className="cms-input" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Professional Title</label>
            <input className="cms-input" required value={form.professionalTitle} onChange={(e) => setForm({ ...form, professionalTitle: e.target.value })} />
          </div>
          <div className="sm:col-span-2">
            <label className="cms-label">Hero Tagline</label>
            <input className="cms-input" required value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Email</label>
            <input className="cms-input" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Phone / WhatsApp</label>
            <input className="cms-input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Location</label>
            <input className="cms-input" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">GitHub Username</label>
            <input className="cms-input" value={form.githubUsername} onChange={(e) => setForm({ ...form, githubUsername: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Availability Status</label>
            <select className="cms-input" value={form.availabilityStatus} onChange={(e) => setForm({ ...form, availabilityStatus: e.target.value })}>
              <option value="AVAILABLE">Available</option>
              <option value="OPEN_TO_OPPORTUNITIES">Open to Opportunities</option>
              <option value="BUSY">Busy</option>
              <option value="UNAVAILABLE">Unavailable</option>
            </select>
          </div>
          <div>
            <label className="cms-label">Availability Label</label>
            <input className="cms-input" value={form.availabilityText} onChange={(e) => setForm({ ...form, availabilityText: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Profile Photo URL</label>
            <input className="cms-input" value={form.profilePhotoUrl} onChange={(e) => setForm({ ...form, profilePhotoUrl: e.target.value })} placeholder="/images/hero-content.jpeg" />
          </div>
          <div>
            <label className="cms-label">CV File URL</label>
            <input className="cms-input" value={form.cvFileUrl} onChange={(e) => setForm({ ...form, cvFileUrl: e.target.value })} placeholder="/uploads/cv.pdf" />
          </div>
          <div>
            <label className="cms-label">Education Institution</label>
            <input className="cms-input" value={form.educationInstitution} onChange={(e) => setForm({ ...form, educationInstitution: e.target.value })} />
          </div>
          <div>
            <label className="cms-label">Degree / Program</label>
            <input className="cms-input" value={form.educationTitle} onChange={(e) => setForm({ ...form, educationTitle: e.target.value })} />
          </div>
        </div>

        <div>
          <label className="cms-label">Short Biography</label>
          <textarea className="cms-input" rows={3} required value={form.shortBio} onChange={(e) => setForm({ ...form, shortBio: e.target.value })} />
        </div>
        <div>
          <label className="cms-label">Full Biography</label>
          <textarea className="cms-input" rows={5} required value={form.fullBio} onChange={(e) => setForm({ ...form, fullBio: e.target.value })} />
        </div>
        <div>
          <label className="cms-label">Engineering Philosophy</label>
          <textarea className="cms-input" rows={3} value={form.engineeringPhilosophy} onChange={(e) => setForm({ ...form, engineeringPhilosophy: e.target.value })} />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00C9FF] text-[#080D1A] text-sm font-semibold hover:opacity-90 disabled:opacity-60 cursor-pointer"
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
          Save Profile
        </button>
      </form>
    </div>
  );
}
