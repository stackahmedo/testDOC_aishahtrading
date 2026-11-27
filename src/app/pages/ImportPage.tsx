import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Upload, FileSpreadsheet, FileText, Image, History } from "lucide-react";

const importHistory = [
  { date: "2024-06-30 14:25", type: "Excel Import", file: "products_batch_001.xlsx", records: 156, status: "Success", user: "Admin" },
  { date: "2024-06-29 10:15", type: "Manual Document", file: "INV-2024-0145.pdf", records: 1, status: "Success", user: "Sasaki" },
  { date: "2024-06-28 16:40", type: "PDF Upload", file: "delivery_notes_batch.pdf", records: 12, status: "Success", user: "Admin" },
  { date: "2024-06-27 11:30", type: "Excel Import", file: "customers_update.xlsx", records: 45, status: "Partial", user: "Takahashi" },
];

export default function ImportPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold">Import</h2>
        <p className="text-sm text-gray-600 mt-1">Import documents and data from external sources</p>
      </div>

      {/* Import Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Excel Import */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <FileSpreadsheet className="size-6 text-green-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Import from Excel</CardTitle>
                <CardDescription>Bulk import products or customers</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Import Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="products">Products</SelectItem>
                    <SelectItem value="customers">Customers</SelectItem>
                    <SelectItem value="documents">Documents</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Excel File</Label>
                <Input type="file" accept=".xlsx,.xls" />
              </div>
              <Button className="w-full bg-green-600 hover:bg-green-700">
                <Upload className="size-4 mr-2" />
                Import Excel
              </Button>
              <Button variant="outline" className="w-full">
                Download Template
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Manual Document Registration */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileText className="size-6 text-blue-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Register Manual Document</CardTitle>
                <CardDescription>Register existing paper documents</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Document Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quotation">Quotation / 見積書</SelectItem>
                    <SelectItem value="invoice">Invoice / 請求書</SelectItem>
                    <SelectItem value="delivery">Delivery Note / 納品書</SelectItem>
                    <SelectItem value="receipt">Receipt / 領収書</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Original Document No.</Label>
                <Input placeholder="Enter document number" />
              </div>
              <div className="space-y-2">
                <Label>Issue Date</Label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input placeholder="Company name" />
              </div>
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" placeholder="0" />
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Register Document
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* PDF/Image Upload */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Image className="size-6 text-purple-600" />
              </div>
              <div>
                <CardTitle className="text-lg">Upload PDF/Image</CardTitle>
                <CardDescription>Upload scanned documents</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Document Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="quotation">Quotation / 見積書</SelectItem>
                    <SelectItem value="invoice">Invoice / 請求書</SelectItem>
                    <SelectItem value="delivery">Delivery Note / 納品書</SelectItem>
                    <SelectItem value="receipt">Receipt / 領収書</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>File Upload</Label>
                <Input type="file" accept=".pdf,.jpg,.jpeg,.png" />
              </div>
              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea placeholder="Additional notes" rows={3} />
              </div>
              <Button className="w-full bg-purple-600 hover:bg-purple-700">
                <Upload className="size-4 mr-2" />
                Upload File
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Import History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <History className="size-5" />
            Import History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Import Type</TableHead>
                  <TableHead>File Name</TableHead>
                  <TableHead>Records</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Imported By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {importHistory.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.date}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell className="font-medium">{item.file}</TableCell>
                    <TableCell>{item.records}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        item.status === "Success" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {item.status}
                      </span>
                    </TableCell>
                    <TableCell>{item.user}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
