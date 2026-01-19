import { useEffect, useRef, useState } from "react";

export default function CameraScreen({ onDone }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [filter, setFilter] = useState("none");
  const [photoCount, setPhotoCount] = useState(3);
  const [layout, setLayout] = useState("film");
  const [photos, setPhotos] = useState([]);
  const [flash, setFlash] = useState(false);
  const [message, setMessage] = useState("");
  const [showMessageInput, setShowMessageInput] = useState(false);

  useEffect(() => {
    async function startCamera() {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    }
    startCamera();
  }, []);

  function capturePhoto() {
    if (photos.length >= photoCount) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    ctx.filter =
      filter === "bw"
        ? "grayscale(100%)"
        : filter === "vintage"
        ? "sepia(60%) brightness(1.05) contrast(1.1)"
        : filter === "pink"
        ? "saturate(150%) hue-rotate(-10deg) contrast(110%)"
        : "none";

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const image = canvas.toDataURL("image/png");
    const newPhotos = [...photos, image];
    setPhotos(newPhotos);

    // Flash effect
    setFlash(true);
    setTimeout(() => setFlash(false), 120);

    // Move to strip builder AFTER last photo
    if (newPhotos.length === photoCount) {
      setShowMessageInput(true);
    }
  }

  function finishAndBuild() {
    onDone({
      photos,
      layout,
      message: message.trim(),
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-950 to-blue-950 text-white flex flex-col items-center px-6 py-8">

      {/* MESSAGE INPUT MODAL */}
      {showMessageInput && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-gradient-to-br from-indigo-900 to-blue-900 p-8 rounded-2xl shadow-2xl max-w-md w-full border border-white/20">
            <h2 className="text-2xl font-bold mb-2">Add a Message</h2>
            <p className="text-white/70 text-sm mb-6">
              Personalize your photo strip with a custom message (optional)
            </p>
            
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g., Best Day Ever! 🎉"
              maxLength={50}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-pink-300/50 mb-4"
              autoFocus
            />
            
            <div className="text-xs text-white/50 mb-6">
              {message.length}/50 characters
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setMessage("");
                  finishAndBuild();
                }}
                className="flex-1 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 transition"
              >
                Skip
              </button>
              <button
                onClick={finishAndBuild}
                className="flex-1 px-6 py-3 rounded-lg bg-pink-400/30 hover:bg-pink-400/40 transition font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONTROLS */}
      <div className="w-full max-w-5xl flex flex-wrap gap-4 justify-between mb-6">

        {/* FILTERS */}
        <div className="flex gap-2">
          {["none", "vintage", "pink", "bw"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs uppercase tracking-widest ${
                filter === f ? "bg-pink-300/30" : "bg-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* PHOTO COUNT */}
        <div className="flex gap-2">
          {[1, 3, 6].map((n) => (
            <button
              key={n}
              onClick={() => {
                setPhotoCount(n);
                setPhotos([]);
              }}
              className={`px-3 py-1 rounded-lg ${
                photoCount === n ? "bg-white/20" : "bg-white/10"
              }`}
            >
              {n} shots
            </button>
          ))}
        </div>

        {/* LAYOUT */}
        <div className="flex gap-2">
          {["film", "ticket", "scrapbook"].map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`px-3 py-1 rounded-lg capitalize ${
                layout === l ? "bg-white/20" : "bg-white/10"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* CAMERA PREVIEW */}
      <div className="relative w-[320px] h-[420px] rounded-3xl overflow-hidden border border-white/30 shadow-2xl bg-black mb-6">

        {/* FLASH */}
        {flash && (
          <div className="absolute inset-0 bg-white z-20 opacity-80" />
        )}

        {/* REC */}
        <div className="absolute top-3 left-3 text-xs flex items-center gap-2 z-10">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          REC
        </div>

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
          style={{
            filter:
              filter === "bw"
                ? "grayscale(100%)"
                : filter === "vintage"
                ? "sepia(60%) brightness(1.05) contrast(1.1)"
                : filter === "pink"
                ? "saturate(150%) hue-rotate(-10deg) contrast(110%)"
                : "none",
          }}
        />
      </div>

      {/* CAPTURE BUTTON */}
      <button
        onClick={capturePhoto}
        disabled={photos.length >= photoCount}
        className={`w-20 h-20 rounded-full border border-white/40 shadow-xl flex items-center justify-center transition
          ${
            photos.length >= photoCount
              ? "opacity-40"
              : "bg-pink-200/20 active:scale-95"
          }
        `}
      >
        <div className="w-14 h-14 rounded-full bg-pink-300/40" />
      </button>

      {/* PROGRESS */}
      <p className="mt-3 text-xs tracking-widest text-white/50 uppercase">
        {photos.length} / {photoCount} shots taken
      </p>

      {/* THUMBNAILS */}
      <div className="flex gap-2 mt-4">
        {photos.map((p, i) => (
          <img
            key={i}
            src={p}
            alt={`shot-${i}`}
            className="w-12 h-16 object-cover rounded-md border border-white/30"
          />
        ))}
      </div>

      {/* HIDDEN CANVAS */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}