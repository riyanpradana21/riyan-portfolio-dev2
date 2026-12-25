import type { Metadata } from "next";
import { Award, ExternalLink } from "lucide-react";
import { getPublicCertifications } from "@/lib/public-data";
import { safeUrl } from "@/lib/security";
import PageTracker from "@/components/PageTracker";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Certifications" };

export default async function CertificationsPage() {
  const certs = await getPublicCertifications();
  return (
    <div className="max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-10">
      <PageTracker path="/certifications" />
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#00C9FF] mb-2">Credentials</p>
        <h1 className="font-display text-4xl font-bold">Certifications & Training</h1>
      </div>
      {certs.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-slate-400">
          Verified certifications managed through the CMS will appear here once published.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {certs.map((c) => {
            const url = safeUrl(c.credentialUrl);
            return (
              <div key={c.id} className="glass-panel rounded-2xl p-6 space-y-3">
                <Award size={20} className="text-[#10B981]" />
                <h2 className="font-display text-lg font-bold text-white">{c.name}</h2>
                <p className="text-sm text-slate-300">{c.issuer}</p>
                <p className="text-xs font-mono text-slate-500">Issued {new Date(c.issueDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</p>
                {url && (
                  <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-[#00C9FF] hover:underline">
                    Verify Credential <ExternalLink size={12} />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
