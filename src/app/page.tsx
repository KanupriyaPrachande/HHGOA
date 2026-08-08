import dynamic from "next/dynamic";

const FrameGenerator = dynamic(() => import("@/components/FrameGenerator"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-hhgoa-sand pb-32">
      {/* Edgy background graphics */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-hhgoa-black clip-diagonal pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[120%] h-64 bg-hhgoa-orange clip-diagonal-reverse pointer-events-none transform rotate-3" />
      
      <div className="relative z-10 pt-16">
        <div className="text-center px-4 max-w-md mx-auto mb-10">
          <h1 className="font-anton text-7xl sm:text-8xl text-hhgoa-orange tracking-wider leading-none mix-blend-difference drop-shadow-2xl uppercase">
            HH GOA<br />
            <span className="text-hhgoa-gold text-6xl sm:text-7xl">2026</span>
          </h1>
          <p className="font-space font-bold text-hhgoa-sand uppercase tracking-[0.2em] mt-4 text-xs sm:text-sm bg-hhgoa-black inline-block px-4 py-2 skew-x-[-10deg]">
            <span className="inline-block skew-x-[10deg]">Builder Identity Terminal</span>
          </p>
        </div>

        <FrameGenerator />
      </div>
    </main>
  );
}
