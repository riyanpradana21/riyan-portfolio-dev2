"use client";

export default function GradientBlur() {
  return (
    <>
      {/* BLUE */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-blue-300 opacity-20 blur-[120px] rounded-full pointer-events-none"></div>

      {/* PURPLE */}
      <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-300 opacity-20 blur-[130px] rounded-full pointer-events-none"></div>

      {/* CYAN */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-60 h-60 bg-cyan-200 opacity-20 blur-[120px] rounded-full pointer-events-none"></div>
    </>
  );
}