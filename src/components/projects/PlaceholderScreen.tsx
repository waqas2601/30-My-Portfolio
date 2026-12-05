/* Drawn stand-ins for project screenshots. Colors are fixed on purpose:
   a screenshot does not change with the site theme. */

type Kind =
  | "listings" | "map" | "detail" | "chat"
  | "slots" | "checkout" | "dashboard" | "table"
  | "floor" | "sessions" | "invoice" | "menu"
  | "tracking" | "wave" | "transcript";

type ScreenSpec = { kind: Kind; title: string; dark?: boolean };

export const PLACEHOLDER_SCREENS: Record<string, ScreenSpec[]> = {
  "blue-moon": [
    { kind: "listings", title: "Property listings" },
    { kind: "map", title: "Search", dark: true },
    { kind: "detail", title: "Property page" },
    { kind: "chat", title: "AI assistant", dark: true },
  ],
  "cricket-net": [
    { kind: "slots", title: "Book a net" },
    { kind: "checkout", title: "Payment" },
    { kind: "dashboard", title: "Admin dashboard", dark: true },
    { kind: "table", title: "Bookings" },
  ],
  "snooker-club": [
    { kind: "floor", title: "Tables", dark: true },
    { kind: "sessions", title: "Sessions" },
    { kind: "dashboard", title: "Overview" },
    { kind: "invoice", title: "Bill", dark: true },
  ],
  "electric-store": [
    { kind: "table", title: "Inventory" },
    { kind: "invoice", title: "Invoice" },
    { kind: "dashboard", title: "Dashboard", dark: true },
    { kind: "listings", title: "Products" },
  ],
  "food-delivery": [
    { kind: "menu", title: "Menu" },
    { kind: "tracking", title: "Order tracking", dark: true },
    { kind: "table", title: "Restaurant orders" },
    { kind: "map", title: "Rider view" },
  ],
  transcription: [
    { kind: "wave", title: "Recording", dark: true },
    { kind: "transcript", title: "Live transcript" },
    { kind: "sessions", title: "History", dark: true },
    { kind: "detail", title: "Session" },
  ],
};

/* for projects added later that have no screenshots yet */
const GENERIC_SCREENS: ScreenSpec[] = [
  { kind: "dashboard", title: "Overview" },
  { kind: "table", title: "Records", dark: true },
  { kind: "detail", title: "Details" },
  { kind: "sessions", title: "Activity", dark: true },
];

export const screensFor = (slug: string) => PLACEHOLDER_SCREENS[slug] ?? GENERIC_SCREENS;

const ORANGE = "#e4572e";
const GREEN = "#7d8f69";
const SAND = "#c98f5f";
const BUTTER = "#e8c88f";

type Palette = { bg: string; card: string; ink: string; soft: string; line: string };
const LIGHT: Palette = { bg: "#f4efe6", card: "#fbf8f2", ink: "#14110f", soft: "#d8cfc0", line: "#e6dccb" };
const DARK: Palette = { bg: "#1a1716", card: "#262220", ink: "#f2ece2", soft: "#4a433d", line: "#37312d" };

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

function Bar({ x, y, w, h = 16, fill }: { x: number; y: number; w: number; h?: number; fill: string }) {
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;
}

function Card({ x, y, w, h, p }: { x: number; y: number; w: number; h: number; p: Palette }) {
  return <rect x={x} y={y} width={w} height={h} rx={22} fill={p.card} stroke={p.line} strokeWidth={3} />;
}

function House({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={16} fill={fill} />
      <path
        d={`M${x + w * 0.3} ${y + h * 0.84} V${y + h * 0.48} L${x + w * 0.5} ${y + h * 0.24} L${x + w * 0.7} ${y + h * 0.48} V${y + h * 0.84} Z`}
        fill="#fbf8f2"
      />
      <rect x={x + w * 0.46} y={y + h * 0.62} width={w * 0.08} height={h * 0.22} fill="#14110f" />
    </g>
  );
}

