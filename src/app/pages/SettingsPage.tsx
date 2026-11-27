import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";
import { Separator } from "../components/ui/separator";
import { Building2, FileText, Calculator, FileSpreadsheet, Download, Database, Stamp } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-xl md:text-2xl font-semibold">Settings</h2>
        <p className="text-xs md:text-sm text-gray-600 mt-1">Configure system settings and preferences</p>
      </div>

      {/* Company Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Building2 className="size-4 md:size-5 text-blue-600" />
            <CardTitle className="text-base md:text-lg">Company Information</CardTitle>
          </div>
          <CardDescription className="text-xs md:text-sm">Basic company details that appear on documents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label className="text-sm">Company Name *</Label>
                <Input placeholder="Aishah Trading Co., Ltd." defaultValue="Aishah Trading Co., Ltd." className="min-h-[44px]" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label className="text-sm">Address *</Label>
                <Textarea placeholder="Enter full address" rows={3} defaultValue="1-2-3 Chiyoda, Chiyoda-ku, Tokyo 100-0001" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Phone Number</Label>
                <Input placeholder="03-1234-5678" defaultValue="03-1234-5678" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Fax Number</Label>
                <Input placeholder="03-1234-5679" defaultValue="03-1234-5679" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Email Address</Label>
                <Input type="email" placeholder="info@aishah-trading.jp" defaultValue="info@aishah-trading.jp" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Website</Label>
                <Input placeholder="https://www.aishah-trading.jp" defaultValue="https://www.aishah-trading.jp" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Corporate Registration Number</Label>
                <Input placeholder="T1234567890123" defaultValue="T1234567890123" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Representative</Label>
                <Input placeholder="Representative name" defaultValue="Taro Aishah" className="min-h-[44px]" />
              </div>
            </div>
            <Separator />
            <div className="space-y-2">
              <Label className="text-sm">Bank Information</Label>
              <Textarea placeholder="Bank name, branch, account type, account number" rows={4} defaultValue="Bank: Tokyo Bank&#10;Branch: Chiyoda Branch&#10;Account: Savings 1234567&#10;Account Holder: Aishah Trading Co., Ltd." />
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700 min-h-[44px] w-full md:w-auto">Save Company Info</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Number Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="size-4 md:size-5 text-blue-600" />
            <CardTitle className="text-base md:text-lg">Document Number Settings</CardTitle>
          </div>
          <CardDescription className="text-xs md:text-sm">Configure automatic document numbering format</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">Quotation Prefix</Label>
                <Input placeholder="QUO" defaultValue="QUO" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Invoice Prefix</Label>
                <Input placeholder="INV" defaultValue="INV" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Delivery Note Prefix</Label>
                <Input placeholder="DEL" defaultValue="DEL" className="min-h-[44px]" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Receipt Prefix</Label>
                <Input placeholder="REC" defaultValue="REC" className="min-h-[44px]" />
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Number Format</Label>
              <Select defaultValue="yyyy-nnnn">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yyyy-nnnn">YYYY-NNNN (e.g., 2024-0001)</SelectItem>
                  <SelectItem value="yyyymmdd-nnn">YYYYMMDD-NNN (e.g., 20240630-001)</SelectItem>
                  <SelectItem value="nnnnnn">NNNNNN (e.g., 000001)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Auto-increment on Save</p>
                <p className="text-sm text-gray-600">Automatically increment document numbers</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700 min-h-[44px] w-full md:w-auto">Save Number Settings</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tax Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Calculator className="size-5 text-blue-600" />
            <CardTitle>Tax Settings</CardTitle>
          </div>
          <CardDescription>Configure tax rates and calculations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Default Tax Rate</Label>
              <Select defaultValue="10">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0% (Tax-free)</SelectItem>
                  <SelectItem value="8">8% (Reduced Rate)</SelectItem>
                  <SelectItem value="10">10% (Standard Rate)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Tax Calculation Method</Label>
              <Select defaultValue="item">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="item">Calculate per item</SelectItem>
                  <SelectItem value="total">Calculate on total</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Display Tax Breakdown</p>
                <p className="text-sm text-gray-600">Show separate tax amounts on documents</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700">Save Tax Settings</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* PDF Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="size-5 text-blue-600" />
            <CardTitle>PDF Settings</CardTitle>
          </div>
          <CardDescription>Configure PDF output preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Paper Size</Label>
              <Select defaultValue="a4">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a4">A4</SelectItem>
                  <SelectItem value="letter">Letter</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Show Company Stamp</p>
                <p className="text-sm text-gray-600">Display company seal on PDFs</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Show Footer</p>
                <p className="text-sm text-gray-600">Include generation info in footer</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700">Save PDF Settings</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Excel Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="size-5 text-blue-600" />
            <CardTitle>Excel Settings</CardTitle>
          </div>
          <CardDescription>Configure Excel export preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Excel Format</Label>
              <Select defaultValue="xlsx">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="xlsx">XLSX (Excel 2007+)</SelectItem>
                  <SelectItem value="xls">XLS (Excel 97-2003)</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Include Headers</p>
                <p className="text-sm text-gray-600">Add column headers to export</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex justify-end">
              <Button className="bg-blue-600 hover:bg-blue-700">Save Excel Settings</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Backup Settings */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Database className="size-5 text-blue-600" />
            <CardTitle>Backup Settings</CardTitle>
          </div>
          <CardDescription>Configure automatic backup preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Automatic Daily Backup</p>
                <p className="text-sm text-gray-600">Create daily backups at 2:00 AM</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="space-y-2">
              <Label>Backup Retention Period</Label>
              <Select defaultValue="30">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="30">30 days</SelectItem>
                  <SelectItem value="90">90 days</SelectItem>
                  <SelectItem value="365">1 year</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Download className="size-4 mr-2" />
                Download Backup Now
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">Save Backup Settings</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}