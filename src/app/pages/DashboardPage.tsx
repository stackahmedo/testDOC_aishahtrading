import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { FileText, AlertCircle, TrendingUp, Users, Package, Calendar } from "lucide-react";

const summaryData = [
  { title: "Monthly Invoice Total", value: "¥12,450,000", icon: TrendingUp, color: "text-blue-600", bgColor: "bg-blue-50" },
  { title: "Unpaid Invoices", value: "¥3,280,000", icon: AlertCircle, color: "text-red-600", bgColor: "bg-red-50" },
  { title: "Quotations", value: "128", icon: FileText, color: "text-green-600", bgColor: "bg-green-50" },
  { title: "Delivery Notes", value: "94", icon: Package, color: "text-purple-600", bgColor: "bg-purple-50" },
  { title: "Receipts", value: "76", icon: FileText, color: "text-yellow-600", bgColor: "bg-yellow-50" },
  { title: "Registered Customers", value: "342", icon: Users, color: "text-indigo-600", bgColor: "bg-indigo-50" },
  { title: "Registered Products", value: "1,856", icon: Package, color: "text-pink-600", bgColor: "bg-pink-50" },
  { title: "Documents Created Today", value: "15", icon: Calendar, color: "text-teal-600", bgColor: "bg-teal-50" },
];

const monthlySalesData = [
  { month: "Jan", amount: 8200000 },
  { month: "Feb", amount: 9100000 },
  { month: "Mar", amount: 10500000 },
  { month: "Apr", amount: 9800000 },
  { month: "May", amount: 11200000 },
  { month: "Jun", amount: 12450000 },
];

const paymentStatusData = [
  { name: "Paid", value: 76, color: "#10b981" },
  { name: "Unpaid", value: 18, color: "#ef4444" },
  { name: "Partially Paid", value: 6, color: "#f59e0b" },
];

const monthlyDocumentData = [
  { month: "Jan", quotation: 45, invoice: 38, delivery: 32, receipt: 28 },
  { month: "Feb", quotation: 52, invoice: 42, delivery: 38, receipt: 35 },
  { month: "Mar", quotation: 61, invoice: 48, delivery: 44, receipt: 40 },
  { month: "Apr", quotation: 58, invoice: 51, delivery: 46, receipt: 43 },
  { month: "May", quotation: 65, invoice: 55, delivery: 49, receipt: 45 },
  { month: "Jun", quotation: 72, invoice: 62, delivery: 56, receipt: 51 },
];

const recentActivities = [
  { type: "Invoice / 請求書", number: "INV-2024-0156", customer: "Yamada Trading Co., Ltd.", amount: "¥850,000", time: "10 min ago" },
  { type: "Quotation / 見積書", number: "QUO-2024-0287", customer: "Sato Bussan Co., Ltd.", amount: "¥1,250,000", time: "25 min ago" },
  { type: "Delivery Note / 納品書", number: "DEL-2024-0198", customer: "Tanaka Industries Co., Ltd.", amount: "¥675,000", time: "1 hour ago" },
  { type: "Receipt / 領収書", number: "REC-2024-0142", customer: "Suzuki Store", amount: "¥320,000", time: "2 hours ago" },
  { type: "Invoice / 請求書", number: "INV-2024-0155", customer: "Takahashi Seisakusho", amount: "¥945,000", time: "3 hours ago" },
];

const DOC_SERIES = [
  { key: "quotation" as const, label: "Quotation",     color: "#3b82f6" },
  { key: "invoice"   as const, label: "Invoice",       color: "#10b981" },
  { key: "delivery"  as const, label: "Delivery Note", color: "#8b5cf6" },
  { key: "receipt"   as const, label: "Receipt",       color: "#f59e0b" },
];

type DocRow = typeof monthlyDocumentData[number];

