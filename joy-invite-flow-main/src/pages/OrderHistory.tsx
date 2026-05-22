import { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Calendar, DollarSign } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/AuthContext';
import { formatUSDToINR } from '@/lib/utils';
import { toast } from 'sonner';

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

export default function OrderHistory() {
  const { user, isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (isAuthenticated && user?.id) {
      fetchOrders();
    }
  }, [isAuthenticated, user]);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_BASE}/orders/${user.id}`);
      setOrders(res.data);
    } catch (error) {
      toast.error('Failed to load order history');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
          <p className="mt-2 text-muted-foreground">Please login to view your orders</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-3">
        <Package className="h-8 w-8" />
        <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
      </div>
      <p className="mt-1 text-muted-foreground">{orders.length} order{orders.length !== 1 ? 's' : ''} found</p>

      {orders.length === 0 ? (
        <div className="mt-8 text-center">
          <Package className="mx-auto h-16 w-16 text-muted-foreground/40" />
          <h2 className="mt-4 text-xl font-semibold">No orders yet</h2>
          <p className="text-muted-foreground">Start shopping to see your order history here</p>
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          {orders.map((order, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <CardTitle className="text-lg">Order #{order._id.toString().slice(-8)}</CardTitle>
                    <Badge variant={order.status === 'pending' ? 'secondary' : 'default'}>
                      {order.status}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold">{formatUSDToINR(order.totalAmount)}</p>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.products.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 border-b pb-4 last:border-b-0">
                      <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover" />
                      <div className="flex-1">
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{formatUSDToINR(item.price * item.quantity)}</p>
                        <p className="text-sm text-muted-foreground">{formatUSDToINR(item.price)} each</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}