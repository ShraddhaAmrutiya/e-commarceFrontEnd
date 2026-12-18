import React from "react";

const ParticleBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* Marble / resin swirl base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 900px 500px at 15% 15%, rgba(43,181,170,0.13) 0%, transparent 60%)," +
            "radial-gradient(ellipse 700px 500px at 85% 20%, rgba(201,162,75,0.14) 0%, transparent 55%)," +
            "radial-gradient(ellipse 800px 600px at 70% 85%, rgba(15,91,87,0.10) 0%, transparent 60%)," +
            "radial-gradient(ellipse 500px 400px at 10% 75%, rgba(227,194,117,0.10) 0%, transparent 55%)",
        }}
      />
      {/* Subtle swirl lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.35] dark:opacity-[0.25]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="swirlA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2BB5AA" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#2BB5AA" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C9A24B" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="swirlB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C9A24B" stopOpacity="0.0" />
            <stop offset="50%" stopColor="#C9A24B" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#0F5B57" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <path
          d="M-50 120 C 200 80, 350 260, 600 180 S 950 40, 1200 160 S 1500 320, 1700 200"
          fill="none"
          stroke="url(#swirlA)"
          strokeWidth="1.2"
        />
        <path
          d="M-50 420 C 250 360, 400 560, 700 460 S 1050 300, 1300 440 S 1550 620, 1750 480"
          fill="none"
          stroke="url(#swirlB)"
          strokeWidth="1"
        />
        <path
          d="M-50 720 C 180 660, 420 820, 720 700 S 1100 560, 1350 720 S 1600 860, 1750 760"
          fill="none"
          stroke="url(#swirlA)"
          strokeWidth="0.9"
        />
      </svg>

      {/* Animated blurred blobs */}
      <div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-30 dark:opacity-20 animate-blob motion-reduce:animate-none"
        style={{ background: "radial-gradient(circle at 30% 30%, #2BB5AA, #0F5B57)" }}
      />
      <div
        className="absolute top-1/3 -right-20 w-[380px] h-[380px] rounded-full blur-3xl opacity-25 dark:opacity-20 animate-blob motion-reduce:animate-none"
        style={{
          background: "radial-gradient(circle at 70% 40%, #E3C275, #C9A24B)",
          animationDelay: "4s",
        }}
      />
      <div
        className="absolute bottom-[-80px] left-1/4 w-[460px] h-[460px] rounded-full blur-3xl opacity-20 dark:opacity-15 animate-blob motion-reduce:animate-none"
        style={{
          background: "radial-gradient(circle at 40% 60%, #2BB5AA, #C9A24B)",
          animationDelay: "8s",
        }}
      />
    </div>
  );
};

export default ParticleBackground;
