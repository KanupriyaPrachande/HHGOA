import dynamic from "next/dynamic";

const FrameGenerator = dynamic(() => import("@/components/FrameGenerator"), {
  ssr: false,
});

export default function Home() {
  return (
    <main 
      className="min-h-screen h-screen relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/bg-illustration.jpg')" }}
    >
      <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay z-10 opacity-30" />
      
      <div className="relative z-20 h-full w-full">
        <FrameGenerator />
      </div>
    </main>
  );
}
