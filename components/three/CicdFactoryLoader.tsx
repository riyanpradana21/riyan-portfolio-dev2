"use client";

import dynamic from "next/dynamic";

const CicdFactoryScene = dynamic(() => import("@/components/three/CicdFactoryScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-2 border-[#00C9FF]/20 border-t-[#00C9FF] animate-spin" />
    </div>
  ),
});

export default function CicdFactoryLoader({ className = "" }: { className?: string }) {
  return <CicdFactoryScene className={className} />;
}
