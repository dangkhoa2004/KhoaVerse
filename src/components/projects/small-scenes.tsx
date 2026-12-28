import type { ReactNode } from "react";

/** Khung chung cho các thumbnail nhỏ. Mỗi hình diễn tả đúng việc sản phẩm làm. */
function Scene({ from, to, children }: { from: string; to: string; children: ReactNode }) {
  const id = `scene-${from.slice(1)}`;
  return (
    <svg viewBox="0 0 640 400" className="size-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={id} cx=".5" cy=".45" r=".75">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </radialGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${id})`} />
      {children}
    </svg>
  );
}

const range = (count: number) => Array.from({ length: count }, (_, index) => index);

/** Netra: con mắt theo dõi, các ứng dụng nối tới địa chỉ mạng. */
function NetworkArt() {
  const nodes = [[120, 90], [92, 206], [150, 316], [520, 84], [552, 196], [500, 318]] as const;
  return (
    <Scene from="#12305a" to="#0a1020">
      {nodes.map(([x, y], index) => (
        <g key={index}>
          <path d={`M320 200L${x} ${y}`} stroke="#3b82f6" strokeWidth="2.5" strokeDasharray={index % 3 === 1 ? "7 8" : undefined} />
          <rect x={x - 25} y={y - 25} width="50" height="50" rx="10" fill="#16223f" stroke={index % 2 ? "#22d3ee" : "#8b5cf6"} strokeWidth="2.5" />
          <path d={`M${x - 11} ${y + 9}v-9m11 9v-19m11 19v-13`} stroke="#c4d4f5" strokeWidth="5" />
        </g>
      ))}
      <path d="M196 200Q320 84 444 200Q320 316 196 200z" fill="#0b1428" stroke="#22d3ee" strokeWidth="4" />
      <circle cx="320" cy="200" r="46" fill="#3b82f6" />
      <circle cx="320" cy="200" r="21" fill="#08101f" />
      <circle cx="334" cy="186" r="8" fill="#e6fdff" />
    </Scene>
  );
}

/** Nexdo: lịch tháng với các việc đã xong. */
function PlannerArt() {
  return (
    <Scene from="#2b2360" to="#0d1022">
      <rect x="150" y="62" width="340" height="282" rx="14" fill="#141a30" stroke="#4a4288" strokeWidth="2.5" />
      <path d="M150 116h340" stroke="#4a4288" strokeWidth="2.5" />
      <path d="M214 46v36M426 46v36" stroke="#a78bfa" strokeWidth="8" strokeLinecap="round" />
      <path d="M174 92h96" stroke="#e5e0ff" strokeWidth="9" strokeLinecap="round" />
      {range(20).map((index) => {
        const x = 172 + (index % 5) * 61;
        const y = 134 + Math.floor(index / 5) * 50;
        const done = index < 8;
        const today = index === 8;
        return (
          <g key={index}>
            <rect x={x} y={y} width="50" height="39" rx="6" fill={today ? "#8b5cf6" : "#202845"} />
            {done && <path d={`M${x + 15} ${y + 20}l8 8 14-16`} stroke="#22d3ee" strokeWidth="5" fill="none" />}
            {!done && index % 3 === 0 && <path d={`M${x + 10} ${y + 25}h26`} stroke="#6573a5" strokeWidth="5" />}
          </g>
        );
      })}
    </Scene>
  );
}

