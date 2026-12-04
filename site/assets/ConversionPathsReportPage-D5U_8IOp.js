import{am as e,as as x,v as f,E as h,az as b,y as g,K as n,T as o,x as v}from"./index-CvO_v4F_.js";import{S as d}from"./gapMeasurements.v2-C6Ff9_Ni.js";import{P as j,g as y}from"./OptimizeReportPage-DV1EHY3L.js";function N(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":!0,children:e.jsx("path",{d:"M4 3l16 11-7 1.5 5 8-3 1.5-5-8.5-6 4V3z"})})}function S(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"white",strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:e.jsx("polyline",{points:"20 6 9 17 4 12"})})}function w(){return e.jsx("svg",{viewBox:"0 0 24 24",width:"16",height:"16",fill:"currentColor","aria-hidden":!0,children:e.jsx("path",{d:"M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"})})}function k({node:t}){if(t.isSale)return e.jsxs("div",{className:"path-tl-node",style:{color:"#10B981"},title:t.tooltip,children:[e.jsx("div",{className:"path-tl-label-wrap",children:e.jsx("span",{className:"path-tl-sale-badge",children:"SALE"})}),e.jsx("div",{className:"path-tl-stem up",style:{color:"#64748B"}}),e.jsx("div",{className:"path-tl-circle success",children:e.jsx(S,{})}),e.jsx("div",{className:"path-tl-time",style:{color:"#64748B"},children:"Conversion"}),e.jsx("div",{className:"path-tl-desc",style:{color:"#64748B"},children:t.desc})]});if(t.isCitation){const a=t.strength??0,l=t.hideStrength?t.isWinner?`${t.name} (Winner)`:t.name:t.isWinner?`${t.name} (Winner - ${a}%)`:`${t.name} (${a}%)`,r=t.isWinner?{background:"linear-gradient(135deg, #EC4899, #F59E0B)",border:"1px solid #F59E0B",boxShadow:"0 0 10px rgba(245, 158, 11, 0.4)",fontWeight:700}:{background:"linear-gradient(135deg, #A855F7, #EC4899)",border:"1px solid rgba(255,255,255,0.2)"},i=t.isWinner?{background:"linear-gradient(135deg, #EC4899, #F59E0B)",boxShadow:"0 0 12px rgba(245, 158, 11, 0.6)"}:{};return e.jsxs("div",{className:"path-tl-node",style:{color:t.color},title:t.tooltip,children:[e.jsx("div",{className:"path-tl-label-wrap",style:{bottom:68+a},children:e.jsx("span",{className:"path-tl-label-badge",style:r,children:l})}),e.jsx("div",{className:"path-tl-citation-stem",style:{height:a,background:`linear-gradient(to top, var(--border, #E2E8F0), ${t.color})`}}),e.jsx("div",{className:"path-tl-stem up",style:{bottom:36+a}}),e.jsx("div",{className:"path-tl-circle citation",style:{transform:`translateY(-${a}px)`,zIndex:3,...i},children:e.jsx(w,{})}),e.jsx("div",{className:"path-tl-stem down",style:{height:18}}),e.jsx("div",{className:"path-tl-time",children:t.time}),e.jsx("div",{className:"path-tl-desc",children:t.desc})]})}return e.jsxs("div",{className:"path-tl-node",style:{color:t.color},title:t.tooltip,children:[e.jsx("div",{className:"path-tl-label-wrap",children:t.isBadge?e.jsx("span",{className:"path-tl-label-badge",style:{background:t.color},children:t.name}):e.jsx("span",{className:"path-tl-label",children:t.name})}),e.jsx("div",{className:"path-tl-stem up"}),e.jsx("div",{className:"path-tl-circle",style:{background:t.color},children:e.jsx(N,{})}),e.jsx("div",{className:"path-tl-stem down"}),e.jsx("div",{className:"path-tl-time",children:t.time}),e.jsx("div",{className:"path-tl-desc",children:t.desc})]})}function E({nodes:t,tall:a=!1}){return e.jsxs("div",{className:`path-tl-viz${a?" tall":""}`,children:[e.jsx("style",{children:z}),e.jsx("div",{className:"path-tl-line"}),t.map((l,r)=>e.jsx(k,{node:l},`${l.name}-${l.time}-${r}`))]})}const z=`
.path-tl-viz {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  padding: 80px 20px 60px;
  margin-top: 10px;
  margin-bottom: 10px;
  min-height: 180px;
  overflow-x: auto;
}
.path-tl-viz.tall {
  min-height: 280px;
  padding: 120px 20px 60px;
}
.path-tl-line {
  position: absolute;
  left: 60px;
  right: 60px;
  top: 50%;
  transform: translateY(-50%);
  height: 2px;
  background: var(--border, #E2E8F0);
  z-index: 1;
}
.path-tl-node {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 2;
  flex: 1;
  min-width: 100px;
}
.path-tl-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  cursor: default;
  position: relative;
}
.path-tl-circle.success {
  background: #10B981 !important;
  box-shadow: 0 2px 4px rgba(16, 185, 129, 0.3);
}
.path-tl-circle.citation {
  background: linear-gradient(135deg, #A855F7, #EC4899) !important;
  box-shadow: 0 0 10px rgba(168, 85, 247, 0.4);
  border: 2px solid var(--card, #fff);
}
.path-tl-stem {
  position: absolute;
  width: 1px;
  background-color: currentColor;
  opacity: 0.45;
}
.path-tl-stem.up {
  bottom: 36px;
  height: 28px;
}
.path-tl-stem.down {
  top: 36px;
  height: 18px;
}
.path-tl-citation-stem {
  position: absolute;
  bottom: 18px;
  width: 2px;
  opacity: 0.5;
  z-index: 1;
}
.path-tl-label-wrap {
  position: absolute;
  bottom: 68px;
  text-align: center;
  white-space: nowrap;
}
.path-tl-label {
  font-family: Sarabun, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: inherit;
}
.path-tl-label-badge {
  color: white;
  padding: 3px 9px;
  border-radius: 999px;
  font-family: Sarabun, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  display: inline-block;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.path-tl-time {
  position: absolute;
  top: 46px;
  font-family: Sarabun, sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: inherit;
}
.path-tl-desc {
  position: absolute;
  top: 62px;
  font-family: Sarabun, sans-serif;
  font-size: 10px;
  font-weight: 500;
  color: var(--muted-foreground, #64748B);
  white-space: nowrap;
  text-align: center;
}
.path-tl-sale-badge {
  border: 1px solid var(--border, #E2E8F0);
  background: var(--card, #fff);
  color: var(--foreground, #121212);
  padding: 3px 10px;
  font-family: Sarabun, sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  display: inline-block;
  border-radius: 2px;
}
`;function C({label:t,tone:a}){const l={good:{background:"var(--success-bg)",color:"var(--success-default)"},ai:{background:"#DBEAFE",color:"#1E40AF"},neu:{background:"#E2E8F0",color:"#475569"},winner:{background:"linear-gradient(135deg, #EC4899, #F59E0B)",color:"#fff"},tvr:{background:"linear-gradient(135deg, #EC4899, #F59E0B)",color:"#fff"}};return e.jsx("span",{className:"inline-flex items-center px-[8px] h-[22px] font-['Sarabun',sans-serif] whitespace-nowrap",style:{borderRadius:"var(--radius-button)",fontSize:"var(--text-sm)",fontWeight:600,...l[a]},children:t})}function T({chips:t}){return e.jsxs("span",{className:"inline-flex flex-wrap items-center gap-[4px]",children:[t.map((a,l)=>e.jsxs("span",{className:"inline-flex items-center gap-[4px]",children:[e.jsx("span",{className:"inline-flex items-center font-['Sarabun',sans-serif] whitespace-nowrap",style:{background:a.bg,color:a.color,fontSize:12,fontWeight:a.bold?700:600,padding:"2px 8px",borderRadius:999,border:a.dashed?"1px dashed #A855F7":void 0},children:a.label}),l<t.length-1&&e.jsx("span",{className:"text-muted-foreground",style:{fontSize:12},children:"→"})]},`${a.label}-${l}`)),e.jsx("span",{className:"text-muted-foreground mx-[2px]",style:{fontSize:12},children:"→"}),e.jsx("span",{className:"inline-flex items-center font-['Sarabun',sans-serif]",style:{border:"1px solid var(--border)",background:"var(--muted)",color:"var(--muted-foreground)",fontSize:11,fontWeight:700,padding:"2px 8px",borderRadius:2,letterSpacing:"0.04em"},children:"SALE"})]})}function P({tabs:t,activeKey:a,onSelect:l}){return e.jsx("div",{className:"flex gap-[4px] p-[4px] shrink-0",style:{background:"var(--secondary)",borderRadius:999},children:t.map(r=>{const i=r.key===a;return e.jsx("button",{type:"button",onClick:()=>l(r.key),className:"font-['Sarabun',sans-serif] cursor-pointer border-0",style:{padding:"6px 12px",borderRadius:999,fontSize:12,fontWeight:600,color:i?"var(--foreground)":"var(--muted-foreground)",background:i?"var(--card)":"transparent",boxShadow:i?"0 1px 3px rgba(0,0,0,.08)":void 0},children:r.label},r.key)})})}function F({slug:t}){const a=y(t),[l,r]=x.useState("Jan 2026"),[i,p]=x.useState((a==null?void 0:a.defaultPathKey)??"");if(x.useEffect(()=>{a&&p(a.defaultPathKey)},[a]),!a)return null;const u=j[i]??[];return e.jsxs(f,{title:a.title,subtitle:a.subtitle,breadcrumbs:[{label:"Optimize",to:"/optimize/measurements/total-value-score"},{label:"Conversion"},{label:a.navLabel}],actions:e.jsx(v,{value:l,onChange:r,options:[{value:"Jan 2026",label:"Jan 2026"},{value:"Dec 2025",label:"Dec 2025"},{value:"Last 90 days",label:"Last 90 days"}]}),children:[e.jsx("div",{className:"grid grid-cols-4 gap-[12px] w-full",children:a.stats.map((s,c)=>{const m=s.value.length>18;return e.jsxs("div",{className:"flex flex-col gap-[6px] min-w-0",children:[e.jsxs(h,{title:s.label,className:"p-[16px] flex-1 relative overflow-hidden",children:[e.jsx("span",{className:"absolute left-0 top-0 bottom-0 w-[3px]",style:{background:d[c%d.length]}}),e.jsx("p",{className:"font-['Sarabun',sans-serif] text-muted-foreground mb-[8px]",style:{fontSize:"var(--text-sm)"},children:s.label}),e.jsxs("p",{className:"font-['Sarabun',sans-serif]",style:{fontSize:m?16:"var(--text-3xl)",fontWeight:700,lineHeight:1.25,color:d[c%d.length]},children:[s.value,s.unit?e.jsx("span",{className:"font-['Sarabun',sans-serif] text-muted-foreground ml-[6px]",style:{fontSize:"var(--text-sm)",fontWeight:500},children:s.unit}):null]})]}),e.jsx("span",{className:"font-['Sarabun',sans-serif] px-[4px]",style:{fontSize:"var(--text-sm)",fontWeight:500,color:s.deltaUp?"var(--success-default)":"var(--error-default, #991B1B)"},children:s.delta})]},s.label)})}),e.jsxs(h,{title:a.timelineTitle,className:"w-full p-[20px]",children:[e.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-[12px] mb-[8px]",children:[e.jsxs("div",{className:"min-w-0",children:[e.jsx("p",{className:"text-foreground mb-[4px]",style:b,children:a.timelineTitle}),e.jsx("p",{className:"font-['Sarabun',sans-serif] text-muted-foreground",style:{fontSize:"var(--text-sm)",lineHeight:1.4},children:a.timelineSubtitle})]}),e.jsx(P,{tabs:a.tabs,activeKey:i,onSelect:p})]}),e.jsx(E,{nodes:u,tall:a.tallTimeline})]}),e.jsxs(g,{title:"Top Observed Conversion Paths",children:[e.jsx("p",{className:"font-['Sarabun',sans-serif] text-muted-foreground mb-[12px]",style:{fontSize:"var(--text-sm)",lineHeight:1.4},children:a.tableSubtitle}),e.jsxs("table",{className:"w-full border-collapse",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx(n,{children:"Conversion Path Sequence"}),e.jsx(n,{children:"Conversions"}),e.jsx(n,{children:"Revenue"}),e.jsx(n,{children:"Attributed ROAS"}),e.jsx(n,{children:"Primary Driver"})]})}),e.jsx("tbody",{children:a.rows.map(s=>{const c=s.pathKey===i;return e.jsxs("tr",{onClick:()=>p(s.pathKey),className:"cursor-pointer",style:{background:c?"var(--sidebar-accent)":void 0},children:[e.jsx(o,{children:e.jsx(T,{chips:s.chips})}),e.jsx(o,{children:e.jsx("span",{style:{fontWeight:600},children:s.conversions})}),e.jsx(o,{children:e.jsx("span",{style:{fontWeight:600},children:s.revenue})}),e.jsx(o,{children:s.roas}),e.jsx(o,{children:e.jsx(C,{label:s.driver,tone:s.driverTone})})]},s.pathKey)})})]})]})]})}export{F as ConversionPathsReportPage};