// ── Custom SVG line chart ─────────────────────────────────────────────────────
function SvgLineChart({ data }: { data: typeof monthlySalesData }) {
  const W = 560, H = 220, PL = 56, PR = 16, PT = 12, PB = 28;
  const cW = W - PL - PR;
  const cH = H - PT - PB;
  const maxAmt = Math.max(...data.map(d => d.amount));
  const yMax = Math.ceil(maxAmt / 1000000) * 1000000;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => yMax * t);

  const pts = data.map((d, i) => ({
    x: PL + (i / (data.length - 1)) * cW,
    y: PT + cH - (d.amount / yMax) * cH,
  }));
  const polyline = pts.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {yTicks.map(tick => {
        const y = PT + cH - (tick / yMax) * cH;
        return (
          <g key={`yl-${tick}`}>
            <line x1={PL} x2={PL + cW} y1={y} y2={y} stroke="#e5e7eb" strokeWidth={1} />
            <text x={PL - 6} y={y + 4} textAnchor="end" fontSize={10} fill="#9ca3af">
              {tick === 0 ? "0" : `¥${(tick / 1000000).toFixed(0)}M`}
            </text>
          </g>
        );
      })}
      {data.map((d, i) => (
        <text key={`xl-${i}`} x={pts[i].x} y={PT + cH + 18} textAnchor="middle" fontSize={10} fill="#9ca3af">
          {d.month}
        </text>
      ))}
      <line x1={PL} x2={PL} y1={PT} y2={PT + cH} stroke="#d1d5db" />
      <line x1={PL} x2={PL + cW} y1={PT + cH} y2={PT + cH} stroke="#d1d5db" />
      <polyline points={polyline} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => (
        <circle key={`dot-${i}`} cx={p.x} cy={p.y} r={3.5} fill="#3b82f6" stroke="#fff" strokeWidth={1.5} />
      ))}
    </svg>
  );
}

// ── Custom SVG donut chart ────────────────────────────────────────────────────
function SvgPieChart({ data }: { data: typeof paymentStatusData }) {
  const W = 200, H = 200;
  const cx = W / 2, cy = H / 2, R = 72, r = 40;
  const total = data.reduce((s, d) => s + d.value, 0);
  let angle = -Math.PI / 2;
  const slices = data.map(d => {
    const sweep = (d.value / total) * 2 * Math.PI;
    const start = angle;
    angle += sweep;
    return { ...d, start, sweep };
  });

  function arc(start: number, sweep: number, outer: number, inner: number) {
    const x1 = cx + outer * Math.cos(start);
    const y1 = cy + outer * Math.sin(start);
    const x2 = cx + outer * Math.cos(start + sweep);
    const y2 = cy + outer * Math.sin(start + sweep);
    const ix1 = cx + inner * Math.cos(start + sweep);
    const iy1 = cy + inner * Math.sin(start + sweep);
    const ix2 = cx + inner * Math.cos(start);
    const iy2 = cy + inner * Math.sin(start);
    const large = sweep > Math.PI ? 1 : 0;
    return `M${x1},${y1} A${outer},${outer},0,${large},1,${x2},${y2} L${ix1},${iy1} A${inner},${inner},0,${large},0,${ix2},${iy2} Z`;
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {slices.map(s => (
        <path key={`slice-${s.name}`} d={arc(s.start, s.sweep, R, r)} fill={s.color} />
      ))}
      {slices.map(s => {
        const mid = s.start + s.sweep / 2;
        const lx = cx + (R + 14) * Math.cos(mid);
        const ly = cy + (R + 14) * Math.sin(mid);
        return (
          <text key={`lbl-${s.name}`} x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" fontSize={10} fill="#374151" fontWeight={500}>
            {Math.round((s.value / total) * 100)}%
          </text>
        );
      })}
    </svg>
  );
}

