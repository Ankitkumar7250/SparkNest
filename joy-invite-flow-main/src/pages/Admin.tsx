import { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Trash2, Search, Plus, Users, Package, ShoppingCart, Edit } from 'lucide-react';
import { formatUSDToINR } from '@/lib/utils';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Admin() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    category: 'electronics',
    subCategory: 'mobiles',
    stock: '',
    description: ''
  });
  const [editProduct, setEditProduct] = useState({
    name: '',
    price: '',
    image: '',
    category: 'electronics',
    subCategory: 'mobiles',
    stock: '',
    description: ''
  });

  useEffect(() => {
    if (!isAuthenticated || !(user?.isAdmin || user?.isSystemAdmin)) {
      navigate('/login');
      return;
    }
    fetchProducts();
    fetchUsers();
    fetchOrders();
  }, [isAuthenticated, user, navigate]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get('/api/products');
      setProducts(res.data);
    } catch (error) {
      toast.error('Failed to load products');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get('/api/admin/users');
      setUsers(res.data);
    } catch (error) {
      toast.error('Failed to load users');
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('/api/admin/orders');
      setOrders(res.data);
    } catch (error) {
      toast.error('Failed to load orders');
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.subCategory.toLowerCase().includes(search.toLowerCase())
  );

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', newProduct);
      toast.success('Product added');
      setNewProduct({ name: '', price: '', image: '', category: 'electronics', subCategory: 'mobiles', stock: '', description: '' });
      setShowAddForm(false);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to add product');
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await axios.delete(`/api/products/${id}`);
      toast.success('Product deleted');
      fetchProducts();
    } catch (error) {
      toast.error('Failed to delete product');
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await axios.delete(`/api/admin/users/${userId}`);
      toast.success('User deleted');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  const handleEditProduct = (product) => {
    setEditProduct({
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
      subCategory: product.subCategory,
      stock: product.stock || '',
      description: product.description
    });
    setEditingProduct(product);
    setShowEditDialog(true);
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/products/${editingProduct.id}`, editProduct);
      toast.success('Product updated');
      setShowEditDialog(false);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      toast.error('Failed to update product');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground">Manage your SparkNest store</p>
          {user?.role && (
            <p className="mt-1 text-sm text-muted-foreground">Role: <span className="font-semibold">{user.role}</span></p>
          )}
        </div>
      </div>

      <Tabs defaultValue="products" className="mt-6">
        <TabsList>
          <TabsTrigger value="products">
            <Package className="h-4 w-4 mr-2" />
            Products ({products.length})
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="h-4 w-4 mr-2" />
            Users ({users.length})
          </TabsTrigger>
          <TabsTrigger value="orders">
            <ShoppingCart className="h-4 w-4 mr-2" />
            Orders ({orders.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-6">
          <div className="flex gap-2 mb-4">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search products..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <Button onClick={() => setShowAddForm(!showAddForm)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>

          {showAddForm && (
            <div className="mb-6 p-4 border rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Add New Product</h2>
              <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} required />
                <Input type="number" placeholder="Price" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} required />
                <Input placeholder="Image URL" value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} required />
                <Input type="number" placeholder="Stock" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} required />
                <select value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} className="border rounded px-3 py-2">
                  <option value="electronics">Electronics</option>
                  <option value="clothing">Clothing</option>
                </select>
                <Input placeholder="Subcategory" value={newProduct.subCategory} onChange={(e) => setNewProduct({...newProduct, subCategory: e.target.value})} required />
                <Input placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} />
                <Button type="submit" className="md:col-span-2">Add Product</Button>
              </form>
            </div>
          )}

          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.name} className="h-10 w-10 rounded-md object-cover" />
                        <span className="font-medium text-sm">{p.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="capitalize text-sm text-muted-foreground">{p.subCategory}</TableCell>
                    <TableCell className="text-right tabular-nums font-medium">{formatUSDToINR(p.price)}</TableCell>
                    <TableCell>
                      <Badge variant={p.stock > 0 ? 'default' : 'secondary'}>
                        {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditProduct(p)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDeleteProduct(p.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Product</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleUpdateProduct} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input placeholder="Product Name" value={editProduct.name} onChange={(e) => setEditProduct({...editProduct, name: e.target.value})} required />
              <Input type="number" placeholder="Price" value={editProduct.price} onChange={(e) => setEditProduct({...editProduct, price: e.target.value})} required />
              <Input placeholder="Image URL" value={editProduct.image} onChange={(e) => setEditProduct({...editProduct, image: e.target.value})} required />
              <Input type="number" placeholder="Stock" value={editProduct.stock} onChange={(e) => setEditProduct({...editProduct, stock: e.target.value})} required />
              <select value={editProduct.category} onChange={(e) => setEditProduct({...editProduct, category: e.target.value})} className="border rounded px-3 py-2">
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
              </select>
              <Input placeholder="Subcategory" value={editProduct.subCategory} onChange={(e) => setEditProduct({...editProduct, subCategory: e.target.value})} required />
              <Input placeholder="Description" value={editProduct.description} onChange={(e) => setEditProduct({...editProduct, description: e.target.value})} />
              <Button type="submit" className="md:col-span-2">Update Product</Button>
            </form>
          </DialogContent>
        </Dialog>

        <TabsContent value="users" className="mt-6">
          <div className="flex gap-2 mb-4">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search users..." className="pl-9" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
            </div>
          </div>

          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-12" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell className="font-medium">{u.name}</TableCell>
                    <TableCell>{u.email}</TableCell>
                    <TableCell>
                      <Badge variant={u.isAdmin ? 'default' : 'secondary'}>
                        {u.role || 'user'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="default">Active</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => handleDeleteUser(u.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Products</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((o, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-mono text-sm">{o._id.toString().slice(-8)}</TableCell>
                    <TableCell>{o.userId}</TableCell>
                    <TableCell>{o.products?.length || 0} items</TableCell>
                    <TableCell className="text-right tabular-nums font-medium">{formatUSDToINR(o.totalAmount)}</TableCell>
                    <TableCell>
                      <Badge variant={o.status === 'pending' ? 'secondary' : 'default'}>
                        {o.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
