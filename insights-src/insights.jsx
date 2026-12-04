/*
 * AI Search Visibility reports for the Insights section.
 *
 * Built from the platform's own report pieces (page header, KPI card, chart card, table card,
 * filter select, Recharts setup). Anything named Z_* is a platform component that build.py swaps
 * for the matching name in the compiled app bundle.
 *
 * Data: Evertune ChatGPT Search shopping data (US, 2026-10-01) for three categories, Walmart as the
 * viewing brand. Filters add dummy variation on top of it. The publisher overlay is example data.
 */
const DATA = __DATA__;

// ---------- React helpers (resolved lazily, the bundle defines React before it renders) ----------
const __ih = (...a) => Z_React.createElement(...a);
const __iFrag = Symbol.for("react.fragment");
const useState = (v) => Z_React.useState(v);
const useMemo = (f, d) => Z_React.useMemo(f, d);
const useRef = (v) => Z_React.useRef(v);
const useEffect = (f, d) => Z_React.useEffect(f, d);

// ---------- formatting ----------
const fmt = (n) => Math.round(n).toLocaleString("en-US");
const pct = (n, d = 1) => n.toFixed(d) + "%";
const usd = (n) => "$" + (n >= 100 ? Math.round(n).toLocaleString("en-US") : n.toFixed(2));
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const YOU = "walmart.com";

const hash01 = (s) => {
  let x = 2166136261;
  for (let i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 16777619);
  return ((x >>> 0) % 10000) / 10000;
};

// ---------- filters ----------
const CATS = [
  { key: "Childrens-Toys", label: "Children's Toys" },
  { key: "Gardening-Supplies", label: "Gardening Supplies" },
  { key: "Kitchenware", label: "Kitchenware" },
];
const RANGES = { 7: { f: 0.24 }, 30: { f: 1 }, 90: { f: 2.8 } };
const COUNTRIES = {
  "United States": { f: 1, amp: 0 },
  Canada: { f: 0.32, amp: 0.35 },
  "United Kingdom": { f: 0.4, amp: 0.45 },
};
const MODELS = {
  ChatGPT: { f: 1, amp: 0 },
  Gemini: { f: 0.55, amp: 0.4 },
  Perplexity: { f: 0.4, amp: 0.5 },
  Copilot: { f: 0.3, amp: 0.55 },
};
const opts = (arr) => arr.map((v) => ({ value: v, label: v }));
const rangeOpts = () => [7, 30, 90].map((n) => ({ value: String(n), label: "Last " + n + " Days" }));

function useFilters(init) {
  const [f, setF] = useState(init);
  return { f, set: (k) => (v) => setF((p) => ({ ...p, [k]: v })), reset: () => setF(init) };
}

// Single Select menu with a search field (Figma "Single Select": search bar on top, 40px items, scroll bar on the right).
// Used for filters with long option lists; short lists keep the native select chip.
const SS_FONT = { fontFamily: "'Sarabun', sans-serif", fontSize: 14, lineHeight: "18px" };

