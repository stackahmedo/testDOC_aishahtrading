import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Download, FileSpreadsheet, FileText, BarChart3 } from "lucide-react";

export default function ExportPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold">Export</h2>
        <p className="text-sm text-gray-600 mt-1">Export documents and reports in various formats</p>
      </div>

      {/* Export Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* All Document Data */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileSpreadsheet className="size-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-base">All Document Data</CardTitle>
                <CardDescription className="text-xs">Export all documents</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label className="text-sm">Date Range</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input type="date" className="h-9 text-sm" />
                <Input type="date" className="h-9 text-sm" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-green-600 hover:bg-green-700">
                <Download className="size-3 mr-1" />
                Excel
              </Button>
              <Button variant="outline" className="flex-1 h-9 text-sm">
                CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* By Company */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-3 rounded-lg">
                <FileText className="size-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-base">By Company</CardTitle>
                <CardDescription className="text-xs">Company-specific export</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label className="text-sm">Select Company</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Select company" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yamada">Yamada Trading Co., Ltd.</SelectItem>
                  <SelectItem value="sato">Sato Bussan Co., Ltd.</SelectItem>
                  <SelectItem value="tanaka">Tanaka Industries Co., Ltd.</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-purple-600 hover:bg-purple-700">
                <Download className="size-3 mr-1" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* By Month */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 p-3 rounded-lg">
                <BarChart3 className="size-6 text-indigo-600" />
              </div>
              <div>
                <CardTitle className="text-base">By Month</CardTitle>
                <CardDescription className="text-xs">Monthly data export</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label className="text-sm">Select Month</Label>
              <Input type="month" className="h-9 text-sm" defaultValue={new Date().toISOString().slice(0, 7)} />
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-indigo-600 hover:bg-indigo-700">
                <Download className="size-3 mr-1" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Unpaid Invoices */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-red-100 p-3 rounded-lg">
                <FileText className="size-6 text-red-600" />
              </div>
              <div>
                <CardTitle className="text-base">Unpaid Invoices</CardTitle>
                <CardDescription className="text-xs">Outstanding payments</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-gray-600">Export all unpaid invoices with due dates</p>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-red-600 hover:bg-red-700">
                <Download className="size-3 mr-1" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Tax Report */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <BarChart3 className="size-6 text-yellow-600" />
              </div>
              <div>
                <CardTitle className="text-base">Tax Report</CardTitle>
                <CardDescription className="text-xs">Tax calculation report</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label className="text-sm">Fiscal Period</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Select period" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="q1">Q1 2024</SelectItem>
                  <SelectItem value="q2">Q2 2024</SelectItem>
                  <SelectItem value="q3">Q3 2024</SelectItem>
                  <SelectItem value="q4">Q4 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-yellow-600 hover:bg-yellow-700">
                <Download className="size-3 mr-1" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Sales by Product */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-teal-100 p-3 rounded-lg">
                <BarChart3 className="size-6 text-teal-600" />
              </div>
              <div>
                <CardTitle className="text-base">Sales by Product</CardTitle>
                <CardDescription className="text-xs">Product sales analysis</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label className="text-sm">Date Range</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input type="date" className="h-9 text-sm" />
                <Input type="date" className="h-9 text-sm" />
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-teal-600 hover:bg-teal-700">
                <Download className="size-3 mr-1" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Customer History */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-pink-100 p-3 rounded-lg">
                <FileText className="size-6 text-pink-600" />
              </div>
              <div>
                <CardTitle className="text-base">Customer History</CardTitle>
                <CardDescription className="text-xs">Transaction history</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-2">
              <Label className="text-sm">Select Customer</Label>
              <Select>
                <SelectTrigger className="h-9">
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yamada">Yamada Trading Co., Ltd.</SelectItem>
                  <SelectItem value="sato">Sato Bussan Co., Ltd.</SelectItem>
                  <SelectItem value="tanaka">Tanaka Industries Co., Ltd.</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-pink-600 hover:bg-pink-700">
                <Download className="size-3 mr-1" />
                Export
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Products Master Data */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-cyan-100 p-3 rounded-lg">
                <FileSpreadsheet className="size-6 text-cyan-600" />
              </div>
              <div>
                <CardTitle className="text-base">Products Master Data</CardTitle>
                <CardDescription className="text-xs">All product information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-gray-600">Export complete product database</p>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-cyan-600 hover:bg-cyan-700">
                <Download className="size-3 mr-1" />
                Excel
              </Button>
              <Button variant="outline" className="flex-1 h-9 text-sm">
                CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Customers Master Data */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-3 rounded-lg">
                <FileSpreadsheet className="size-6 text-orange-600" />
              </div>
              <div>
                <CardTitle className="text-base">Customers Master Data</CardTitle>
                <CardDescription className="text-xs">All customer information</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-gray-600">Export complete customer database</p>
            <div className="flex gap-2">
              <Button className="flex-1 h-9 text-sm bg-orange-600 hover:bg-orange-700">
                <Download className="size-3 mr-1" />
                Excel
              </Button>
              <Button variant="outline" className="flex-1 h-9 text-sm">
                CSV
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
