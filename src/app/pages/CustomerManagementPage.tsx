import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { UserPlus, Edit, Trash2, Search, FileText } from "lucide-react";

const customers = [
  { id: "C001", company: "Yamada Trading Co., Ltd.", contact: "Taro Yamada", phone: "03-1234-5678", email: "yamada@example.com", address: "Chiyoda-ku, Tokyo...", payment: "Net 30", status: "Active" },
  { id: "C002", company: "Sato Bussan Co., Ltd.", contact: "Hanako Sato", phone: "03-2345-6789", email: "sato@example.com", address: "Minato-ku, Tokyo...", payment: "Net 30", status: "Active" },
  { id: "C003", company: "Tanaka Industries Co., Ltd.", contact: "Jiro Tanaka", phone: "06-3456-7890", email: "tanaka@example.com", address: "Osaka City, Osaka...", payment: "Cash on Delivery", status: "Active" },
  { id: "C004", company: "Suzuki Store", contact: "Saburo Suzuki", phone: "03-4567-8901", email: "suzuki@example.com", address: "Shinjuku-ku, Tokyo...", payment: "Net 30", status: "Active" },
  { id: "C005", company: "Takahashi Seisakusho", contact: "Misaki Takahashi", phone: "052-5678-9012", email: "takahashi@example.com", address: "Nagoya City, Aichi...", payment: "Net 40", status: "Active" },
  { id: "C006", company: "Ito Trading Co., Ltd.", contact: "Kenichi Ito", phone: "092-6789-0123", email: "ito@example.com", address: "Fukuoka City, Fukuoka...", payment: "Net 30", status: "Pending" },
  { id: "C007", company: "Watanabe Industries", contact: "Yumi Watanabe", phone: "011-7890-1234", email: "watanabe@example.com", address: "Sapporo City, Hokkaido...", payment: "Cash on Delivery", status: "Active" },
];

export default function CustomerManagementPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold">Customer Management</h2>
          <p className="text-xs md:text-sm text-gray-600 mt-1">Register, edit, and manage customer information</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 min-h-[44px] w-full md:w-auto">
              <UserPlus className="size-4 mr-2" />
              Add New Customer
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Customer</DialogTitle>
              <DialogDescription>
                Enter customer information
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-sm">Customer ID</Label>
                  <Input placeholder="Auto-generated" disabled className="min-h-[44px]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-sm">Company Name *</Label>
                  <Input placeholder="Enter company name" className="min-h-[44px]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Contact Person *</Label>
                  <Input placeholder="Contact person name" className="min-h-[44px]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Phone Number *</Label>
                  <Input placeholder="03-1234-5678" className="min-h-[44px]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-sm">Email Address</Label>
                  <Input type="email" placeholder="email@example.com" className="min-h-[44px]" />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-sm">Address *</Label>
                  <Textarea placeholder="Enter address" rows={3} className="min-h-[44px]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Payment Terms</Label>
                  <Select>
                    <SelectTrigger className="min-h-[44px]">
                      <SelectValue placeholder="Select payment terms" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="net30">Net 30</SelectItem>
                      <SelectItem value="net40">Net 40</SelectItem>
                      <SelectItem value="net60">Net 60</SelectItem>
                      <SelectItem value="cod">Cash on Delivery</SelectItem>
                      <SelectItem value="advance">Advance Payment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Status</Label>
                  <Select defaultValue="active">
                    <SelectTrigger className="min-h-[44px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-sm">Notes</Label>
                  <Textarea placeholder="Additional notes" rows={3} />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} className="min-h-[44px]">
                  Cancel
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700 min-h-[44px]">
                  Save Customer
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-4 md:pt-6">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1">
              <Input placeholder="Search by company name, contact person, phone, email..." className="min-h-[44px]" />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 min-h-[44px]">
              <Search className="size-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Customer Table/Cards */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <CardTitle className="text-base md:text-lg">Customer List ({customers.length} customers)</CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1 md:flex-none min-h-[44px]">
                Import Excel
              </Button>
              <Button variant="outline" size="sm" className="flex-1 md:flex-none min-h-[44px]">
                Export Excel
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
                  <TableHead>Customer ID</TableHead>
                  <TableHead>Company Name</TableHead>
                  <TableHead>Contact Person</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Address</TableHead>
                  <TableHead>Payment Terms</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.id} className="min-h-[44px]">
                    <TableCell className="font-medium">{customer.id}</TableCell>
                    <TableCell>{customer.company}</TableCell>
                    <TableCell>{customer.contact}</TableCell>
                    <TableCell>{customer.phone}</TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell className="max-w-[200px] truncate">{customer.address}</TableCell>
                    <TableCell>{customer.payment}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={customer.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <FileText className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-600 hover:text-red-700">
                          <Trash2 className="size-4" />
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
            {customers.map((customer) => (
              <Card key={customer.id} className="p-4">
                <div className="space-y-3">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="font-semibold text-sm mb-1">{customer.company}</div>
                      <div className="text-xs text-gray-600">ID: {customer.id}</div>
                    </div>
                    <Badge variant="outline" className={`${customer.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"} text-xs`}>
                      {customer.status}
                    </Badge>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Contact:</span>
                      <span className="font-medium text-right">{customer.contact}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span>{customer.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="text-right text-xs">{customer.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Payment:</span>
                      <span>{customer.payment}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2 border-t">
                    <Button variant="outline" size="sm" className="flex-1 gap-1 min-h-[44px]">
                      <FileText className="size-4" />
                      Details
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 gap-1 min-h-[44px]">
                      <Edit className="size-4" />
                      Edit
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