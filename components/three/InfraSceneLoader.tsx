"use client";

import dynamic from "next/dynamic";

const InfraScene = dynamic(() => import("@/components/three/InfraScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-24 h-24 rounded-full border-2 border-[#00C9FF]/20 border-t-[#00C9FF] animate-spin" />
    </div>
  ),
});

export default function InfraSceneLoader({ className = "" }: { className?: string }) {
  return <InfraScene className={className} />;
}
