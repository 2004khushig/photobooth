import shot1 from "../assets/i1.jpg";
import shot2 from "../assets/i2.jpg";
import shot3 from "../assets/i3.jpg";

export default function DigicamLanding({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-950 to-blue-950 relative overflow-hidden">

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/25 via-transparent to-black/10" />

      {/* Denim texture */}
      <div className="absolute inset-0 opacity-[0.12]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                transparent,
                transparent 2px,
                rgba(255,255,255,0.03) 2px,
                rgba(255,255,255,0.03) 4px
              ),
              repeating-linear-gradient(
                -45deg,
                transparent,
                transparent 2px,
                rgba(255,255,255,0.02) 2px,
                rgba(255,255,255,0.02) 4px
              )
            `,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">

        {/* ✨ REFINED TITLE */}
        <div className="text-center mb-20">
          <p className="text-xs tracking-[0.35em] text-pink-200/70 uppercase mb-3">
            digital photo booth
          </p>

          <h1 className="text-5xl md:text-6xl font-semibold bg-gradient-to-r from-pink-100 via-pink-200 to-pink-300 bg-clip-text text-transparent tracking-tight">
            Digicam
          </h1>

          <p className="text-sm md:text-base text-pink-100/60 mt-4 tracking-wide">
            tiny moments · forever cute
          </p>

          <p className="text-[10px] text-white/30 mt-4 tracking-widest uppercase">
            Session 041 · 3 shots remaining
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-20 justify-center">

          {/* LEFT: PHOTO STRIP */}

          <div className="relative flex flex-col gap-6 rotate-[-1deg]">

            {/* Camera UI */}
            <div className="absolute top-3 left-4 text-[10px] text-red-400 flex items-center gap-2 z-20">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              REC
            </div>

            <div className="absolute top-3 right-4 text-[10px] text-white/40 z-20">
              ISO 200 · AUTO · 78%
            </div>

            <div className="h-72 w-72 bg-white/15 backdrop-blur-sm rounded-3xl border border-white/30 shadow-2xl p-4 flex flex-col gap-3 relative overflow-hidden">

              <div className="flex gap-3 flex-1">
                {/* Shot 1 */}
                <div className="flex-1 rounded-xl overflow-hidden relative">
                  <img src={shot1} alt="shot 1" className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 right-2 text-[9px] text-white/60">
                    shot 1
                  </span>
                </div>

                {/* Shot 2 */}
                <div className="flex-1 rounded-xl overflow-hidden relative">
                  <img src={shot2} alt="shot 2" className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 right-2 text-[9px] text-white/60">
                    shot 2
                  </span>
                </div>
              </div>

              {/* Shot 3 */}
              <div className="h-16 rounded-lg overflow-hidden relative">
                <img src={shot3} alt="shot 3" className="w-full h-full object-cover" />
                <span className="absolute bottom-1 right-2 text-[9px] text-white/60">
                  shot 3
                </span>
              </div>

              {/* Stitch dots */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-50">
                <div className="w-1 h-1 bg-white rounded-full" />
                <div className="w-1 h-1 bg-white rounded-full" />
                <div className="w-1 h-1 bg-white rounded-full" />
              </div>
            </div>

            <p className="text-xs text-white/40 text-center tracking-widest uppercase">
              instant classic strip
            </p>
          </div>

          {/* CENTER: START */}
          <div className="flex flex-col items-center">
            <button
              onClick={onStart}
              className="relative w-40 h-40 group"
            >
              <div className="absolute -inset-4 bg-pink-300/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition" />

              <div className="w-full h-full rounded-full bg-white/15 backdrop-blur-xl border border-white/30 shadow-2xl flex items-center justify-center active:translate-y-[1px] active:shadow-inner transition">
                <div className="w-24 h-24 rounded-full bg-pink-200/20 border border-white/40 flex items-center justify-center">
                  <span className="text-2xl font-semibold text-pink-100 tracking-wider">
                    START
                  </span>
                </div>
              </div>

              <span className="absolute -top-2 -right-2 text-pink-300 text-sm animate-pulse">
                ♡
              </span>
            </button>

            <p className="mt-4 text-[10px] text-white/50 tracking-widest uppercase">
              press to begin
            </p>
          </div>

          {/* RIGHT: FEATURE */}
          <div className="bg-white/15 backdrop-blur-sm rounded-3xl p-8 border border-white/25 shadow-2xl max-w-sm rotate-[0.6deg]">
            <div className="text-pink-100 font-semibold mb-2 flex items-center gap-2">
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" />
              Live Photos
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Each strip captures motion, mood, and tiny imperfections —
              just like a real digicam memory.
            </p>

            <p className="text-[10px] text-white/30 mt-6 tracking-widest uppercase">
              classic mode enabled
            </p>
          </div>
        </div>

        <p className="text-center mt-20 text-xs text-white/30 tracking-widest uppercase">
          your moments, digitally preserved
        </p>
      </div>
    </div>
  );
}
