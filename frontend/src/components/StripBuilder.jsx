import { useEffect, useRef, useState } from "react";

function CameraScreen({ onDone }) {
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

    setFlash(true);
    setTimeout(() => setFlash(false), 120);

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

      <div className="w-full max-w-5xl flex flex-wrap gap-4 justify-between mb-6">
        <div className="flex gap-2">
          {["none", "vintage", "pink", "bw"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-full text-xs uppercase tracking-widest ${filter === f ? "bg-pink-300/30" : "bg-white/10"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {[1, 3, 6].map((n) => (
            <button
              key={n}
              onClick={() => {
                setPhotoCount(n);
                setPhotos([]);
              }}
              className={`px-3 py-1 rounded-lg ${photoCount === n ? "bg-white/20" : "bg-white/10"
                }`}
            >
              {n} shots
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          {["film", "ticket", "scrapbook"].map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`px-3 py-1 rounded-lg capitalize ${layout === l ? "bg-white/20" : "bg-white/10"
                }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="relative w-[320px] h-[420px] rounded-3xl overflow-hidden border border-white/30 shadow-2xl bg-black mb-6">
        {flash && (
          <div className="absolute inset-0 bg-white z-20 opacity-80" />
        )}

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

      <button
        onClick={capturePhoto}
        disabled={photos.length >= photoCount}
        className={`w-20 h-20 rounded-full border border-white/40 shadow-xl flex items-center justify-center transition
          ${photos.length >= photoCount
            ? "opacity-40"
            : "bg-pink-200/20 active:scale-95"
          }
        `}
      >
        <div className="w-14 h-14 rounded-full bg-pink-300/40" />
      </button>

      <p className="mt-3 text-xs tracking-widest text-white/50 uppercase">
        {photos.length} / {photoCount} shots taken
      </p>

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

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}

function StripBuilder({ photos, layout, message = "", onRetake }) {
  const canvasRef = useRef(null);
  const backCanvasRef = useRef(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [frontReady, setFrontReady] = useState(false);

  useEffect(() => {
    drawStrip();
  }, []);

  useEffect(() => {
    if (frontReady) {
      drawBackside();
    }
  }, [frontReady]);

  function drawStrip() {
    const ctx = canvasRef.current.getContext("2d");

    if (layout === "ticket") {
      drawTicketStrip(ctx);
      return;
    }

    if (layout === "scrapbook") {
      drawScrapbookStrip(ctx);
      return;
    }

    drawFilmStrip(ctx);
  }

  function drawBackside() {
    const ctx = backCanvasRef.current.getContext("2d");
    const canvas = backCanvasRef.current;

    canvas.width = canvasRef.current.width;
    canvas.height = canvasRef.current.height;

    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, "#FFE4F0");
    gradient.addColorStop(0.5, "#E4F0FF");
    gradient.addColorStop(1, "#F0E4FF");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalAlpha = 0.15;
    ctx.fillStyle = "#FF69B4";
    for (let i = 0; i < 20; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      ctx.font = `${20 + Math.random() * 20}px serif`;
      ctx.fillText(["♡", "✦", "★", "✿"][Math.floor(Math.random() * 4)], x, y);
    }
    ctx.globalAlpha = 1;

    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    const msgBoxW = canvas.width - 80;
    const msgBoxH = 200;
    const msgBoxX = 40;
    const msgBoxY = (canvas.height - msgBoxH) / 2;

    ctx.shadowColor = "rgba(0, 0, 0, 0.1)";
    ctx.shadowBlur = 20;
    ctx.fillRect(msgBoxX, msgBoxY, msgBoxW, msgBoxH);
    ctx.shadowBlur = 0;

    ctx.strokeStyle = "#FFB6D9";
    ctx.lineWidth = 3;
    ctx.strokeRect(msgBoxX + 10, msgBoxY + 10, msgBoxW - 20, msgBoxH - 20);

    ctx.fillStyle = "#FF1493";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (message) {
      ctx.font = "bold 24px cursive";
      wrapText(ctx, message, canvas.width / 2, canvas.height / 2, msgBoxW - 60, 32);
    } else {
      ctx.font = "italic 18px sans-serif";
      ctx.fillStyle = "#999";
      ctx.fillText("No message added", canvas.width / 2, canvas.height / 2);
    }

    ctx.font = "30px serif";
    ctx.fillStyle = "#FF69B4";
    ctx.fillText("♡", msgBoxX + 25, msgBoxY + 25);
    ctx.fillText("♡", msgBoxX + msgBoxW - 25, msgBoxY + 25);
    ctx.fillText("♡", msgBoxX + 25, msgBoxY + msgBoxH - 25);
    ctx.fillText("♡", msgBoxX + msgBoxW - 25, msgBoxY + msgBoxH - 25);
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    const lines = [];

    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && i > 0) {
        lines.push(line);
        line = words[i] + ' ';
      } else {
        line = testLine;
      }
    }
    lines.push(line);

    const startY = y - (lines.length * lineHeight) / 2;
    lines.forEach((line, i) => {
      ctx.fillText(line.trim(), x, startY + i * lineHeight);
    });
  }

  function drawFilmStrip(ctx) {
    const canvas = canvasRef.current;
    const padding = 50;
    const holeRadius = 6;
    const gap = 20;

    if (photos.length === 6) {
      const photoW = 280;
      const photoH = 360;
      const cols = 2;
      const rows = 3;

      const stripW = cols * photoW + (cols - 1) * gap + padding * 2;
      const stripH = rows * photoH + (rows - 1) * gap + padding * 2 + 80;

      canvas.width = stripW;
      canvas.height = stripH;

      const gradient = ctx.createLinearGradient(0, 0, stripW, stripH);
      gradient.addColorStop(0, "#1a1a2e");
      gradient.addColorStop(1, "#0f0f1e");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, stripW, stripH);

      ctx.fillStyle = "#000";
      for (let y = padding; y < stripH - padding; y += 30) {
        ctx.beginPath();
        ctx.arc(20, y, holeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(stripW - 20, y, holeRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      let loadedCount = 0;
      photos.forEach((src, i) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          const col = i % cols;
          const row = Math.floor(i / cols);
          const x = padding + col * (photoW + gap);
          const y = padding + row * (photoH + gap);

          ctx.fillStyle = "#f8f8f8";
          ctx.shadowColor = "rgba(0,0,0,0.3)";
          ctx.shadowBlur = 15;
          ctx.fillRect(x - 8, y - 8, photoW + 16, photoH + 50);
          ctx.shadowBlur = 0;

          ctx.drawImage(img, x, y, photoW, photoH);

          ctx.fillStyle = "#FFB6D9";
          ctx.font = "20px serif";
          ctx.fillText(["♡", "✦", "★", "✿", "♪", "☆"][i], x + photoW - 20, y + photoH + 30);

          loadedCount++;
          if (loadedCount === photos.length) {
            ctx.fillStyle = "#fff";
            ctx.font = "14px monospace";
            ctx.textAlign = "center";
            ctx.fillText("★ DIGICAM MEMORIES ★", stripW / 2, stripH - 40);

            if (message) {
              ctx.font = "16px cursive";
              ctx.fillStyle = "#FFB6D9";
              ctx.fillText(message, stripW / 2, stripH - 18);
            }

            setFrontReady(true);
          }

        };
      });

    } else {
      const photoW = 320;
      const photoH = 420;
      const gap = 28;

      const stripW = photoW + padding * 2;
      const stripH = photos.length * photoH + (photos.length - 1) * gap + padding * 2 + 60;

      canvas.width = stripW;
      canvas.height = stripH;

      const gradient = ctx.createLinearGradient(0, 0, 0, stripH);
      gradient.addColorStop(0, "#1a1a2e");
      gradient.addColorStop(1, "#0f0f1e");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, stripW, stripH);

      ctx.fillStyle = "#000";
      for (let y = padding; y < stripH - padding; y += 26) {
        ctx.beginPath();
        ctx.arc(18, y, holeRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(stripW - 18, y, holeRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      let loadedCount = 0;
      photos.forEach((src, i) => {
        const img = new Image();
        img.src = src;
        img.onload = () => {
          const x = (stripW - photoW) / 2;
          const y = padding + i * (photoH + gap);

          ctx.fillStyle = "#f8f8f8";
          ctx.shadowColor = "rgba(0,0,0,0.3)";
          ctx.shadowBlur = 15;
          ctx.fillRect(x - 8, y - 8, photoW + 16, photoH + 50);
          ctx.shadowBlur = 0;

          ctx.drawImage(img, x, y, photoW, photoH);

          ctx.fillStyle = "#666";
          ctx.font = "14px cursive";
          ctx.textAlign = "center";
          ctx.fillText(`frame ${i + 1} ♡`, x + photoW / 2, y + photoH + 30);

          loadedCount++;
          if (loadedCount === photos.length) {
            ctx.fillStyle = "#fff";
            ctx.font = "14px monospace";
            ctx.textAlign = "center";
            ctx.fillText("★ DIGICAM MEMORIES ★", stripW / 2, stripH - 20);
            setFrontReady(true);
          }
        };
      });
    }
  }

  function drawTicketStrip(ctx) {
    const canvas = canvasRef.current;
    const photoW = 320;
    const photoH = 420;
    const gap = 24;
    const padding = 50;
    const headerH = 120;
    const footerH = 100;

    const stripW = photoW + padding * 2;
    const photosBlockH = photos.length * photoH + (photos.length - 1) * gap;
    const stripH = headerH + photosBlockH + footerH + padding * 2;

    canvas.width = stripW;
    canvas.height = stripH;

    const gradient = ctx.createLinearGradient(0, 0, 0, stripH);
    gradient.addColorStop(0, "#FFF5F7");
    gradient.addColorStop(1, "#FFE4F0");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, stripW, stripH);

    ctx.fillStyle = "#FF1493";
    ctx.textAlign = "center";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("✿ PHOTO BOOTH ✿", stripW / 2, padding + 35);

    ctx.fillStyle = "#FF69B4";
    ctx.font = "14px monospace";
    ctx.fillText(new Date().toDateString().toUpperCase(), stripW / 2, padding + 60);

    ctx.fillStyle = "#FFB6D9";
    ctx.font = "20px serif";
    ctx.fillText("★", 40, padding + 40);
    ctx.fillText("★", stripW - 40, padding + 40);

    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(30, padding + headerH);
    ctx.lineTo(stripW - 30, padding + headerH);
    ctx.strokeStyle = "#FFB6D9";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);

    let loadedCount = 0;
    photos.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        const x = (stripW - photoW) / 2;
        const y = padding + headerH + 20 + i * (photoH + gap);

        ctx.fillStyle = "#fff";
        ctx.shadowColor = "rgba(255, 20, 147, 0.2)";
        ctx.shadowBlur = 10;
        ctx.fillRect(x - 6, y - 6, photoW + 12, photoH + 12);
        ctx.shadowBlur = 0;

        ctx.drawImage(img, x, y, photoW, photoH);

        ctx.fillStyle = "#FF69B4";
        ctx.font = "16px serif";
        ctx.fillText("♡", x - 2, y + 5);
        ctx.fillText("♡", x + photoW + 2, y + 5);

        loadedCount++;
        if (loadedCount === photos.length) {
          const footerTop = padding + headerH + photosBlockH + 50;
          ctx.setLineDash([8, 8]);
          ctx.beginPath();
          ctx.moveTo(30, footerTop);
          ctx.lineTo(stripW - 30, footerTop);
          ctx.strokeStyle = "#FFB6D9";
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = "#FF1493";
          ctx.font = "12px monospace";
          ctx.fillText("★ KEEP THIS MEMORY FOREVER ★", stripW / 2, footerTop + 35);

          setFrontReady(true);
        }
      };
    });
  }

  function drawScrapbookStrip(ctx) {
    const canvas = canvasRef.current;
    const photoW = 300;
    const photoH = 400;
    const gap = 70;
    const padding = 70;

    const stripW = photoW + padding * 2;
    const stripH = photos.length * (photoH + gap) + padding * 2;

    canvas.width = stripW;
    canvas.height = stripH;

    ctx.fillStyle = "#FFF9ED";
    ctx.fillRect(0, 0, stripW, stripH);

    ctx.globalAlpha = 0.05;
    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = "#000";
      ctx.fillRect(Math.random() * stripW, Math.random() * stripH, 2, 2);
    }
    ctx.globalAlpha = 1;

    let loadedCount = 0;
    photos.forEach((src, i) => {
      const img = new Image();
      img.src = src;

      img.onload = () => {
        const x = (stripW - photoW) / 2;
        const y = padding + i * (photoH + gap);
        const rotation = (Math.random() - 0.5) * 0.06;

        ctx.save();
        ctx.translate(stripW / 2, y + photoH / 2);
        ctx.rotate(rotation);
        ctx.translate(-stripW / 2, -(y + photoH / 2));

        ctx.fillStyle = "rgba(255, 182, 217, 0.7)";
        ctx.fillRect(x - 25, y - 30, 90, 24);
        ctx.fillStyle = "rgba(180, 200, 255, 0.7)";
        ctx.fillRect(x + photoW - 70, y - 30, 90, 24);

        ctx.shadowColor = "rgba(0, 0, 0, 0.2)";
        ctx.shadowBlur = 20;
        ctx.shadowOffsetX = 5;
        ctx.shadowOffsetY = 5;

        ctx.fillStyle = "#fff";
        ctx.fillRect(x - 12, y - 12, photoW + 24, photoH + 60);
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

        ctx.drawImage(img, x, y, photoW, photoH);

        ctx.fillStyle = "#FF7EB6";
        ctx.font = "24px serif";
        ctx.fillText(["♡", "✦", "★"][i % 3], x + photoW - 15, y - 18);

        ctx.fillStyle = "#87CEEB";
        ctx.font = "20px serif";
        ctx.fillText(["✿", "☆", "♪"][i % 3], x + 5, y + photoH + 45);

        ctx.restore();

        ctx.fillStyle = "#555";
        ctx.font = "16px cursive";
        ctx.textAlign = "center";
        ctx.fillText(
          i === photos.length - 1 && message
            ? message
            : `memory ${i + 1} ♡`,
          stripW / 2,
          y + photoH + 78
        );


        loadedCount++;
        if (loadedCount === photos.length) {
          setFrontReady(true);
        }
      };
    });
  }

  function download() {
    const link = document.createElement("a");
    link.download = "digicam-strip.png";
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-950 to-blue-950 text-white flex flex-col items-center py-10 px-6">
      <h2 className="text-2xl font-bold tracking-wide mb-2">
        ✿ Your Photo Strip ✿
      </h2>
      <p className="text-sm text-white/70 mb-6">
        {message ? "Click to flip and see your message!" : ""}
      </p>

      <div
        className="relative cursor-pointer mb-8"
        style={{ perspective: "1000px" }}
        onClick={() => message && setIsFlipped(!isFlipped)}
      >
        <div
          className="relative transition-all duration-700"
          style={{
            transformStyle: "preserve-3d",
            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          <canvas
            ref={canvasRef}
            className="rounded-2xl shadow-2xl"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          />

          <canvas
            ref={backCanvasRef}
            className="rounded-2xl shadow-2xl absolute top-0 left-0"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          />
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={download}
          className="px-8 py-3 bg-pink-300/30 rounded-full uppercase text-sm tracking-widest font-semibold shadow-lg hover:bg-pink-300/40 transition-all"
        >
          ✦ Download
        </button>

        <button
          onClick={onRetake}
          className="px-8 py-3 bg-white/10 rounded-full uppercase text-sm tracking-widest font-semibold shadow-lg hover:bg-white/20 transition-all"
        >
          ↺ Retake
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("camera");
  const [stripData, setStripData] = useState(null);

  if (screen === "camera") {
    return (
      <CameraScreen
        onDone={(data) => {
          setStripData(data);
          setScreen("strip");
        }}
      />
    );
  }

  return (
    <StripBuilder
      photos={stripData.photos}
      layout={stripData.layout}
      message={stripData.message}
      onRetake={() => setScreen("camera")}
    />
  );
}