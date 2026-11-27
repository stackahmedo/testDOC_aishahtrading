import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { UserPlus, Edit, Trash2, Lock } from "lucide-react";

const users = [
  { id: "U001", username: "admin", displayName: "Admin User", role: "Admin", status: "Active", lastLogin: "2024-06-30 15:45" },
  { id: "U002", username: "sasaki", displayName: "Sasaki Taro", role: "Manager", status: "Active", lastLogin: "2024-06-30 14:20" },
  { id: "U003", username: "takahashi", displayName: "Takahashi Hanako", role: "Staff", status: "Active", lastLogin: "2024-06-30 13:10" },
  { id: "U004", username: "yamamoto", displayName: "Yamamoto Kenji", role: "Staff", status: "Active", lastLogin: "2024-06-29 17:30" },
  { id: "U005", username: "viewer01", displayName: "Guest Viewer", role: "Viewer", status: "Active", lastLogin: "2024-06-28 10:15" },
  { id: "U006", username: "tanaka", displayName: "Tanaka Yuki", role: "Staff", status: "Inactive", lastLogin: "2024-05-20 16:45" },
];

export default function UserManagementPage() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">User Management</h2>
          <p className="text-sm text-gray-600 mt-1">Manage user accounts and permissions</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <UserPlus className="size-4 mr-2" />
              Add New User
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New User</DialogTitle>
              <DialogDescription>
                Create a new user account
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>User ID</Label>
                <Input placeholder="Auto-generated" disabled />
              </div>
              <div className="space-y-2">
                <Label>Username *</Label>
                <Input placeholder="Enter username" />
              </div>
              <div className="space-y-2">
                <Label>Display Name *</Label>
                <Input placeholder="Enter display name" />
              </div>
              <div className="space-y-2">
                <Label>Password *</Label>
                <Input type="password" placeholder="Enter password" />
              </div>
              <div className="space-y-2">
                <Label>Confirm Password *</Label>
                <Input type="password" placeholder="Confirm password" />
              </div>
              <div className="space-y-2">
                <Label>Role *</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="manager">Manager</SelectItem>
                    <SelectItem value="staff">Staff</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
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
              <div className="flex gap-3 justify-end pt-4">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Create User
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Role Permissions Info */}
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border rounded-lg">
              <Badge className="bg-red-100 text-red-700 mb-2">Admin</Badge>
              <p className="text-sm text-gray-600">Full system access including user management and settings</p>
            </div>
            <div className="p-4 border rounded-lg">
              <Badge className="bg-blue-100 text-blue-700 mb-2">Manager</Badge>
              <p className="text-sm text-gray-600">Create, edit, delete documents and manage customers/products</p>
            </div>
            <div className="p-4 border rounded-lg">
              <Badge className="bg-green-100 text-green-700 mb-2">Staff</Badge>
              <p className="text-sm text-gray-600">Create and edit documents, view customer/product data</p>
            </div>
            <div className="p-4 border rounded-lg">
              <Badge className="bg-gray-100 text-gray-700 mb-2">Viewer</Badge>
              <p className="text-sm text-gray-600">Read-only access to documents and reports</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>User List ({users.length} users)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User ID</TableHead>
                  <TableHead>Username</TableHead>
                  <TableHead>Display Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.id}</TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.displayName}</TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={
                          user.role === "Admin" ? "bg-red-100 text-red-700" :
                          user.role === "Manager" ? "bg-blue-100 text-blue-700" :
                          user.role === "Staff" ? "bg-green-100 text-green-700" :
                          "bg-gray-100 text-gray-700"
                        }
                      >
                        {user.role}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={user.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"}
                      >
                        {user.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-gray-600">{user.lastLogin}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Edit className="size-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Lock className="size-4" />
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
