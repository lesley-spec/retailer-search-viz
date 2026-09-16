import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import svgPaths from "./svg-6rh65iufiq";

// Sample data for the chart
const chartData = [
  { date: "Sep 01", clicks: 8500, actions: 4200, earnings: 3800 },
  { date: "Sep 15", clicks: 7200, actions: 3800, earnings: 3200 },
  { date: "Oct 01", clicks: 9100, actions: 4800, earnings: 4100 },
  { date: "Oct 15", clicks: 8800, actions: 4500, earnings: 3900 },
  { date: "Nov 01", clicks: 7500, actions: 4000, earnings: 3500 },
  { date: "Nov 15", clicks: 8200, actions: 4300, earnings: 3700 },
  { date: "Dec 01", clicks: 9500, actions: 5100, earnings: 4400 },
  { date: "Dec 15", clicks: 9200, actions: 4900, earnings: 4200 },
  { date: "Jan 01", clicks: 8000, actions: 4200, earnings: 3600 },
  { date: "Jan 15", clicks: 8600, actions: 4500, earnings: 3900 },
  { date: "Feb 01", clicks: 9300, actions: 5000, earnings: 4300 },
  { date: "Feb 28", clicks: 9000, actions: 4800, earnings: 4100 },
];

// Chart configuration
const CHART_CONFIG = {
  clicks: { color: "#1D66DE", hoverColor: "#3D86FF", label: "Clicks" },
  actions: { color: "#D73184", hoverColor: "#E951A0", label: "Actions" },
  earnings: { color: "#ECB41A", hoverColor: "#FFC933", label: "Action Earnings" },
};

// Helper function to generate SVG path from data points
const generatePath = (points: { x: number; y: number }[]): string => {
  if (points.length === 0) return "";
  
  let path = `M ${points[0].x} ${points[0].y}`;
  
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx1 = prev.x + (curr.x - prev.x) / 3;
    const cpx2 = prev.x + (2 * (curr.x - prev.x)) / 3;
    path += ` C ${cpx1} ${prev.y}, ${cpx2} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  
  return path;
};

// Helper function to calculate data points positions
const calculatePoints = (
  data: number[],
  width: number,
  height: number,
  maxValue: number
): { x: number; y: number }[] => {
  return data.map((value, index) => ({
    x: (index / (data.length - 1)) * width,
    y: height - (value / maxValue) * height,
  }));
};

function Title() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0 w-full" data-name="Title">
      <p className="capitalize flex-[1_0_0] font-['Sarabun:Bold',sans-serif] leading-[normal] min-h-px min-w-px not-italic relative text-[var(--text-default)] text-[16px]">Trend</p>
    </div>
  );
}

function DotContainer({ active }: { active: boolean }) {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <motion.circle 
            cx="3" 
            cy="7.5" 
            fill={active ? CHART_CONFIG.clicks.color : "#ccc"} 
            id="Color" 
            r="3"
            animate={{ scale: active ? 1 : 0.8 }}
            transition={{ duration: 0.3 }}
          />
        </g>
      </svg>
    </div>
  );
}

function Label({ active }: { active: boolean }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className={`font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap transition-colors ${active ? 'text-[var(--text-default)]' : 'text-[var(--text-disabled)]'}`}>Clicks</p>
    </div>
  );
}

function DotContainer1({ active }: { active: boolean }) {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <motion.circle 
            cx="3" 
            cy="7.5" 
            fill={active ? CHART_CONFIG.actions.color : "#ccc"} 
            id="Color" 
            r="3"
            animate={{ scale: active ? 1 : 0.8 }}
            transition={{ duration: 0.3 }}
          />
        </g>
      </svg>
    </div>
  );
}

function Label1({ active }: { active: boolean }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className={`font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap transition-colors ${active ? 'text-[var(--text-default)]' : 'text-[var(--text-disabled)]'}`}>Actions</p>
    </div>
  );
}

function DotContainer2({ active }: { active: boolean }) {
  return (
    <div className="h-[15px] relative shrink-0 w-[6px]" data-name="Dot Container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6 15">
        <g id="Dot Container">
          <motion.circle 
            cx="3" 
            cy="7.5" 
            fill={active ? CHART_CONFIG.earnings.color : "#ccc"} 
            id="Color" 
            r="3"
            animate={{ scale: active ? 1 : 0.8 }}
            transition={{ duration: 0.3 }}
          />
        </g>
      </svg>
    </div>
  );
}

function Label2({ active }: { active: boolean }) {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Label">
      <p className={`font-['Sarabun:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap transition-colors ${active ? 'text-[var(--text-default)]' : 'text-[var(--text-disabled)]'}`}>Action Earnings</p>
    </div>
  );
}

