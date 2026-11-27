import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Search, Eye, Edit, FileText, Download, Copy, X, Filter } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";

const documents = [
  { date: "2024-06-30", type: "Invoice / 請求書", number: "INV-2024-0156", company: "Yamada Trading Co., Ltd.", customer: "Taro Yamada", amount: "¥850,000", status: "Unpaid", creator: "Admin" },
  { date: "2024-06-30", type: "Quotation / 見積書", number: "QUO-2024-0287", company: "Sato Bussan Co., Ltd.", customer: "Hanako Sato", amount: "¥1,250,000", status: "Approved", creator: "Sasaki" },
  { date: "2024-06-30", type: "Delivery Note / 納品書", number: "DEL-2024-0198", company: "Tanaka Industries Co., Ltd.", customer: "Jiro Tanaka", amount: "¥675,000", status: "Completed", creator: "Admin" },
  { date: "2024-06-29", type: "Receipt / 領収書", number: "REC-2024-0142", company: "Suzuki Store", customer: "Saburo Suzuki", amount: "¥320,000", status: "Paid", creator: "Takahashi" },
  { date: "2024-06-29", type: "Invoice / 請求書", number: "INV-2024-0155", company: "Takahashi Seisakusho", customer: "Misaki Takahashi", amount: "¥945,000", status: "Paid", creator: "Admin" },
  { date: "2024-06-28", type: "Quotation / 見積書", number: "QUO-2024-0286", company: "Ito Trading Co., Ltd.", customer: "Kenichi Ito", amount: "¥2,100,000", status: "Pending", creator: "Sasaki" },
  { date: "2024-06-28", type: "Delivery Note / 納品書", number: "DEL-2024-0197", company: "Watanabe Industries", customer: "Yumi Watanabe", amount: "¥485,000", status: "Completed", creator: "Takahashi" },
  { date: "2024-06-27", type: "Invoice / 請求書", number: "INV-2024-0154", company: "Nakamura Industries Co., Ltd.", customer: "Makoto Nakamura", amount: "¥1,580,000", status: "Paid", creator: "Admin" },
  { date: "2024-06-27", type: "Receipt / 領収書", number: "REC-2024-0141", company: "Kobayashi Bussan", customer: "Mai Kobayashi", amount: "¥780,000", status: "Paid", creator: "Sasaki" },
  { date: "2024-06-26", type: "Fax Cover Sheet / FAX送信票", number: "FAX-2024-0089", company: "Kato Store", customer: "Daisuke Kato", amount: "-", status: "Sent", creator: "Takahashi" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Paid":
    case "Completed":
    case "Sent":
    case "Approved":
      return "bg-green-100 text-green-700";
    case "Unpaid":
      return "bg-red-100 text-red-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

const getTypeColor = (type: string) => {
  if (type.includes("Quotation")) return "bg-blue-100 text-blue-700";
  if (type.includes("Invoice")) return "bg-green-100 text-green-700";
  if (type.includes("Delivery")) return "bg-purple-100 text-purple-700";
  if (type.includes("Receipt")) return "bg-yellow-100 text-yellow-700";
  if (type.includes("Fax")) return "bg-gray-100 text-gray-700";
  return "bg-gray-100 text-gray-700";
};

export default function DocumentHistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Search and Filter - Desktop: Visible, Mobile: Drawer */}
      <Card className="hidden md:block">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base md:text-lg">
            <Search className="size-4 md:size-5" />
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label className="text-sm">Company Name</Label>
              <Input placeholder="Search by company" className="min-h-[44px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Customer Name</Label>
              <Input placeholder="Search by customer" className="min-h-[44px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Document No.</Label>
              <Input placeholder="Search by number" className="min-h-[44px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Document Type</Label>
              <Select>
                <SelectTrigger className="min-h-[44px]">
                  <SelectValue placeholder="All types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="quote">Quotation / 見積書</SelectItem>
                  <SelectItem value="invoice">Invoice / 請求書</SelectItem>
                  <SelectItem value="delivery">Delivery Note / 納品書</SelectItem>
                  <SelectItem value="receipt">Receipt / 領収書</SelectItem>
                  <SelectItem value="fax">Fax Cover Sheet / FAX送信票</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Issue Date From</Label>
              <Input type="date" className="min-h-[44px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Issue Date To</Label>
              <Input type="date" className="min-h-[44px]" />
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Payment Status</Label>
              <Select>
                <SelectTrigger className="min-h-[44px]">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="unpaid">Unpaid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Created By</Label>
              <Select>
                <SelectTrigger className="min-h-[44px]">
                  <SelectValue placeholder="All users" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="sasaki">Sasaki</SelectItem>
                  <SelectItem value="takahashi">Takahashi</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <Button className="bg-blue-600 hover:bg-blue-700 min-h-[44px]">
              <Search className="size-4 mr-2" />
              Search
            </Button>
            <Button variant="outline" className="min-h-[44px]">
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Mobile Filter Drawer */}
      <div className="md:hidden">
        <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
          <SheetTrigger asChild>
            <Button className="w-full gap-2 min-h-[44px]">
              <Filter className="size-4" />
              Open Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>Search & Filter</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-4 overflow-y-auto max-h-[calc(80vh-140px)]">
              <div className="space-y-2">
                <Label className="text-sm">Company Name</Label>
                <Input placeholder="Search by company" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Customer Name</Label>
                <Input placeholder="Search by customer" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Document No.</Label>
                <Input placeholder="Search by number" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Document Type</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="All types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="quote">Quotation / 見積書</SelectItem>
                    <SelectItem value="invoice">Invoice / 請求書</SelectItem>
                    <SelectItem value="delivery">Delivery Note / 納品書</SelectItem>
                    <SelectItem value="receipt">Receipt / 領収書</SelectItem>
                    <SelectItem value="fax">Fax Cover Sheet / FAX送信票</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Issue Date From</Label>
                <Input type="date" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Issue Date To</Label>
                <Input type="date" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Payment Status</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="All statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="paid">Paid</SelectItem>
                    <SelectItem value="unpaid">Unpaid</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Created By</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="All users" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Users</SelectItem>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="sasaki">Sasaki</SelectItem>
                    <SelectItem value="takahashi">Takahashi</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex gap-3 mt-6 sticky bottom-0 bg-white pt-4">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 min-h-[44px]" onClick={() => setFilterOpen(false)}>
                <Search className="size-4 mr-2" />
                Apply Filters
              </Button>
              <Button variant="outline" className="flex-1 min-h-[44px]">
                Reset
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Documents Table/Cards */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <CardTitle className="text-base md:text-lg">Document List ({documents.length} items)</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="gap-2 min-h-[44px] flex-1 md:flex-none">
                <Download className="size-4" />
                <span className="hidden sm:inline">Export CSV</span>
              </Button>
              <Button variant="outline" size="sm" className="gap-2 min-h-[44px] flex-1 md:flex-none">
                <FileText className="size-4" />
                <span className="hidden sm:inline">Export PDF</span>
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Issue Date</TableHead>
                  <TableHead>Document Type</TableHead>
                  <TableHead>Document No.</TableHead>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Customer Name</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Created By</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc, index) => (
                  <TableRow key={index} className="min-h-[44px]">
                    <TableCell>{doc.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getTypeColor(doc.type)}>
                        {doc.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{doc.number}</TableCell>
                    <TableCell>{doc.company}</TableCell>
                    <TableCell>{doc.customer}</TableCell>
                    <TableCell className="font-semibold">{doc.amount}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(doc.status)}>
                        {doc.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{doc.creator}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Eye className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <FileText className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Copy className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                          <X className="size-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {documents.map((doc, index) => (
              <Card key={index} className="p-4">
                <div className="space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-semibold text-sm mb-1">{doc.number}</div>
                      <Badge variant="outline" className={`${getTypeColor(doc.type)} text-xs`}>
                        {doc.type}
                      </Badge>
                    </div>
                    <Badge variant="outline" className={`${getStatusColor(doc.status)} text-xs`}>
                      {doc.status}
                    </Badge>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Company:</span>
                      <span className="font-medium text-right">{doc.company}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Amount:</span>
                      <span className="font-semibold">{doc.amount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span>{doc.date}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Created By:</span>
                      <span>{doc.creator}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t">
                    <Button variant="outline" size="sm" className="flex-1 gap-1 min-h-[44px]">
                      <FileText className="size-4" />
                      PDF
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 gap-1 min-h-[44px]">
                      <Eye className="size-4" />
                      Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}