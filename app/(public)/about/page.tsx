import type { Metadata } from "next";
import Image from "next/image";
import { GraduationCap, MapPin, Terminal } from "lucide-react";
import { getPublicProfile } from "@/lib/public-data";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const profile = await getPublicProfile();

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-12">
      <PageTracker path="/about" />
      <div className="grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-[#101A2B]">
            {profile?.profilePhotoUrl ? (
              <Image src={profile.profilePhotoUrl} alt={profile.fullName} fill className="object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center"><Terminal size={48} className="text-[#00C9FF]" /></div>
            )}
          </div>
          <div className="mt-4 glass-panel rounded-xl p-4 space-y-2 text-xs text-slate-300">
            <p className="flex items-center gap-2"><MapPin size={14} className="text-[#00C9FF]" /> {profile?.location || "Bali, Indonesia"}</p>
            <p className="flex items-center gap-2">
              <GraduationCap size={14} className="text-[#10B981]" />
              <span>
                {profile?.educationInstitution || "ITB STIKOM Bali"} — {profile?.educationTitle || "S1 Sistem Informasi"}
                {profile?.educationStatus && (
                  <span className="block text-[11px] font-mono text-[#10B981] mt-0.5">
                    {profile.educationStatus}
                  </span>
                )}
              </span>
            </p>
          </div>
        </div>
        <div className="md:col-span-8 space-y-6">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF]">About Me</p>
          <h1 className="font-display text-4xl font-bold">{profile?.fullName || "I Putu Riyan Pradana"}</h1>
          <p className="text-lg text-[#00C9FF] font-medium">{profile?.professionalTitle || "DevOps Engineer"}</p>
          <p className="text-slate-300 leading-relaxed whitespace-pre-line">{profile?.fullBio}</p>
          {profile?.engineeringPhilosophy && (
            <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-[#00C9FF]">
              <h2 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">Engineering Philosophy</h2>
              <p className="text-slate-200 leading-relaxed">{profile.engineeringPhilosophy}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
