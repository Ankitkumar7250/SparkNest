import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { MongoClient } from "mongodb";

const app = express();
app.use(cors({
  origin: "*",
  credentials: true
}));
app.use(express.json());

const MONGO_URI = "mongodb://localhost:27017";
const DB_NAME = "SparkNest_db";
const JWT_SECRET = process.env.JWT_SECRET || "very-secure-test-secret";
const PORT = process.env.PORT || 4000;

const BCRYPT_SALT_ROUNDS = Number(process.env.BCRYPT_SALT_ROUNDS || 8);

const client = new MongoClient(MONGO_URI, {
  maxPoolSize: 20,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  wtimeoutMS: 2500,
});

try {
  await client.connect();
  console.log("✅ MongoDB connected successfully");
} catch (error) {
  console.error("❌ MongoDB connection failed:", error.message);
  process.exit(1);
}

const db = client.db(DB_NAME);
const users = db.collection("users");
const products = db.collection("products");
const orders = db.collection("orders");
const cart = db.collection("cart");

const createIndexes = async () => {
  try {
    if (!await users.indexExists("email_1")) {
      await users.createIndex({ email: 1 }, { unique: true });
    }

    if (!await products.indexExists("id_1")) {
      await products.createIndex({ id: 1 }, { unique: true });
    }

    if (!await cart.indexExists("userId_1")) {
      await cart.createIndex({ userId: 1 });
    }

    if (!await orders.indexExists("userId_1")) {
      await orders.createIndex({ userId: 1 });
    }

    console.log("✅ Indexes created for performance");
  } catch (error) {
    console.error("❌ Index creation failed:", error.message);
  }
};
await createIndexes();

