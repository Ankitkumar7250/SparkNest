import { createContext, useContext, useState, ReactNode, useCallback, useEffect } from 'react';
import axios from 'axios';
import { Product } from '@/data/products';
import { useAuth } from './AuthContext';
import { toast } from 'sonner';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => Promise<void>;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  placeOrder: () => Promise<boolean>;
  loadCart: () => Promise<void>;
  totalItems: number;
  totalPrice: number;
  isLoading: boolean;
}

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:4000/api";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();

  // Load cart from database when user logs in
  const loadCart = useCallback(async () => {
    if (!user?.id) return;

    try {
      const response = await axios.get(`${API_BASE}/cart/${user.id}`);
      const cartData = response.data;

      if (cartData.products && cartData.products.length > 0) {
        const cartItems: CartItem[] = cartData.products.map((item: any) => ({
          product: {
            id: parseInt(item.productId),
            name: item.name,
            price: item.price,
            description: item.description || '',
            category: item.category || 'general',
            subCategory: item.subCategory || 'general',
            image: item.image || '',
            rating: item.rating || 4.0,
            reviews: item.reviews || 0,
            inStock: item.inStock !== false
          },
          quantity: item.quantity
        }));
        setItems(cartItems);
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    }
  }, [user?.id]);

  // Load cart when user changes
  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const addToCart = useCallback(async (product: Product, quantity = 1) => {
    if (!user?.id) {
      toast.error('Please login to add items to cart');
      return;
    }

    setIsLoading(true);
    try {
      // Update local state immediately for better UX
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [...prev, { product, quantity }];
      });

      // Save to database
      const productData = {
        productId: product.id.toString(),
        name: product.name,
        price: product.price,
        quantity,
        description: product.description,
        category: product.category,
        subCategory: product.subCategory,
        image: product.image,
        rating: product.rating,
        reviews: product.reviews,
        inStock: product.inStock
      };

      await axios.post(`${API_BASE}/cart`, {
        userId: user.id,
        product: productData
      });

      toast.success('Added to cart!');
    } catch (error: any) {
      // Revert local state on error
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: Math.max(0, i.quantity - quantity) } : i
          ).filter(i => i.quantity > 0);
        }
        return prev;
      });
      toast.error(error.response?.data?.message || 'Failed to add to cart');
    } finally {
      setIsLoading(false);
    }
  }, [user?.id]);

  const removeFromCart = useCallback((productId: number) => {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const placeOrder = useCallback(async () => {
    if (!user?.id) {
      toast.error('Please login to place order');
      return false;
    }

    if (items.length === 0) {
      toast.error('Cart is empty');
      return false;
    }

    setIsLoading(true);
    try {
      await axios.post(`${API_BASE}/order`, { userId: user.id });
      setItems([]); // Clear local cart
      toast.success('Order placed successfully!');
      return true;
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to place order');
      return false;
    } finally {
      setIsLoading(false);
    }
  }, [user?.id, items.length]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      placeOrder,
      loadCart,
      totalItems,
      totalPrice,
      isLoading
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