// ── Custom SVG grouped bar chart ──────────────────────────────────────────────
function SvgGroupedBarChart({ data }: { data: typeof monthlyDocumentData }) {
  const W = 620, H = 260, PL = 36, PR = 12, PT = 12, PB = 28;
  const cW = W - PL - PR;
  const cH = H - PT - PB;
  const maxVal = Math.max(...data.flatMap(d => DOC_SERIES.map(s => (d as DocRow)[s.key])));
  const yMax = Math.ceil(maxVal / 10) * 10 || 10;
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map(t => Math.round(t * yMax));
  const groupW = cW / data.length;
  const pad = groupW * 0.1;
  const barW = (groupW - pad * 2) / DOC_SERIES.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: H }}>
      {yTicks.map(tick => {
        const y = PT + cH - (tick / yMax) * cH;
        return (
          <g key={`yt-${tick}`}>
            <line x1={PL} x2={PL + cW} y1={y} y2={y} stroke="#e5e7eb" strokeWidth={1} />
            <text x={PL - 5} y={y + 3.5} textAnchor="end" fontSize={10} fill="#9ca3af">{tick}</text>
          </g>
        );
      })}
      {data.map((d, gi) => {
        const gx = PL + gi * groupW + pad;
        return (
          <g key={`grp-${gi}`}>
            {DOC_SERIES.map((s, si) => {
              const val = (d as DocRow)[s.key];
              const bh = (val / yMax) * cH;
              return (
                <rect
                  key={`b-${gi}-${si}`}
                  x={gx + si * barW}
                  y={PT + cH - bh}
                  width={barW - 1.5}
                  height={bh}
                  fill={s.color}
                  rx={2}
                />
              );
            })}
            <text x={PL + gi * groupW + groupW / 2} y={PT + cH + 18} textAnchor="middle" fontSize={11} fill="#6b7280">
              {d.month}
            </text>
          </g>
        );
      })}
      <line x1={PL} x2={PL} y1={PT} y2={PT + cH} stroke="#d1d5db" />
      <line x1={PL} x2={PL + cW} y1={PT + cH} y2={PT + cH} stroke="#d1d5db" />
    </svg>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  return (
    <div className="space-y-4 md:space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {summaryData.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs md:text-sm text-gray-600 mb-1">{item.title}</p>
                    <p className="text-xl md:text-2xl font-semibold">{item.value}</p>
                  </div>
                  <div className={`${item.bgColor} p-2 md:p-3 rounded-lg`}>
                    <Icon className={`size-5 md:size-6 ${item.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Top charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Monthly Sales Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <SvgLineChart data={monthlySalesData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Payment Status</CardTitle>
          </CardHeader>
          <CardContent>
            <SvgPieChart data={paymentStatusData} />
            <div className="flex flex-col gap-1.5 mt-3">
              {paymentStatusData.map(d => (
                <div key={d.name} className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="inline-block w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: d.color }} />
                  {d.name} — {d.value}%
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grouped bar chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base md:text-lg">Monthly Document Creation</CardTitle>
        </CardHeader>
        <CardContent>
          <SvgGroupedBarChart data={monthlyDocumentData} />
          <div className="flex flex-wrap gap-4 justify-center mt-2">
            {DOC_SERIES.map(s => (
              <div key={s.key} className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className="inline-block w-3 h-3 rounded-sm" style={{ backgroundColor: s.color }} />
                {s.label}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base md:text-lg">Recent Documents Created</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 md:space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex flex-col md:flex-row md:items-center md:justify-between py-3 border-b last:border-0 gap-2 md:gap-4">
                <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                  <div className="bg-blue-50 px-3 py-1 rounded text-xs md:text-sm font-medium text-blue-600 self-start">
                    {activity.type}
                  </div>
                  <div>
                    <div className="font-medium text-sm md:text-base">{activity.number}</div>
                    <div className="text-xs md:text-sm text-gray-600">{activity.customer}</div>
                  </div>
                </div>
                <div className="flex justify-between md:block md:text-right">
                  <div className="font-semibold text-sm md:text-base">{activity.amount}</div>
                  <div className="text-xs md:text-sm text-gray-500">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
