import Navbar from "./components/Navbar";
import StickyImageSequence from "./components/StickyImageSequence";
import TextOverlays from "./components/TextOverlays";

export default function Home() {
  return (
    <main className="relative bg-sony-black min-h-screen">
      <Navbar />

      {/* The Scroll Container */}
      <div className="relative">
        <StickyImageSequence />

        {/* The Text Content Overlay */}
        {/* We absolutely position this over the scroll track defined by StickyImageSequence */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <TextOverlays />
        </div>
      </div>

      {/* Footer can go here */}
      <footer className="py-20 text-center text-white/20 text-sm">
        <p>Sony WH-1000XM6 Design Concept. Not an official site.</p>
        <p className="mt-2">Created with Next.js & Framer Motion.</p>
      </footer>
    </main>
  );
}