function SearchSelect({ value, onChange, options }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [hi, setHi] = useState(0);
  const [sc, setSc] = useState({ top: 0, h: 0, vh: 0 });
  const wrap = useRef(null);
  const list = useRef(null);
  const drag = useRef(null);
  const cur = options.find((o) => o.value === value) || options[0];
  const needle = q.trim().toLowerCase();
  const shown = options.filter((o) => o.label.toLowerCase().includes(needle));
  const longest = Math.max(...options.map((o) => o.label.length));
  const chipW = clamp(Math.round(longest * 8 + 64), 170, 340);

  const close = () => {
    setOpen(false);
    setQ("");
  };
  const pick = (v) => {
    onChange(v);
    close();
  };
  const measure = () => {
    const el = list.current;
    if (el) setSc({ top: el.scrollTop, h: el.scrollHeight, vh: el.clientHeight });
  };

  useEffect(() => {
    if (!open) return;
    const down = (e) => wrap.current && !wrap.current.contains(e.target) && close();
    document.addEventListener("mousedown", down);
    return () => document.removeEventListener("mousedown", down);
  }, [open]);

  useEffect(() => {
    if (open) measure();
  }, [open, q]);

  // keep the highlighted row in view when using the arrow keys
  useEffect(() => {
    const el = list.current;
    const row = el && el.children[hi];
    if (!row) return;
    if (row.offsetTop < el.scrollTop) el.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > el.scrollTop + el.clientHeight) el.scrollTop = row.offsetTop + row.offsetHeight - el.clientHeight;
  }, [hi]);

  useEffect(() => {
    const move = (e) => {
      const d = drag.current;
      if (!d) return;
      list.current.scrollTop = d.top + ((e.clientY - d.y) / d.room) * (d.h - d.vh);
    };
    const up = () => (drag.current = null);
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseup", up);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseup", up);
    };
  }, []);

  const onKey = (e) => {
    if (e.key === "ArrowDown") (e.preventDefault(), setHi(Math.min(shown.length - 1, hi + 1)));
    else if (e.key === "ArrowUp") (e.preventDefault(), setHi(Math.max(0, hi - 1)));
    else if (e.key === "Enter" && shown[hi]) (e.preventDefault(), pick(shown[hi].value));
    else if (e.key === "Escape") close();
  };

  const track = sc.vh - 8;
  const overflow = sc.h > sc.vh + 1;
  const thumbH = overflow ? Math.max(28, (sc.vh / sc.h) * track) : 0;
  const room = track - thumbH;
  const thumbTop = overflow ? (sc.top / (sc.h - sc.vh)) * room : 0;

  return (
    <div ref={wrap} style={{ position: "relative", display: "inline-flex" }}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => (open ? close() : (setOpen(true), setHi(Math.max(0, options.findIndex((o) => o.value === value)))))}
        title={cur.label}
        style={{ ...Z_SelectStyle, height: 40, width: chipW, textAlign: "left", cursor: "pointer", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
      >
        {cur.label}
      </button>
      <Z_Chevron />
      {open && (
        <div
          style={{
            position: "absolute",
            top: 44,
            left: 0,
            zIndex: 60,
            width: Math.max(255, chipW),
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            background: "var(--background-on-surface, var(--card))",
            border: "1px solid var(--border-default, var(--border))",
            borderRadius: "var(--radius-menu, 8px)",
          }}
        >
          <style>{".ins-ss-input::placeholder{color:var(--text-placeholder);opacity:1}"}</style>
          <div style={{ padding: 8 }}>
            <input
              autoFocus
              className="ins-ss-input"
              value={q}
              placeholder="Search"
              onChange={(e) => (setQ(e.target.value), setHi(0))}
              onKeyDown={onKey}
              style={{
                ...SS_FONT,
                boxSizing: "border-box",
                width: "100%",
                height: 40,
                padding: "7px 12px",
                background: "transparent",
                color: "var(--text-default)",
                border: "1px solid var(--border-interactive, var(--border))",
                borderRadius: "var(--radius-input, 8px)",
                outline: "none",
              }}
            />
          </div>
          <div style={{ display: "flex", alignItems: "stretch" }}>
            <div
              ref={list}
              role="listbox"
              onScroll={measure}
              style={{ flex: 1, minWidth: 0, maxHeight: 240, overflowY: "auto", scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {shown.length === 0 && (
                <div style={{ ...SS_FONT, padding: "8px 16px", minHeight: 40, display: "flex", alignItems: "center", color: "var(--text-placeholder)" }}>No results</div>
              )}
              {shown.map((o, i) => (
                <div
                  key={o.value}
                  role="option"
                  aria-selected={o.value === value}
                  onMouseEnter={() => setHi(i)}
                  onClick={() => pick(o.value)}
                  style={{
                    ...SS_FONT,
                    boxSizing: "border-box",
                    minHeight: 40,
                    padding: "8px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    cursor: "pointer",
                    color: "var(--text-default)",
                    fontWeight: o.value === value ? 600 : 400,
                    background: i === hi ? "var(--background-hover)" : "var(--background-on-surface, var(--card))",
                  }}
                >
                  <span style={{ flex: 1, minWidth: 0 }}>{o.label}</span>
                  {o.value === value && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                      <path d="M2.5 6.5L5 9L9.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
            {overflow && (
              <div style={{ width: 14, boxSizing: "border-box", padding: 4, borderLeft: "1px solid var(--border-subdued, var(--border))", flexShrink: 0 }}>
                <div style={{ position: "relative", height: track }}>
                  <div
                    onMouseDown={(e) => (e.preventDefault(), (drag.current = { y: e.clientY, top: sc.top, h: sc.h, vh: sc.vh, room }))}
                    style={{ position: "absolute", top: thumbTop, width: 6, height: thumbH, borderRadius: 9999, background: "var(--border-interactive, var(--border))", cursor: "pointer" }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function FilterBar({ items, onClear }) {
  return (
    <div style={{ display: "flex", width: "100%", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
      {items.map((it, i) => (
        it.searchable ?? it.options.length >= 6 ? (
          <SearchSelect key={i} value={it.value} onChange={it.onChange} options={it.options} />
        ) : (
          <Z_Select key={i} value={it.value} onChange={it.onChange} options={it.options} />
        )
      ))}
      <button
        type="button"
        onClick={onClear}
        style={{
          display: "inline-flex",
          height: 40,
          minWidth: 65,
          alignItems: "center",
          justifyContent: "center",
          padding: "0 16px",
          fontFamily: "'Sarabun', sans-serif",
          borderRadius: "var(--radius-button)",
          background: "transparent",
          color: "var(--foreground)",
          fontSize: 14,
          fontWeight: 600,
          lineHeight: "18px",
          cursor: "pointer",
          border: 0,
        }}
      >
        Clear All
      </button>
    </div>
  );
}

// ---------- dummy data generation ----------
const TAIL = {
  "Childrens-Toys":
    "kidstoystore playhouseonline brightblocks littlelearners toyboxdirect craftandplay partyplanet joyfulkids smartplaytoys bigtoybarn funzoneshop hobbyharbor gamesandgadgets playtimepantry blockbuddies wondertoys stemshelf mapleplayroom pixelplaything toycastle kiddoemporium playfulpandas".split(
      " "
    ),
  "Gardening-Supplies":
    "gardenhaven plantpantry greenacresdepot seedandsoil yardworksdirect bloomboxshop growwellsupply patiopalace petalandpot lawnandlimb sproutstore terrasupply".split(
      " "
    ),
  Kitchenware:
    "cookwarecorner kitchenkingdom panandpot chefsdepot homechefmarket whiskandwares culinarycove stovetopstore bakersbench spatulaspot dinnerwarehub cutleryclub mixingbowlmart saucepansupply tablewaretown pantrypicks gourmetgear simmerandsear platterplace knifeknook ovenandfork foodiefinds".split(
      " "
    ),
};
const EXTRA_BRANDS = {
  "Childrens-Toys": "Hape,Playmobil,Crayola,Fisher-Price,Hasbro,Mattel,Schleich,Ravensburger,Spin Master,VTech,Barbie,Hot Wheels",
  "Gardening-Supplies": "Scotts,Black+Decker,Husqvarna,Gardena,Bonide,Burpee,Radius Garden,Spear & Jackson,Edward Tools,Greenworks,Rain Bird,Jobe's",
  Kitchenware: "Lodge,Calphalon,OXO,Pyrex,Instant Pot,Le Creuset,Zwilling,Rachael Ray,Oster,Hamilton Beach,Farberware,Anolon",
};
const EXTRA_ITEMS = {
  "Childrens-Toys": ["Starter Set", "Building Kit", "Value Pack", "Deluxe Set", "Activity Box", "Classic Collection"],
  "Gardening-Supplies": ["Hand Trowel Set", "Pruning Shears", "Garden Gloves", "Watering Can", "Soil Mix 8qt", "Seed Starter Kit"],
  Kitchenware: ["Nonstick Skillet", "Mixing Bowl Set", "Chef Knife", "Utensil Set", "Baking Sheet", "Storage Set"],
};
const SHOWN = { "Childrens-Toys": 49, "Gardening-Supplies": 32, Kitchenware: 57 };

const brandStatus = (youPct, leadPct, lead) =>
  lead === "-" ? "Only source" : youPct >= leadPct ? "Leading" : youPct >= 25 ? "Contested" : "Gap";

const CAT_CACHE = {};
function buildCategory(catKey, f) {
  const ck = [catKey, f.range, f.country, f.model].join("|");
  if (CAT_CACHE[ck]) return CAT_CACHE[ck];
  const g = DATA[catKey];
  const scale = RANGES[f.range].f * COUNTRIES[f.country].f * MODELS[f.model].f;
  const amp = Math.max(COUNTRIES[f.country].amp, MODELS[f.model].amp);
  const seed = f.country + "|" + f.model + "|" + catKey;
  const jit = (s) => 1 + (hash01(seed + s) - 0.5) * 2 * amp;

  // retailers: the real top 10, then a long tail of small retailers up to the real retailer count
  const real = g.rets.map((r) => ({
    name: r.name,
    n: Math.max(1, Math.round(r.n * scale * jit(r.name))),
    avg: r.avg,
    rng: r.rng,
    vis: r.vis,
  }));
  const tailCount = Math.max(0, g.nret - real.length);
  const tailTotal = Math.max(tailCount, g.tc - g.rets.reduce((a, r) => a + r.n, 0));
  const w = Array.from({ length: tailCount }, (_, i) => 1 / (i + 1.4));
  const wSum = w.reduce((a, b) => a + b, 0) || 1;
  const spare = Math.max(0, tailTotal - tailCount);
  const extra = w.map((wi) => Math.floor((spare * wi) / wSum));
  let leftover = spare - extra.reduce((a, b) => a + b, 0);
  for (let i = 0; leftover > 0 && tailCount > 0; i = (i + 1) % tailCount, leftover--) extra[i]++;
  const tail = w.map((wi, i) => ({
    name: TAIL[catKey][i % TAIL[catKey].length] + ".com",
    n: Math.max(1, Math.round((1 + extra[i]) * scale * jit("t" + i))),
    avg: g.wavg * (0.6 + 0.8 * hash01(catKey + "tail" + i)),
    rng: "-",
    vis: 0,
  }));
  const all = real.concat(tail).sort((a, b) => b.n - a.n);
  const tc = all.reduce((a, r) => a + r.n, 0);
  const rets = all.map((r) => ({ ...r, share: (r.n / tc) * 100 }));
  const youIdx = rets.findIndex((r) => r.name === YOU);
  const you = rets[youIdx];
  const leader = rets.find((r) => r.name !== YOU) || rets[0];

  // brands: the real top 10, then a tail of smaller brands
  const sumShare = g.brands.reduce((a, b) => a + b.share, 0);
  const jb = g.brands.map((b) => jit(b.name));
  const norm = sumShare / g.brands.reduce((a, b, i) => a + b.share * jb[i], 0);
  const realBrands = g.brands.map((b, i) => {
    const youPct = clamp(Math.round(b.youpct * jit(b.name + "y")), 0, 100);
    const leadPct = b.lead === "-" ? 0 : clamp(Math.round(b.leadpct * jit(b.name + "l")), 0, 100);
    const rowPct = b.cells.map((c, j) => {
      const p = (c / b.tot) * 100;
      return p === 0 ? 0 : p * (j === 0 ? youPct / Math.max(1, b.youpct) : jit(b.name + "c" + j));
    });
    const rs = rowPct.reduce((a, c) => a + c, 0);
    const rowFix = rs > 100 ? 100 / rs : 1;
    return {
      name: b.name,
      share: b.share * jb[i] * norm,
      m: Math.max(1, Math.round(b.m * scale * jb[i])),
      np: b.np,
      avg: b.avg,
      you: Math.round(b.you * scale * jit(b.name + "yl")),
      youpct: youPct,
      lead: b.lead,
      leadn: b.lead === "-" ? 0 : Math.round(b.leadn * scale * jit(b.name + "ln")),
      leadpct: leadPct,
      cells: rowPct.map((p) => p * rowFix),
      status: brandStatus(youPct, leadPct, b.lead),
    };
  });
  const extraNames = EXTRA_BRANDS[catKey].split(",");
  const extraBrands = extraNames.map((name, i) => {
    const youPct = Math.round(hash01(seed + name + "yp") * 100);
    const leadPct = Math.round(25 + hash01(seed + name + "lp") * 70);
    const lead = hash01(seed + name + "ld") > 0.5 ? g.cols[1] : g.cols[0] === YOU ? g.cols[1] : g.cols[0];
    const cells = [youPct, Math.min(100 - youPct, leadPct), 0, 0, 0];
    return {
      name,
      share: Math.max(0.2, 1.9 - i * 0.14) * (0.85 + 0.3 * hash01(name)),
      m: Math.max(2, Math.round((30 - i * 2) * scale * (0.8 + 0.4 * hash01(name + "m")))),
      np: 2 + Math.round(hash01(name + "n") * 9),
      avg: g.wavg * (0.4 + 1.1 * hash01(name + "a")),
      you: Math.round((8 + hash01(name + "u") * 30) * scale),
      youpct: youPct,
      lead,
      leadn: Math.round((10 + hash01(name + "x") * 40) * scale),
      leadpct: leadPct,
      cells,
      status: brandStatus(youPct, leadPct, lead),
    };
  });
  const brands = realBrands.concat(extraBrands);

  // products
  const prodSum = g.prods.reduce((a, p) => a + p.share, 0);
  const realProds = g.prods.map((p) => ({
    name: p.name,
    brand: p.brand,
    share: p.share * jit(p.name),
    avg: p.avg,
    top: p.top,
    toppct: p.toppct,
    you: clamp(Math.round(p.you * jit(p.name + "y")), 0, 100),
  }));
  const items = EXTRA_ITEMS[catKey];
  const extraProds = Array.from({ length: 14 }, (_, i) => {
    const b = extraNames[i % extraNames.length];
    const item = items[i % items.length];
    const top = hash01(seed + b + item) > 0.45 ? YOU : g.cols[1];
    const toppct = 55 + Math.round(hash01(b + item + "t") * 45);
    return {
      name: b + " " + item,
      brand: b,
      share: Math.max(0.15, 2.2 - i * 0.14) * (0.85 + 0.3 * hash01(item)),
      avg: g.wavg * (0.35 + 1.1 * hash01(b + item + "p")),
      top,
      toppct,
      you: top === YOU ? toppct : Math.round(hash01(b + item + "y") * 40),
    };
  });
  const prods = realProds.concat(extraProds);

  const prompts = g.prompts.map((p) => {
    const j = jit(p.p);
    return {
      p: p.p,
      t: Math.max(1, Math.round(p.t * scale * j)),
      you: clamp(Math.round(p.you * jit(p.p + "y")), 0, 100),
      yrank: clamp(p.yrank + (j > 1.15 ? 1 : j < 0.85 ? -1 : 0), 1, 6),
      lead: p.lead,
      leadpct: clamp(Math.round(p.leadpct * jit(p.p + "l")), 0, 100),
    };
  });

  const gapBrands = brands.filter((b) => b.status === "Gap");
  const out = {
    key: catKey,
    label: CATS.find((c) => c.key === catKey).label,
    nret: g.nret,
    rank: youIdx + 1,
    you,
    leader,
    rets,
    tc,
    top2: ((rets[0].n + rets[1].n) / tc) * 100,
    wavg: g.wavg,
    cols: g.cols,
    brands,
    prods,
    prompts,
    shown: Math.max(1, Math.round(SHOWN[catKey] * Math.sqrt(scale))),
    gapCount: gapBrands.length,
    gapShare: gapBrands.reduce((a, b) => a + b.share, 0),
    extraNames,
  };
  CAT_CACHE[ck] = out;
  return out;
}

const dayLabel = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
function buildTrend(g, f) {
  const range = Number(f.range);
  const step = range === 90 ? 7 : 1;
  const points = range === 90 ? 13 : range;
  const end = Date.UTC(2026, 9, 1);
  const seed = g.key + f.country + f.model;
  const lead = g.leader;
  return Array.from({ length: points }, (_, i) => {
    const t = new Date(end - (points - 1 - i) * step * 86400000);
    const wave = (k, a) => Math.sin(i / 2.4 + hash01(seed + k) * 6) * a + (hash01(seed + k + i) - 0.5) * a;
    return {
      date: dayLabel(t),
      you: clamp(g.you.share + wave("y", 2.4), 0, 100),
      lead: clamp(lead.share + wave("l", 2.4), 0, 100),
    };
  });
}

// ---------- shared pieces ----------
const BADGES = {
  Leading: ["var(--positive-bg)", "var(--positive)"],
  Contested: ["var(--caution-bg)", "var(--caution)"],
  Gap: ["var(--negative-bg)", "var(--negative)"],
  "Only source": ["var(--info-bg)", "var(--info-default)"],
  Joined: ["var(--positive-bg)", "var(--positive)"],
  "Not Joined": ["var(--caution-bg)", "var(--caution)"],
};
function Badge({ label }) {
  const c = BADGES[label] || BADGES.Leading;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "0 10px",
        height: 22,
        fontFamily: "'Sarabun', sans-serif",
        borderRadius: "var(--radius-button)",
        fontSize: "var(--text-sm)",
        fontWeight: 600,
        lineHeight: 1,
        background: c[0],
        color: c[1],
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

function Link({ children }) {
  return <span style={{ color: "var(--text-interactive)", cursor: "pointer" }}>{children}</span>;
}

function Stack({ children, gap = 16 }) {
  return <div style={{ display: "flex", flexDirection: "column", gap, width: "100%" }}>{children}</div>;
}
function Cols({ children, template = "1fr 1fr", gap = 16 }) {
  return <div style={{ display: "grid", gridTemplateColumns: template, gap, width: "100%", alignItems: "stretch" }}>{children}</div>;
}
function KpiRow({ items }) {
  return (
    <div style={{ display: "flex", gap: 12, width: "100%" }}>
      {items.map((it, i) => (
        <Z_Kpi key={it.label} label={it.label} value={it.value} accentColor={Z_Chart.series[i % 5]} />
      ))}
    </div>
  );
}
// ---------- card shells: same look as the platform widgets ----------
// Title on the first line, description directly under it, then the widget body.
function CardHeader({ title, subtitle, right }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "14px 52px 14px 20px",
        borderBottom: "1px solid var(--border-default, var(--border))",
      }}
    >
      <div style={{ minWidth: 0 }}>
        <div className="text-foreground" style={Z_TitleStyle}>{title}</div>
        {subtitle ? (
          <div style={{ fontFamily: "'Sarabun', sans-serif", fontSize: "var(--text-sm)", lineHeight: "1.4", color: "var(--text-subdued)", marginTop: 2 }}>
            {subtitle}
          </div>
        ) : null}
      </div>
      {right ? <div style={{ display: "flex", flexShrink: 0, alignItems: "center", gap: 8 }}>{right}</div> : null}
    </div>
  );
}
function ChartCard({ title, subtitle, children }) {
  return (
    <div className="group relative w-full" style={Z_Card}>
      <div className="absolute top-[8px] right-[8px] z-10">
        <Z_WidgetMenu widgetTitle={title} />
      </div>
      <CardHeader title={title} subtitle={subtitle} />
      <div style={{ padding: "16px 20px" }}>{children}</div>
    </div>
  );
}
function TableCard({ title, subtitle, count, countLabel, children }) {
  return (
    <div className="group relative w-full overflow-hidden" style={Z_Card}>
      <div className="absolute top-[8px] right-[8px] z-10">
        <Z_WidgetMenu widgetTitle={title} />
      </div>
      <CardHeader
        title={title}
        subtitle={subtitle}
        right={count != null ? <span style={{ fontFamily: "'Sarabun', sans-serif", fontSize: "var(--text-sm)", color: "var(--text-subdued)" }}>{count} {countLabel}</span> : null}
      />
      {children}
    </div>
  );
}

function Hint({ children }) {
  return (
    <div style={{ fontFamily: "'Sarabun', sans-serif", fontSize: "var(--text-sm)", color: "var(--text-subdued)", marginBottom: 8 }}>
      {children}
    </div>
  );
}
function Legend({ items }) {
  return (
    <div style={{ display: "flex", gap: 16, alignItems: "center", fontFamily: "'Sarabun', sans-serif", fontSize: 12, color: "var(--text-subdued)" }}>
      {items.map((it) => (
        <span key={it.label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: 8, background: it.color }} />
          {it.label}
        </span>
      ))}
    </div>
  );
}

const tooltipProps = () => ({
  contentStyle: Z_Chart.tooltipStyle,
  labelStyle: Z_Chart.tooltipLabelStyle,
  itemStyle: Z_Chart.tooltipItemStyle,
  cursor: { fill: "var(--muted)", opacity: 0.35 },
});

// Horizontal bar list: one bar per row, hover for the exact number.
function HBars({ data, unit = "%", height, colorFor, valueName = "Share", decimals = 1 }) {
  const longest = data.reduce((a, d) => Math.max(a, d.name.length), 0);
  const h = height || data.length * 30 + 24;
  return (
    <Z_RC width="100%" height={h}>
      <Z_BarChart data={data} layout="vertical" margin={{ top: 0, right: 44, left: 4, bottom: 0 }}>
        <Z_Grid strokeDasharray={Z_Chart.gridDash} stroke={Z_Chart.gridStroke} horizontal={false} />
        <Z_XAxis type="number" tick={Z_Chart.axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => v + unit} />
        <Z_YAxis type="category" dataKey="name" width={clamp(longest * 6.3 + 12, 90, 190)} tick={Z_Chart.axisTick} axisLine={false} tickLine={false} />
        <Z_Tooltip {...tooltipProps()} formatter={(v) => [Number(v).toFixed(decimals) + unit, valueName]} />
        <Z_Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={14} isAnimationActive={false}>
          {data.map((d, i) => (
            <Z_Cell key={i} fill={colorFor ? colorFor(d, i) : Z_Chart.primary} />
          ))}
          <Z_LabelList dataKey="value" position="right" formatter={(v) => Number(v).toFixed(decimals) + unit} style={{ fill: "var(--text-subdued)", fontSize: 11 }} />
        </Z_Bar>
      </Z_BarChart>
    </Z_RC>
  );
}

const youColor = (d) => (d.isYou ? Z_Chart.primary : Z_Chart.secondary);

function TrendCard({ g, f }) {
  const data = useMemo(() => buildTrend(g, f), [g, f.range, f.country, f.model]);
  return (
    <ChartCard title="Share of Shopping Links Over Time" subtitle="Weekly or daily share of shopping links, you versus the top competitor. Hover for the exact value.">
      <Z_RC width="100%" height={240}>
        <Z_LineChart data={data} margin={{ top: 4, right: 12, left: -8, bottom: 0 }}>
          <Z_Grid strokeDasharray={Z_Chart.gridDash} stroke={Z_Chart.gridStroke} vertical={false} />
          <Z_XAxis dataKey="date" tick={Z_Chart.axisTick} axisLine={Z_Chart.axisLine} tickLine={false} interval="preserveStartEnd" minTickGap={24} />
          <Z_YAxis tick={Z_Chart.axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => v + "%"} domain={[0, "auto"]} />
          <Z_Tooltip {...tooltipProps()} formatter={(v, n) => [Number(v).toFixed(1) + "%", n]} />
          <Z_Legend wrapperStyle={Z_Chart.legendStyle} />
          <Z_Line isAnimationActive={false} type="monotone" dataKey="you" name={"You (" + YOU + ")"} stroke={Z_Chart.primary} strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: Z_Chart.primary }} />
          <Z_Line isAnimationActive={false} type="monotone" dataKey="lead" name={"Top competitor (" + g.leader.name + ")"} stroke={Z_Chart.secondary} strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 0, fill: Z_Chart.secondary }} />
        </Z_LineChart>
      </Z_RC>
    </ChartCard>
  );
}

// ---------- table ----------
function SortButton({ label, active, dir, onClick, align }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        font: "inherit",
        color: "inherit",
        background: "none",
        border: 0,
        padding: 0,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        flexDirection: align === "right" ? "row-reverse" : "row",
      }}
    >
      {label}
      <span style={{ fontSize: 9, opacity: active ? 1 : 0.35 }}>{active ? (dir === "asc" ? "▲" : "▼") : "▼"}</span>
    </button>
  );
}
function Pager({ disabled, onClick, children }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-label={children === "‹" ? "Previous page" : "Next page"}
      style={{
        width: 28,
        height: 28,
        borderRadius: 28,
        border: "1px solid var(--filter-border-default, var(--border))",
        background: "var(--filter-background-default, var(--card))",
        color: "var(--filter-text-default, var(--foreground))",
        opacity: disabled ? 0.4 : 1,
        cursor: disabled ? "default" : "pointer",
        fontSize: 16,
        lineHeight: "1",
      }}
    >
      {children}
    </button>
  );
}

/**
 * columns: [{ label, align, bold, muted, nosort, value: row => sortable value, cell: row => node }]
 */
function DataTable({ title, subtitle, columns, rows, pageSize = 10, searchBy, searchPlaceholder, defaultSort, toolbar }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState(defaultSort || null);
  const [page, setPage] = useState(0);
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let out = needle && searchBy ? rows.filter((r) => searchBy(r).toLowerCase().includes(needle)) : rows;
    if (sort) {
      const col = columns[sort.col];
      const v = col.value || (() => 0);
      out = out.slice().sort((a, b) => {
        const x = v(a);
        const y = v(b);
        const c = typeof x === "string" ? x.localeCompare(y) : x - y;
        return sort.dir === "asc" ? c : -c;
      });
    }
    return out;
  }, [rows, q, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const cur = Math.min(page, pages - 1);
  const slice = filtered.slice(cur * pageSize, cur * pageSize + pageSize);
  const from = filtered.length === 0 ? 0 : cur * pageSize + 1;
  const to = Math.min(filtered.length, cur * pageSize + pageSize);
  const toggle = (i) => {
    setPage(0);
    setSort((s) => (s && s.col === i ? { col: i, dir: s.dir === "asc" ? "desc" : "asc" } : { col: i, dir: i === 0 || columns[i].align !== "right" ? "asc" : "desc" }));
  };
  return (
    <TableCard title={title} subtitle={subtitle} count={filtered.length} countLabel="rows">
      {searchBy || toolbar ? (
        <div style={{ display: "flex", gap: 8, alignItems: "center", padding: "12px 20px 4px" }}>
          {searchBy ? (
            <Z_Search value={q} onChange={(v) => { setQ(v); setPage(0); }} placeholder={searchPlaceholder || "Search..."} />
          ) : null}
          {toolbar}
        </div>
      ) : null}
      <div style={{ overflowX: "auto", marginTop: 8 }}>
        <table className="w-full border-collapse">
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border)" }}>
              {columns.map((c, i) => (
                <Z_Th key={c.label} align={c.align}>
                  {c.nosort ? (
                    c.label
                  ) : (
                    <SortButton label={c.label} align={c.align} active={sort && sort.col === i} dir={sort && sort.dir} onClick={() => toggle(i)} />
                  )}
                </Z_Th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.map((row, ri) => (
              <tr key={ri} className="transition-colors hover:bg-muted/30" style={{ borderBottom: "1px solid var(--border)" }}>
                {columns.map((c) => (
                  <Z_Td key={c.label} align={c.align} bold={c.bold} muted={c.muted}>
                    {c.cell ? c.cell(row) : null}
                  </Z_Td>
                ))}
              </tr>
            ))}
            {slice.length === 0 ? (
              <tr>
                <Z_Td muted>No results match these filters.</Z_Td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 20px", fontFamily: "'Sarabun', sans-serif", fontSize: 12, color: "var(--text-subdued)" }}>
        <span>
          {from} - {to} of {filtered.length}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Pager disabled={cur === 0} onClick={() => setPage(cur - 1)}>‹</Pager>
          <span>Page {cur + 1}</span>
          <Pager disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>›</Pager>
        </div>
      </div>
    </TableCard>
  );
}

// ---------- retailer report tables (shared by V1, V2, V4) ----------
const youLabel = (n) => (n === YOU ? n + " (you)" : n);

function RetailerRankingTable({ g }) {
  return (
    <DataTable
      title="Retailer Ranking"
      subtitle="Share of shopping links"
      rows={g.rets.map((r, i) => ({ ...r, rank: i + 1 }))}
      searchBy={(r) => r.name}
      searchPlaceholder="Search retailers..."
      defaultSort={{ col: 0, dir: "asc" }}
      columns={[
        { label: "Rank", align: "right", value: (r) => r.rank, cell: (r) => r.rank },
        { label: "Retailer", bold: true, value: (r) => r.name, cell: (r) => youLabel(r.name) },
        { label: "Share of Links", align: "right", value: (r) => r.share, cell: (r) => pct(r.share) },
        { label: "Links", align: "right", value: (r) => r.n, cell: (r) => fmt(r.n) },
        { label: "Visibility", align: "right", value: (r) => r.vis, cell: (r) => fmt(r.vis) },
        { label: "Avg Price", align: "right", value: (r) => r.avg, cell: (r) => usd(r.avg) },
        { label: "Price Range", align: "right", nosort: true, cell: (r) => (r.rng === "-" ? "-" : r.rng.split(" - ").map((x) => usd(parseFloat(x))).join(" - ")) },
      ]}
    />
  );
}
function BrandIndexTable({ g }) {
  return (
    <DataTable
      title="Brand Index"
      subtitle="Brands recommended in product mentions"
      rows={g.brands}
      searchBy={(b) => b.name}
      searchPlaceholder="Search brands..."
      defaultSort={{ col: 1, dir: "desc" }}
      columns={[
        { label: "Brand", bold: true, value: (b) => b.name, cell: (b) => b.name },
        { label: "AI Share", align: "right", value: (b) => b.share, cell: (b) => pct(b.share) },
        { label: "Mentions", align: "right", value: (b) => b.m, cell: (b) => fmt(b.m) },
        { label: "Products", align: "right", value: (b) => b.np, cell: (b) => fmt(b.np) },
        { label: "Avg Price", align: "right", value: (b) => b.avg, cell: (b) => usd(b.avg) },
        { label: "Linked via You", align: "right", value: (b) => b.youpct, cell: (b) => b.youpct + "%" },
        { label: "Top Retailer Link", value: (b) => b.lead, cell: (b) => (b.lead === "-" ? "Only you" : b.lead) },
        { label: "Top Link Share", align: "right", value: (b) => b.leadpct, cell: (b) => (b.lead === "-" ? "-" : b.leadpct + "%") },
      ]}
    />
  );
}
function BrandLinksTable({ g }) {
  const cols = g.cols;
  return (
    <DataTable
      title="Brand Links By Retailer"
      subtitle="Share of each brand's shopping links"
      rows={g.brands}
      searchBy={(b) => b.name}
      searchPlaceholder="Search brands..."
      columns={[
        { label: "Brand", bold: true, value: (b) => b.name, cell: (b) => b.name },
        ...cols.map((c, j) => ({
          label: c === YOU ? "You (" + YOU + ")" : c,
          align: "right",
          value: (b) => b.cells[j],
          cell: (b) => Math.round(b.cells[j]) + "%",
        })),
      ]}
    />
  );
}
function GapsTable({ g, extended }) {
  return (
    <DataTable
      title="Gaps To Close"
      subtitle="Ranked by brand share of AI recommendations"
      rows={g.brands}
      searchBy={(b) => b.name}
      searchPlaceholder="Search brands..."
      defaultSort={extended ? { col: 2, dir: "desc" } : null}
      columns={[
        { label: "Brand", bold: true, value: (b) => b.name, cell: (b) => b.name },
        { label: "Status", value: (b) => b.status, cell: (b) => <Badge label={b.status} /> },
        ...(extended ? [{ label: "AI Share", align: "right", value: (b) => b.share, cell: (b) => pct(b.share) }] : []),
        ...(extended ? [{ label: "Your Links", align: "right", value: (b) => b.you, cell: (b) => fmt(b.you) }] : []),
        { label: "Your Share", align: "right", value: (b) => b.youpct, cell: (b) => b.youpct + "%" },
        { label: "Leading Competitor", value: (b) => b.lead, cell: (b) => b.lead },
        ...(extended ? [{ label: "Their Links", align: "right", value: (b) => b.leadn, cell: (b) => (b.lead === "-" ? "-" : fmt(b.leadn)) }] : []),
        { label: "Their Share", align: "right", value: (b) => b.leadpct, cell: (b) => (b.lead === "-" ? "-" : b.leadpct + "%") },
      ]}
    />
  );
}
function ProductsTable({ g }) {
  return (
    <DataTable
      title="Products And Prices AI Recommends"
      subtitle="Share of product mentions"
      rows={g.prods}
      searchBy={(p) => p.name + " " + p.brand}
      searchPlaceholder="Search products..."
      defaultSort={{ col: 2, dir: "desc" }}
      columns={[
        { label: "Product", bold: true, value: (p) => p.name, cell: (p) => p.name },
        { label: "Brand", value: (p) => p.brand, cell: (p) => p.brand },
        { label: "AI Share", align: "right", value: (p) => p.share, cell: (p) => pct(p.share) },
        { label: "Avg Price", align: "right", value: (p) => p.avg, cell: (p) => usd(p.avg) },
        { label: "Top Link", value: (p) => p.top, cell: (p) => p.top + " " + p.toppct + "%" },
        { label: "Linked via You", align: "right", value: (p) => p.you, cell: (p) => p.you + "%" },
      ]}
    />
  );
}
function PromptsTable({ g }) {
  return (
    <DataTable
      title="Where Each Prompt Sends Shoppers"
      subtitle="Share of shopping links within each prompt"
      rows={g.prompts}
      columns={[
        { label: "Prompt", bold: true, value: (p) => p.p, cell: (p) => p.p },
        { label: "Links", align: "right", value: (p) => p.t, cell: (p) => fmt(p.t) },
        { label: "Your Share", align: "right", value: (p) => p.you, cell: (p) => p.you + "%" },
        { label: "Your Rank", align: "right", value: (p) => p.yrank, cell: (p) => "#" + p.yrank },
        { label: "Leading Source", value: (p) => p.lead, cell: (p) => p.lead + " " + p.leadpct + "%" },
      ]}
    />
  );
}

function RetailerBarsCard({ g, title, subtitle }) {
  const data = g.rets.slice(0, 8).map((r) => ({ name: youLabel(r.name), value: r.share, isYou: r.name === YOU }));
  return (
    <ChartCard title={title} subtitle={subtitle}>
      <HBars data={data} colorFor={youColor} valueName="Share of links" />
      <div style={{ marginTop: 8 }}>
        <Legend items={[{ label: "You", color: Z_Chart.primary }, { label: "Competitors", color: Z_Chart.secondary }]} />
      </div>
    </ChartCard>
  );
}
function BrandBarsCard({ g, title = "Brands AI Recommends" }) {
  const data = g.brands.slice(0, 8).map((b) => ({ name: b.name, value: b.share }));
  return (
    <ChartCard title={title} subtitle="Share of product mentions">
      <HBars data={data} colorFor={() => Z_Chart.primary} valueName="AI share" />
    </ChartCard>
  );
}

function RetailerKpis({ g, fourth }) {
  return (
    <KpiRow
      items={[
        { label: "Your Rank · of " + g.nret + " retailers", value: "#" + g.rank },
        { label: "Share Of Shopping Links · " + fmt(g.you.n) + " of " + fmt(g.tc) + " links", value: pct(g.you.share) },
        fourth ||
          { label: "Products Shown · distinct " + "Walmart product pages linked", value: fmt(g.shown) },
        { label: "Avg Price Shown · category avg " + usd(g.wavg), value: usd(g.you.avg) },
      ]}
    />
  );
}

function CategoryFilters({ fs, rolling, withCategory = true }) {
  const { f, set, reset } = fs;
  const items = [
    { value: f.range, onChange: set("range"), options: rangeOpts(rolling) },
    { value: f.country, onChange: set("country"), options: opts(Object.keys(COUNTRIES)) },
  ];
  if (withCategory) items.push({ value: f.cat, onChange: set("cat"), options: CATS.map((c) => ({ value: c.key, label: c.label })) });
  items.push({ value: f.model, onChange: set("model"), options: opts(Object.keys(MODELS)) });
  return <FilterBar items={items} onClear={reset} />;
}

// ---------- V1: full stacked ----------
function ReportV1() {
  const fs = useFilters({ range: "30", country: "United States", cat: "Childrens-Toys", model: "ChatGPT" });
  const g = buildCategory(fs.f.cat, fs.f);
  return (
    <Z_Page title="Retailer Intelligence - Full" subtitle={g.label + " · Every section in one long page"} sectionLabel="AI Search Visibility" customFilters={<CategoryFilters fs={fs} />}>
      <RetailerKpis g={g} />
      <TrendCard g={g} f={fs.f} />
      <Cols>
        <RetailerBarsCard g={g} title="Retailer Ranking" subtitle="Share of shopping links" />
        <BrandBarsCard g={g} title="Brands AI Recommends" />
      </Cols>
      <BrandIndexTable g={g} />
      <BrandLinksTable g={g} />
      <GapsTable g={g} extended />
      <RetailerRankingTable g={g} />
      <ProductsTable g={g} />
      <PromptsTable g={g} />
    </Z_Page>
  );
}

// ---------- V2: opportunity-led ----------
function YouVsLeader({ g }) {
  const data = g.brands
    .filter((b) => b.lead !== "-")
    .slice(0, 6)
    .map((b) => ({ name: b.name, you: b.youpct, lead: b.leadpct, leader: b.lead }));
  return (
    <ChartCard title="You Vs Leading Competitor" subtitle="Share of each brand's shopping links">
      <Z_RC width="100%" height={data.length * 54 + 20}>
        <Z_BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, left: 4, bottom: 0 }} barGap={2}>
          <Z_Grid strokeDasharray={Z_Chart.gridDash} stroke={Z_Chart.gridStroke} horizontal={false} />
          <Z_XAxis type="number" domain={[0, 100]} tick={Z_Chart.axisTick} axisLine={false} tickLine={false} tickFormatter={(v) => v + "%"} />
          <Z_YAxis type="category" dataKey="name" width={110} tick={Z_Chart.axisTick} axisLine={false} tickLine={false} />
          <Z_Tooltip {...tooltipProps()} formatter={(v, n) => [v + "%", n]} />
          <Z_Bar dataKey="you" name="You" fill={Z_Chart.primary} radius={[0, 4, 4, 0]} barSize={10} isAnimationActive={false}>
            <Z_LabelList dataKey="you" position="right" formatter={(v) => v + "%"} style={{ fill: "var(--text-subdued)", fontSize: 11 }} />
          </Z_Bar>
          <Z_Bar dataKey="lead" name="Leading competitor" fill={Z_Chart.secondary} radius={[0, 4, 4, 0]} barSize={10} isAnimationActive={false}>
            <Z_LabelList dataKey="lead" position="right" formatter={(v) => v + "%"} style={{ fill: "var(--text-subdued)", fontSize: 11 }} />
          </Z_Bar>
        </Z_BarChart>
      </Z_RC>
      <Legend items={[{ label: "You", color: Z_Chart.primary }, { label: "Leading competitor", color: Z_Chart.secondary }]} />
    </ChartCard>
  );
}
function ReportV2() {
  const fs = useFilters({ range: "30", country: "United States", cat: "Gardening-Supplies", model: "ChatGPT" });
  const g = buildCategory(fs.f.cat, fs.f);
  return (
    <Z_Page title="Retailer Opportunities" subtitle={g.label + " · Lead with the biggest opportunity"} sectionLabel="AI Search Visibility" customFilters={<CategoryFilters fs={fs} />}>
      <RetailerKpis g={g} fourth={{ label: "Brands With A Gap · " + pct(g.gapShare) + " of recommended brand mentions", value: String(g.gapCount) }} />
      <TrendCard g={g} f={fs.f} />
      <Cols>
        <YouVsLeader g={g} />
        <RetailerBarsCard g={g} title="Retailer Ranking" subtitle="Share of shopping links" />
      </Cols>
      <GapsTable g={g} extended />
      <BrandLinksTable g={g} />
      <ProductsTable g={g} />
      <PromptsTable g={g} />
    </Z_Page>
  );
}

// ---------- V3: category comparison ----------
function ReportV3() {
  const fs = useFilters({ range: "30", country: "United States", cat: "all", model: "ChatGPT" });
  const { f, set, reset } = fs;
  const cats = f.cat === "all" ? CATS : CATS.filter((c) => c.key === f.cat);
  const gs = cats.map((c) => buildCategory(c.key, f));
  const filters = (
    <FilterBar
      onClear={reset}
      items={[
        { value: f.range, onChange: set("range"), options: rangeOpts(true) },
        { value: f.country, onChange: set("country"), options: opts(Object.keys(COUNTRIES)) },
        { value: f.cat, onChange: set("cat"), options: [{ value: "all", label: "All categories" }, ...CATS.map((c) => ({ value: c.key, label: c.label }))] },
        { value: f.model, onChange: set("model"), options: opts(Object.keys(MODELS)) },
      ]}
    />
  );
  // retailer x category share table (a dash means outside the top 10 for that category)
  const names = [];
  gs.forEach((g) => g.rets.slice(0, 10).forEach((r) => names.indexOf(r.name) < 0 && names.push(r.name)));
  const shareRows = names.map((n) => {
    const row = { name: n };
    gs.forEach((g) => {
      const i = g.rets.findIndex((r) => r.name === n);
      row[g.key] = i >= 0 && i < 10 ? g.rets[i].share : null;
    });
    return row;
  });
  const best = (r) => (r.name === YOU ? 1e6 : Math.max(...gs.map((g) => r[g.key] || 0)));
  const sorted = shareRows.sort((a, b) => best(b) - best(a));
  return (
    <Z_Page title="Category Comparison" subtitle={f.cat === "all" ? "All three categories side by side" : cats[0].label + " · One category"} sectionLabel="AI Search Visibility" customFilters={filters}>
      <KpiRow items={gs.map((g) => ({ label: g.label + " · " + pct(g.you.share) + " of shopping links", value: "#" + g.rank + " of " + g.nret }))} />
      <DataTable
        title="Retailer Share By Category"
        subtitle="Share of shopping links. A dash means outside the top 10 for that category."
        rows={sorted}
        searchBy={(r) => r.name}
        searchPlaceholder="Search retailers..."
        columns={[
          { label: "Retailer", bold: true, value: (r) => r.name, cell: (r) => youLabel(r.name) },
          ...gs.map((g) => ({ label: g.label, align: "right", value: (r) => r[g.key] || 0, cell: (r) => (r[g.key] == null ? "-" : pct(r[g.key])) })),
        ]}
      />
      <DataTable
        title="Your Position By Category"
        subtitle="One row per category you are tracked in"
        rows={gs}
        columns={[
          { label: "Category", bold: true, value: (g) => g.label, cell: (g) => g.label },
          { label: "Status", value: (g) => g.rank, cell: (g) => <Badge label={g.rank === 1 ? "Leading" : "Gap"} /> },
          { label: "Your Rank", align: "right", value: (g) => g.rank, cell: (g) => "#" + g.rank },
          { label: "Your Share", align: "right", value: (g) => g.you.share, cell: (g) => pct(g.you.share) },
          { label: "Top Retailer", value: (g) => g.rets[0].name, cell: (g) => youLabel(g.rets[0].name) },
          { label: "Top Share", align: "right", value: (g) => g.rets[0].share, cell: (g) => pct(g.rets[0].share) },
          {
            label: "Gap to #1",
            align: "right",
            value: (g) => g.you.share - g.rets[0].share,
            cell: (g) => (g.rank === 1 ? "+" + (g.you.share - g.rets[1].share).toFixed(1) : (g.you.share - g.rets[0].share).toFixed(1)) + " pts",
          },
          { label: "Avg Price", align: "right", value: (g) => g.you.avg, cell: (g) => usd(g.you.avg) },
        ]}
      />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(" + gs.length + ", 1fr)", gap: 16, width: "100%" }}>
        {gs.map((g) => (
          <ChartCard key={g.key} title={g.label + " · Concentration"}>
            <HBars
              height={130}
              valueName="Share"
              data={[
                { name: "Top retailer", value: g.rets[0].share },
                { name: "Top 2 retailers", value: g.top2 },
                { name: "You", value: g.you.share, isYou: true },
              ]}
              colorFor={youColor}
            />
          </ChartCard>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(" + gs.length + ", 1fr)", gap: 16, width: "100%" }}>
        {gs.map((g) => (
          <ChartCard key={g.key} title={g.label + " · Brands AI Recommends"}>
            <HBars height={190} valueName="AI share" data={g.brands.slice(0, 5).map((b) => ({ name: b.name, value: b.share }))} colorFor={() => Z_Chart.tertiary} />
          </ChartCard>
        ))}
      </div>
      {f.cat === "all" ? (
        <Cols>
          <ChartCard title="Pet Supplies">
            <div style={{ fontFamily: "'Sarabun', sans-serif", color: "var(--text-default)" }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>No Shopping Data Yet</div>
              <div style={{ color: "var(--text-subdued)", fontSize: "var(--text-sm)" }}>
                Shopping tracking is not turned on for this category. Add shopping prompts to start collecting ChatGPT shopping links.
              </div>
            </div>
          </ChartCard>
          <ChartCard title="Furniture">
            <div style={{ fontFamily: "'Sarabun', sans-serif", color: "var(--text-default)" }}>
              <div style={{ fontWeight: 700, marginBottom: 6 }}>No Shopping Results In This Window</div>
              <div style={{ color: "var(--text-subdued)", fontSize: "var(--text-sm)" }}>
                Your prompts ran in the last 30 days, but ChatGPT did not return any shopping links. Try again after the next refresh.
              </div>
            </div>
          </ChartCard>
        </Cols>
      ) : null}
    </Z_Page>
  );
}

// ---------- V4: detailed ----------
function ReportV4() {
  const fs = useFilters({ range: "30", country: "United States", cat: "Childrens-Toys", model: "ChatGPT" });
  const g = buildCategory(fs.f.cat, fs.f);
  return (
    <Z_Page title="Retailer Intelligence" subtitle={g.label + " · Full detail for analysts"} sectionLabel="AI Search Visibility" customFilters={<CategoryFilters fs={fs} rolling />}>
      <RetailerKpis g={g} />
      <TrendCard g={g} f={fs.f} />
      <Cols>
        <RetailerBarsCard g={g} title="Retailer Share Of Links" subtitle={"Top 8 of " + g.nret + " retailers"} />
        <BrandBarsCard g={g} title="Brand Share Of AI Recommendations" />
      </Cols>
      <RetailerRankingTable g={g} />
      <BrandIndexTable g={g} />
      <BrandLinksTable g={g} />
      <GapsTable g={g} />
      <ProductsTable g={g} />
      <PromptsTable g={g} />
    </Z_Page>
  );
}

// ---------- Opportunities + publisher view (example publisher data) ----------
const PUB = {
  BJ: ["Backyard Journal", "backyardjournal.example", "910001", "Joined"],
  GGD: ["Garden & Grow Daily", "gardengrowdaily.example", "910002", "Joined"],
  PP: ["Plot & Pot", "plotandpot.example", "910003", "Joined"],
  DS: ["Deal Sprout", "dealsprout.example", "910004", "Joined"],
  SS: ["Seedling Savvy", "seedlingsavvy.example", "910005", "Joined"],
  GTW: ["Green Thumb Weekly", "greenthumbweekly.example", "920001", "Not Joined"],
  THGR: ["The Home Garden Review", "homegardenreview.example", "920002", "Not Joined"],
  TR: ["Trowel Report", "trowelreport.example", "920003", "Not Joined"],
  BD: ["Bloom Daily", "bloomdaily.example", "920004", "Not Joined"],
  PD: ["Pruner's Digest", "prunersdigest.example", "920005", "Not Joined"],
  YH: ["Yard & Hearth", "yardandhearth.example", "920006", "Not Joined"],
  SoS: ["Soil & Sprout", "soilandsprout.example", "920007", "Not Joined"],
};
const PUB_KEYS = Object.keys(PUB);
// mentions of each publisher per recommended product (top 8 gardening products)
const PUB_M = [
  { GTW: 310, BJ: 240, THGR: 205, GGD: 150, TR: 90 },
  { THGR: 120, PP: 85, BD: 70, YH: 40 },
  { GTW: 180, TR: 140, PD: 95, SS: 40 },
  { PD: 150, BJ: 130, GTW: 110, DS: 60 },
  { THGR: 160, PD: 90, SoS: 70, BJ: 55 },
  { GGD: 120, BD: 100, PP: 80, GTW: 45 },
  { THGR: 95, TR: 85, BJ: 70, DS: 50 },
  { GTW: 140, GGD: 90, YH: 60, PP: 55 },
];
const PUB_PROMPTS = ["Best gardening supplies", "What are some good gardening supplies?", "I need gardening supplies", "Which gardening supplies should I buy?", "Give me a list of gardening supplies"];
const PROMPT_SHARE = [0.31, 0.24, 0.18, 0.14, 0.13];
const PUB_ARTICLES = [
  ["GTW", 0, "best-garden-tool-sets"],
  ["BJ", 0, "tool-set-review-2026"],
  ["THGR", 1, "gloves-that-last"],
  ["GTW", 2, "ames-vs-fiskars"],
  ["PD", 3, "bypass-pruners-tested"],
  ["THGR", 4, "is-felco-worth-it"],
  ["GGD", 5, "indoor-herb-kits"],
  ["TR", 2, "garden-tools-under-20"],
];
// how a publisher's mentions split across the five prompts (adds up to 1 per publisher)
const PROMPT_SPLIT = (() => {
  const raw = PUB_PROMPTS.map((_, p) => PUB_KEYS.map((k) => PROMPT_SHARE[p] * (0.55 + 0.9 * hash01("pp" + p + k))));
  return raw.map((row, p) => row.map((v, ki) => v / raw.reduce((a, r) => a + r[ki], 0)));
})();

function usePublisherData(f) {
  return useMemo(() => {
    const g = buildCategory("Gardening-Supplies", { range: f.range, country: f.country, model: f.model });
    const scale = RANGES[f.range].f * COUNTRIES[f.country].f * MODELS[f.model].f;
    const pIdx = f.prompt === "all" ? -1 : PUB_PROMPTS.indexOf(f.prompt);
    const factor = (k) => scale * (pIdx < 0 ? 1 : PROMPT_SPLIT[pIdx][PUB_KEYS.indexOf(k)]);
    const keep = (k) =>
      (f.rel === "all" || PUB[k][3] === f.rel) && (f.pub === "all" || k === f.pub) && (f.domain === "all" || PUB[k][1] === f.domain);
    const prods = g.prods.slice(0, 8);
    const rows = [];
    prods.forEach((p, i) =>
      Object.keys(PUB_M[i]).forEach((k) => {
        if (keep(k)) rows.push({ product: p.name, top: p.top, toppct: p.toppct, you: p.you, k, mentions: Math.round(PUB_M[i][k] * factor(k)) });
      })
    );
    const tot = {};
    PUB_KEYS.forEach((k) => (tot[k] = 0));
    PUB_M.forEach((m, i) => Object.keys(m).forEach((k) => keep(k) && (tot[k] += m[k] * factor(k))));
    const baseTot = {};
    PUB_KEYS.forEach((k) => (baseTot[k] = PUB_M.reduce((a, m) => a + (m[k] || 0), 0)));
    const art = (k) => Math.max(1, Math.round((baseTot[k] / 17) * scale * (pIdx < 0 ? 1 : 0.6 + PROMPT_SPLIT[pIdx][PUB_KEYS.indexOf(k)])));
    const pubs = PUB_KEYS.filter((k) => keep(k) && tot[k] > 0)
      .map((k) => ({ k, name: PUB[k][0], domain: PUB[k][1], id: PUB[k][2], rel: PUB[k][3], mentions: Math.round(tot[k]), articles: art(k) }))
      .sort((a, b) => b.mentions - a.mentions);
    const sumRel = (r) => pubs.filter((p) => p.rel === r).reduce((a, p) => a + p.mentions, 0);
    const joinedM = sumRel("Joined");
    const notM = sumRel("Not Joined");
    const perProduct = prods.map((p, i) => {
      const j = Object.keys(PUB_M[i]).filter((k) => keep(k) && PUB[k][3] === "Joined").reduce((a, k) => a + PUB_M[i][k] * factor(k), 0);
      const n = Object.keys(PUB_M[i]).filter((k) => keep(k) && PUB[k][3] === "Not Joined").reduce((a, k) => a + PUB_M[i][k] * factor(k), 0);
      return { name: p.name, joined: Math.round(j), notJoined: Math.round(n) };
    });
    const articles = PUB_ARTICLES.filter((a) => keep(a[0])).map((a) => ({
      k: a[0],
      name: PUB[a[0]][0],
      article: PUB[a[0]][1] + "/" + a[2],
      product: prods[a[1]].name,
      rel: PUB[a[0]][3],
      mentions: Math.round((PUB_M[a[1]][a[0]] || 60) * factor(a[0])),
    }));
    const promptRows = PUB_PROMPTS.filter((p) => pIdx < 0 || PUB_PROMPTS[pIdx] === p).map((p) => {
      const pi = PUB_PROMPTS.indexOf(p);
      const best = PUB_KEYS.filter((k) => keep(k))
        .map((k) => ({ k, v: baseTotOf(k) * PROMPT_SPLIT[pi][PUB_KEYS.indexOf(k)] * scale }))
        .sort((a, b) => b.v - a.v)[0];
      return best ? { prompt: p, name: PUB[best.k][0], id: PUB[best.k][2], rel: PUB[best.k][3], mentions: Math.round(best.v) } : null;
    }).filter(Boolean);
    function baseTotOf(k) {
      return baseTot[k];
    }
    return { g, pubs, rows, joinedM, notM, perProduct, articles, promptRows };
  }, [f.range, f.country, f.model, f.rel, f.pub, f.prompt, f.domain]);
}

// Squarified treemap, laid out in a 1000 x 200 box and drawn with percentages.
function squarify(items, W, H) {
  const total = items.reduce((a, i) => a + i.value, 0) || 1;
  const nodes = items.map((i) => ({ ...i, area: (i.value / total) * W * H }));
  const out = [];
  let x = 0, y = 0, w = W, h = H;
  const worst = (row, side) => {
    const s = row.reduce((a, n) => a + n.area, 0);
    const mx = Math.max(...row.map((n) => n.area));
    const mn = Math.min(...row.map((n) => n.area));
    return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn));
  };
  let row = [];
  const flush = () => {
    const s = row.reduce((a, n) => a + n.area, 0);
    if (w >= h) {
      const rw = s / h;
      let cy = y;
      row.forEach((n) => { const nh = n.area / rw; out.push({ ...n, x, y: cy, w: rw, h: nh }); cy += nh; });
      x += rw; w -= rw;
    } else {
      const rh = s / w;
      let cx = x;
      row.forEach((n) => { const nw = n.area / rh; out.push({ ...n, x: cx, y, w: nw, h: rh }); cx += nw; });
      y += rh; h -= rh;
    }
    row = [];
  };
  nodes.forEach((n) => {
    const side = Math.min(w, h);
    if (row.length && worst(row.concat(n), side) > worst(row, side)) flush();
    row.push(n);
  });
  if (row.length) flush();
  return out;
}

function Treemap({ pubs }) {
  const [tip, setTip] = useState(null);
  const total = pubs.reduce((a, p) => a + p.articles, 0) || 1;
  const tiles = squarify(pubs.map((p) => ({ ...p, value: p.articles })), 1000, 200);
  return (
    <div style={{ position: "relative", width: "100%", height: 220 }} onMouseLeave={() => setTip(null)}>
      {tiles.map((t, i) => (
        <div
          key={t.k}
          onMouseMove={(e) => {
            const r = e.currentTarget.parentNode.getBoundingClientRect();
            setTip({ x: e.clientX - r.left, y: e.clientY - r.top, t });
          }}
          style={{
            position: "absolute",
            left: (t.x / 1000) * 100 + "%",
            top: (t.y / 200) * 100 + "%",
            width: (t.w / 1000) * 100 + "%",
            height: (t.h / 200) * 100 + "%",
            padding: 1,
            boxSizing: "border-box",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: 2,
              overflow: "hidden",
              padding: "6px 8px",
              boxSizing: "border-box",
              background: t.rel === "Joined" ? Z_Chart.primary : Z_Chart.secondary,
              opacity: tip && tip.t.k === t.k ? 1 : 0.55 + 0.45 * (1 - i / Math.max(1, tiles.length)),
              color: "var(--text-invert)",
              fontFamily: "'Sarabun', sans-serif",
              fontSize: 11,
              lineHeight: "14px",
              cursor: "default",
            }}
          >
            <div style={{ fontWeight: 600 }}>{t.name}</div>
            <div>{Math.round((t.articles / total) * 100)}%</div>
          </div>
        </div>
      ))}
      {tip ? (
        <div style={{ ...Z_Chart.tooltipStyle, position: "absolute", left: Math.min(tip.x + 12, 700), top: tip.y + 12, pointerEvents: "none", padding: "8px 12px", zIndex: 5 }}>
          <div style={{ ...Z_Chart.tooltipLabelStyle }}>{tip.t.name}</div>
          <div style={{ ...Z_Chart.tooltipItemStyle, fontSize: 12 }}>{tip.t.articles} articles · {fmt(tip.t.mentions)} mentions</div>
          <div style={{ ...Z_Chart.tooltipItemStyle, fontSize: 12 }}>{tip.t.rel}</div>
        </div>
      ) : null}
    </div>
  );
}

function Carousel({ pubs }) {
  const [start, setStart] = useState(0);
  const per = 4;
  const maxStart = Math.max(0, pubs.length - per);
  const s = Math.min(start, maxStart);
  const shown = pubs.slice(s, s + per);
  return (
    <div style={{ ...Z_Card, padding: 20, display: "flex", alignItems: "center", gap: 12, height: "100%" }}>
      <Pager disabled={s === 0} onClick={() => setStart(Math.max(0, s - 1))}>‹</Pager>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "repeat(" + per + ", 1fr)", gap: 16 }}>
        {shown.map((p) => (
          <div key={p.k} style={{ display: "flex", flexDirection: "column", gap: 8, fontFamily: "'Sarabun', sans-serif", color: "var(--text-default)" }}>
            <div
              style={{
                height: 84,
                borderRadius: "var(--radius)",
                background: p.rel === "Joined" ? Z_Chart.primary : Z_Chart.secondary,
                color: "var(--text-invert)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {p.name[0]}
            </div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{p.name}</div>
            <div><Badge label={p.rel} /></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-subdued)" }}>
              <span>Articles</span><span style={{ color: "var(--text-default)" }}>{p.articles}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--text-subdued)" }}>
              <span>Mentions</span><span style={{ color: "var(--text-default)" }}>{fmt(p.mentions)}</span>
            </div>
          </div>
        ))}
        {shown.length === 0 ? <div style={{ color: "var(--text-subdued)", fontSize: 13 }}>No publishers match these filters.</div> : null}
      </div>
      <Pager disabled={s >= maxStart} onClick={() => setStart(Math.min(maxStart, s + 1))}>›</Pager>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 style={{ fontFamily: "'Sarabun', sans-serif", fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--text-default)", margin: "8px 0 0" }}>{children}</h2>
  );
}

function ReportPublisher() {
  const init = { range: "30", country: "United States", model: "ChatGPT", rel: "all", prompt: "all", pub: "all", domain: "all" };
  const { f, set, reset } = useFilters(init);
  const d = usePublisherData(f);
  const joined = d.pubs.filter((p) => p.rel === "Joined");
  const notJoined = d.pubs.filter((p) => p.rel === "Not Joined");
  const allM = d.joinedM + d.notM;
  const share = (v) => (allM ? ((v / allM) * 100).toFixed(1) : "0.0") + "%";
  const relFilter = { value: f.rel, onChange: set("rel"), options: [{ value: "all", label: "Relationship · All" }, { value: "Joined", label: "Relationship · Joined" }, { value: "Not Joined", label: "Relationship · Not Joined" }] };
  const filters = (
    <FilterBar
      onClear={reset}
      items={[
        { value: f.range, onChange: set("range"), options: rangeOpts(true) },
        { value: f.country, onChange: set("country"), options: opts(Object.keys(COUNTRIES)) },
        { value: "Gardening-Supplies", onChange: () => {}, options: [{ value: "Gardening-Supplies", label: "Gardening Supplies" }] },
        { value: f.model, onChange: set("model"), options: opts(Object.keys(MODELS)) },
        relFilter,
        { value: f.prompt, onChange: set("prompt"), options: [{ value: "all", label: "Prompt · All" }, ...PUB_PROMPTS.map((p) => ({ value: p, label: p }))] },
        { value: f.pub, onChange: set("pub"), options: [{ value: "all", label: "Publisher Name (ID) · All" }, ...PUB_KEYS.map((k) => ({ value: k, label: PUB[k][0] + " (" + PUB[k][2] + ")" }))] },
        { value: f.domain, onChange: set("domain"), options: [{ value: "all", label: "Domain · All" }, ...PUB_KEYS.map((k) => ({ value: PUB[k][1], label: PUB[k][1] }))] },
      ]}
    />
  );
  const relCell = (r) => <Badge label={r.rel} />;
  const donut = [
    { name: "Joined partners", value: d.joinedM },
    { name: "Not joined", value: d.notM },
  ];
  return (
    <Z_Page
      title="AI Source Opportunities"
      subtitle="Gardening Supplies · Which publishers cite these products, and whether they have joined. Example data: publisher names, article counts and Joined / Not Joined status are fictional."
      sectionLabel="AI Search Visibility"
      customFilters={filters}
    >
      <Cols template="280px 1fr" gap={12}>
        <Stack gap={12}>
          <Z_Kpi label="Partnership Opportunities · cited publishers not joined to your program" value={String(notJoined.length)} accentColor={Z_Chart.series[1]} />
          <Z_Kpi label="Joined Partners · cited publishers joined to your program" value={String(joined.length)} accentColor={Z_Chart.series[0]} />
        </Stack>
        <Carousel pubs={d.pubs} />
      </Cols>

      <SectionTitle>Publisher Mentions</SectionTitle>
      <KpiRow
        items={[
          { label: "Total Publisher Mentions · latest report date", value: fmt(allM) },
          { label: "Joined Partner Mentions · " + share(d.joinedM) + " of mentions", value: fmt(d.joinedM) },
          { label: "Not Joined Mentions · " + share(d.notM) + " of mentions, the opportunity", value: fmt(d.notM) },
          { label: "Walmart Share Of Cited Links · all gardening links", value: pct(d.g.you.share) },
        ]}
      />
      <Cols>
        <ChartCard title="Mentions By Relationship" subtitle="Share of publisher mentions, latest report date">
          <div style={{ position: "relative", width: "100%", height: 260 }}>
            <Z_RC width="100%" height={260}>
              <Z_PieChart>
                <Z_Tooltip contentStyle={Z_Chart.tooltipStyle} labelStyle={Z_Chart.tooltipLabelStyle} itemStyle={Z_Chart.tooltipItemStyle} formatter={(v, n) => [fmt(v) + " (" + share(v) + ")", n]} />
                <Z_Pie data={donut} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="90%" paddingAngle={2} stroke="none" isAnimationActive={false}>
                  <Z_Cell fill={Z_Chart.primary} />
                  <Z_Cell fill={Z_Chart.secondary} />
                </Z_Pie>
              </Z_PieChart>
            </Z_RC>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none", fontFamily: "'Sarabun', sans-serif" }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: "var(--text-default)" }}>{fmt(allM)}</div>
              <div style={{ fontSize: 12, color: "var(--text-subdued)" }}>Mentions</div>
            </div>
          </div>
          <Legend items={[{ label: "Joined partners · " + fmt(d.joinedM), color: Z_Chart.primary }, { label: "Not joined · " + fmt(d.notM), color: Z_Chart.secondary }]} />
        </ChartCard>
        <ChartCard title="Publisher Mentions By Product" subtitle="Mentions for the top 8 products, latest report date">
          <Z_RC width="100%" height={290}>
            <Z_BarChart data={d.perProduct} layout="vertical" margin={{ top: 0, right: 20, left: 4, bottom: 0 }}>
              <Z_Grid strokeDasharray={Z_Chart.gridDash} stroke={Z_Chart.gridStroke} horizontal={false} />
              <Z_XAxis type="number" tick={Z_Chart.axisTick} axisLine={false} tickLine={false} />
              <Z_YAxis type="category" dataKey="name" width={170} tick={Z_Chart.axisTick} axisLine={false} tickLine={false} />
              <Z_Tooltip {...tooltipProps()} formatter={(v, n) => [fmt(v), n]} />
              <Z_Bar dataKey="joined" name="Joined" stackId="m" fill={Z_Chart.primary} barSize={12} isAnimationActive={false} />
              <Z_Bar dataKey="notJoined" name="Not joined" stackId="m" fill={Z_Chart.secondary} radius={[0, 4, 4, 0]} barSize={12} isAnimationActive={false} />
            </Z_BarChart>
          </Z_RC>
          <Legend items={[{ label: "Joined", color: Z_Chart.primary }, { label: "Not joined", color: Z_Chart.secondary }]} />
        </ChartCard>
      </Cols>

      <SectionTitle>Partnership Opportunities</SectionTitle>
      <ChartCard title="Top Publishers By Articles" subtitle="Latest report date. Colour shows relationship. Hover a tile for the exact numbers.">
        <div style={{ marginBottom: 10 }}>
          <Legend items={[{ label: "Joined", color: Z_Chart.primary }, { label: "Not joined", color: Z_Chart.secondary }]} />
        </div>
        <Treemap pubs={d.pubs} />
      </ChartCard>

      <DataTable
        title="Products And The Publishers Promoting Them"
        subtitle="Each product ChatGPT recommends, the retailer link it cites, and the publishers covering it. Latest report date."
        rows={d.rows}
        searchBy={(r) => r.product + " " + PUB[r.k][0]}
        searchPlaceholder="Search products or publishers..."
        defaultSort={{ col: 5, dir: "desc" }}
        columns={[
          { label: "Product", bold: true, value: (r) => r.product, cell: (r) => r.product },
          { label: "Cited Retailer Link", value: (r) => r.top, cell: (r) => r.top + " " + r.toppct + "%" },
          { label: "Walmart Link Share", align: "right", value: (r) => r.you, cell: (r) => r.you + "%" },
          { label: "Publisher", value: (r) => PUB[r.k][0], cell: (r) => <Link>{PUB[r.k][0]}</Link> },
          { label: "Relationship", value: (r) => PUB[r.k][3], cell: (r) => <Badge label={PUB[r.k][3]} /> },
          { label: "Mentions", align: "right", value: (r) => r.mentions, cell: (r) => fmt(r.mentions) },
        ]}
      />
      <DataTable
        title="Publisher Mentions By Publisher"
        subtitle="Every publisher cited for these products. Latest report date."
        rows={d.pubs}
        searchBy={(p) => p.name + " " + p.domain + " " + p.id}
        searchPlaceholder="Search publishers..."
        defaultSort={{ col: 5, dir: "desc" }}
        columns={[
          { label: "Publisher Name", value: (p) => p.name, cell: (p) => <Link>{p.name}</Link> },
          { label: "Publisher ID", value: (p) => p.id, cell: (p) => <Link>{p.id}</Link> },
          { label: "Domain", value: (p) => p.domain, cell: (p) => p.domain },
          { label: "Relationship", value: (p) => p.rel, cell: relCell },
          { label: "Articles", align: "right", value: (p) => p.articles, cell: (p) => fmt(p.articles) },
          { label: "Mentions", align: "right", value: (p) => p.mentions, cell: (p) => fmt(p.mentions) },
        ]}
      />
      <DataTable
        title="Publisher Mentions By Prompt"
        subtitle="The category questions tested and the top publisher each generated. Latest report date."
        rows={d.promptRows}
        columns={[
          { label: "Prompt", bold: true, value: (p) => p.prompt, cell: (p) => p.prompt },
          { label: "Publisher Name", value: (p) => p.name, cell: (p) => <Link>{p.name}</Link> },
          { label: "Publisher ID", value: (p) => p.id, cell: (p) => <Link>{p.id}</Link> },
          { label: "Relationship", value: (p) => p.rel, cell: relCell },
          { label: "Publisher Mentions", align: "right", value: (p) => p.mentions, cell: (p) => fmt(p.mentions) },
        ]}
      />
      <DataTable
        title="Publisher Mentions By Article"
        subtitle="Articles that cover the recommended products. Latest report date."
        rows={d.articles}
        searchBy={(a) => a.name + " " + a.article + " " + a.product}
        searchPlaceholder="Search articles..."
        defaultSort={{ col: 4, dir: "desc" }}
        columns={[
          { label: "Publisher Name", value: (a) => a.name, cell: (a) => <Link>{a.name}</Link> },
          { label: "Article", value: (a) => a.article, cell: (a) => a.article },
          { label: "Product Covered", value: (a) => a.product, cell: (a) => a.product },
          { label: "Relationship", value: (a) => a.rel, cell: relCell },
          { label: "Mentions", align: "right", value: (a) => a.mentions, cell: (a) => fmt(a.mentions) },
        ]}
      />
    </Z_Page>
  );
}

// ---------- registry used by the router ----------
const __insReports = {
  "retailer-intelligence-full": ReportV1,
  "retailer-intelligence": ReportV4,
  "retailer-opportunities": ReportV2,
  "ai-source-opportunities": ReportPublisher,
  // earlier slugs, so old links still open the right report
  "category-comparison": ReportV3,
  "brand-index": ReportV4,
  "retailer-intelligence-v1": ReportV1,
  "retailer-intelligence-v2": ReportV2,
  "retailer-intelligence-v3": ReportV3,
  "retailer-intelligence-v4": ReportV4,
  "opportunities-publisher-view": ReportPublisher,
};
const __insNav = [
  {
    label: "AI Search Visibility",
    defaultExpanded: true,
    secondary: [
      { navKey: "ins-retailer-intelligence-full", label: "Retailer Intelligence - Full", path: "/insights/ai-search-visibility/retailer-intelligence-full" },
      { navKey: "ins-retailer-intelligence", label: "Retailer Intelligence", path: "/insights/ai-search-visibility/retailer-intelligence" },
      { navKey: "ins-retailer-opportunities", label: "Retailer Opportunities", path: "/insights/ai-search-visibility/retailer-opportunities" },
      { navKey: "ins-ai-source-opportunities", label: "AI Source Opportunities", path: "/insights/ai-search-visibility/ai-source-opportunities" },
    ],
  },
];
function __InsPage() {
  const slug = Z_useLocation().pathname.split("/").filter(Boolean).pop();
  const Report = __insReports[slug] || ReportV1;
  return <Report key={slug} />;
}
