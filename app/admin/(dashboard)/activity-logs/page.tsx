import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminActivityLogsPage() {
  const logs = await prisma.activityLog.findMany({
    take: 50,
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true, email: true } } },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Activity Audit Logs</h1>
        <p className="text-sm text-slate-400">Tracks login, logout, create, update, publish, delete, and settings changes.</p>
      </div>
      <div className="rounded-xl bg-[#101A2B] border border-slate-800 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
            <tr>
              <th className="text-left px-5 py-3">Action</th>
              <th className="text-left px-5 py-3">Entity</th>
              <th className="text-left px-5 py-3">Admin</th>
              <th className="text-left px-5 py-3">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70">
            {logs.length === 0 ? (
              <tr><td colSpan={4} className="px-5 py-8 text-center text-slate-500">No logs recorded yet.</td></tr>
            ) : logs.map((l) => (
              <tr key={l.id}>
                <td className="px-5 py-3 font-mono text-xs text-[#00C9FF]">{l.action}</td>
                <td className="px-5 py-3 text-slate-200">{l.entity}</td>
                <td className="px-5 py-3 text-slate-400 text-xs">{l.user?.name || "System"}</td>
                <td className="px-5 py-3 font-mono text-xs text-slate-500">{new Date(l.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
