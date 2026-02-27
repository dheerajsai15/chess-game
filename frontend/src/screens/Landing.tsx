import { Link } from "react-router";

export const Landing = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background: subtle chess grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #f7f4ed 1px, transparent 1px),
            linear-gradient(to bottom, #f7f4ed 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      {/* Gradient overlay for depth */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 70% 50%, rgba(184, 149, 79, 0.08) 0%, transparent 60%)",
        }}
      />

      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 py-16 md:flex-row md:gap-16 md:px-12 lg:px-24">
        {/* Left: copy */}
        <div className="flex max-w-xl flex-col items-center text-center md:items-start md:text-left">
          <span
            className="mb-6 inline-block text-sm font-medium tracking-[0.3em] text-[#b8954f] opacity-0 animate-[fadeUp_0.8s_ease-out_0.2s_forwards]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            PLAY CHESS ONLINE
          </span>
          <h1
            className="mb-6 text-5xl font-semibold leading-[1.1] text-[#f7f4ed] opacity-0 animate-[fadeUp_0.8s_ease-out_0.35s_forwards] md:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Make your move.
          </h1>
          <p
            className="mb-10 max-w-md text-lg leading-relaxed text-[#e8e2d6]/80 opacity-0 animate-[fadeUp_0.8s_ease-out_0.5s_forwards]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Challenge friends, sharpen your strategy, and master the timeless
            game. No account required—just play.
          </p>
          <Link
            to="/game"
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm border border-[#b8954f] bg-[#b8954f]/10 px-8 py-4 font-medium text-[#b8954f] transition-all duration-300 hover:bg-[#b8954f] hover:text-[#0c0b0a] opacity-0 animate-[fadeUp_0.8s_ease-out_0.65s_forwards]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <span className="relative z-10">Play now</span>
            <svg
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>

        {/* Right: stylized chess board visual */}
        <div
          className="mt-12 flex shrink-0 items-center justify-center opacity-0 animate-[fadeUp_0.8s_ease-out_0.45s_forwards] md:mt-0"
          aria-hidden
        >
          <div className="relative">
            {/* Glow behind board */}
            <div
              className="absolute inset-0 rounded-lg blur-2xl"
              style={{
                background: "rgba(184, 149, 79, 0.15)",
                transform: "scale(1.3)",
              }}
            />
            {/* 8x8 grid */}
            <div
              className="relative grid grid-cols-8 gap-0.5 rounded-lg border border-[#b8954f]/30 bg-[#0c0b0a] p-3 shadow-2xl"
              style={{ boxShadow: "0 0 60px rgba(184, 149, 79, 0.1)" }}
            >
              {Array.from({ length: 64 }).map((_, i) => {
                const row = Math.floor(i / 8);
                const col = i % 8;
                const isLight = (row + col) % 2 === 0;
                return (
                  <div
                    key={i}
                    className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 rounded-[2px] transition-colors duration-300 hover:bg-[#b8954f]/20"
                    style={{
                      backgroundColor: isLight ? "#1a1918" : "#252320",
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </main>

      {/* Bottom decorative line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px opacity-20"
        style={{
          background:
            "linear-gradient(90deg, transparent, #b8954f 20%, #b8954f 80%, transparent)",
        }}
      />
    </div>
  );
};