const seedProducts = async () => {
  try {
    const count = await products.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        { id: 1, name: 'Galaxy Ultra S24', price: 1199, description: 'Flagship smartphone', category: 'electronics', subCategory: 'mobiles', image: 'https://images.unsplash.com/photo-1511707171128-ed47d70af3cb?w=400&h=400&fit=crop&auto=format&q=80', rating: 4.8, reviews: 342, stock: 50 },
        { id: 2, name: 'iPhone 15 Pro Max', price: 1099, description: 'A17 Pro chip', category: 'electronics', subCategory: 'mobiles', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&auto=format&q=80', rating: 4.9, reviews: 567, stock: 30 },
        { id: 21, name: 'MacBook Pro 16" M3 Max', price: 3499, description: '40-core GPU', category: 'electronics', subCategory: 'laptops', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop&auto=format&q=80', rating: 4.9, reviews: 456, stock: 15 },
        { id: 61, name: 'Classic White T-Shirt', price: 25, description: 'Cotton t-shirt', category: 'clothing', subCategory: 'men', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&auto=format&q=80', rating: 4.5, reviews: 123, stock: 100 },
        { id: 81, name: 'Floral Summer Dress', price: 45, description: 'Light summer dress', category: 'clothing', subCategory: 'women', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop&auto=format&q=80', rating: 4.6, reviews: 89, stock: 75 },
        { id: 101, name: 'Kids Denim Jacket', price: 35, description: 'Stylish jacket', category: 'clothing', subCategory: 'kids', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=400&fit=crop&auto=format&q=80', rating: 4.4, reviews: 67, stock: 40 },
      ];
      await products.insertMany(sampleProducts);
      console.log('Seeded products');
    }
  } catch (error) {
    console.error('❌ Error seeding products:', error.message);
  }
};

const seedUsers = async () => {
  try {
    const count = await users.countDocuments();
    if (count === 0) {
      const sampleUsers = [
        {
          name: "Admin User",
          email: "ankitadmin8165@gmail.com",
          password: "admin123",  // Plaintext for dev
          passwordHash: await bcrypt.hash("admin123", 10),
          role: "admin",
          isAdmin: true,
          isSystemAdmin: false,
          isActive: true,
          createdAt: new Date(),
          lastLoginAt: new Date(),
        },
        {
          name: "Sample User",
          email: "user@example.com",
          password: "user123",  // Plaintext for dev
          passwordHash: await bcrypt.hash("user123", 10),
          role: "user",
          isAdmin: false,
          isSystemAdmin: false,
          isActive: true,
          createdAt: new Date(),
          lastLoginAt: new Date(),
        },
      ];
      await users.insertMany(sampleUsers);
      console.log('Seeded users');
    }
  } catch (error) {
    console.error('❌ Error seeding users:', error.message);
  }
};

const seedCartAndOrders = async () => {
  try {
    const cartCount = await cart.countDocuments();
    if (cartCount === 0) {
      const sampleCart = {
        userId: "sampleUserId",  // Use a placeholder; in real app, use actual user ID
        products: [
          { productId: 1, name: "Galaxy Ultra S24", price: 1199, quantity: 1 },
          { productId: 61, name: "Classic White T-Shirt", price: 25, quantity: 2 },
        ],
      };
      await cart.insertOne(sampleCart);
      console.log('Seeded sample cart');
    }

    const orderCount = await orders.countDocuments();
    if (orderCount === 0) {
      const sampleOrder = {
        userId: "sampleUserId",
        products: [
          { productId: 2, name: "iPhone 15 Pro Max", price: 1099, quantity: 1 },
        ],
        totalAmount: 1099,
        status: "pending",
        createdAt: new Date(),
      };
      await orders.insertOne(sampleOrder);
      console.log('Seeded sample order');
    }
  } catch (error) {
    console.error('❌ Error seeding cart and orders:', error.message);
  }
};

try {
  await seedProducts();
  await seedUsers();
  await seedCartAndOrders();
  console.log("✅ Database seeded successfully");
} catch (error) {
  console.error("❌ Database seeding failed:", error.message);
}

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' });
  }
  const token = authHeader.substring(7);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const requireAdmin = async (req, res, next) => {
  const userDoc = await users.findOne({ _id: require('mongodb').ObjectId(req.user.uid) });
  if (!userDoc || !(userDoc.isAdmin || userDoc.isSystemAdmin)) {
    return res.status(403).json({ message: 'Admin/System-Admin access required' });
  }
  next();
};

const verifyPassword = async (password, userDoc) => {
  if (!userDoc) return false;
  if (userDoc.passwordHash) {
    return await bcrypt.compare(password, userDoc.passwordHash);
  }
  if (typeof userDoc.password === 'string') {
    return password === userDoc.password;
  }
  return false;
};

const makeUser = (doc) => ({
  id: doc._id.toString(),
  name: doc.name,
  email: doc.email,
  role: doc.role || 'user',
  isAdmin: doc.isAdmin || false,
  isSystemAdmin: doc.isSystemAdmin || false,
});

const signToken = (user) => jwt.sign({ uid: user.id, email: user.email }, JWT_SECRET, { expiresIn: "7d" });

app.post("/api/register", async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "All fields required" });
  if (password.length < 6) return res.status(400).json({ message: "Password min 6 chars" });

  const normalizedEmail = email.toLowerCase();
  const existing = await users.findOne({ email: normalizedEmail });
  if (existing) return res.status(409).json({ message: "Email already registered" });

  const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  const now = new Date();
  // ✅ Updated: Use role from body, default to "user"
  const userRole = role || "user";
  const isAdmin = userRole === "admin" || normalizedEmail === 'admin@sparknest.com';
  const isSystemAdmin = userRole === "systemAdmin" || normalizedEmail === 'systemadmin@sparknest.com';

  const insert = await users.insertOne({
    name,
    email: normalizedEmail,
    password,           // Original password (plaintext - for development only)
    passwordHash,
    role: userRole,
    createdAt: now,
    lastLoginAt: now,
    isActive: true,
    isAdmin,
    isSystemAdmin,
  });

  const user = makeUser({ name, _id: insert.insertedId, email: normalizedEmail, role: userRole, isAdmin, isSystemAdmin });
  const token = signToken(user);
  res.status(201).json({ user, token, message: "User created successfully" });  // Added message per prompt
});

