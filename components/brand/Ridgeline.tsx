// Layered Vermont ridgelines drawn from the client's seal artwork:
// the broad Bald Mountain dome and rows of pines.

const W = 1440;

/** Deterministic pseudo-random so server and client render identical trees. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pine(x: number, y: number, h: number) {
  const w = h * 0.44;
  const p = (dx: number, dy: number) => `${(x + dx * w).toFixed(1)} ${(y - dy * h).toFixed(1)}`;
  const skirt = (dx: number) => `${(x + dx * w).toFixed(1)} ${(y + 16).toFixed(1)}`;
  return `M${p(0, 1)}L${p(0.26, 0.64)}L${p(0.13, 0.64)}L${p(0.38, 0.33)}L${p(0.17, 0.33)}L${p(0.5, 0)}L${skirt(0.5)}L${skirt(-0.5)}L${p(-0.5, 0)}L${p(-0.17, 0.33)}L${p(-0.38, 0.33)}L${p(-0.13, 0.64)}L${p(-0.26, 0.64)}Z`;
}

/** A row of pines standing on a gently rolling ground line, filled to the bottom. */
export function pineRowPath({
  seed,
  base,
  minH,
  maxH,
  gap,
  height = 400,
}: {
  seed: number;
  base: number;
  minH: number;
  maxH: number;
  gap: number;
  height?: number;
}) {
  const r = rng(seed);
  const ground = (x: number) => base + Math.sin(x / 210 + seed) * 10 + Math.sin(x / 77) * 4;
  let d = `M0 ${height}L0 ${ground(0).toFixed(1)}`;
  for (let x = 0; x <= W; x += 24) d += `L${x} ${ground(x).toFixed(1)}`;
  d += `L${W} ${height}Z`;
  for (let x = -10; x < W + 20; x += gap * (0.6 + r() * 0.8)) {
    d += pine(x, ground(x) + 2, minH + r() * (maxH - minH));
  }
  return d;
}

export const FAR_MOUNTAIN =
  "M0 270C140 250 250 214 380 182C470 160 548 128 640 84C700 56 742 40 790 44C842 48 880 78 940 112C1030 162 1130 186 1250 204C1330 216 1390 222 1440 226L1440 400L0 400Z";

export const MID_RIDGE =
  "M0 300C120 286 230 262 350 254C450 248 520 264 610 258C720 250 800 222 900 214C1010 206 1110 236 1220 252C1310 264 1380 268 1440 270L1440 400L0 400Z";

type LayerProps = { d: string; className?: string };

export function RidgeLayer({ d, className }: LayerProps) {
  return (
    <svg viewBox={`0 0 ${W} 400`} preserveAspectRatio="none" aria-hidden className={className}>
      <path d={d} fill="currentColor" />
    </svg>
  );
}
