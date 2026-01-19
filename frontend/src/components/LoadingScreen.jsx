export default function LoadingScreen() {
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-950 to-blue-950">

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none" />

      {/* Denim texture */}
      <div className="absolute inset-0 opacity-[0.1]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                transparent,
                transparent 2px,
                rgba(255,255,255,0.025) 2px,
                rgba(255,255,255,0.025) 4px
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

      {/* Ambient particles */}
      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute top-24 left-[18%] text-white/10 text-sm animate-pulse">✦</span>
        <span className="absolute bottom-28 right-[22%] text-pink-200/20 text-xs animate-[pulse_6s_ease-in-out_infinite]">✦</span>
      </div>

      {/* Floating bows (more subtle) */}
      <span className="absolute text-xl opacity-40 animate-[float_6s_ease-in-out_infinite] top-20 left-20">
        🎀
      </span>
      <span className="absolute text-2xl opacity-30 animate-[float_8s_ease-in-out_infinite] top-1/3 right-24">
        🎀
      </span>
      <span className="absolute text-xl opacity-20 animate-[float_7s_ease-in-out_infinite] bottom-24 left-1/2">
        🎀
      </span>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Tiny label */}
        <p className="text-[10px] tracking-[0.35em] text-pink-200/60 uppercase mb-3">
          digital photo booth
        </p>

        {/* Brand name */}
        <h1 className="text-5xl font-semibold bg-gradient-to-r from-pink-100 via-pink-200 to-pink-300 bg-clip-text text-transparent tracking-tight mb-4">
          Digicam
        </h1>

        {/* Loading text */}
        <p className="text-xs text-white/50 tracking-widest animate-pulse uppercase">
          warming up lens
        </p>

        {/* Fake progress dots */}
        <div className="flex gap-1 mt-6">
          <span className="w-1.5 h-1.5 bg-pink-200/60 rounded-full animate-pulse" />
          <span className="w-1.5 h-1.5 bg-pink-200/40 rounded-full animate-[pulse_1.5s_ease-in-out_infinite]" />
          <span className="w-1.5 h-1.5 bg-pink-200/20 rounded-full animate-[pulse_2s_ease-in-out_infinite]" />
        </div>

        {/* Session hint */}
        <p className="mt-8 text-[10px] text-white/30 tracking-widest uppercase">
          initializing session 041
        </p>
      </div>

      {/* Bottom hint */}
      <p className="absolute bottom-10 text-[10px] text-white/25 tracking-widest uppercase">
        please wait
      </p>

      {/* Custom float animation */}
      <style>
        {`
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-14px); }
          }
        `}
      </style>
    </div>
  );
}
