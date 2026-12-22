import { ArrowRight, Calendar } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-dvh bg-[#F9F8F5] text-[#11161B] flex flex-col font-sans selection:bg-[#C27D38] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#1D2A44] focus:text-white focus:px-4 focus:py-2 focus:rounded-sm focus:text-xs focus:tracking-widest focus:uppercase focus:font-semibold"
      >
        Skip to content
      </a>

      <header className="shrink-0 bg-[#F9F8F5]/80 backdrop-blur-md border-b border-[#11161B]/5">
        <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <a
            href="/"
            className="font-serif text-xl md:text-2xl tracking-widest text-[#1D2A44] hover:opacity-80 transition-opacity uppercase font-semibold"
          >
            ZANE LUPER
          </a>
          <a
            href="/book"
            className="bg-[#1D2A44] hover:bg-[#9C5F22] text-white px-4 md:px-7 py-2.5 md:py-3 tracking-widest uppercase font-serif text-[10px] md:text-xs transition-colors duration-300 font-semibold shadow-sm rounded-sm flex items-center gap-1.5"
          >
            <Calendar size={13} />
            <span>BOOK INTRO CALL</span>
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-xl w-full text-center">
          <div className="inline-block bg-[#4A6149]/10 text-[#4A6149] px-4 py-1 text-xs tracking-widest uppercase font-semibold mb-6 rounded-sm border border-[#4A6149]/15">
            404
          </div>
          <h1 className="font-serif text-4xl md:text-6xl tracking-wide text-[#1D2A44] uppercase font-normal leading-tight">
            Page not found
          </h1>
          <p className="mt-6 text-sm md:text-base text-[#11161B]/70 leading-relaxed">
            This address isn&apos;t on the site. You can go back to the homepage or book a free intro call.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href="/"
              className="bg-[#1D2A44] hover:bg-[#9C5F22] text-white font-medium text-xs tracking-widest uppercase px-8 py-4 duration-300 transition-colors rounded-sm shadow-sm flex items-center justify-center gap-2"
            >
              Back to homepage
            </a>
            <a
              href="/book"
              className="bg-[#9C5F22] hover:bg-[#7F4D1B] text-white font-medium text-xs tracking-widest uppercase px-8 py-4 duration-300 transition-colors rounded-sm shadow-md flex items-center justify-center gap-2 group"
            >
              <Calendar size={14} />
              <span>Book a Free Intro Call</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