app.post("/api/register-system-admin", async (req, res) => {
  const { name, email, password, secretKey } = req.body;
  if (!name || !email || !password || !secretKey) return res.status(400).json({ message: 'All fields required' });
  if (secretKey !== process.env.SYSTEM_ADMIN_SECRET_KEY && secretKey !== 'SYSTEM_ADMIN_SECRET_DEFAULT') {
    return res.status(401).json({ message: 'Invalid system admin secret' });
  }

  const normalizedEmail = email.toLowerCase();
  const existing = await users.findOne({ email: normalizedEmail });
  if (existing) return res.status(409).json({ message: 'Email already registered' });

  const passwordHash = await bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
  const now = new Date();
  const isSystemAdmin = true;

  const insert = await users.insertOne({
    name,
    email: normalizedEmail,
    password,           // Original password (plaintext - for development only)
    passwordHash,
    createdAt: now,
    lastLoginAt: now,
    isActive: true,
    isSystemAdmin,
    role: 'systemAdmin',
  });

  const user = makeUser({ name, _id: insert.insertedId, email: normalizedEmail, role: 'systemAdmin', isSystemAdmin, isAdmin: false });
  const token = signToken(user);
  res.status(201).json({ user, token });
});

app.post("/api/register-owner", async (req, res) => {
  res.status(404).json({ message: 'Use /api/register-system-admin' });
});

// Admin users endpoints
app.get("/api/admin/users", verifyToken, requireAdmin, async (req, res) => {
  const allUsers = await users.find().toArray();
  res.json(allUsers.map(makeUser));
});

app.delete("/api/admin/users/:userId", verifyToken, requireAdmin, async (req, res) => {
  const userId = req.params.userId;
  const result = await users.deleteOne({ _id: require('mongodb').ObjectId(userId) });
  if (result.deletedCount === 0) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted" });
});

// Orders endpoints for users
app.get("/api/orders/:userId", verifyToken, async (req, res) => {
  const userId = req.params.userId;
  const userOrders = await orders.find({ userId }).toArray();
  res.json(userOrders);
});

// Admin orders view
app.get("/api/admin/orders", verifyToken, requireAdmin, async (req, res) => {
  const allOrders = await orders.find().toArray();
  res.json(allOrders);
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "All fields required" });

  const normalizedEmail = normalizeEmail(email);
  const userDoc = await users.findOne({ email: normalizedEmail, isActive: true });
  if (!userDoc) return res.status(401).json({ message: "Invalid credentials" });

  const valid = await verifyPassword(password, userDoc);
  if (!valid) return res.status(401).json({ message: "Invalid credentials" });

  if (userDoc.role !== "admin" && !userDoc.isAdmin) {
    return res.status(403).json({ message: "Access denied. Not admin" });
  }

  await users.updateOne({ _id: userDoc._id }, { $set: { lastLoginAt: new Date() } });

  const user = makeUser(userDoc);
  const token = signToken(user);
  res.json({ user, token, message: "Admin login success" });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "All fields required" });

  const normalizedEmail = normalizeEmail(email);
  console.log("🔍 Login attempt:", normalizedEmail);
  
  const userDoc = await users.findOne({ email: normalizedEmail, isActive: true });
  if (!userDoc) {
    console.log("❌ User not found:", normalizedEmail);
    return res.status(401).json({ message: "Invalid credentials" });
  }
  
  console.log("✅ User found:", userDoc.name, "| Email:", userDoc.email);
  console.log("📝 Has passwordHash:", !!userDoc.passwordHash, "| Has password field:", !!userDoc.password);

  const valid = await verifyPassword(password, userDoc);
  console.log("🔑 Password valid:", valid);
  
  if (!valid) return res.status(401).json({ message: "Invalid credentials" });

  await users.updateOne({ _id: userDoc._id }, { $set: { lastLoginAt: new Date() } });

  const user = makeUser(userDoc);
  const token = signToken(user);
  res.json({ user, token, message: "Login success" });
});

