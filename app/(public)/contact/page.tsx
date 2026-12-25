import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { getPublicProfile } from "@/lib/public-data";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const profile = await getPublicProfile();
  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 grid lg:grid-cols-12 gap-12 items-start">
      <PageTracker path="/contact" />
      <div className="lg:col-span-5 space-y-5">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10B981]">Get in Touch</p>
        <h1 className="font-display text-4xl font-bold">Contact</h1>
        <p className="text-slate-400 leading-relaxed">
          Open to discussing Linux infrastructure, automation pipelines, security hardening, and fullstack web engineering.
        </p>
        <div className="space-y-3 text-sm text-slate-300 pt-2">
          <p className="flex items-center gap-2.5"><Mail size={16} className="text-[#00C9FF]" /> {profile?.email || "riyanpradana21@gmail.com"}</p>
          <p className="flex items-center gap-2.5"><MapPin size={16} className="text-[#10B981]" /> {profile?.location || "Bali, Indonesia"}</p>
        </div>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </div>
  );
}
