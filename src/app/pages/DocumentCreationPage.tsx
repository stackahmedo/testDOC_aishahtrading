import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { FileText, Save, Printer, Download, Trash2, Eye, ChevronLeft, ChevronRight, Plus, Edit2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Badge } from "../components/ui/badge";

interface LineItem {
  no: number;
  productCode: string;
  productName: string;
  quantity: string;
  unit: string;
  unitPrice: string;
  taxRate: string;
  tax: number;
  subtotal: number;
}

export default function DocumentCreationPage() {
  const [documentType, setDocumentType] = useState("Quotation / 見積書");
  const [currentStep, setCurrentStep] = useState(1); // For mobile wizard
  const [showPdfPreview, setShowPdfPreview] = useState(false);
  const [lineItems, setLineItems] = useState<LineItem[]>(
    Array.from({ length: 15 }, (_, i) => ({
      no: i + 1,
      productCode: "",
      productName: "",
      quantity: "",
      unit: "",
      unitPrice: "",
      taxRate: "10",
      tax: 0,
      subtotal: 0,
    }))
  );

  const calculateTotals = () => {
    const subtotal = lineItems.reduce((sum, item) => sum + item.subtotal, 0);
    const tax = lineItems.reduce((sum, item) => sum + item.tax, 0);
    const total = subtotal + tax;
    return { subtotal, tax, total };
  };

  const updateLineItem = (index: number, field: keyof LineItem, value: string) => {
    const newItems = [...lineItems];
    newItems[index] = { ...newItems[index], [field]: value };

    // Calculate amounts
    if (field === "quantity" || field === "unitPrice" || field === "taxRate") {
      const quantity = parseFloat(newItems[index].quantity) || 0;
      const unitPrice = parseFloat(newItems[index].unitPrice) || 0;
      const taxRate = parseFloat(newItems[index].taxRate) || 0;
      
      const subtotal = quantity * unitPrice;
      const tax = subtotal * (taxRate / 100);
      
      newItems[index].subtotal = subtotal;
      newItems[index].tax = tax;
    }

    setLineItems(newItems);
  };

  const totals = calculateTotals();

  // Mobile wizard steps
  const totalSteps = 5;
  const stepTitles = [
    "Document Type",
    "Recipient Info",
    "Line Items",
    "Amount Review",
    "PDF Preview"
  ];

  const nextStep = () => {
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // Get filled line items for mobile view
  const filledLineItems = lineItems.filter(item => 
    item.productCode || item.productName || item.quantity
  );

  return (
    <>
      {/* Desktop/Tablet View */}
      <div className="hidden md:block space-y-4 md:space-y-6">
        {/* Document Type Selection */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base md:text-lg">
              <FileText className="size-4 md:size-5" />
              Select Document Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 flex-wrap">
              {[
                "Quotation / 見積書",
                "Invoice / 請求書",
                "Delivery Note / 納品書",
                "Receipt / 領収書",
                "Fax Cover Sheet / FAX送信票"
              ].map((type) => (
                <Button
                  key={type}
                  variant={documentType === type ? "default" : "outline"}
                  onClick={() => setDocumentType(type)}
                  className={`min-h-[44px] ${documentType === type ? "bg-blue-600 hover:bg-blue-700" : ""}`}
                >
                  {type}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Basic Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">Document No.</Label>
                <Input placeholder="Auto-generated" defaultValue="QUO-2024-0288" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Issue Date</Label>
                <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Valid Until / Payment Due</Label>
                <Input type="date" className="min-h-[44px]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Recipient Information</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">Select Customer</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="Select a customer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer1">Yamada Trading Co., Ltd.</SelectItem>
                    <SelectItem value="customer2">Sato Bussan Co., Ltd.</SelectItem>
                    <SelectItem value="customer3">Tanaka Industries Co., Ltd.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Person in Charge</Label>
                <Input placeholder="Contact person name" className="min-h-[44px]" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-sm">Subject</Label>
                <Input placeholder="Enter subject" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Payment Method</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="credit">Credit Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Delivery Date</Label>
                <Input type="date" className="min-h-[44px]" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Line Items */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Line Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">No.</TableHead>
                    <TableHead className="w-28">Product Code</TableHead>
                    <TableHead className="min-w-48">Product Name</TableHead>
                    <TableHead className="w-20">Quantity</TableHead>
                    <TableHead className="w-20">Unit</TableHead>
                    <TableHead className="w-28">Unit Price</TableHead>
                    <TableHead className="w-20">Tax Rate</TableHead>
                    <TableHead className="w-28">Tax Amount</TableHead>
                    <TableHead className="w-32">Subtotal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {lineItems.map((item, index) => (
                    <TableRow key={item.no} className="min-h-[44px]">
                      <TableCell className="text-center">{item.no}</TableCell>
                      <TableCell>
                        <Input
                          value={item.productCode}
                          onChange={(e) => updateLineItem(index, "productCode", e.target.value)}
                          placeholder="Code"
                          className="h-9"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.productName}
                          onChange={(e) => updateLineItem(index, "productName", e.target.value)}
                          placeholder="Product name"
                          className="h-9"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateLineItem(index, "quantity", e.target.value)}
                          placeholder="Qty"
                          className="h-9"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={item.unit}
                          onChange={(e) => updateLineItem(index, "unit", e.target.value)}
                          placeholder="pcs"
                          className="h-9"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          value={item.unitPrice}
                          onChange={(e) => updateLineItem(index, "unitPrice", e.target.value)}
                          placeholder="Price"
                          className="h-9"
                        />
                      </TableCell>
                      <TableCell>
                        <Select
                          value={item.taxRate}
                          onValueChange={(value) => updateLineItem(index, "taxRate", value)}
                        >
                          <SelectTrigger className="h-9">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0">0%</SelectItem>
                            <SelectItem value="8">8%</SelectItem>
                            <SelectItem value="10">10%</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-right">
                        ¥{item.tax.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-medium">
                        ¥{item.subtotal.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Totals */}
            <div className="mt-6 flex justify-end">
              <div className="w-full md:w-96 space-y-2">
                <div className="flex justify-between py-2 border-t">
                  <span className="text-gray-600 text-sm md:text-base">Subtotal:</span>
                  <span className="font-medium text-sm md:text-base">¥{totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600 text-sm md:text-base">Tax:</span>
                  <span className="font-medium text-sm md:text-base">¥{totals.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 border-t-2 border-gray-300">
                  <span className="font-semibold text-base md:text-lg">Total Amount:</span>
                  <span className="font-semibold text-lg md:text-xl text-blue-600">
                    ¥{totals.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <Textarea 
              placeholder="Enter notes" 
              rows={4}
              className="resize-none min-h-[44px]"
            />
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end flex-wrap">
          <Button variant="outline" className="gap-2 min-h-[44px]">
            <Trash2 className="size-4" />
            Clear
          </Button>
          <Button variant="outline" className="gap-2 min-h-[44px]">
            <Save className="size-4" />
            Save Draft
          </Button>
          <Button variant="outline" className="gap-2 bg-green-50 hover:bg-green-100 text-green-700 border-green-200 min-h-[44px]">
            <Eye className="size-4" />
            PDF Preview
          </Button>
          <Button variant="outline" className="gap-2 min-h-[44px]">
            <Download className="size-4" />
            Export Excel
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700 min-h-[44px]">
            <Printer className="size-4" />
            Print
          </Button>
        </div>

        {/* Footer Info */}
        <div className="text-xs md:text-sm text-gray-500 text-center py-4 border-t">
          Generated: {new Date().toLocaleDateString("en-US")} | {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })} | By: Admin User
        </div>
      </div>

      {/* Mobile View - Wizard */}
      <div className="md:hidden space-y-4">
        {/* Progress Indicator */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Step {currentStep} of {totalSteps}</span>
              <span className="text-xs text-gray-500">{stepTitles[currentStep - 1]}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Step 1: Document Type */}
        {currentStep === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Select Document Type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Quotation / 見積書",
                "Invoice / 請求書",
                "Delivery Note / 納品書",
                "Receipt / 領収書",
                "Fax Cover Sheet / FAX送信票"
              ].map((type) => (
                <Button
                  key={type}
                  variant={documentType === type ? "default" : "outline"}
                  onClick={() => setDocumentType(type)}
                  className={`w-full justify-start min-h-[52px] text-sm ${
                    documentType === type ? "bg-blue-600 hover:bg-blue-700" : ""
                  }`}
                >
                  {type}
                </Button>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Step 2: Recipient Information */}
        {currentStep === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Recipient Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm">Document No.</Label>
                <Input placeholder="Auto-generated" defaultValue="QUO-2024-0288" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Issue Date</Label>
                <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Select Customer</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="Select a customer" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer1">Yamada Trading Co., Ltd.</SelectItem>
                    <SelectItem value="customer2">Sato Bussan Co., Ltd.</SelectItem>
                    <SelectItem value="customer3">Tanaka Industries Co., Ltd.</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Person in Charge</Label>
                <Input placeholder="Contact person name" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Subject</Label>
                <Input placeholder="Enter subject" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Payment Method</Label>
                <Select>
                  <SelectTrigger className="min-h-[44px]">
                    <SelectValue placeholder="Select payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="credit">Credit Card</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Line Items */}
        {currentStep === 3 && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Line Items</CardTitle>
                <Button size="sm" className="gap-1 min-h-[36px]">
                  <Plus className="size-4" />
                  Add
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {filledLineItems.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-sm">No items added yet</p>
                  <Button size="sm" className="mt-3 gap-2">
                    <Plus className="size-4" />
                    Add First Item
                  </Button>
                </div>
              ) : (
                filledLineItems.map((item, index) => (
                  <Card key={item.no} className="p-4 bg-gray-50">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{item.productName || "Product Name"}</div>
                          <div className="text-xs text-gray-600 mt-1">Code: {item.productCode || "N/A"}</div>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit2 className="size-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <div className="text-xs text-gray-600">Quantity</div>
                          <div className="font-medium">{item.quantity} {item.unit}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">Unit Price</div>
                          <div className="font-medium">¥{parseFloat(item.unitPrice || "0").toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">Tax Rate</div>
                          <div className="font-medium">{item.taxRate}%</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-600">Total</div>
                          <div className="font-semibold text-blue-600">¥{item.subtotal.toLocaleString()}</div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
              
              {/* Quick Add Form */}
              <Card className="p-4 border-dashed">
                <div className="space-y-3">
                  <div className="text-sm font-medium">Quick Add Item</div>
                  <div className="space-y-2">
                    <Input placeholder="Product Code" className="min-h-[44px]" />
                    <Input placeholder="Product Name" className="min-h-[44px]" />
                    <div className="grid grid-cols-2 gap-2">
                      <Input type="number" placeholder="Quantity" className="min-h-[44px]" />
                      <Input placeholder="Unit" defaultValue="pcs" className="min-h-[44px]" />
                    </div>
                    <Input type="number" placeholder="Unit Price" className="min-h-[44px]" />
                    <Select defaultValue="10">
                      <SelectTrigger className="min-h-[44px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">0% Tax</SelectItem>
                        <SelectItem value="8">8% Tax</SelectItem>
                        <SelectItem value="10">10% Tax</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button className="w-full min-h-[44px]">Add Item</Button>
                  </div>
                </div>
              </Card>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Amount Confirmation */}
        {currentStep === 4 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Amount Confirmation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between py-3 border-b">
                  <span className="text-sm text-gray-600">Items Count:</span>
                  <span className="font-medium">{filledLineItems.length}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-sm text-gray-600">Subtotal:</span>
                  <span className="font-medium">¥{totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 border-b">
                  <span className="text-sm text-gray-600">Tax:</span>
                  <span className="font-medium">¥{totals.tax.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-4 border-t-2 border-gray-300">
                  <span className="font-semibold text-lg">Total Amount:</span>
                  <span className="font-semibold text-xl text-blue-600">
                    ¥{totals.total.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <Label className="text-sm">Notes (Optional)</Label>
                <Textarea 
                  placeholder="Enter additional notes" 
                  rows={4}
                  className="resize-none"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: PDF Preview */}
        {currentStep === 5 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">PDF Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-[210/297] bg-white border-2 border-gray-200 rounded-lg p-6 overflow-hidden">
                {/* A4 PDF Preview in Japanese */}
                <div className="space-y-4 text-xs">
                  <div className="text-center">
                    <h1 className="text-2xl font-bold mb-2">見積書</h1>
                    <div className="text-gray-600">Quotation</div>
                  </div>
                  
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex justify-between">
                      <span>見積番号:</span>
                      <span>QUO-2024-0288</span>
                    </div>
                    <div className="flex justify-between">
                      <span>発行日:</span>
                      <span>{new Date().toLocaleDateString("ja-JP")}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="font-bold mb-2">御中</div>
                    <div className="text-gray-600">様</div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="text-right">
                      <div className="text-lg font-bold text-blue-600">
                        合計金額: ¥{totals.total.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-600 mt-1">
                        (税込)
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mt-6 pt-4 border-t text-center">
                    Generated: {new Date().toLocaleDateString("en-US")} | {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })} | By: Admin User
                  </div>
                </div>
              </div>

              <Button 
                className="w-full min-h-[44px]" 
                onClick={() => setShowPdfPreview(true)}
              >
                <Eye className="size-4 mr-2" />
                View Full Preview
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Mobile Navigation Buttons */}
        <div className="flex gap-3 sticky bottom-20 bg-white p-4 border-t shadow-lg -mx-4">
          {currentStep > 1 && (
            <Button 
              variant="outline" 
              onClick={prevStep}
              className="flex-1 gap-2 min-h-[52px]"
            >
              <ChevronLeft className="size-4" />
              Previous
            </Button>
          )}
          
          {currentStep < totalSteps ? (
            <Button 
              onClick={nextStep}
              className="flex-1 gap-2 bg-blue-600 hover:bg-blue-700 min-h-[52px]"
            >
              Next
              <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button 
              className="flex-1 gap-2 bg-blue-600 hover:bg-blue-700 min-h-[52px]"
            >
              <Printer className="size-4" />
              Generate PDF
            </Button>
          )}
        </div>
      </div>

      {/* Full-Screen PDF Preview Modal (Mobile) */}
      <Dialog open={showPdfPreview} onOpenChange={setShowPdfPreview}>
        <DialogContent className="max-w-full h-full m-0 p-0">
          <DialogHeader className="p-4 border-b">
            <DialogTitle>PDF Preview - 見積書</DialogTitle>
          </DialogHeader>
          <div className="overflow-auto p-6">
            <div className="max-w-[210mm] mx-auto bg-white shadow-lg p-8 space-y-6">
              {/* Full Japanese A4 Document */}
              <div className="text-center border-b-2 pb-6">
                <h1 className="text-4xl font-bold mb-2">見積書</h1>
                <div className="text-lg text-gray-600">Quotation</div>
              </div>
              
              <div className="grid grid-cols-2 gap-6 text-sm">
                <div>
                  <div className="font-bold mb-2">宛先</div>
                  <div className="space-y-1">
                    <div>株式会社山田商事</div>
                    <div className="text-gray-600">御中</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="space-y-1">
                    <div>見積番号: QUO-2024-0288</div>
                    <div>発行日: {new Date().toLocaleDateString("ja-JP")}</div>
                    <div>有効期限: {new Date(Date.now() + 30*24*60*60*1000).toLocaleDateString("ja-JP")}</div>
                  </div>
                </div>
              </div>

              <div className="border-2 border-gray-300 p-6 bg-blue-50">
                <div className="text-lg font-bold text-center mb-2">御見積金額</div>
                <div className="text-3xl font-bold text-center text-blue-600">
                  ¥{totals.total.toLocaleString()}
                </div>
                <div className="text-center text-sm text-gray-600 mt-1">(税込)</div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">小計:</span>
                  <span className="font-medium">¥{totals.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">消費税:</span>
                  <span className="font-medium">¥{totals.tax.toLocaleString()}</span>
                </div>
              </div>

              <div className="text-sm border-t pt-6 text-center">
                <div className="font-bold mb-2">発行元</div>
                <div>Aishah Trading</div>
                <div className="text-gray-600 text-xs mt-2">
                  Generated: {new Date().toLocaleDateString("en-US")} | {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })} | By: Admin User
                </div>
              </div>
            </div>
          </div>
          <div className="p-4 border-t flex gap-3 sticky bottom-0 bg-white">
            <Button variant="outline" className="flex-1 min-h-[52px]" onClick={() => setShowPdfPreview(false)}>
              Close
            </Button>
            <Button className="flex-1 gap-2 bg-blue-600 hover:bg-blue-700 min-h-[52px]">
              <Download className="size-4" />
              Save
            </Button>
            <Button className="flex-1 gap-2 bg-green-600 hover:bg-green-700 min-h-[52px]">
              <Printer className="size-4" />
              Print
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