// Products endpoints
app.get("/api/products", async (req, res) => {
  console.log("Products endpoint hit");
  const allProducts = await products.find().toArray();
  console.log(`Found ${allProducts.length} products`);
  res.json(allProducts);
});

app.post("/api/products", verifyToken, requireAdmin, async (req, res) => {
  const { name, price, image, category, subCategory, stock, description } = req.body;
  if (!name || !price || !image || !category || !subCategory) {
    return res.status(400).json({ message: 'Required fields: name, price, image, category, subCategory' });
  }
  const newProduct = {
    id: Date.now(), // simple id
    name,
    price: parseFloat(price),
    image,
    category,
    subCategory,
    stock: stock ? parseInt(stock) : 0,
    description: description || '',
    createdAt: new Date()
  };
  await products.insertOne(newProduct);
  res.status(201).json(newProduct);
});

app.get("/api/products/:id", async (req, res) => {
  const product = await products.findOne({ id: parseInt(req.params.id) });
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// ✅ Added: Update Product API (per prompt)
app.put("/api/products/:id", verifyToken, requireAdmin, async (req, res) => {
  const { name, price, category, subCategory, image, stock, description } = req.body;
  const productId = parseInt(req.params.id);

  const updateData = {};
  if (name) updateData.name = name;
  if (price) updateData.price = parseFloat(price);
  if (category) updateData.category = category;
  if (subCategory) updateData.subCategory = subCategory;
  if (image) updateData.image = image;
  if (stock !== undefined) updateData.stock = parseInt(stock);
  if (description) updateData.description = description;

  const result = await products.updateOne({ id: productId }, { $set: updateData });
  if (result.matchedCount === 0) return res.status(404).json({ message: "Product not found" });

  res.json({ message: "Product updated" });
});

// ✅ Added: Delete Product API (per prompt)
app.delete("/api/products/:id", verifyToken, requireAdmin, async (req, res) => {
  const productId = parseInt(req.params.id);

  const result = await products.deleteOne({ id: productId });
  if (result.deletedCount === 0) return res.status(404).json({ message: "Product not found" });

  res.json({ message: "Product deleted" });
});

// Cart endpoints
// ✅ Updated: Cart now uses one document per user with products array (per prompt)
app.get("/api/cart/:userId", async (req, res) => {
  const cartDoc = await cart.findOne({ userId: req.params.userId });
  res.json(cartDoc || { userId: req.params.userId, products: [] });
});

app.post("/api/cart", async (req, res) => {
  const { userId, product } = req.body;
  if (!userId || !product || !product.productId || !product.name || !product.price || !product.quantity) {
    return res.status(400).json({ message: "Invalid data: userId and product required" });
  }

  const updateResult = await cart.updateOne(
    { userId, "products.productId": product.productId },
    { $inc: { "products.$.quantity": product.quantity } }
  );

  if (updateResult.matchedCount === 0) {
    await cart.updateOne(
      { userId },
      {
        $setOnInsert: { userId },
        $push: { products: product }
      },
      { upsert: true }
    );
  }

  res.json({ message: "Product added to cart" });
});

// Orders endpoints
// ✅ Updated: Create order from cart, clear cart after (per prompt)
app.post("/api/order", async (req, res) => {
  const { userId } = req.body;
  if (!userId) return res.status(400).json({ message: "userId required" });

  const cartDoc = await cart.findOne({ userId });
  if (!cartDoc || !cartDoc.products || cartDoc.products.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const totalAmount = cartDoc.products.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = {
    userId,
    products: cartDoc.products,
    totalAmount,
    status: "pending",
    createdAt: new Date()
  };

  await orders.insertOne(order);
  await cart.deleteOne({ userId });

  res.json({ message: "Order placed successfully" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`Backend up: http://localhost:${PORT}`);
});