/** Luvie: các ảnh khoảnh khắc và trái tim neon. */
function MomentsArt() {
  return (
    <Scene from="#5a1f56" to="#160d22">
      {[
        [-13, 176, "#ff9ec9"],
        [10, 464, "#b79dff"],
      ].map(([angle, x, color]) => (
        <g key={x} transform={`rotate(${angle} ${x} 200)`}>
          <rect x={Number(x) - 78} y="100" width="156" height="190" rx="8" fill="#fbeef7" />
          <rect x={Number(x) - 64} y="114" width="128" height="124" rx="4" fill={String(color)} />
          <path d={`M${Number(x) - 64} 238l44-52 30 32 20-22 34 42z`} fill="#6b3a7c" fillOpacity=".55" />
          <path d={`M${Number(x) - 40} 264h80`} stroke="#c9a7c4" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
      <path d="M320 304C214 232 236 142 292 146c17 1 25 13 28 24 3-11 11-23 28-24 56-4 78 86-28 158z" fill="#ff3ea5" stroke="#ffd0e8" strokeWidth="5" />
      <path d="M274 184q6-14 20-14" stroke="#ffe3f1" strokeWidth="7" strokeLinecap="round" fill="none" />
    </Scene>
  );
}

/** VoxLabs: sóng giọng nói. */
function VoiceArt() {
  return (
    <Scene from="#0f3b4f" to="#081019">
      {range(33).map((index) => {
        const height = 24 + Math.abs(Math.sin(index * 0.62) * Math.cos(index * 0.21)) * 210;
        return (
          <rect
            key={index}
            x={76 + index * 15}
            y={(200 - height / 2).toFixed(1)}
            width="8"
            height={height.toFixed(1)}
            rx="4"
            fill={index > 11 && index < 21 ? "#22d3ee" : "#2f6f92"}
          />
        );
      })}
    </Scene>
  );
}

/** CEVlink: thẻ ghi nhớ chữ "học" (学), vẽ bằng nét để không phụ thuộc font. */
function HanziArt() {
  return (
    <Scene from="#5b2130" to="#170d18">
      <rect x="236" y="74" width="200" height="252" rx="16" fill="#7a3342" transform="rotate(9 336 200)" />
      <rect x="216" y="68" width="208" height="264" rx="16" fill="#fff4ea" />
      <path d="M216 200h208M320 68v264" stroke="#f0cdbd" strokeWidth="2" strokeDasharray="7 7" />
      <g stroke="#c22f45" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M268 104l13 24M314 97l8 25M374 100l-20 28" />
        <path d="M258 168v-24h124l-12 24" />
        <path d="M284 180h70l-33 28" />
        <path d="M321 208v78q0 14-22 6" />
        <path d="M252 234h136" />
      </g>
    </Scene>
  );
}

/** Gạch men Hoàng Nhân: mảng gạch bông. */
function TilesArt() {
  return (
    <Scene from="#3c4a63" to="#101623">
      {range(24).map((index) => {
        const x = 20 + (index % 6) * 100;
        const y = 4 + Math.floor(index / 6) * 100;
        const warm = (index + Math.floor(index / 6)) % 2 === 0;
        const main = warm ? "#e8dccb" : "#c9d6e6";
        const accent = warm ? "#c26a4a" : "#3a6ea5";
        return (
          <g key={index}>
            <rect x={x + 2} y={y + 2} width="96" height="96" fill={main} />
            <path d={`M${x + 50} ${y + 10}l40 40-40 40-40-40z`} fill={accent} />
            <circle cx={x + 50} cy={y + 50} r="17" fill={main} />
            <path d={`M${x + 2} ${y + 2}h22l-22 22zM${x + 98} ${y + 2}v22l-22-22zM${x + 98} ${y + 98}h-22l22-22zM${x + 2} ${y + 98}v-22l22 22z`} fill={accent} fillOpacity=".55" />
          </g>
        );
      })}
    </Scene>
  );
}

/** CineBoo: màn chiếu và sơ đồ ghế. */
function CinemaArt() {
  const taken = [3, 4, 12, 17, 18, 25, 31];
  const picked = [22, 23];
  return (
    <Scene from="#43215f" to="#0d0a18">
      <path d="M150 92Q320 56 490 92l-14 34Q320 96 164 126z" fill="#f3e8ff" />
      <path d="M164 126Q320 96 476 126l88 250H76z" fill="#c4a5ff" fillOpacity=".12" />
      {range(36).map((index) => {
        const column = index % 9;
        const x = 146 + column * 38 + (column > 1 ? 9 : 0) + (column > 6 ? 9 : 0);
        const y = 180 + Math.floor(index / 9) * 44;
        return (
          <path
            key={index}
            d={`M${x} ${y + 27}v-17q0-10 10-10h9q10 0 10 10v17z`}
            fill={picked.includes(index) ? "#ff4d8d" : taken.includes(index) ? "#3a2c55" : "#8b6fd0"}
          />
        );
      })}
    </Scene>
  );
}

/** POS App: hóa đơn và mã vạch. */
function ReceiptArt() {
  return (
    <Scene from="#1c4a45" to="#0a1318">
      <rect x="120" y="126" width="400" height="38" rx="12" fill="#0a1a1c" />
      <path d="M206 146h228v200l-19-14-19 14-19-14-19 14-19-14-19 14-19-14-19 14-19-14-19 14-19-14-19 14z" fill="#f4faf6" />
      <path d="M232 184h92M232 210h68M232 236h82" stroke="#7d9691" strokeWidth="9" strokeLinecap="round" />
      <path d="M376 184h32M384 210h24M370 236h38" stroke="#23685f" strokeWidth="9" strokeLinecap="round" />
      <path d="M232 260h176" stroke="#a9bdb8" strokeWidth="2.5" strokeDasharray="7 6" />
      {range(24).map((index) => (
        <rect key={index} x={234 + index * 7.3} y="276" width={index % 3 === 0 ? 4.5 : 2.5} height="36" fill="#122623" />
      ))}
    </Scene>
  );
}

/** Badge Preview Service: các badge đủ màu. */
function BadgesArt() {
  const rows = [
    [96, 150, "#8b5cf6"], [270, 110, "#22c55e"], [404, 160, "#3b82f6"],
    [60, 120, "#f97316"], [204, 176, "#22d3ee"], [404, 120, "#ec4899"],
    [112, 176, "#eab308"], [312, 126, "#8b5cf6"], [462, 110, "#ef4444"],
    [76, 136, "#3b82f6"], [236, 150, "#ec4899"], [410, 150, "#22c55e"],
  ] as const;
  return (
    <Scene from="#26305a" to="#0c1020">
      {rows.map(([x, width, color], index) => {
        const y = 72 + Math.floor(index / 3) * 70;
        return (
          <g key={index}>
            <rect x={x} y={y} width={width} height="42" rx="6" fill="#39415c" />
            <path d={`M${x + width * 0.45} ${y}H${x + width - 6}q6 0 6 6v30q0 6-6 6H${x + width * 0.45}z`} fill={color} />
            <path d={`M${x + 14} ${y + 21}h${width * 0.45 - 28}`} stroke="#dbe2f5" strokeWidth="7" strokeLinecap="round" />
            <path d={`M${x + width * 0.45 + 14} ${y + 21}h${width * 0.55 - 28}`} stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          </g>
        );
      })}
    </Scene>
  );
}

/** GitHub Profile: trang README và biểu đồ hoạt động. */
function ReadmeArt() {
  return (
    <Scene from="#1d3a44" to="#0b1118">
      <rect x="132" y="56" width="376" height="292" rx="12" fill="#0f1722" stroke="#33495c" strokeWidth="2.5" />
      <circle cx="184" cy="108" r="26" fill="#8b5cf6" />
      <path d="M228 98h152M228 120h96" stroke="#9fb3c8" strokeWidth="10" strokeLinecap="round" />
      <path d="M160 160h318M160 182h262" stroke="#3b5063" strokeWidth="8" strokeLinecap="round" />
      {range(75).map((index) => {
        const level = (index * 7 + Math.floor(index / 5) * 3) % 5;
        return (
          <rect
            key={index}
            x={160 + Math.floor(index / 5) * 21.5}
            y={214 + (index % 5) * 22}
            width="17"
            height="17"
            rx="3"
            fill={["#1a2736", "#14506b", "#1683a0", "#22d3ee", "#1a2736"][level]}
          />
        );
      })}
    </Scene>
  );
}

export const smallScenes = {
  network: NetworkArt,
  planner: PlannerArt,
  moments: MomentsArt,
  voice: VoiceArt,
  hanzi: HanziArt,
  tiles: TilesArt,
  cinema: CinemaArt,
  receipt: ReceiptArt,
  badges: BadgesArt,
  readme: ReadmeArt,
};