interface ChartProps {
  visibleLines: {
    clicks: boolean;
    actions: boolean;
    earnings: boolean;
  };
  onHover: (dataIndex: number | null, x: number | null, y: number | null) => void;
}

function Chart({ visibleLines, onHover }: ChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [hoveredLine, setHoveredLine] = useState<string | null>(null);
  
  // Calculate max value for scaling
  const maxValue = Math.max(
    ...chartData.map(d => Math.max(d.clicks, d.actions, d.earnings))
  );
  
  // Chart dimensions
  const CHART_WIDTH = 572;
  const CHART_HEIGHT = 220;
  
  // Calculate points for each line
  const clicksData = chartData.map(d => d.clicks);
  const actionsData = chartData.map(d => d.actions);
  const earningsData = chartData.map(d => d.earnings);
  
  const clicksPoints = calculatePoints(clicksData, CHART_WIDTH, CHART_HEIGHT, maxValue);
  const actionsPoints = calculatePoints(actionsData, CHART_WIDTH, CHART_HEIGHT, maxValue);
  const earningsPoints = calculatePoints(earningsData, CHART_WIDTH, CHART_HEIGHT, maxValue);
  
  // Generate SVG paths
  const clicksPath = generatePath(clicksPoints);
  const actionsPath = generatePath(actionsPoints);
  const earningsPath = generatePath(earningsPoints);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!chartRef.current) return;
    const rect = chartRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 40; // Account for left padding
    const y = e.clientY - rect.top;
    
    // Find closest data point
    const dataIndex = Math.round((x / CHART_WIDTH) * (chartData.length - 1));
    const clampedIndex = Math.max(0, Math.min(chartData.length - 1, dataIndex));
    
    onHover(clampedIndex, e.clientX - rect.left, y);
  };

  const handleMouseLeave = () => {
    onHover(null, null, null);
    setHoveredLine(null);
  };

  return (
    <div 
      ref={chartRef}
      className="absolute inset-[0_0_51px_0] cursor-crosshair" 
      data-name="Chart"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute bg-[var(--background-subdued)] inset-[6.27px_29.21%_7.69px_57.39%]" data-name="Weekend Grey" />
      
      {/* Y-axis labels and grid lines */}
      <div className="absolute bottom-[0.73px] content-stretch flex gap-[var(--space-8)] h-[12px] items-center justify-center left-0 right-px" data-name="y axis + chart line">
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[var(--text-default)] text-[11px] text-right w-[32px]">0</p>
        <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 572 1">
              <line id="Chart line" stroke="var(--border-default)" x2="572" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[var(--text-subdued)] text-[11px] w-[32px]">$0</p>
      </div>
      
      <div className="-translate-y-1/2 absolute content-stretch flex gap-[var(--space-8)] h-[12px] items-center justify-center left-0 right-px top-[calc(50%+5.27px)]" data-name="y axis + chart line">
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[var(--text-default)] text-[11px] text-right w-[32px]">5K</p>
        <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 572 1">
              <line id="Chart line" stroke="var(--border-default)" x2="572" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[var(--text-subdued)] text-[11px] w-[32px]">$5K</p>
      </div>
      
      <div className="absolute content-stretch flex gap-[var(--space-8)] h-[12px] items-center justify-center left-0 right-px top-[0.27px]" data-name="y axis + chart line">
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[var(--text-default)] text-[11px] text-right w-[32px]">10K</p>
        <div className="flex-[1_0_0] h-0 min-h-px min-w-px relative" data-name="Chart line">
          <div className="absolute inset-[-1px_0_0_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 572 1">
              <line id="Chart line" stroke="var(--border-default)" x2="572" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
        <p className="font-['Sarabun:Regular',sans-serif] h-[14px] leading-[normal] not-italic relative shrink-0 text-[var(--text-subdued)] text-[11px] w-[32px]">$10K</p>
      </div>
      
      {/* Chart lines container */}
      <div className="absolute left-[40px] right-[40px] top-[14px] bottom-[51px]">
        <svg className="w-full h-full" viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`} preserveAspectRatio="none">
          {/* Action Earnings Line (Yellow) */}
          {visibleLines.earnings && (
            <motion.path
              d={earningsPath}
              stroke={hoveredLine === 'earnings' ? CHART_CONFIG.earnings.hoverColor : CHART_CONFIG.earnings.color}
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ pathLength: 0, opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              onMouseEnter={() => setHoveredLine('earnings')}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                filter: hoveredLine === 'earnings' ? 'drop-shadow(0 0 4px rgba(236,180,26,0.6))' : 'none',
                cursor: 'pointer',
              }}
            />
          )}
          
          {/* Actions Line (Pink) */}
          {visibleLines.actions && (
            <motion.path
              d={actionsPath}
              stroke={hoveredLine === 'actions' ? CHART_CONFIG.actions.hoverColor : CHART_CONFIG.actions.color}
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ pathLength: 0, opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              onMouseEnter={() => setHoveredLine('actions')}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                filter: hoveredLine === 'actions' ? 'drop-shadow(0 0 4px rgba(215,49,132,0.6))' : 'none',
                cursor: 'pointer',
              }}
            />
          )}
          
          {/* Clicks Line (Blue) */}
          {visibleLines.clicks && (
            <motion.path
              d={clicksPath}
              stroke={hoveredLine === 'clicks' ? CHART_CONFIG.clicks.hoverColor : CHART_CONFIG.clicks.color}
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              exit={{ pathLength: 0, opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              onMouseEnter={() => setHoveredLine('clicks')}
              onMouseLeave={() => setHoveredLine(null)}
              style={{
                filter: hoveredLine === 'clicks' ? 'drop-shadow(0 0 4px rgba(29,102,222,0.6))' : 'none',
                cursor: 'pointer',
              }}
            />
          )}
        </svg>
      </div>
    </div>
  );
}

interface LineProps {
  visibleLines: {
    clicks: boolean;
    actions: boolean;
    earnings: boolean;
  };
  onToggleLine: (line: 'clicks' | 'actions' | 'earnings') => void;
  hoverPosition: { dataIndex: number | null; x: number | null; y: number | null };
  onHover: (dataIndex: number | null, x: number | null, y: number | null) => void;
}

function Line({ visibleLines, onToggleLine, hoverPosition, onHover }: LineProps) {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="Line">
      <div className="-translate-x-1/2 absolute bottom-[0.73px] content-stretch flex gap-[var(--space-16)] items-start justify-center left-[calc(50%-2px)] z-10" data-name="Legend Group">
        <motion.div 
          className="content-stretch flex gap-[var(--space-4)] items-start relative shrink-0 cursor-pointer transition-opacity" 
          data-name="Legend"
          onClick={() => onToggleLine('clicks')}
          whileHover={{ opacity: 0.7 }}
          whileTap={{ scale: 0.95 }}
        >
          <DotContainer active={visibleLines.clicks} />
          <Label active={visibleLines.clicks} />
        </motion.div>
        <motion.div 
          className="content-stretch flex gap-[var(--space-4)] items-start relative shrink-0 cursor-pointer transition-opacity" 
          data-name="Legend"
          onClick={() => onToggleLine('actions')}
          whileHover={{ opacity: 0.7 }}
          whileTap={{ scale: 0.95 }}
        >
          <DotContainer1 active={visibleLines.actions} />
          <Label1 active={visibleLines.actions} />
        </motion.div>
        <motion.div 
          className="content-stretch flex gap-[var(--space-4)] items-start relative shrink-0 cursor-pointer transition-opacity" 
          data-name="Legend"
          onClick={() => onToggleLine('earnings')}
          whileHover={{ opacity: 0.7 }}
          whileTap={{ scale: 0.95 }}
        >
          <DotContainer2 active={visibleLines.earnings} />
          <Label2 active={visibleLines.earnings} />
        </motion.div>
      </div>
      <Chart visibleLines={visibleLines} onHover={onHover} />
      
      {/* Tooltip */}
      {hoverPosition.dataIndex !== null && hoverPosition.x !== null && hoverPosition.y !== null && (
        <motion.div 
          className="absolute z-20 bg-[var(--background-default)] border border-[var(--border-default)] rounded-[var(--radius-8)] p-[var(--space-8)] pointer-events-none"
          style={{
            left: `${Math.min(hoverPosition.x + 50, 550)}px`,
            top: `${Math.max(hoverPosition.y - 60, 10)}px`,
            boxShadow: 'var(--elevation-sm)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
        >
          <p className="font-['Sarabun:Bold',sans-serif] text-[11px] text-[var(--text-default)] mb-[var(--space-4)]">
            {chartData[hoverPosition.dataIndex].date}
          </p>
          {visibleLines.clicks && (
            <div className="flex items-center gap-[6px] mb-[2px]">
              <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: CHART_CONFIG.clicks.color }} />
              <p className="font-['Sarabun:Regular',sans-serif] text-[10px] text-[var(--text-default)]">
                Clicks: {chartData[hoverPosition.dataIndex].clicks.toLocaleString()}
              </p>
            </div>
          )}
          {visibleLines.actions && (
            <div className="flex items-center gap-[6px] mb-[2px]">
              <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: CHART_CONFIG.actions.color }} />
              <p className="font-['Sarabun:Regular',sans-serif] text-[10px] text-[var(--text-default)]">
                Actions: {chartData[hoverPosition.dataIndex].actions.toLocaleString()}
              </p>
            </div>
          )}
          {visibleLines.earnings && (
            <div className="flex items-center gap-[6px]">
              <div className="w-[8px] h-[8px] rounded-full" style={{ backgroundColor: CHART_CONFIG.earnings.color }} />
              <p className="font-['Sarabun:Regular',sans-serif] text-[10px] text-[var(--text-default)]">
                Earnings: ${chartData[hoverPosition.dataIndex].earnings.toLocaleString()}
              </p>
            </div>
          )}
        </motion.div>
      )}
      
      <div className="absolute bottom-[35px] content-stretch flex font-['Sarabun:Regular',sans-serif] h-[14px] items-center justify-between leading-[normal] left-[40px] not-italic right-px text-[var(--text-default)] text-[11px] whitespace-nowrap" data-name="X-axis">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-ellipsis">Sep 01</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Mar</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Apr</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">May</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Jun</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Jul</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Aug</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Sep</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Oct</p>
        <p className="flex-[1_0_0] min-h-px min-w-px opacity-0 overflow-hidden relative text-center text-ellipsis">Nov</p>
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-center text-ellipsis">Feb 28</p>
      </div>
    </div>
  );
}

export default function Widget() {
  const [visibleLines, setVisibleLines] = useState({
    clicks: true,
    actions: true,
    earnings: true,
  });

  const [hoverPosition, setHoverPosition] = useState<{ dataIndex: number | null; x: number | null; y: number | null }>({
    dataIndex: null,
    x: null,
    y: null,
  });

  const handleToggleLine = (line: 'clicks' | 'actions' | 'earnings') => {
    setVisibleLines(prev => ({
      ...prev,
      [line]: !prev[line],
    }));
  };

  const handleHover = (dataIndex: number | null, x: number | null, y: number | null) => {
    setHoverPosition({ dataIndex, x, y });
  };

  return (
    <div className="bg-[var(--background-default)] relative rounded-[var(--radius-8)] size-full" data-name="Widget">
      <div className="content-stretch flex flex-col gap-[var(--space-16)] items-start overflow-clip p-[var(--space-16)] relative rounded-[inherit] size-full">
        <Title />
        <Line 
          visibleLines={visibleLines} 
          onToggleLine={handleToggleLine}
          hoverPosition={hoverPosition}
          onHover={handleHover}
        />
      </div>
      <div aria-hidden="true" className="absolute border border-[var(--border-default)] border-solid inset-0 pointer-events-none rounded-[var(--radius-8)]" />
    </div>
  );
}