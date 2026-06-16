import photo1 from "@/assets/d07af6b06e81889a0ea863022d82e3af.jpg";
import photo2 from "@/assets/d9a40d33f631dacfa2375f33f4ce51d3.jpg";
import photo3 from "@/assets/d1f35af0dc380b7d86e9f8fc52cc4f67.jpg";
import photo4 from "@/assets/e9a7f8b57cc2160458041114a7144d3e.jpg";
import photo5 from "@/assets/2ab04a70badfa0e60450a622abddb408.jpg";
import photo6 from "@/assets/cedaa4de29f4dffd821b52c6368ae62f.jpg";
import photo7 from "@/assets/c48e7f9280864288b3be2b1b9ffc8f3a.jpg";
import bgImage from "@/assets/background.svg";

/* ══════════════════════════════════════
   可爱 SVG 装饰组件
   ══════════════════════════════════════ */

function Heart({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={style}
      fill="currentColor"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

function Balloon({
  color,
  className = "",
  style = {},
}: {
  color: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 40 60" className={className} style={style}>
      <ellipse cx="20" cy="18" rx="14" ry="18" fill={color} opacity="0.85" />
      <ellipse cx="16" cy="12" rx="4" ry="6" fill="white" opacity="0.3" />
      <polygon points="20,36 17,40 23,40" fill={color} opacity="0.7" />
      <path
        d="M20 40 Q19 48 21 58"
        stroke="#ccc"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}

/* 卡通小熊 - 含腮红 */
function Bear({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 80 100" className={className} style={style}>
      <circle cx="22" cy="18" r="12" fill="#D2A679" />
      <circle cx="22" cy="18" r="7" fill="#E8C9A0" />
      <circle cx="58" cy="18" r="12" fill="#D2A679" />
      <circle cx="58" cy="18" r="7" fill="#E8C9A0" />
      <ellipse cx="40" cy="42" rx="28" ry="26" fill="#D2A679" />
      <ellipse cx="40" cy="48" rx="16" ry="12" fill="#E8C9A0" />
      <circle cx="30" cy="38" r="3.5" fill="#4A3728" />
      <circle cx="50" cy="38" r="3.5" fill="#4A3728" />
      <circle cx="31" cy="37" r="1.2" fill="white" />
      <circle cx="51" cy="37" r="1.2" fill="white" />
      <ellipse cx="40" cy="46" rx="4" ry="3" fill="#4A3728" />
      <path
        d="M36 50 Q40 54 44 50"
        stroke="#4A3728"
        strokeWidth="1.5"
        fill="none"
      />
      <circle cx="24" cy="48" r="5" fill="#FFB6C1" opacity="0.5" />
      <circle cx="56" cy="48" r="5" fill="#FFB6C1" opacity="0.5" />
      <ellipse cx="40" cy="82" rx="22" ry="16" fill="#D2A679" />
      <ellipse cx="40" cy="84" rx="14" ry="10" fill="#E8C9A0" />
      <ellipse cx="18" cy="76" rx="8" ry="6" fill="#D2A679" />
      <ellipse cx="62" cy="76" rx="8" ry="6" fill="#D2A679" />
    </svg>
  );
}

/* 萌系小猫 - 含胡须和腮红 */
function Cat({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 70 100" className={className} style={style}>
      <polygon points="15,22 8,2 28,16" fill="#F5C6AA" />
      <polygon points="18,20 12,6 26,16" fill="#FFB6C1" opacity="0.5" />
      <polygon points="55,22 62,2 42,16" fill="#F5C6AA" />
      <polygon points="52,20 58,6 44,16" fill="#FFB6C1" opacity="0.5" />
      <ellipse cx="35" cy="40" rx="24" ry="22" fill="#F5C6AA" />
      <ellipse cx="26" cy="36" rx="4" ry="5" fill="#7BC67E" />
      <ellipse cx="44" cy="36" rx="4" ry="5" fill="#7BC67E" />
      <ellipse cx="26" cy="36" rx="2" ry="4" fill="#2D2D2D" />
      <ellipse cx="44" cy="36" rx="2" ry="4" fill="#2D2D2D" />
      <circle cx="27" cy="34" r="1" fill="white" />
      <circle cx="45" cy="34" r="1" fill="white" />
      <ellipse cx="35" cy="43" rx="2.5" ry="2" fill="#FFB6C1" />
      <path
        d="M32 45 Q35 49 38 45"
        stroke="#D4956A"
        strokeWidth="1.2"
        fill="none"
      />
      <line x1="35" y1="45" x2="35" y2="47" stroke="#D4956A" strokeWidth="1" />
      <line
        x1="10"
        y1="40"
        x2="22"
        y2="42"
        stroke="#D4956A"
        strokeWidth="0.8"
      />
      <line
        x1="10"
        y1="44"
        x2="22"
        y2="44"
        stroke="#D4956A"
        strokeWidth="0.8"
      />
      <line
        x1="48"
        y1="42"
        x2="60"
        y2="40"
        stroke="#D4956A"
        strokeWidth="0.8"
      />
      <line
        x1="48"
        y1="44"
        x2="60"
        y2="44"
        stroke="#D4956A"
        strokeWidth="0.8"
      />
      <circle cx="20" cy="44" r="4" fill="#FFB6C1" opacity="0.4" />
      <circle cx="50" cy="44" r="4" fill="#FFB6C1" opacity="0.4" />
      <ellipse cx="35" cy="78" rx="20" ry="18" fill="#F5C6AA" />
      <ellipse cx="35" cy="80" rx="12" ry="10" fill="white" opacity="0.3" />
      <ellipse cx="18" cy="72" rx="6" ry="5" fill="#F5C6AA" />
      <ellipse cx="52" cy="72" rx="6" ry="5" fill="#F5C6AA" />
      <path
        d="M55 78 Q68 65 60 55"
        stroke="#F5C6AA"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Bow({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 50 30" className={className} style={style}>
      <path d="M25 15 Q10 0 5 10 Q0 20 15 18 Z" fill="#FF69B4" opacity="0.85" />
      <path
        d="M25 15 Q40 0 45 10 Q50 20 35 18 Z"
        fill="#FF69B4"
        opacity="0.85"
      />
      <circle cx="25" cy="15" r="4" fill="#E91E8C" />
      <path
        d="M25 19 Q22 28 20 30"
        stroke="#FF69B4"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M25 19 Q28 28 30 30"
        stroke="#FF69B4"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

function Star({
  className = "",
  style = {},
  color = "#FFD700",
}: {
  className?: string;
  style?: React.CSSProperties;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      style={{ ...style, color }}
      fill="currentColor"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function Flower({
  className = "",
  style = {},
  petalColor = "#FFB6C1",
  centerColor = "#FFD700",
}: {
  className?: string;
  style?: React.CSSProperties;
  petalColor?: string;
  centerColor?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style}>
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <ellipse
          key={i}
          cx="20"
          cy="10"
          rx="6"
          ry="10"
          fill={petalColor}
          opacity="0.75"
          transform={`rotate(${angle} 20 20)`}
        />
      ))}
      <circle cx="20" cy="20" r="5" fill={centerColor} opacity="0.9" />
    </svg>
  );
}

/* ══════════════════════════════════════
   Hello Kitty - 大型装饰图案
   ══════════════════════════════════════ */
function HelloKitty({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style}>
      {/* 左耳 */}
      <polygon
        points="45,75 25,15 75,55"
        fill="white"
        stroke="#E8D5D5"
        strokeWidth="1.5"
      />
      {/* 右耳 */}
      <polygon
        points="155,75 175,15 125,55"
        fill="white"
        stroke="#E8D5D5"
        strokeWidth="1.5"
      />
      {/* 头部 */}
      <ellipse
        cx="100"
        cy="110"
        rx="65"
        ry="58"
        fill="white"
        stroke="#E8D5D5"
        strokeWidth="1.5"
      />
      {/* 左眼 */}
      <ellipse cx="78" cy="105" rx="5" ry="6.5" fill="#333" />
      {/* 右眼 */}
      <ellipse cx="122" cy="105" rx="5" ry="6.5" fill="#333" />
      {/* 鼻子 */}
      <ellipse cx="100" cy="118" rx="4.5" ry="3.5" fill="#FFD700" />
      {/* 左胡须 */}
      <line x1="25" y1="100" x2="65" y2="108" stroke="#888" strokeWidth="1.5" />
      <line x1="25" y1="115" x2="65" y2="115" stroke="#888" strokeWidth="1.5" />
      <line x1="28" y1="130" x2="65" y2="122" stroke="#888" strokeWidth="1.5" />
      {/* 右胡须 */}
      <line
        x1="175"
        y1="100"
        x2="135"
        y2="108"
        stroke="#888"
        strokeWidth="1.5"
      />
      <line
        x1="175"
        y1="115"
        x2="135"
        y2="115"
        stroke="#888"
        strokeWidth="1.5"
      />
      <line
        x1="172"
        y1="130"
        x2="135"
        y2="122"
        stroke="#888"
        strokeWidth="1.5"
      />
      {/* 左蝴蝶结 */}
      <g transform="translate(148, 52)">
        <path
          d="M0 0 Q-20 -18 -8 -28 Q0 -22 8 -28 Q20 -18 0 0Z"
          fill="#FF69B4"
        />
        <path d="M0 0 Q-20 18 -8 28 Q0 22 8 28 Q20 18 0 0Z" fill="#FF69B4" />
        <circle cx="0" cy="0" r="4" fill="#E91E8C" />
      </g>
      {/* 身体/衣服 */}
      <ellipse cx="100" cy="175" rx="40" ry="28" fill="#FF69B4" opacity="0.9" />
      <ellipse cx="100" cy="175" rx="30" ry="20" fill="#FF8EC7" opacity="0.5" />
      {/* 小手 */}
      <ellipse
        cx="62"
        cy="170"
        rx="10"
        ry="7"
        fill="white"
        stroke="#E8D5D5"
        strokeWidth="1"
      />
      <ellipse
        cx="138"
        cy="170"
        rx="10"
        ry="7"
        fill="white"
        stroke="#E8D5D5"
        strokeWidth="1"
      />
    </svg>
  );
}

/* ══════════════════════════════════════
   精细生日蛋糕 - 多层立体感 + 动态火焰
   ══════════════════════════════════════ */
function BirthdayCake({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 120 140" className={className} style={style}>
      {/* 蜡烛 */}
      <rect x="36" y="12" width="6" height="28" rx="2" fill="#FF69B4" />
      <rect
        x="36"
        y="12"
        width="3"
        height="28"
        rx="1"
        fill="#FF8EC7"
        opacity="0.5"
      />
      <rect x="57" y="8" width="6" height="32" rx="2" fill="#87CEEB" />
      <rect
        x="57"
        y="8"
        width="3"
        height="32"
        rx="1"
        fill="#A8DCF0"
        opacity="0.5"
      />
      <rect x="78" y="14" width="6" height="26" rx="2" fill="#DDA0DD" />
      <rect
        x="78"
        y="14"
        width="3"
        height="26"
        rx="1"
        fill="#E8B8E8"
        opacity="0.5"
      />

      {/* 火焰 - 带闪烁动画 */}
      <g className="cake-flame">
        <ellipse cx="39" cy="9" rx="4" ry="7" fill="#FFD700" opacity="0.9" />
        <ellipse cx="39" cy="7" rx="2" ry="4" fill="#FFF8DC" opacity="0.8" />
        <ellipse cx="60" cy="5" rx="4" ry="7" fill="#FFD700" opacity="0.9" />
        <ellipse cx="60" cy="3" rx="2" ry="4" fill="#FFF8DC" opacity="0.8" />
        <ellipse cx="81" cy="11" rx="4" ry="7" fill="#FFD700" opacity="0.9" />
        <ellipse cx="81" cy="9" rx="2" ry="4" fill="#FFF8DC" opacity="0.8" />
      </g>

      {/* 奶油滴落顶部 */}
      <path
        d="M15 42 Q20 36 25 42 Q30 36 35 42 Q40 36 45 42 Q50 36 55 42 Q60 36 65 42 Q70 36 75 42 Q80 36 85 42 Q90 36 95 42 Q100 36 105 42 L105 48 L15 48 Z"
        fill="#FFF0F5"
      />
      <path d="M22 42 Q24 50 26 42" fill="#FFF0F5" />
      <path d="M44 42 Q46 52 48 42" fill="#FFF0F5" />
      <path d="M72 42 Q74 48 76 42" fill="#FFF0F5" />
      <path d="M92 42 Q94 50 96 42" fill="#FFF0F5" />

      {/* 上层蛋糕 */}
      <rect x="20" y="48" width="80" height="24" rx="5" fill="#FFB6C1" />
      <rect
        x="20"
        y="48"
        width="80"
        height="8"
        rx="5"
        fill="#FFC4D6"
        opacity="0.5"
      />

      {/* 上层装饰 - 小圆点 */}
      <circle cx="32" cy="58" r="2.5" fill="white" opacity="0.7" />
      <circle cx="48" cy="58" r="2.5" fill="#FFD700" opacity="0.6" />
      <circle cx="60" cy="58" r="2.5" fill="white" opacity="0.7" />
      <circle cx="72" cy="58" r="2.5" fill="#FFD700" opacity="0.6" />
      <circle cx="88" cy="58" r="2.5" fill="white" opacity="0.7" />

      {/* 奶油夹层 */}
      <path
        d="M12 72 Q20 66 28 72 Q36 66 44 72 Q52 66 60 72 Q68 66 76 72 Q84 66 92 72 Q100 66 108 72 L108 76 L12 76 Z"
        fill="#FFF0F5"
      />

      {/* 下层蛋糕 */}
      <rect x="10" y="76" width="100" height="30" rx="6" fill="#FF69B4" />
      <rect
        x="10"
        y="76"
        width="100"
        height="10"
        rx="6"
        fill="#FF85C8"
        opacity="0.4"
      />

      {/* 下层装饰 - 波浪纹 */}
      <path
        d="M14 88 Q20 84 26 88 Q32 84 38 88 Q44 84 50 88 Q56 84 62 88 Q68 84 74 88 Q80 84 86 88 Q92 84 98 88 Q104 84 106 88"
        stroke="white"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />

      {/* 底盘 */}
      <ellipse cx="60" cy="108" rx="55" ry="8" fill="#FFE4EC" />
      <ellipse
        cx="60"
        cy="106"
        rx="55"
        ry="6"
        fill="#FFF0F5"
        stroke="#FFD1DC"
        strokeWidth="1"
      />

      {/* 底部装饰 - 小爱心 */}
      <g transform="translate(25, 96) scale(0.4)" opacity="0.6">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="white"
        />
      </g>
      <g transform="translate(52, 98) scale(0.4)" opacity="0.6">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="white"
        />
      </g>
      <g transform="translate(79, 96) scale(0.4)" opacity="0.6">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="white"
        />
      </g>
    </svg>
  );
}

/* 礼物盒 SVG */
function Gift({
  className = "",
  style = {},
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 50 50" className={className} style={style}>
      <rect x="5" y="22" width="40" height="25" rx="3" fill="#DDA0DD" />
      <rect
        x="5"
        y="22"
        width="40"
        height="8"
        rx="3"
        fill="#E6B0FF"
        opacity="0.5"
      />
      <rect x="2" y="17" width="46" height="8" rx="3" fill="#E6B0FF" />
      <rect x="21" y="17" width="8" height="30" fill="#FF69B4" opacity="0.7" />
      <rect x="2" y="19" width="46" height="4" fill="#FF69B4" opacity="0.7" />
      <ellipse cx="20" cy="14" rx="8" ry="5" fill="#FF69B4" />
      <ellipse cx="30" cy="14" rx="8" ry="5" fill="#FF69B4" />
      <circle cx="25" cy="14" r="3" fill="#E91E8C" />
    </svg>
  );
}

/* 彩带/纸屑粒子 */
function Confetti({
  className = "",
  style = {},
  color,
  shape = "rect",
}: {
  className?: string;
  style?: React.CSSProperties;
  color: string;
  shape?: "rect" | "circle" | "triangle";
}) {
  if (shape === "circle") {
    return (
      <div
        className={`absolute rounded-full ${className}`}
        style={{ ...style, backgroundColor: color }}
      />
    );
  }
  if (shape === "triangle") {
    return (
      <div className={className} style={style}>
        <svg viewBox="0 0 10 10" style={{ width: "100%", height: "100%" }}>
          <polygon points="5,0 10,10 0,10" fill={color} />
        </svg>
      </div>
    );
  }
  return (
    <div
      className={`absolute ${className}`}
      style={{ ...style, backgroundColor: color, borderRadius: "1px" }}
    />
  );
}

/* ══════════════════════════════════════
   可爱背景图案
   ══════════════════════════════════════ */
function CuteBackground() {
  const dots = Array.from({ length: 30 }, (_, i) => ({
    id: `dot-${i}`,
    left: `${(i * 37 + 7) % 100}%`,
    top: `${(i * 53 + 17) % 100}%`,
    size: 5 + (i % 4) * 3.3,
    opacity: 0.06 + (i % 3) * 0.03,
  }));

  const bgHearts = Array.from({ length: 12 }, (_, i) => ({
    id: `bh-${i}`,
    left: `${(i * 31 + 13) % 95}%`,
    top: `${(i * 47 + 7) % 95}%`,
    size: 10 + (i % 3) * 4,
    opacity: 0.04 + (i % 4) * 0.015,
    rotation: (i * 30) % 360,
  }));

  const bgStars = Array.from({ length: 8 }, (_, i) => ({
    id: `bs-${i}`,
    left: `${(i * 43 + 5) % 95}%`,
    top: `${(i * 59 + 11) % 95}%`,
    size: 8 + (i % 3) * 3,
    opacity: 0.04 + (i % 3) * 0.015,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((d) => (
        <div
          key={d.id}
          className="absolute rounded-full"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            backgroundColor: "#FF69B4",
            opacity: d.opacity,
          }}
        />
      ))}
      {bgHearts.map((h) => (
        <Heart
          key={h.id}
          className="absolute text-rose"
          style={{
            left: h.left,
            top: h.top,
            width: h.size,
            height: h.size,
            opacity: h.opacity,
            transform: `rotate(${h.rotation}deg)`,
          }}
        />
      ))}
      {bgStars.map((s) => (
        <Star
          key={s.id}
          className="absolute text-gold"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  );
}

/* ══════════════════════════════════════
   宝丽来照片卡片
   ══════════════════════════════════════ */
function Polaroid({
  src,
  alt,
  caption,
  rotate,
  className = "",
  style = {},
}: {
  src: string;
  alt: string;
  caption?: string;
  rotate: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`cover-polaroid ${className}`}
      style={{ ...style, transform: `rotate(${rotate}deg)` }}
    >
      <div className="bg-white/92 backdrop-blur-sm p-[3px] md:p-[5px] pb-[12px] md:pb-[18px] rounded-lg md:rounded-xl shadow-[0_4px_24px_rgba(255,105,180,0.22)] border border-white/40">
        <img
          src={src}
          alt={alt}
          className="w-full aspect-[4/3] object-contain rounded-[3px] md:rounded-md bg-white/50"
          loading="lazy"
        />
        {caption && (
          <p className="font-dancing text-center text-[10px] md:text-sm text-rose/75 mt-[3px] md:mt-1">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════
   彩带纸屑配置
   ══════════════════════════════════════ */
const confettiPieces = [
  { left: "5%", delay: 0, color: "#FF69B4", size: 6, shape: "rect" as const },
  {
    left: "12%",
    delay: 0.5,
    color: "#FFD700",
    size: 5,
    shape: "circle" as const,
  },
  {
    left: "20%",
    delay: 1.2,
    color: "#87CEEB",
    size: 7,
    shape: "rect" as const,
  },
  {
    left: "30%",
    delay: 0.3,
    color: "#DDA0DD",
    size: 5,
    shape: "triangle" as const,
  },
  {
    left: "40%",
    delay: 0.8,
    color: "#FFB6C1",
    size: 6,
    shape: "circle" as const,
  },
  {
    left: "50%",
    delay: 1.5,
    color: "#FFD700",
    size: 7,
    shape: "rect" as const,
  },
  {
    left: "58%",
    delay: 0.2,
    color: "#FF69B4",
    size: 5,
    shape: "triangle" as const,
  },
  {
    left: "67%",
    delay: 1.0,
    color: "#87CEEB",
    size: 6,
    shape: "circle" as const,
  },
  {
    left: "75%",
    delay: 0.6,
    color: "#DDA0DD",
    size: 7,
    shape: "rect" as const,
  },
  {
    left: "83%",
    delay: 1.3,
    color: "#FFB6C1",
    size: 5,
    shape: "triangle" as const,
  },
  {
    left: "90%",
    delay: 0.4,
    color: "#FFD700",
    size: 6,
    shape: "circle" as const,
  },
  {
    left: "95%",
    delay: 1.1,
    color: "#FF69B4",
    size: 7,
    shape: "rect" as const,
  },
];

const scatteredHearts = [
  {
    top: "5%",
    left: "3%",
    size: 14,
    opacity: 0.22,
    delay: 0,
    anim: "heartbeat" as const,
  },
  {
    top: "12%",
    right: "5%",
    size: 12,
    opacity: 0.18,
    delay: 0.4,
    anim: "heartbeat" as const,
  },
  {
    top: "28%",
    left: "1%",
    size: 16,
    opacity: 0.15,
    delay: 0.8,
    anim: "float" as const,
  },
  {
    top: "22%",
    right: "2%",
    size: 10,
    opacity: 0.22,
    delay: 1.2,
    anim: "float" as const,
  },
  {
    top: "48%",
    left: "2%",
    size: 12,
    opacity: 0.18,
    delay: 1.6,
    anim: "heartbeat" as const,
  },
  {
    top: "44%",
    right: "3%",
    size: 14,
    opacity: 0.15,
    delay: 2.0,
    anim: "float" as const,
  },
  {
    top: "64%",
    left: "5%",
    size: 10,
    opacity: 0.2,
    delay: 0.3,
    anim: "float" as const,
  },
  {
    top: "60%",
    right: "6%",
    size: 12,
    opacity: 0.18,
    delay: 0.7,
    anim: "heartbeat" as const,
  },
  {
    top: "78%",
    left: "8%",
    size: 14,
    opacity: 0.15,
    delay: 1.1,
    anim: "float" as const,
  },
  {
    top: "73%",
    right: "10%",
    size: 10,
    opacity: 0.2,
    delay: 1.5,
    anim: "heartbeat" as const,
  },
];

const scatteredStars = [
  { top: "8%", left: "14%", size: 14, delay: 0 },
  { top: "18%", right: "12%", size: 16, delay: 0.6 },
  { top: "40%", left: "6%", size: 12, delay: 1.2 },
  { top: "53%", right: "8%", size: 14, delay: 0.3 },
  { top: "67%", left: "3%", size: 10, delay: 0.9 },
  { top: "71%", right: "14%", size: 12, delay: 1.5 },
  { top: "85%", left: "16%", size: 14, delay: 0.5 },
];

/* ══════════════════════════════════════
   主组件 - 生日主题全屏页面
   中心：大字"生日快乐" + 精细蛋糕
   照片环绕中心散落分布
   ══════════════════════════════════════ */
export default function CoverPage() {
  return (
    <div className="cover-page relative w-screen h-screen overflow-hidden">
      {/* ── 精美背景图 ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* ── Hello Kitty 大装饰 - 背景层 ── */}
      <HelloKitty
        className="absolute z-[1] opacity-[0.12] animate-float"
        style={{
          bottom: "2vh",
          left: "2vw",
          width: "clamp(120px, 22vw, 280px)",
          animationDuration: "8s",
        }}
      />
      <HelloKitty
        className="absolute z-[1] opacity-[0.10] animate-float"
        style={{
          top: "3vh",
          right: "3vw",
          width: "clamp(100px, 18vw, 240px)",
          animationDuration: "9s",
          animationDelay: "2s",
        }}
      />

      {/* ── 可爱背景图案 ── */}
      <CuteBackground />

      {/* ══════════════════════════════════
          彩带纸屑 - 飘落动画
         ══════════════════════════════════ */}
      {confettiPieces.map((c, i) => (
        <Confetti
          key={`confetti-${i}`}
          color={c.color}
          shape={c.shape}
          className="animate-confetti-fall"
          style={{
            left: c.left,
            top: "-2%",
            width: c.size,
            height: c.shape === "rect" ? c.size * 1.6 : c.size,
            animationDelay: `${c.delay}s`,
            animationDuration: `${4 + (i % 3)}s`,
          }}
        />
      ))}

      {/* ══════════════════════════════════
          左上气球组 - 5个不同颜色
         ══════════════════════════════════ */}
      <div className="absolute top-[0.5vh] left-[0.5vw] z-10">
        <div className="flex items-end gap-0">
          <Balloon
            color="#FFB6C1"
            className="w-5 md:w-9 animate-float"
            style={{ animationDelay: "0s" }}
          />
          <Balloon
            color="#E6E6FA"
            className="w-4 md:w-7 animate-float"
            style={{ animationDelay: "0.8s" }}
          />
          <Balloon
            color="#FFDAB9"
            className="w-6 md:w-10 animate-float"
            style={{ animationDelay: "1.5s" }}
          />
          <Balloon
            color="#DDA0DD"
            className="w-4 md:w-8 animate-float"
            style={{ animationDelay: "0.4s" }}
          />
          <Balloon
            color="#B0E0E6"
            className="w-3 md:w-6 animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </div>

      {/* 右上气球组 - 5个不同颜色 */}
      <div className="absolute top-[1vh] right-[0.5vw] z-10">
        <div className="flex items-end gap-0">
          <Balloon
            color="#FFC0CB"
            className="w-4 md:w-7 animate-float"
            style={{ animationDelay: "0.6s" }}
          />
          <Balloon
            color="#B0E0E6"
            className="w-5 md:w-9 animate-float"
            style={{ animationDelay: "1.2s" }}
          />
          <Balloon
            color="#FFD1DC"
            className="w-6 md:w-10 animate-float"
            style={{ animationDelay: "0.2s" }}
          />
          <Balloon
            color="#F0E68C"
            className="w-3 md:w-6 animate-float"
            style={{ animationDelay: "1.8s" }}
          />
          <Balloon
            color="#DDA0DD"
            className="w-4 md:w-8 animate-float"
            style={{ animationDelay: "0.9s" }}
          />
        </div>
      </div>

      {/* ══════════════════════════════════
          中心区域 - "生日快乐" + 蛋糕
          视觉焦点，大字号醒目
         ══════════════════════════════════ */}
      <div className="cover-center-area absolute z-30 left-1/2 top-[6vh] -translate-x-1/2 flex flex-col items-center drop-shadow-[0_8px_30px_rgba(255,105,180,0.2)]">
        {/* 蝴蝶结装饰 */}
        <Bow
          className="w-6 md:w-10 animate-float mb-0.5"
          style={{ animationDelay: "0.5s" }}
        />

        {/* 主标题 - 生日快乐 */}
        <h1 className="cover-main-title font-dancing text-5xl md:text-7xl lg:text-8xl font-bold text-center leading-none">
          <span className="cover-title-line1 inline-block">生日</span>
          <span className="cover-title-line2 inline-block ml-2 md:ml-3">
            快乐
          </span>
        </h1>

        {/* 副标题 */}
        <div className="flex items-center gap-2 mt-1.5">
          <Heart className="w-4 h-4 text-rose/60 animate-heartbeat" />
          <span className="font-quicksand text-[10px] md:text-sm tracking-[0.15em] text-rose/60 uppercase font-medium">
            Happy Birthday My Love
          </span>
          <Heart
            className="w-4 h-4 text-rose/60 animate-heartbeat"
            style={{ animationDelay: "0.5s" }}
          />
        </div>

        {/* 精细生日蛋糕 - 增大尺寸作为视觉焦点 */}
        <BirthdayCake
          className="w-36 md:w-52 lg:w-64 mt-2 animate-float"
          style={{ animationDelay: "0.3s", animationDuration: "5s" }}
        />

        {/* 主祝福语 */}
        <div
          className="cover-blessing text-center mt-2"
          style={{ animationDelay: "0.3s" }}
        >
          <p className="font-dancing text-base md:text-2xl text-rose/80 leading-relaxed">
            亲爱的宝宝，生日快乐呀~
          </p>
          <p className="font-quicksand text-[10px] md:text-sm text-rose/60 mt-1 tracking-wider">
            愿你的每一天都被温柔以待
          </p>
        </div>
      </div>

      {/* ══════════════════════════════════
          照片环绕中心散落分布
          上排2张 + 中排2张 + 下排3张
         ══════════════════════════════════ */}

      {/* 左上照片 */}
      <Polaroid
        src={photo2}
        alt="谁的宝宝这么可爱~"
        caption="谁的宝宝这么可爱~ 🍬"
        rotate={-7}
        className="absolute z-15"
        style={{ top: "4vh", left: "8vw", width: "clamp(90px, 18vw, 190px)" }}
      />

      {/* 右上照片 */}
      <Polaroid
        src={photo1}
        alt="沙包大的拳头哦"
        caption="沙包大的拳头哦"
        rotate={6}
        className="absolute z-15"
        style={{ top: "6vh", right: "6vw", width: "clamp(90px, 18vw, 190px)" }}
      />

      {/* 左中照片 */}
      <Polaroid
        src={photo6}
        alt="甜甜的你"
        caption="甜甜的你 �"
        rotate={-5}
        className="absolute z-15"
        style={{ top: "34vh", left: "6vw", width: "clamp(80px, 15vw, 160px)" }}
      />

      {/* 右中照片 */}
      <Polaroid
        src={photo7}
        alt="可爱瞬间"
        caption="可爱瞬间 🌷"
        rotate={4}
        className="absolute z-15"
        style={{ top: "36vh", right: "6vw", width: "clamp(80px, 15vw, 160px)" }}
      />

      {/* 左下照片 */}
      <Polaroid
        src={photo4}
        alt="最喜欢的宝宝穿搭"
        caption="最喜欢的宝宝穿搭♡"
        rotate={-4}
        className="absolute z-15"
        style={{
          bottom: "14vh",
          left: "6vw",
          width: "clamp(85px, 15vw, 160px)",
        }}
      />

      {/* 中下照片 */}
      <Polaroid
        src={photo3}
        alt="第一次约会"
        caption="第一次约会✨"
        rotate={2}
        className="absolute z-15"
        style={{
          bottom: "10vh",
          left: "43.5%",
          transform: "translateX(-50%) rotate(2deg)",
          width: "clamp(120px, 22vw, 240px)",
        }}
      />

      {/* 右下照片 */}
      <Polaroid
        src={photo5}
        alt="又在诱惑我"
        caption="又在诱惑我 💫"
        rotate={5}
        className="absolute z-15"
        style={{
          bottom: "14vh",
          right: "6vw",
          width: "clamp(85px, 15vw, 160px)",
        }}
      />

      {/* ══════════════════════════════════
          可爱装饰元素 - 与照片自然融合
         ══════════════════════════════════ */}

      {/* 礼物盒 - 左侧 */}
      <Gift
        className="absolute z-10 animate-bounce-gentle"
        style={{
          bottom: "26vh",
          left: "1vw",
          width: "clamp(30px, 6vw, 55px)",
          animationDelay: "1s",
        }}
      />

      {/* 礼物盒 - 右侧 */}
      <Gift
        className="absolute z-10 animate-bounce-gentle"
        style={{
          bottom: "28vh",
          right: "1.5vw",
          width: "clamp(25px, 5vw, 45px)",
          animationDelay: "1.8s",
        }}
      />

      {/* 小花 - 照片间过渡 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "32vh",
          left: "20vw",
          width: "clamp(14px, 2.5vw, 24px)",
          animationDelay: "0.8s",
        }}
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "35vh",
          right: "20vw",
          width: "clamp(12px, 2vw, 22px)",
          animationDelay: "1.6s",
        }}
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "60vh",
          left: "16vw",
          width: "clamp(10px, 1.8vw, 18px)",
          animationDelay: "2.2s",
        }}
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "58vh",
          right: "18vw",
          width: "clamp(12px, 2vw, 20px)",
          animationDelay: "0.4s",
        }}
      />

      {/* ══════════════════════════════════
          中心与照片间填充装饰 - 大体积图案消除空隙
         ══════════════════════════════════ */}

      {/* 左上区域 - 大气球+大爱心 */}
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "14vh",
          left: "24vw",
          width: "clamp(30px, 5vw, 55px)",
          animationDelay: "0.3s",
          color: "#FF9ECE",
        }}
      />
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "18vh",
          left: "30vw",
          width: "clamp(24px, 4vw, 45px)",
          animationDelay: "1.2s",
          color: "#B8A9E8",
        }}
      />
      <Heart
        className="absolute z-10 animate-heartbeat"
        style={{
          top: "10vh",
          left: "28vw",
          width: "clamp(20px, 3.5vw, 40px)",
          animationDelay: "0.8s",
          color: "#E8789A",
        }}
      />

      {/* 右上区域 - 大气球+大星星 */}
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "12vh",
          right: "24vw",
          width: "clamp(28px, 4.5vw, 50px)",
          animationDelay: "0.6s",
          color: "#9ECEF6",
        }}
      />
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "20vh",
          right: "28vw",
          width: "clamp(22px, 3.5vw, 40px)",
          animationDelay: "1.5s",
          color: "#FFB6C1",
        }}
      />
      <Star
        className="absolute z-10 animate-twinkle"
        style={{
          top: "8vh",
          right: "26vw",
          width: "clamp(20px, 3.5vw, 40px)",
          animationDelay: "0.9s",
        }}
      />

      {/* 左中区域 - 大爱心+大花朵+大气球 */}
      <Heart
        className="absolute z-10 animate-heartbeat"
        style={{
          top: "42vh",
          left: "22vw",
          width: "clamp(24px, 4vw, 48px)",
          animationDelay: "1.8s",
          color: "#C4627A",
        }}
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "38vh",
          left: "28vw",
          width: "clamp(22px, 3.5vw, 40px)",
          animationDelay: "0.5s",
        }}
      />
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "48vh",
          left: "26vw",
          width: "clamp(20px, 3vw, 38px)",
          animationDelay: "2.2s",
          color: "#FFD1DC",
        }}
      />

      {/* 右中区域 - 大花朵+大气球+大爱心 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "40vh",
          right: "24vw",
          width: "clamp(24px, 4vw, 45px)",
          animationDelay: "1.1s",
        }}
      />
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "46vh",
          right: "28vw",
          width: "clamp(22px, 3.5vw, 40px)",
          animationDelay: "0.7s",
          color: "#C9A0DC",
        }}
      />
      <Heart
        className="absolute z-10 animate-heartbeat"
        style={{
          top: "50vh",
          right: "22vw",
          width: "clamp(20px, 3vw, 38px)",
          animationDelay: "1.4s",
          color: "#9B6B9E",
        }}
      />

      {/* 左下区域 - 大爱心+大气球 */}
      <Heart
        className="absolute z-10 animate-heartbeat"
        style={{
          top: "64vh",
          left: "24vw",
          width: "clamp(22px, 3.5vw, 42px)",
          animationDelay: "2.1s",
          color: "#E8789A",
        }}
      />
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "68vh",
          left: "28vw",
          width: "clamp(24px, 4vw, 45px)",
          animationDelay: "0.4s",
          color: "#9ECEF6",
        }}
      />
      <Star
        className="absolute z-10 animate-twinkle"
        style={{
          top: "72vh",
          left: "22vw",
          width: "clamp(18px, 3vw, 35px)",
          animationDelay: "1.7s",
        }}
      />

      {/* 右下区域 - 大气球+大花朵 */}
      <Balloon
        className="absolute z-10 animate-float"
        style={{
          top: "66vh",
          right: "24vw",
          width: "clamp(26px, 4vw, 48px)",
          animationDelay: "1.3s",
          color: "#FF9ECE",
        }}
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "72vh",
          right: "28vw",
          width: "clamp(20px, 3vw, 38px)",
          animationDelay: "0.2s",
        }}
      />
      <Heart
        className="absolute z-10 animate-heartbeat"
        style={{
          top: "70vh",
          right: "22vw",
          width: "clamp(18px, 3vw, 35px)",
          animationDelay: "0.9s",
          color: "#D4A0C0",
        }}
      />

      {/* ══════════════════════════════════
          额外鲜花装饰 - 丰富中间区域
         ══════════════════════════════════ */}

      {/* 左上鲜花群 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "8vh",
          left: "26vw",
          width: "clamp(20px, 3.5vw, 40px)",
          animationDelay: "0.4s",
        }}
        petalColor="#FF9ECE"
        centerColor="#FFD700"
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "20vh",
          left: "22vw",
          width: "clamp(16px, 2.8vw, 32px)",
          animationDelay: "1.6s",
        }}
        petalColor="#DDA0DD"
        centerColor="#FFF8DC"
      />

      {/* 右上鲜花群 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "6vh",
          right: "22vw",
          width: "clamp(18px, 3vw, 36px)",
          animationDelay: "0.9s",
        }}
        petalColor="#B8A9E8"
        centerColor="#FFD700"
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "22vh",
          right: "26vw",
          width: "clamp(14px, 2.5vw, 30px)",
          animationDelay: "2s",
        }}
        petalColor="#FFB6C1"
        centerColor="#FFF8DC"
      />

      {/* 左中鲜花群 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "44vh",
          left: "24vw",
          width: "clamp(18px, 3vw, 36px)",
          animationDelay: "1.3s",
        }}
        petalColor="#FF69B4"
        centerColor="#FFD700"
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "52vh",
          left: "20vw",
          width: "clamp(14px, 2.5vw, 30px)",
          animationDelay: "0.7s",
        }}
        petalColor="#FFD1DC"
        centerColor="#FFF8DC"
      />

      {/* 右中鲜花群 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "44vh",
          right: "22vw",
          width: "clamp(16px, 2.8vw, 34px)",
          animationDelay: "1.8s",
        }}
        petalColor="#C9A0DC"
        centerColor="#FFD700"
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "54vh",
          right: "26vw",
          width: "clamp(14px, 2.5vw, 30px)",
          animationDelay: "0.3s",
        }}
        petalColor="#FF9ECE"
        centerColor="#FFF8DC"
      />

      {/* 左下鲜花群 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "62vh",
          left: "26vw",
          width: "clamp(16px, 2.8vw, 34px)",
          animationDelay: "2.3s",
        }}
        petalColor="#FFB6C1"
        centerColor="#FFD700"
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "74vh",
          left: "24vw",
          width: "clamp(12px, 2vw, 26px)",
          animationDelay: "0.6s",
        }}
        petalColor="#DDA0DD"
        centerColor="#FFF8DC"
      />

      {/* 右下鲜花群 */}
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "64vh",
          right: "26vw",
          width: "clamp(16px, 2.8vw, 34px)",
          animationDelay: "1.1s",
        }}
        petalColor="#FF69B4"
        centerColor="#FFD700"
      />
      <Flower
        className="absolute z-10 animate-float"
        style={{
          top: "76vh",
          right: "24vw",
          width: "clamp(12px, 2vw, 26px)",
          animationDelay: "1.9s",
        }}
        petalColor="#B8A9E8"
        centerColor="#FFF8DC"
      />

      {/* ══════════════════════════════════
          散落祝福语 - 与照片和装饰有机结合
         ══════════════════════════════════ */}

      {/* 左侧祝福 */}
      <div
        className="cover-blessing absolute z-10 text-center"
        style={{
          top: "calc(6vh + clamp(85px, 16vw, 170px) + 0.5vh)",
          left: "8.5vw",
          animationDelay: "0.6s",
          maxWidth: "clamp(85px, 16vw, 170px)",
        }}
      >
        <p
          className="font-dancing text-[10px] md:text-base leading-relaxed"
          style={{ color: "#9B6B9E" }}
        >
          在有生的瞬间能遇到你，竟花光所有运气
        </p>
      </div>

      {/* 右侧祝福 */}
      <div
        className="cover-blessing absolute z-10 text-center"
        style={{
          top: "calc(8vh + clamp(85px, 16vw, 170px) + 0.5vh)",
          right: "7vw",
          animationDelay: "0.9s",
          maxWidth: "clamp(85px, 16vw, 170px)",
        }}
      >
        <p
          className="font-dancing text-[10px] md:text-base leading-relaxed"
          style={{ color: "#C97B7B" }}
        >
          从粗砺的一生中，攒尽所有的温柔只留给你
        </p>
      </div>

      {/* 左中祝福 */}
      <div
        className="cover-blessing absolute z-10 text-center"
        style={{
          top: "calc(36vh + clamp(75px, 13vw, 140px) + 0.3vh)",
          left: "6.5vw",
          animationDelay: "1.2s",
          maxWidth: "clamp(75px, 13vw, 140px)",
        }}
      >
        <p
          className="font-dancing text-[9px] md:text-sm italic"
          style={{ color: "#C4627A" }}
        >
          我偷偷碰了你一下，却不料你如蒲公英散开，此后到处都是你的模样
        </p>
      </div>

      {/* 右中祝福 */}
      <div
        className="cover-blessing absolute z-10 text-center"
        style={{
          top: "calc(38vh + clamp(75px, 13vw, 140px) + 0.3vh)",
          right: "6.5vw",
          animationDelay: "1.5s",
          maxWidth: "clamp(75px, 13vw, 140px)",
        }}
      >
        <p
          className="font-dancing text-[9px] md:text-sm italic"
          style={{ color: "#9B6B9E" }}
        >
          看着微笑的你，突然觉得，我真是世界上最幸福的人。
        </p>
      </div>

      {/* 左下祝福 */}
      <div
        className="cover-blessing absolute z-10 text-center"
        style={{
          bottom: "calc(14vh + clamp(80px, 14vw, 150px) + 0.8vh)",
          left: "6.5vw",
          animationDelay: "1.8s",
          maxWidth: "clamp(80px, 14vw, 150px)",
        }}
      >
        <p
          className="font-dancing text-[9px] md:text-sm leading-relaxed"
          style={{ color: "#C4627A" }}
        >
          和你在一起就是最好的礼物 🎁
        </p>
      </div>

      {/* 右下祝福 */}
      <div
        className="cover-blessing absolute z-10 text-center"
        style={{
          bottom: "calc(14vh + clamp(80px, 14vw, 150px) + 0.8vh)",
          right: "7vw",
          animationDelay: "2.1s",
          maxWidth: "clamp(80px, 14vw, 150px)",
        }}
      >
        <p
          className="font-dancing text-[9px] md:text-sm leading-relaxed"
          style={{ color: "#9B6B9E" }}
        >
          余生请多指教呀 💕
        </p>
      </div>

      {/* ══════════════════════════════════
          底部装饰区
         ══════════════════════════════════ */}
      <div className="absolute bottom-[1vh] left-0 right-0 z-20 text-center">
        <div className="flex items-center justify-center gap-2">
          <div className="h-[1px] w-5 md:w-8 bg-gradient-to-r from-transparent to-rose/40" />
          <Heart className="w-3 h-3 text-rose/55 animate-heartbeat" />
          <div className="h-[1px] w-5 md:w-8 bg-gradient-to-l from-transparent to-rose/40" />
        </div>
        <p className="font-dancing text-sm md:text-xl text-rose/65 mt-0.5">
          Forever & Always
        </p>
        <div className="flex items-center justify-center gap-1.5 mt-0.5">
          {["🎀", "💕", "🎂", "💕", "🎀"].map((emoji, i) => (
            <span
              key={i}
              className="text-[9px] md:text-sm animate-float"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {emoji}
            </span>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════
          固定定位装饰元素
         ══════════════════════════════════ */}

      {/* 🧸 卡通小熊 - 左下角 */}
      <Bear
        className="absolute animate-float z-10"
        style={{
          left: "10px",
          bottom: "10px",
          width: "70px",
          height: "88px",
          animationDelay: "0.8s",
        }}
      />

      {/* 🐱 萌系小猫 - 右下角 */}
      <Cat
        className="absolute animate-float-slow z-10"
        style={{
          right: "10px",
          bottom: "10px",
          width: "70px",
          height: "88px",
          animationDelay: "1.5s",
        }}
      />

      {/* 💕 散落爱心 */}
      {scatteredHearts.map((h, i) => (
        <Heart
          key={`heart-${i}`}
          className={`absolute text-rose ${h.anim === "heartbeat" ? "animate-heartbeat" : "animate-float"}`}
          style={{
            top: h.top,
            left: h.left,
            right: h.right,
            width: h.size,
            height: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: h.anim === "heartbeat" ? "1.5s" : "2.5s",
            opacity: h.opacity,
          }}
        />
      ))}

      {/* ✨ 星星闪烁 */}
      {scatteredStars.map((s, i) => (
        <Star
          key={`star-${i}`}
          className="absolute text-gold/40 animate-twinkle"
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