function Body({ kind, p }: { kind: Kind; p: Palette }) {
  switch (kind) {
    case "listings":
      return (
        <>
          {range(6).map((i) => {
            const x = 80 + (i % 3) * 490;
            const y = 270 + Math.floor(i / 3) * 355;
            return (
              <g key={i}>
                <Card x={x} y={y} w={460} h={325} p={p} />
                <House x={x + 18} y={y + 18} w={424} h={190} fill={[SAND, GREEN, ORANGE, GREEN, BUTTER, SAND][i]} />
                <Bar x={x + 28} y={y + 232} w={260} h={22} fill={p.ink} />
                <Bar x={x + 28} y={y + 276} w={180} fill={p.soft} />
                <Bar x={x + 342} y={y + 268} w={90} h={30} fill={ORANGE} />
              </g>
            );
          })}
        </>
      );
    case "map":
      return (
        <>
          <Card x={80} y={270} w={520} h={680} p={p} />
          <Bar x={110} y={305} w={460} h={64} fill={p.line} />
          {range(4).map((i) => (
            <g key={i}>
              <rect x={110} y={405 + i * 132} width={120} height={104} rx={14} fill={[SAND, GREEN, BUTTER, ORANGE][i]} />
              <Bar x={256} y={425 + i * 132} w={270} h={22} fill={p.ink} />
              <Bar x={256} y={470 + i * 132} w={190} fill={p.soft} />
            </g>
          ))}
          <rect x={630} y={270} width={890} height={680} rx={22} fill={p.line} />
          <path d="M630 760 C840 700 900 500 1090 520 S1370 380 1520 330" stroke={p.soft} strokeWidth={44} fill="none" />
          <path d="M850 270 L930 950 M1260 270 L1180 950 M630 470 L1520 640" stroke={p.card} strokeWidth={20} fill="none" />
          <rect x={960} y={720} width={190} height={150} rx={30} fill={GREEN} opacity={0.6} />
          {[[800, 600], [1090, 515], [1330, 760], [1390, 400]].map(([x, y], i) => (
            <g key={i}>
              <path d={`M${x} ${y} c-60-70-45-120 0-120 s60 50 0 120z`} fill={i === 1 ? ORANGE : p.ink} />
              <circle cx={x} cy={y - 80} r={15} fill={p.card} />
            </g>
          ))}
        </>
      );
    case "detail":
      return (
        <>
          <House x={80} y={270} w={920} h={480} fill={SAND} />
          {range(4).map((i) => (
            <rect key={i} x={80 + i * 234} y={774} width={218} height={176} rx={16} fill={[GREEN, BUTTER, p.soft, ORANGE][i]} />
          ))}
          <Card x={1040} y={270} w={480} h={680} p={p} />
          <Bar x={1080} y={320} w={340} h={36} fill={p.ink} />
          <Bar x={1080} y={384} w={220} fill={p.soft} />
          <Bar x={1080} y={444} w={190} h={44} fill={ORANGE} />
          {range(6).map((i) => (
            <Bar key={i} x={1080} y={540 + i * 44} w={[390, 350, 400, 300, 370, 240][i]} fill={p.soft} />
          ))}
          <Bar x={1080} y={838} w={400} h={74} fill={p.ink} />
        </>
      );
    case "chat":
      return (
        <>
          <Card x={330} y={260} w={940} h={700} p={p} />
          {[
            [380, 310, 520, false],
            [700, 440, 520, true],
            [380, 570, 640, false],
            [840, 700, 380, true],
          ].map(([x, y, w, mine], i) => (
            <g key={i}>
              <rect x={x as number} y={y as number} width={w as number} height={104} rx={34} fill={mine ? ORANGE : p.line} />
              <Bar x={(x as number) + 38} y={(y as number) + 30} w={(w as number) - 110} fill={mine ? "#fbf8f2" : p.ink} />
              <Bar x={(x as number) + 38} y={(y as number) + 62} w={(w as number) * 0.5} fill={mine ? "#fbf8f2" : p.soft} />
            </g>
          ))}
          <Bar x={380} y={848} w={840} h={76} fill={p.line} />
          <circle cx={1178} cy={886} r={28} fill={ORANGE} />
        </>
      );
    case "slots":
      return (
        <>
          {range(5).map((i) => (
            <Bar key={i} x={80 + i * 218} y={260} w={196} h={76} fill={i === 1 ? ORANGE : p.line} />
          ))}
          {range(20).map((i) => {
            const x = 80 + (i % 5) * 218;
            const y = 370 + Math.floor(i / 5) * 148;
            const picked = i === 7;
            const taken = [1, 4, 8, 11, 12, 18].includes(i);
            return (
              <g key={i}>
                <rect x={x} y={y} width={196} height={126} rx={20} fill={picked ? ORANGE : taken ? p.soft : p.card} stroke={p.line} strokeWidth={3} />
                <Bar x={x + 40} y={y + 56} w={116} fill={picked ? "#fbf8f2" : taken ? p.card : p.ink} />
              </g>
            );
          })}
          <Card x={1200} y={260} w={320} h={690} p={p} />
          <rect x={1230} y={290} width={260} height={200} rx={16} fill={GREEN} />
          <path d="M1300 470 L1330 315 M1420 470 L1390 315 M1290 420 H1430" stroke="#fbf8f2" strokeWidth={7} fill="none" />
          {range(4).map((i) => <Bar key={i} x={1230} y={540 + i * 52} w={[240, 180, 220, 130][i]} fill={p.soft} />)}
          <Bar x={1230} y={842} w={260} h={74} fill={ORANGE} />
        </>
      );
    case "checkout":
      return (
        <>
          <Card x={80} y={270} w={860} h={680} p={p} />
          <rect x={140} y={330} width={500} height={290} rx={30} fill="#14110f" />
          <rect x={190} y={400} width={90} height={64} rx={12} fill={BUTTER} />
          {range(4).map((i) => <Bar key={i} x={190 + i * 105} y={510} w={80} h={20} fill="#f2ece2" />)}
          <Bar x={140} y={668} w={740} h={78} fill={p.line} />
          <Bar x={140} y={768} w={360} h={78} fill={p.line} />
          <Bar x={520} y={768} w={360} h={78} fill={p.line} />
          <Bar x={140} y={870} w={740} h={56} fill={ORANGE} />
          <Card x={980} y={270} w={540} h={500} p={p} />
          {range(4).map((i) => (
            <g key={i}>
              <Bar x={1030} y={340 + i * 86} w={230} fill={p.soft} />
              <Bar x={1380} y={340 + i * 86} w={90} fill={p.ink} />
            </g>
          ))}
          <Bar x={1030} y={690} w={440} h={30} fill={p.ink} />
        </>
      );
    case "dashboard":
      return (
        <>
          {range(4).map((i) => (
            <g key={i}>
              <Card x={80 + i * 366} y={270} w={342} h={180} p={p} />
              <Bar x={112 + i * 366} y={310} w={140} fill={p.soft} />
              <Bar x={112 + i * 366} y={360} w={190} h={46} fill={i === 0 ? ORANGE : p.ink} />
            </g>
          ))}
          <Card x={80} y={480} w={960} h={470} p={p} />
          {range(12).map((i) => {
            const h = [150, 210, 180, 260, 230, 300, 250, 340, 280, 310, 360, 330][i];
            return <rect key={i} x={130 + i * 74} y={905 - h} width={44} height={h} rx={12} fill={i === 10 ? ORANGE : p.soft} />;
          })}
          <Card x={1070} y={480} w={450} h={470} p={p} />
          <circle cx={1295} cy={680} r={130} fill="none" stroke={p.line} strokeWidth={56} />
          <circle cx={1295} cy={680} r={130} fill="none" stroke={ORANGE} strokeWidth={56} strokeDasharray="360 817" transform="rotate(-90 1295 680)" />
          <circle cx={1295} cy={680} r={130} fill="none" stroke={GREEN} strokeWidth={56} strokeDasharray="210 817" strokeDashoffset={-360} transform="rotate(-90 1295 680)" />
          <Bar x={1160} y={876} w={270} fill={p.soft} />
        </>
      );
    case "table":
      return (
        <>
          <Bar x={80} y={258} w={520} h={70} fill={p.line} />
          <Bar x={1300} y={258} w={220} h={70} fill={ORANGE} />
          <Card x={80} y={358} w={1440} h={592} p={p} />
          {range(6).map((i) => {
            const y = 408 + i * 92;
            return (
              <g key={i}>
                <rect x={120} y={y - 12} width={48} height={48} rx={12} fill={[SAND, GREEN, BUTTER, ORANGE, GREEN, SAND][i]} />
                <Bar x={200} y={y} w={[300, 240, 340, 270, 310, 220][i]} h={22} fill={p.ink} />
                <Bar x={640} y={y + 2} w={200} fill={p.soft} />
                <Bar x={940} y={y + 2} w={150} fill={p.soft} />
                <Bar x={1290} y={y - 8} w={180} h={40} fill={i % 3 === 1 ? ORANGE : i % 3 === 2 ? p.soft : GREEN} />
                <path d={`M120 ${y + 60} H1480`} stroke={p.line} strokeWidth={3} />
              </g>
            );
          })}
        </>
      );
    case "floor":
      return (
        <>
          {range(6).map((i) => {
            const x = 80 + (i % 3) * 490;
            const y = 270 + Math.floor(i / 3) * 355;
            const busy = [0, 2, 4].includes(i);
            return (
              <g key={i}>
                <Card x={x} y={y} w={460} h={325} p={p} />
                <rect x={x + 40} y={y + 36} width={380} height={196} rx={22} fill={SAND} />
                <rect x={x + 58} y={y + 54} width={344} height={160} rx={10} fill={GREEN} />
                {[[x + 58, y + 54], [x + 230, y + 54], [x + 402, y + 54], [x + 58, y + 214], [x + 230, y + 214], [x + 402, y + 214]].map(([cx, cy], k) => (
                  <circle key={k} cx={cx} cy={cy} r={13} fill="#14110f" />
                ))}
                {busy && (
                  <>
                    <circle cx={x + 150} cy={y + 130} r={12} fill={ORANGE} />
                    <circle cx={x + 285} cy={y + 105} r={12} fill="#fbf8f2" />
                    <circle cx={x + 300} cy={y + 160} r={12} fill={BUTTER} />
                  </>
                )}
                <Bar x={x + 40} y={y + 266} w={170} h={22} fill={p.ink} />
                <Bar x={x + 300} y={y + 258} w={120} h={38} fill={busy ? ORANGE : p.soft} />
              </g>
            );
          })}
        </>
      );
    case "sessions":
      return (
        <>
          {range(5).map((i) => {
            const y = 268 + i * 138;
            return (
              <g key={i}>
                <Card x={80} y={y} w={1440} h={116} p={p} />
                <circle cx={150} cy={y + 58} r={30} fill={i === 0 ? ORANGE : p.soft} />
                <Bar x={214} y={y + 32} w={[330, 270, 360, 300, 250][i]} h={22} fill={p.ink} />
                <Bar x={214} y={y + 72} w={190} h={14} fill={p.soft} />
                <Bar x={720} y={y + 50} w={520} fill={p.line} />
                <Bar x={720} y={y + 50} w={[400, 300, 230, 470, 160][i]} fill={i === 0 ? ORANGE : GREEN} />
                <Bar x={1330} y={y + 42} w={140} h={32} fill={p.soft} />
              </g>
            );
          })}
        </>
      );
    case "invoice":
      return (
        <>
          <Card x={360} y={258} w={880} h={702} p={p} />
          <Bar x={420} y={318} w={280} h={38} fill={p.ink} />
          <Bar x={420} y={376} w={180} fill={p.soft} />
          <rect x={1080} y={310} width={100} height={100} rx={18} fill={ORANGE} />
          <path d="M420 450 H1180" stroke={p.line} strokeWidth={4} />
          {range(4).map((i) => (
            <g key={i}>
              <Bar x={420} y={495 + i * 76} w={[360, 290, 400, 250][i]} fill={p.ink} />
              <Bar x={860} y={495 + i * 76} w={70} fill={p.soft} />
              <Bar x={1060} y={495 + i * 76} w={120} fill={p.soft} />
            </g>
          ))}
          <path d="M420 806 H1180" stroke={p.line} strokeWidth={4} />
          <Bar x={420} y={862} w={170} h={26} fill={p.soft} />
          <Bar x={960} y={848} w={220} h={54} fill={ORANGE} />
        </>
      );
    case "menu":
      return (
        <>
          {range(4).map((i) => <Bar key={i} x={80 + i * 230} y={258} w={206} h={68} fill={i === 0 ? ORANGE : p.line} />)}
          {range(4).map((i) => {
            const x = 80 + (i % 2) * 735;
            const y = 360 + Math.floor(i / 2) * 305;
            return (
              <g key={i}>
                <Card x={x} y={y} w={705} h={280} p={p} />
                <circle cx={x + 145} cy={y + 140} r={105} fill={p.line} />
                <circle cx={x + 145} cy={y + 140} r={74} fill={[SAND, GREEN, ORANGE, BUTTER][i]} />
                <circle cx={x + 122} cy={y + 122} r={18} fill="#fbf8f2" />
                <circle cx={x + 170} cy={y + 158} r={14} fill="#14110f" opacity={0.7} />
                <Bar x={x + 290} y={y + 62} w={300} h={28} fill={p.ink} />
                <Bar x={x + 290} y={y + 116} w={360} fill={p.soft} />
                <Bar x={x + 290} y={y + 152} w={260} fill={p.soft} />
                <Bar x={x + 290} y={y + 200} w={130} h={46} fill={ORANGE} />
              </g>
            );
          })}
        </>
      );
    case "tracking":
      return (
        <>
          <Card x={80} y={270} w={1440} h={430} p={p} />
          <path d="M200 610 C380 600 380 400 610 410 S850 620 1060 540 S1260 360 1400 380" stroke={ORANGE} strokeWidth={14} strokeDasharray="4 34" strokeLinecap="round" fill="none" />
          <circle cx={200} cy={610} r={34} fill={p.ink} />
          <circle cx={860} cy={535} r={52} fill={ORANGE} />
          <circle cx={860} cy={535} r={20} fill="#fbf8f2" />
          <House x={1330} y={320} w={130} h={110} fill={GREEN} />
          <path d="M220 820 H1380" stroke={p.line} strokeWidth={16} />
          <path d="M220 820 H993" stroke={GREEN} strokeWidth={16} />
          {range(4).map((i) => (
            <g key={i}>
              <circle cx={220 + i * 386.6} cy={820} r={36} fill={i < 2 ? GREEN : i === 2 ? ORANGE : p.soft} />
              <Bar x={150 + i * 386.6} y={890} w={140} fill={p.soft} />
            </g>
          ))}
        </>
      );
    case "wave":
      return (
        <>
          <Card x={80} y={270} w={1440} h={470} p={p} />
          {range(54).map((i) => {
            const h = 36 + Math.round(Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.17)) * 330);
            return <rect key={i} x={140 + i * 24.6} y={505 - h / 2} width={13} height={h} rx={6} fill={i < 33 ? ORANGE : p.soft} />;
          })}
          <circle cx={800} cy={855} r={86} fill={ORANGE} />
          <rect x={772} y={827} width={56} height={56} rx={10} fill="#fbf8f2" />
          <Bar x={420} y={844} w={200} h={22} fill={p.soft} />
          <Bar x={980} y={844} w={200} h={22} fill={p.soft} />
        </>
      );
    case "transcript":
      return (
        <>
          <Card x={80} y={270} w={1440} h={680} p={p} />
          {range(5).map((i) => (
            <g key={i}>
              <Bar x={140} y={330 + i * 118} w={110} h={36} fill={i === 4 ? ORANGE : p.line} />
              <Bar x={300} y={332 + i * 118} w={[1100, 940, 1140, 860, 520][i]} h={24} fill={p.ink} />
              {i < 4 && <Bar x={300} y={376 + i * 118} w={[720, 560, 840, 430][i]} h={24} fill={p.soft} />}
            </g>
          ))}
          <rect x={838} y={796} width={8} height={40} fill={ORANGE} />
        </>
      );
  }
}

export default function PlaceholderScreen({
  slug,
  index,
  label,
}: {
  slug: string;
  index: number;
  label: string;
}) {
  const specs = screensFor(slug);
  const spec = specs[index % specs.length];
  const p = spec.dark ? DARK : LIGHT;

  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid meet"
      className="block h-full w-full"
      role="img"
      aria-label={`${label}: placeholder screen, ${spec.title}`}
    >
      <rect width={1600} height={1000} rx={14} fill={p.bg} />
      {[ORANGE, BUTTER, GREEN].map((c, i) => <circle key={c} cx={50 + i * 40} cy={50} r={12} fill={c} />)}
      <Bar x={560} y={30} w={480} h={40} fill={p.line} />
      <path d="M0 100 H1600" stroke={p.line} strokeWidth={3} />
      <text x={80} y={204} fill={p.ink} fontSize={56} fontWeight={700} style={{ fontFamily: "var(--font-display)" }}>
        {spec.title}
      </text>
      <circle cx={1488} cy={184} r={34} fill={SAND} />
      <Body kind={spec.kind} p={p} />
    </svg>
  );
}
