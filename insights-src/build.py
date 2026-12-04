#!/usr/bin/env python3
"""
Compile insights.jsx and inject it into the compiled app bundle (site/assets/index-*.js).

Usage: python3 insights-src/build.py

The bundle is minified, so the platform's own components are referenced by their minified names.
insights.jsx refers to them as Z_<Name>; the map below swaps them in. Re-running replaces the previous
injection (it lives between the INS-START and INS-END markers).
"""
import glob, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "insights-src")
BUNDLE = glob.glob(os.path.join(ROOT, "site/assets/index-*.js"))[0]

# Z_<Name> -> minified identifier in the bundle
TOKENS = {
    "React": "_",
    "useLocation": "Fs",
    "Page": "Sr",          # standard report page: title, breadcrumbs, filter slot
    "Select": "Fi",        # filter select
    "SelectStyle": "hAe",  # filter chip style
    "Chevron": "vAe",      # filter chip chevron
    "Search": "t0",        # search input
    "Kpi": "U1",           # stat card
    "ChartCard": "io",     # chart card
    "TableCard": "Wo",     # table card
    "Th": "at",
    "Td": "tt",
    "Chart": "de",         # shared chart styling (tooltip, axis, series colours)
    "Card": "a0",          # card surface style
    "TitleStyle": "Pn",    # widget title text style
    "WidgetMenu": "F1",    # widget "Ask Impact" menu
    "RC": "Na",            # Recharts: ResponsiveContainer
    "BarChart": "qs",
    "LineChart": "qu",
    "PieChart": "vq",
    "Bar": "kt",
    "Line": "Rr",
    "Pie": "Zo",
    "Cell": "fr",
    "XAxis": "Pa",
    "YAxis": "Aa",
    "Grid": "st",
    "Tooltip": "ba",
    "Legend": "Ls",
    "LabelList": "lo",
}


def main():
    esbuild = [os.environ.get("ESBUILD", "npx --yes esbuild")] if " " not in os.environ.get("ESBUILD", "npx --yes esbuild") else os.environ.get("ESBUILD", "npx --yes esbuild").split()
    out = subprocess.run(
        esbuild
        + [
            os.path.join(SRC, "insights.jsx"),
            "--jsx=transform",
            "--jsx-factory=__ih",
            "--jsx-fragment=__iFrag",
            "--target=es2020",
            "--charset=utf8",
        ],
        capture_output=True,
        text=True,
        cwd=ROOT,
    )
    if out.returncode != 0:
        print(out.stderr)
        sys.exit(1)
    code = out.stdout

    data = json.dumps(json.load(open(os.path.join(SRC, "data.json"))), separators=(",", ":"))
    code = code.replace("__DATA__", data)

    unknown = set()

    def swap(m):
        name = m.group(1)
        if name not in TOKENS:
            unknown.add(name)
            return m.group(0)
        return TOKENS[name]

    code = re.sub(r"\bZ_(\w+)\b", swap, code)
    if unknown:
        print("Unknown tokens:", sorted(unknown))
        sys.exit(1)

    block = (
        "/*INS-START*/const{__insNav,__InsPage}=(()=>{"
        + code
        + "\nreturn{__insNav,__InsPage};})();/*INS-END*/"
    )

    s = open(BUNDLE, encoding="utf8").read()
    # rail item and redirects point at the first report in the Insights nav
    s = re.sub(
        r'(to:")/insights/ai-search-visibility/retailer-intelligence(?:-v1)?"',
        r'\1/insights/ai-search-visibility/retailer-intelligence-full"',
        s,
    )
    if "/*INS-START*/" in s:
        a = s.index("/*INS-START*/")
        b = s.index("/*INS-END*/") + len("/*INS-END*/")
    else:
        # first run: replace the earlier hand-written block that sits right before Cme
        a = s.index("const __insNav=[")
        b = s.index("function Cme(e)")
    s = s[:a] + block + s[b:]
    open(BUNDLE, "w", encoding="utf8").write(s)
    print("injected", len(block), "bytes into", os.path.basename(BUNDLE))


if __name__ == "__main__":
    main()
