import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { PackagePlus, Edit, Trash2, Search, Download, Upload } from "lucide-react";

const products = [
  { code: "P001", barcode: "4901234567890", name: "Office Chair Premium", brand: "ErgoTech", category: "Furniture", unit: "pcs", cost: "¥15,000", price: "¥25,000", tax: "10%", stock: 45, status: "Active" },
  { code: "P002", barcode: "4901234567891", name: "Desk Lamp LED", brand: "LightPro", category: "Lighting", unit: "pcs", cost: "¥3,000", price: "¥5,500", tax: "10%", stock: 120, status: "Active" },
  { code: "P003", barcode: "4901234567892", name: "Computer Monitor 24in", brand: "ViewMax", category: "Electronics", unit: "pcs", cost: "¥20,000", price: "¥35,000", tax: "10%", stock: 28, status: "Active" },
  { code: "P004", barcode: "4901234567893", name: "Wireless Mouse", brand: "TechGear", category: "Electronics", unit: "pcs", cost: "¥1,500", price: "¥3,000", tax: "10%", stock: 200, status: "Active" },
  { code: "P005", barcode: "4901234567894", name: "Office Desk 150cm", brand: "WorkSpace", category: "Furniture", unit: "pcs", cost: "¥25,000", price: "¥45,000", tax: "10%", stock: 15, status: "Active" },
  { code: "P006", barcode: "4901234567895", name: "Filing Cabinet 4-Drawer", brand: "StoragePlus", category: "Storage", unit: "pcs", cost: "¥18,000", price: "¥32,000", tax: "10%", stock: 22, status: "Active" },
  { code: "P007", barcode: "4901234567896", name: "Printer Multifunctional", brand: "PrintMaster", category: "Electronics", unit: "pcs", cost: "¥35,000", price: "¥58,000", tax: "10%", stock: 12, status: "Active" },
];

export default function ProductManagementPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Product Management</h2>
          <p className="text-sm text-gray-600 mt-1">Register, edit, and manage product information</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="size-4 mr-2" />
            Import Excel
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <PackagePlus className="size-4 mr-2" />
                Add New Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Add New Product</DialogTitle>
                <DialogDescription>
                  Enter product information
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Product Code *</Label>
                    <Input placeholder="P001" />
                  </div>
                  <div className="space-y-2">
                    <Label>Barcode</Label>
                    <Input placeholder="4901234567890" />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Product Name *</Label>
                    <Input placeholder="Enter product name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Brand</Label>
                    <Input placeholder="Brand name" />
                  </div>
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="furniture">Furniture</SelectItem>
                        <SelectItem value="electronics">Electronics</SelectItem>
                        <SelectItem value="lighting">Lighting</SelectItem>
                        <SelectItem value="storage">Storage</SelectItem>
                        <SelectItem value="supplies">Office Supplies</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Unit *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select unit" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pcs">pcs</SelectItem>
                        <SelectItem value="box">box</SelectItem>
                        <SelectItem value="set">set</SelectItem>
                        <SelectItem value="kg">kg</SelectItem>
                        <SelectItem value="m">meter</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Cost Price *</Label>
                    <Input type="number" placeholder="15000" />
                  </div>
                  <div className="space-y-2">
                    <Label>Selling Price *</Label>
                    <Input type="number" placeholder="25000" />
                  </div>
                  <div className="space-y-2">
                    <Label>Tax Rate *</Label>
                    <Select defaultValue="10">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">0%</SelectItem>
                        <SelectItem value="8">8%</SelectItem>
                        <SelectItem value="10">10%</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Stock Quantity</Label>
                    <Input type="number" placeholder="0" defaultValue="0" />
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select defaultValue="active">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-3 justify-end pt-4">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    Save Product
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <div className="flex-1">
              <Input placeholder="Search by product code, name, brand, or category..." className="h-11" />
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 h-11">
              <Search className="size-4 mr-2" />
              Search
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Product Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Product List ({products.length} products)</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="size-4 mr-2" />
              Export Excel
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Code</TableHead>
                  <TableHead>Barcode</TableHead>
                  <TableHead>Product Name</TableHead>
                  <TableHead>Brand</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Cost Price</TableHead>
                  <TableHead>Selling Price</TableHead>
                  <TableHead>Tax Rate</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.code}>
                    <TableCell className="font-medium">{product.code}</TableCell>
                    <TableCell>{product.barcode}</TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>{product.brand}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>{product.unit}</TableCell>
                    <TableCell>{product.cost}</TableCell>
                    <TableCell className="font-semibold">{product.price}</TableCell>
                    <TableCell>{product.tax}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={product.stock > 20 ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}>
                        {product.stock}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-green-100 text-green-700">
                        {product.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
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
        </CardContent>
      </Card>
    </div>
  );
}
