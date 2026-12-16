import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";

const WIDGET_ORIGIN = "https://book.sftradmusic.com";

function BookingFrame() {
  const [height, setHeight] = useState(1100);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== WIDGET_ORIGIN) return;
      const data = event.data as { source?: string; type?: string; height?: number };
      if (data?.source === "sftradmusic-booking-widget" && data.type === "resize" && typeof data.height === "number") {
        setHeight(Math.max(800, Math.ceil(data.height)));
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <iframe
      title="Book a free 15-minute intro call"
      src={`${WIDGET_ORIGIN}/`}
      id="sftradmusic-intro-call"
      className="w-full max-w-[820px] mx-auto block bg-transparent"
      style={{ height, border: 0 }}
    />
  );
}

export default function BookPage() {
  return (
    <div className="min-h-dvh bg-[#1D2A44] text-white flex flex-col font-sans selection:bg-[#C27D38] selection:text-white">
      {/* Skip link: visually hidden until focused with the keyboard */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#1D2A44] focus:text-white focus:px-4 focus:py-2 focus:rounded-sm focus:text-xs focus:tracking-widest focus:uppercase focus:font-semibold"
      >
        Skip to content
      </a>

      {/* HEADER */}
      <header className="shrink-0 bg-[#F9F8F5] border-b border-[#11161B]/5">
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <a
            href="/"
            className="font-serif text-xl md:text-2xl tracking-widest text-[#1D2A44] hover:opacity-80 transition-opacity uppercase font-semibold"
            id="brand-logo"
          >
            ZANE LUPER
          </a>
          <a
            href="/"
            className="flex items-center gap-1.5 text-xs tracking-widest uppercase font-semibold text-[#11161B]/80 hover:text-[#9C5F22] transition-colors py-3"
          >
            <ArrowLeft size={14} />
            <span>Back to site</span>
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-1 px-4 md:px-6 py-6 md:py-10">
        <h1 className="font-serif text-xl md:text-2xl tracking-wide text-white uppercase font-normal text-center mb-4 md:mb-6">
          Book a Free Intro Call
        </h1>
        <BookingFrame />
      </main>
    </div>
  );
}
