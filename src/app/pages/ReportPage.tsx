import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, TrendingDown, Download, Calendar } from "lucide-react";

const monthlySalesData = [
  { month: "2024-01", sales: 8200000, profit: 2460000 },
  { month: "2024-02", sales: 9100000, profit: 2730000 },
  { month: "2024-03", sales: 10500000, profit: 3150000 },
  { month: "2024-04", sales: 9800000, profit: 2940000 },
  { month: "2024-05", sales: 11200000, profit: 3360000 },
  { month: "2024-06", sales: 12450000, profit: 3735000 },
];

const categoryData = [
  { name: "Electronics", value: 4200000, color: "#3b82f6" },
  { name: "Furniture", value: 3800000, color: "#10b981" },
  { name: "Lighting", value: 2450000, color: "#f59e0b" },
  { name: "Office Supplies", value: 1200000, color: "#8b5cf6" },
  { name: "Others", value: 800000, color: "#6b7280" },
];

const topCustomersData = [
  { name: "Yamada Trading Co., Ltd.", amount: 2850000 },
  { name: "Sato Bussan Co., Ltd.", amount: 2450000 },
  { name: "Tanaka Industries Co., Ltd.", amount: 2100000 },
  { name: "Takahashi Seisakusho", amount: 1890000 },
  { name: "Ito Trading Co., Ltd.", amount: 1650000 },
];

const topProductsData = [
  { name: "Office Chair Premium", quantity: 156, amount: 3900000 },
  { name: "Computer Monitor 24in", quantity: 98, amount: 3430000 },
  { name: "Office Desk 150cm", quantity: 78, amount: 3510000 },
  { name: "Printer Multifunctional", quantity: 45, amount: 2610000 },
  { name: "Filing Cabinet 4-Drawer", quantity: 62, amount: 1984000 },
];

export default function ReportPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Reports</h2>
          <p className="text-sm text-gray-600 mt-1">Business analytics and reports</p>
        </div>
        <div className="flex gap-2 items-center">
          <Select defaultValue="2024-06">
            <SelectTrigger className="w-40">
              <Calendar className="size-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024-01">January 2024</SelectItem>
              <SelectItem value="2024-02">February 2024</SelectItem>
              <SelectItem value="2024-03">March 2024</SelectItem>
              <SelectItem value="2024-04">April 2024</SelectItem>
              <SelectItem value="2024-05">May 2024</SelectItem>
              <SelectItem value="2024-06">June 2024</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="size-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Sales</p>
                <p className="text-2xl font-semibold">¥12,450,000</p>
                <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                  <TrendingUp className="size-4" />
                  <span>+11.2% from last month</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Profit</p>
              <p className="text-2xl font-semibold">¥3,735,000</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                <TrendingUp className="size-4" />
                <span>+11.2% from last month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Documents Issued</p>
              <p className="text-2xl font-semibold">298</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600">
                <TrendingUp className="size-4" />
                <span>+8.3% from last month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">Profit Margin</p>
              <p className="text-2xl font-semibold">30.0%</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-gray-600">
                <TrendingDown className="size-4" />
                <span>-0.5% from last month</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Sales & Profit */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Sales & Profit Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4 mb-3">
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className="inline-block w-6 h-0.5 bg-blue-500" />
                Sales
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <span className="inline-block w-6 h-0.5 bg-emerald-500" />
                Profit
              </div>
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={monthlySalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `¥${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2} name="Sales" />
                <Line type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={2} name="Profit" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Sales by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`category-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `¥${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Customers & Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Customers */}
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topCustomersData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={150} />
                <Tooltip formatter={(value: number) => `¥${value.toLocaleString()}`} />
                <Bar dataKey="amount" fill="#3b82f6" name="Sales Amount" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top 5 Products</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={topProductsData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={150} />
                <Tooltip formatter={(value: number) => `¥${value.toLocaleString()}`} />
                <Bar dataKey="amount" fill="#10b981" name="Sales Amount" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
