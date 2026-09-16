import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router";
import svgPaths from "../../../imports/svg-izp0gmiicz";

/* ============ Types ============ */

interface AttachedFile {
  id: string;
  name: string;
  type: string;
}

/* ============ SVG Icon Components (from Figma import) ============ */

function CloseIcon() {
  return (
    <svg className="size-[12px]" fill="none" viewBox="0 0 12.0001 12">
      <path
        clipRule="evenodd"
        d={svgPaths.p2d1a5700}
        fill="var(--foreground)"
        fillRule="evenodd"
      />
    </svg>
  );
}

function ArrowDownIcon({ color = "var(--foreground)" }: { color?: string }) {
  return (
    <svg className="size-[10px] shrink-0" fill="none" viewBox="0 0 10 10">
      <path d={svgPaths.p382bad00} fill={color} />
    </svg>
  );
}

function DollarIcon() {
  return (
    <svg className="size-[12px] shrink-0" fill="none" viewBox="0 0 12 12">
      <path d={svgPaths.p17489e40} fill="var(--foreground)" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p270c7100} fill="var(--foreground)" />
    </svg>
  );
}

function RadioSelectedIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path
        d={svgPaths.p1e6fe700}
        fill="var(--card)"
        stroke="var(--foreground)"
        strokeWidth="1.5"
      />
      <path
        clipRule="evenodd"
        d={svgPaths.p252a5000}
        fill="var(--foreground)"
        fillRule="evenodd"
      />
    </svg>
  );
}

function RadioUnselectedIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <circle
        cx="8"
        cy="8"
        fill="var(--card)"
        r="7.25"
        stroke="var(--muted-foreground)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function XMarkInvertIcon() {
  return (
    <svg className="size-[16px] shrink-0" fill="none" viewBox="0 0 16 16">
      <path
        clipRule="evenodd"
        d={svgPaths.p1caec100}
        fill="var(--sidebar-border)"
        fillRule="evenodd"
      />
      <path d={svgPaths.p28336d00} fill="white" />
    </svg>
  );
}

/* ============ Rich Text Toolbar Icons ============ */

function UndoIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p110c9f00} fill="var(--foreground)" />
    </svg>
  );
}

function RedoIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p2d60df00} fill="var(--muted-foreground)" />
    </svg>
  );
}

function FontSizeIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.pd301200} fill="var(--foreground)" />
      <path d={svgPaths.p328e0c00} fill="var(--foreground)" />
    </svg>
  );
}

function FontSizeDropdownIcon() {
  return (
    <svg className="size-[12px]" fill="none" viewBox="0 0 12 12">
      <path d="M6 10.5L0 4.5H12L6 10.5Z" fill="var(--foreground)" />
    </svg>
  );
}

function BoldIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path
        clipRule="evenodd"
        d={svgPaths.p17b7e00}
        fill="var(--foreground)"
        fillRule="evenodd"
      />
    </svg>
  );
}

function MoreTextIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p33e29900} fill="var(--foreground)" />
    </svg>
  );
}

function AlignIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p2935d600} fill="var(--foreground)" />
      <path d={svgPaths.p878ff80} fill="var(--foreground)" />
      <path d={svgPaths.p401080} fill="var(--foreground)" />
      <path d="M1 2H15.05V3.71429H1V2Z" fill="var(--foreground)" />
      <path d={svgPaths.p3f8b3180} fill="var(--foreground)" />
    </svg>
  );
}

function NumberListIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16.1494 16">
      <path d={svgPaths.p84f4c80} fill="var(--foreground)" />
      <path d={svgPaths.p110fd900} fill="var(--foreground)" />
      <path d={svgPaths.p30eb0a00} fill="var(--foreground)" />
      <path d={svgPaths.p61ff400} fill="var(--foreground)" />
      <path d={svgPaths.p2f4373f2} fill="var(--foreground)" />
      <path d={svgPaths.p999b200} fill="var(--foreground)" />
    </svg>
  );
}

function BulletListIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16.005 16">
      <path d={svgPaths.p2f761400} fill="var(--foreground)" />
      <path d={svgPaths.p27f70880} fill="var(--foreground)" />
      <path d={svgPaths.p368bec80} fill="var(--foreground)" />
      <path d={svgPaths.p3c65c300} fill="var(--foreground)" />
      <path d={svgPaths.pff90170} fill="var(--foreground)" />
      <path d={svgPaths.p13e840} fill="var(--foreground)" />
    </svg>
  );
}

function MoreParagraphIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p1a011c00} fill="var(--foreground)" />
    </svg>
  );
}

function InsertImageIcon() {
  return (
    <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
      <path d={svgPaths.p327f400} fill="var(--foreground)" />
    </svg>
  );
}

/* ============ Shared Sub-components ============ */

function SectionDivider() {
  return <div className="w-full border-b border-sidebar-border" />;
}

function ToolbarSeparator() {
  return (
    <div className="w-px self-stretch bg-sidebar-border mx-[2px]" />
  );
}

function ToolbarButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center size-[32px] rounded-button bg-card hover:bg-muted transition-colors cursor-pointer shrink-0"
    >
      {children}
    </button>
  );
}

function SelectDropdown({
  value,
  options,
  onChange,
  width = "w-[246px]",
}: {
  value: string;
  options: { label: string; value: string }[];
  onChange: (val: string) => void;
  width?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const selectedLabel =
    options.find((o) => o.value === value)?.label || value;

  return (
    <div className={`relative ${width}`} ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="h-[40px] w-full rounded-lg border border-border bg-card flex items-center justify-between px-[12px] py-[7px] cursor-pointer"
      >
        <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground truncate">
          {selectedLabel}
        </span>
        <ArrowDownIcon />
      </button>
      {open && (
        <div className="absolute top-[44px] left-0 w-full bg-card border border-sidebar-border rounded-lg shadow-sm z-20 overflow-hidden">
          {options.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
              className={`w-full text-left px-[12px] py-[10px] text-[length:var(--text-base)] text-card-foreground hover:bg-muted transition-colors cursor-pointer ${
                opt.value === value ? "bg-muted" : ""
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ============ Main Page ============ */

export function CreatePaymentRequestPage() {
  const navigate = useNavigate();

  // Form state
  const [brand, setBrand] = useState("adidas-123456");
  const [amount, setAmount] = useState("300.00");
  const [program, setProgram] = useState("program-1-12345");
  const [paymentDateOption, setPaymentDateOption] = useState<
    "specify" | "immediately"
  >("specify");
  const [paymentDate, setPaymentDate] = useState("2025-06-06");
  const [message, setMessage] = useState(
    "Hi \n\nI deserve a bonus of $300.00.\n\nThanks,\n\nChristine Chun"
  );
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([
    {
      id: "1",
      name: "Christine_Chun_TemplateTerms.pdf",
      type: "PDF",
    },
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const brandOptions = [
    { label: "Adidas (123456)", value: "adidas-123456" },
    { label: "Nike (789012)", value: "nike-789012" },
    { label: "Marriot Bonvoy (345678)", value: "marriot-345678" },
    { label: "Shopify (901234)", value: "shopify-901234" },
  ];

  const programOptions = [
    { label: "Program 1 (12345)", value: "program-1-12345" },
    { label: "Program 2 (67890)", value: "program-2-67890" },
    { label: "Program 3 (11223)", value: "program-3-11223" },
  ];

  const parsedAmount = parseFloat(amount) || 0;
  const totalAmount = parsedAmount + 200; // mock: adding a base fee for display

  const removeFile = (id: string) => {
    setAttachedFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    const newFiles: AttachedFile[] = files.map((f, i) => ({
      id: `${Date.now()}-${i}`,
      name: f.name,
      type: f.name.split(".").pop()?.toUpperCase() || "FILE",
    }));
    setAttachedFiles((prev) => [...prev, ...newFiles]);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newFiles: AttachedFile[] = files.map((f, i) => ({
      id: `${Date.now()}-${i}`,
      name: f.name,
      type: f.name.split(".").pop()?.toUpperCase() || "FILE",
    }));
    setAttachedFiles((prev) => [...prev, ...newFiles]);
    e.target.value = "";
  };

  const formattedDate = paymentDate
    ? new Date(paymentDate + "T00:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
    : "";

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-[24px] p-[32px] w-[60%] mx-auto min-w-[600px]">
          {/* Form Header */}
          <div className="flex items-start justify-between">
            <h2 className="text-[length:var(--text-xl)] font-[number:var(--font-weight-medium)] text-card-foreground capitalize">
              Create Payment Request{" "}
            </h2>
            <button
              onClick={() => navigate("/payments")}
              className="bg-muted flex items-center justify-center rounded-button size-[40px] shrink-0 cursor-pointer hover:bg-sidebar-border transition-colors"
            >
              <CloseIcon />
            </button>
          </div>

          {/* === Request from === */}
          <div className="flex flex-col gap-[8px] pb-[30px] relative">
            <SectionDivider />
            <div className="flex flex-col gap-[4px] pt-[6px]">
              <p className="font-[number:var(--font-weight-medium)] text-foreground">
                <strong>Request from</strong>
              </p>
              <p className="text-muted-foreground text-[length:var(--text-base)]">
                Specify the Brand you requesting funds from.
              </p>
            </div>
            <SelectDropdown
              value={brand}
              options={brandOptions}
              onChange={setBrand}
            />
          </div>

          {/* === Amount === */}
          <div className="flex flex-col gap-[8px] pb-[30px] relative">
            <SectionDivider />
            <div className="flex flex-col gap-[4px] pt-[6px]">
              <p className="font-[number:var(--font-weight-medium)] text-foreground">
                <strong>Amount</strong>
              </p>
            </div>
            {/* Money Input */}
            <div className="h-[40px] w-[246px] rounded-lg border border-border bg-card flex items-center gap-[8px] px-[12px] py-[7px]">
              <DollarIcon />
              <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                USD
              </span>
              <input
                type="text"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="flex-1 bg-transparent outline-none text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* === Transaction details === */}
          <div className="flex flex-col gap-[8px] relative">
            <SectionDivider />
            <div className="flex flex-col gap-[4px] pt-[6px]">
              <h4 className="text-foreground">Transaction details</h4>
              <p className="text-muted-foreground text-[length:var(--text-base)]">
                Specify a program to associate the payment request to.
              </p>
            </div>
            <div className="flex flex-col gap-[24px] pb-[30px] relative">
              <SectionDivider />
              <div className="flex flex-col gap-[8px]">
                <h4 className="text-foreground">Program</h4>
                <SelectDropdown
                  value={program}
                  options={programOptions}
                  onChange={setProgram}
                />
              </div>
            </div>
          </div>

          {/* === Requested payment date === */}
          <div className="flex flex-col gap-[8px] pb-[30px] relative">
            <SectionDivider />
            <div className="flex flex-col gap-[4px] pt-[6px]">
              <p className="font-[number:var(--font-weight-medium)] text-foreground">
                <strong>Requested payment date</strong>
              </p>
            </div>
            <div className="flex flex-col gap-[8px]">
              {/* Specify payment date radio */}
              <label
                className="flex items-center gap-[8px] cursor-pointer"
                onClick={() => setPaymentDateOption("specify")}
              >
                {paymentDateOption === "specify" ? (
                  <RadioSelectedIcon />
                ) : (
                  <RadioUnselectedIcon />
                )}
                <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground">
                  Specify payment date
                </span>
              </label>

              {/* Date picker (indented under the radio) */}
              {paymentDateOption === "specify" && (
                <div className="pl-[26px] w-full">
                  <div className="h-[40px] w-full rounded-lg border border-border bg-card flex items-center justify-between px-[12px] py-[10px] relative">
                    <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground">
                      {formattedDate}
                    </span>
                    <CalendarIcon />
                    <input
                      type="date"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
              )}

              {/* Pay immediately radio */}
              <label
                className="flex items-center gap-[8px] cursor-pointer"
                onClick={() => setPaymentDateOption("immediately")}
              >
                {paymentDateOption === "immediately" ? (
                  <RadioSelectedIcon />
                ) : (
                  <RadioUnselectedIcon />
                )}
                <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground">
                  Pay immediately
                </span>
              </label>
            </div>
          </div>

          {/* === Message === */}
          <div className="flex flex-col gap-[8px] pb-[30px] relative">
            <SectionDivider />
            <div className="flex flex-col gap-[4px] pt-[6px]">
              <p className="font-[number:var(--font-weight-medium)] text-foreground">
                <strong>Message</strong>
              </p>
            </div>

            {/* Rich Text Editor */}
            <div className="rounded-lg border border-sidebar-border bg-card overflow-hidden w-full max-w-[616px]">
              {/* Toolbar */}
              <div className="flex items-center gap-[4px] p-[4px] flex-wrap">
                <ToolbarButton>
                  <UndoIcon />
                </ToolbarButton>
                <ToolbarButton>
                  <RedoIcon />
                </ToolbarButton>

                <ToolbarSeparator />

                {/* Font Family dropdown */}
                <div className="flex items-center gap-[8px] h-[32px] px-[8px] py-[3px] rounded-lg w-[208px] shrink-0">
                  <span className="flex-1 text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-foreground truncate">
                    Font Family
                  </span>
                  <svg
                    className="size-[12px] shrink-0"
                    fill="none"
                    viewBox="0 0 12 12"
                  >
                    <path
                      clipRule="evenodd"
                      d={svgPaths.p17277d00}
                      fill="var(--foreground)"
                      fillRule="evenodd"
                    />
                  </svg>
                </div>

                <ToolbarSeparator />

                <ToolbarButton>
                  <FontSizeIcon />
                </ToolbarButton>
                <ToolbarButton>
                  <div className="flex items-center gap-[4px]">
                    <FontSizeIcon />
                    <FontSizeDropdownIcon />
                  </div>
                </ToolbarButton>
                <ToolbarButton>
                  <BoldIcon />
                </ToolbarButton>
                <ToolbarButton>
                  <MoreTextIcon />
                </ToolbarButton>

                <ToolbarSeparator />

                <ToolbarButton>
                  <AlignIcon />
                </ToolbarButton>
                <ToolbarButton>
                  <NumberListIcon />
                </ToolbarButton>
                <ToolbarButton>
                  <BulletListIcon />
                </ToolbarButton>
                <ToolbarButton>
                  <MoreParagraphIcon />
                </ToolbarButton>

                <ToolbarSeparator />

                <ToolbarButton>
                  <InsertImageIcon />
                </ToolbarButton>
              </div>

              {/* Separator */}
              <div className="w-full border-b border-sidebar-border" />

              {/* Text Area */}
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full min-h-[140px] p-[8px] bg-card text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-card-foreground resize-y outline-none"
              />
            </div>

            {/* Attachments */}
            <div className="flex flex-col gap-[8px] mt-[12px]">
              <h4 className="text-foreground">Attachments</h4>

              {/* File input button + drag hint */}
              <div
                className="flex items-center gap-[10px]"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleFileDrop}
              >
                <button
                  onClick={handleFileSelect}
                  className="bg-muted h-[32px] px-[16px] rounded-button flex items-center justify-center cursor-pointer hover:bg-sidebar-border transition-colors border border-muted"
                >
                  <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)] text-card-foreground">
                    Choose File
                  </span>
                </button>
                <span className="text-[length:var(--text-sm)] font-[number:var(--font-weight-normal)] text-muted-foreground">
                  or drag &amp; drop file
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  multiple
                />
              </div>

              {/* Attached files */}
              <div className="flex flex-wrap gap-[8px]">
                {attachedFiles.map((file) => (
                  <div
                    key={file.id}
                    className="h-[40px] rounded-lg border border-border bg-card flex items-center gap-[8px] px-[8px] py-[4px] max-w-[266px]"
                  >
                    {/* File type badge */}
                    <div className="bg-sidebar-border rounded-[4px] size-[30px] flex items-center justify-center shrink-0">
                      <span className="text-[9px] text-card font-[number:var(--font-weight-normal)]">
                        {file.type}
                      </span>
                    </div>
                    {/* File name */}
                    <span className="flex-1 text-[length:var(--text-base)] font-[number:var(--font-weight-normal)] text-foreground truncate min-w-0">
                      {file.name}
                    </span>
                    {/* Remove button */}
                    <button
                      onClick={() => removeFile(file.id)}
                      className="shrink-0 cursor-pointer hover:opacity-70 transition-opacity"
                    >
                      <XMarkInvertIcon />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Footer */}
      <div className="bg-card border-t border-sidebar-border shrink-0">
        <div className="w-[60%] mx-auto min-w-[600px] px-[32px] py-[12px] flex items-center gap-[16px]">
          <button
            onClick={() => navigate("/payments")}
            className="bg-accent text-accent-foreground h-[40px] px-[16px] rounded-button flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
          >
            <span className="text-[length:var(--text-base)] font-[number:var(--font-weight-medium)]">
              Request ${parsedAmount > 0 ? (parsedAmount + 200).toFixed(2) : "0.00"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}