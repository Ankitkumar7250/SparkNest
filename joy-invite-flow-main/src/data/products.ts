export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  category: string;
  subCategory: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  featured?: boolean;
}

const img = (query: string, i: number) =>
  `https://images.unsplash.com/photo-${query}?w=400&h=400&fit=crop&auto=format&q=80`;

// ── Mobiles (1-20) ──
const mobiles: Product[] = [
  { id: 1, name: 'Galaxy Ultra S24', price: 1199, originalPrice: 1399, description: 'Flagship smartphone with AI-powered camera, titanium frame, and 200MP sensor.', category: 'electronics', subCategory: 'mobiles', image: img('1511707171128-ed47d70af3cb', 1), rating: 4.8, reviews: 342, inStock: true, featured: true },
  { id: 2, name: 'iPhone 15 Pro Max', price: 1099, description: 'A17 Pro chip, 48MP camera system, titanium design with Action button.', category: 'electronics', subCategory: 'mobiles', image: img('1592750475338-74b7b21085ab', 2), rating: 4.9, reviews: 567, inStock: true, featured: true },
  { id: 3, name: 'Pixel 8 Pro', price: 899, originalPrice: 999, description: 'Google Tensor G3, best-in-class computational photography.', category: 'electronics', subCategory: 'mobiles', image: img('1598327105666-5b89351aff97', 3), rating: 4.6, reviews: 218, inStock: true },
  { id: 4, name: 'OnePlus 12', price: 799, description: 'Snapdragon 8 Gen 3, 100W SUPERVOOC charging, Hasselblad camera.', category: 'electronics', subCategory: 'mobiles', image: img('1574944985070-8f3ebc6b79d2', 4), rating: 4.5, reviews: 189, inStock: true },
  { id: 5, name: 'Xiaomi 14 Ultra', price: 749, description: 'Leica optics, 1-inch sensor, Snapdragon 8 Gen 3.', category: 'electronics', subCategory: 'mobiles', image: img('1585060544812-6b45742d762f', 5), rating: 4.4, reviews: 156, inStock: true },
  { id: 6, name: 'Samsung Galaxy A54', price: 449, description: 'Mid-range champion with OIS camera, water resistance, and 5000mAh battery.', category: 'electronics', subCategory: 'mobiles', image: img('1556656793-08538906a9f8', 6), rating: 4.3, reviews: 423, inStock: true },
  { id: 7, name: 'Nothing Phone (2)', price: 599, description: 'Unique Glyph interface, Snapdragon 8+ Gen 1, clean software.', category: 'electronics', subCategory: 'mobiles', image: img('1605236453806-6ff36851218e', 7), rating: 4.2, reviews: 134, inStock: true },
  { id: 8, name: 'Motorola Edge 40 Pro', price: 699, description: '165Hz curved OLED, 125W TurboPower, 50MP triple camera.', category: 'electronics', subCategory: 'mobiles', image: img('1546054454-aa26e2b734c7', 8), rating: 4.1, reviews: 98, inStock: true },
  { id: 9, name: 'Realme GT 5 Pro', price: 549, description: 'Snapdragon 8 Gen 3, 144Hz display, 5400mAh battery.', category: 'electronics', subCategory: 'mobiles', image: img('1512054502232-10a0a035d672', 9), rating: 4.0, reviews: 76, inStock: true },
  { id: 10, name: 'Sony Xperia 1 V', price: 1299, description: '4K OLED 120Hz, Exmor T sensor, dedicated shutter button.', category: 'electronics', subCategory: 'mobiles', image: img('1565849904461-04a58ad377e0', 10), rating: 4.3, reviews: 87, inStock: true },
  { id: 11, name: 'Oppo Find X7 Ultra', price: 849, description: 'Dual periscope cameras, Dimensity 9300, 100W charging.', category: 'electronics', subCategory: 'mobiles', image: img('1592899677112-901b65d5a00e', 11), rating: 4.4, reviews: 112, inStock: true },
  { id: 12, name: 'Vivo X100 Pro', price: 779, description: 'Zeiss optics, Dimensity 9300, aura light portrait.', category: 'electronics', subCategory: 'mobiles', image: img('1601784551446-20c9e07cdbdb', 12), rating: 4.2, reviews: 95, inStock: true },
  { id: 13, name: 'Asus ROG Phone 8', price: 999, description: 'Gaming powerhouse, 165Hz AMOLED, AeroActive Cooler.', category: 'electronics', subCategory: 'mobiles', image: img('1567581935677-3a266f51be9c', 13), rating: 4.6, reviews: 203, inStock: true },
  { id: 14, name: 'Samsung Galaxy Z Flip5', price: 999, originalPrice: 1099, description: 'Compact foldable with Flex Window, Snapdragon 8 Gen 2.', category: 'electronics', subCategory: 'mobiles', image: img('1609081219671-c8e3bfe67d2c', 14), rating: 4.3, reviews: 178, inStock: true },
  { id: 15, name: 'Google Pixel 8a', price: 499, description: 'Tensor G3, 7 years of updates, brilliant AI features.', category: 'electronics', subCategory: 'mobiles', image: img('1567581935677-3a266f51be9c', 15), rating: 4.5, reviews: 267, inStock: true },
  { id: 16, name: 'Nokia X30', price: 379, description: 'Eco-friendly smartphone with 3-day battery, PureView camera.', category: 'electronics', subCategory: 'mobiles', image: img('1580910051074-3eb694886f3b', 16), rating: 3.9, reviews: 64, inStock: true },
  { id: 17, name: 'Poco F6 Pro', price: 449, description: 'Snapdragon 8s Gen 3, 120W HyperCharge, 6.67" AMOLED.', category: 'electronics', subCategory: 'mobiles', image: img('1511707171128-ed47d70af3cb', 17), rating: 4.3, reviews: 142, inStock: true },
  { id: 18, name: 'Huawei Pura 70 Pro', price: 899, description: 'XMAGE camera, Kirin 9010, variable aperture lens.', category: 'electronics', subCategory: 'mobiles', image: img('1592750475338-74b7b21085ab', 18), rating: 4.1, reviews: 88, inStock: false },
  { id: 19, name: 'Samsung Galaxy S23 FE', price: 599, description: 'Fan Edition with flagship cameras, Exynos 2200.', category: 'electronics', subCategory: 'mobiles', image: img('1598327105666-5b89351aff97', 19), rating: 4.2, reviews: 156, inStock: true },
  { id: 20, name: 'iPhone SE 4', price: 429, description: 'A16 Bionic, OLED display, Face ID in compact form.', category: 'electronics', subCategory: 'mobiles', image: img('1574944985070-8f3ebc6b79d2', 20), rating: 4.4, reviews: 312, inStock: true },
];

// ── Laptops (21-40) ──
const laptops: Product[] = [
  { id: 21, name: 'MacBook Pro 16" M3 Max', price: 3499, description: '40-core GPU, 48GB unified memory, 22hr battery life.', category: 'electronics', subCategory: 'laptops', image: img('1517336714731-489689fd1ca8', 21), rating: 4.9, reviews: 456, inStock: true, featured: true },
  { id: 22, name: 'Dell XPS 15', price: 1799, originalPrice: 1999, description: 'Intel Core Ultra 9, OLED 3.5K display, CNC aluminum.', category: 'electronics', subCategory: 'laptops', image: img('1496181133206-80ce9b88a853', 22), rating: 4.6, reviews: 234, inStock: true },
  { id: 23, name: 'ThinkPad X1 Carbon Gen 11', price: 1649, description: 'Business ultrabook, Intel vPro, MIL-STD-810H tested.', category: 'electronics', subCategory: 'laptops', image: img('1525547719851-1f65e20c5e93', 23), rating: 4.7, reviews: 198, inStock: true },
  { id: 24, name: 'HP Spectre x360 14', price: 1499, description: '2-in-1 convertible, Intel Arc graphics, gem-cut design.', category: 'electronics', subCategory: 'laptops', image: img('1531297484001-80022131f5a1', 24), rating: 4.4, reviews: 167, inStock: true },
  { id: 25, name: 'ASUS ZenBook 14 OLED', price: 1099, description: '2.8K OLED, Intel Core Ultra 7, NumberPad 2.0 touchpad.', category: 'electronics', subCategory: 'laptops', image: img('1602080858428-57174f9431cf', 25), rating: 4.5, reviews: 189, inStock: true },
  { id: 26, name: 'Razer Blade 16', price: 2799, description: 'RTX 4080, 240Hz QHD+ display, CNC aluminum unibody.', category: 'electronics', subCategory: 'laptops', image: img('1593642702821-c8da6771f0c6', 26), rating: 4.6, reviews: 145, inStock: true, featured: true },
  { id: 27, name: 'Surface Laptop 5', price: 1299, description: 'PixelSense touchscreen, Alcantara keyboard, all-day battery.', category: 'electronics', subCategory: 'laptops', image: img('1517336714731-489689fd1ca8', 27), rating: 4.3, reviews: 212, inStock: true },
  { id: 28, name: 'Acer Swift Go 14', price: 849, description: 'Intel Core Ultra 5, 2.8K OLED, lightweight 1.3kg.', category: 'electronics', subCategory: 'laptops', image: img('1496181133206-80ce9b88a853', 28), rating: 4.2, reviews: 98, inStock: true },
  { id: 29, name: 'MSI Creator Z16', price: 2199, description: 'QHD+ 120Hz, Intel i9, RTX 4070, calibrated display.', category: 'electronics', subCategory: 'laptops', image: img('1525547719851-1f65e20c5e93', 29), rating: 4.5, reviews: 76, inStock: true },
  { id: 30, name: 'LG Gram 17', price: 1599, description: '17" display at just 1.35kg, Intel Core Ultra 7, 80Wh battery.', category: 'electronics', subCategory: 'laptops', image: img('1531297484001-80022131f5a1', 30), rating: 4.4, reviews: 134, inStock: true },
  { id: 31, name: 'MacBook Air 15" M3', price: 1299, description: '15.3" Liquid Retina, M3 chip, 18hr battery, fanless.', category: 'electronics', subCategory: 'laptops', image: img('1602080858428-57174f9431cf', 31), rating: 4.8, reviews: 378, inStock: true },
  { id: 32, name: 'Framework Laptop 16', price: 1399, description: 'Modular and repairable, choose your own ports and GPU.', category: 'electronics', subCategory: 'laptops', image: img('1593642702821-c8da6771f0c6', 32), rating: 4.3, reviews: 89, inStock: true },
  { id: 33, name: 'Samsung Galaxy Book4 Pro', price: 1449, description: 'Dynamic AMOLED 2X, Intel Core Ultra 7, Galaxy AI.', category: 'electronics', subCategory: 'laptops', image: img('1517336714731-489689fd1ca8', 33), rating: 4.4, reviews: 112, inStock: true },
  { id: 34, name: 'Alienware m18 R2', price: 2999, description: 'RTX 4090, i9-14900HX, 18" QHD+ 165Hz beast.', category: 'electronics', subCategory: 'laptops', image: img('1496181133206-80ce9b88a853', 34), rating: 4.7, reviews: 67, inStock: true },
  { id: 35, name: 'HP Pavilion Plus 14', price: 799, description: '2.8K OLED, Intel Core Ultra 5, great value ultrabook.', category: 'electronics', subCategory: 'laptops', image: img('1525547719851-1f65e20c5e93', 35), rating: 4.1, reviews: 156, inStock: true },
  { id: 36, name: 'ASUS ROG Zephyrus G16', price: 1899, description: 'RTX 4070, Intel Core Ultra 9, ROG Nebula display.', category: 'electronics', subCategory: 'laptops', image: img('1531297484001-80022131f5a1', 36), rating: 4.6, reviews: 123, inStock: true },
  { id: 37, name: 'Lenovo Yoga 9i', price: 1699, description: '4K OLED, rotating soundbar, Intel Core Ultra 7.', category: 'electronics', subCategory: 'laptops', image: img('1602080858428-57174f9431cf', 37), rating: 4.5, reviews: 145, inStock: true },
  { id: 38, name: 'Acer Predator Helios 16', price: 1999, description: 'RTX 4070, Intel i9, 240Hz QHD, 5th Gen AeroBlade.', category: 'electronics', subCategory: 'laptops', image: img('1593642702821-c8da6771f0c6', 38), rating: 4.4, reviews: 98, inStock: false },
  { id: 39, name: 'Microsoft Surface Pro 10', price: 1599, description: 'Detachable 2-in-1, Intel Core Ultra, AI features.', category: 'electronics', subCategory: 'laptops', image: img('1517336714731-489689fd1ca8', 39), rating: 4.3, reviews: 178, inStock: true },
  { id: 40, name: 'Chromebook Plus by HP', price: 499, description: 'Google AI built-in, 14" FHD IPS, Intel Core i3.', category: 'electronics', subCategory: 'laptops', image: img('1496181133206-80ce9b88a853', 40), rating: 4.0, reviews: 234, inStock: true },
];

// ── Accessories (41-60) ──
const accessories: Product[] = [
  { id: 41, name: 'Sony WH-1000XM5', price: 349, originalPrice: 399, description: 'Industry-leading noise cancellation, 30hr battery, multipoint.', category: 'electronics', subCategory: 'accessories', image: img('1505740420928-5e560c06d30e', 41), rating: 4.8, reviews: 567, inStock: true, featured: true },
  { id: 42, name: 'Apple AirPods Pro 2', price: 249, description: 'Adaptive transparency, personalized spatial audio, USB-C.', category: 'electronics', subCategory: 'accessories', image: img('1572569511254-d8f925fe2cbb', 42), rating: 4.7, reviews: 789, inStock: true },
  { id: 43, name: 'Anker 737 Power Bank', price: 109, description: '24,000mAh, 140W output, smart display, PowerIQ 4.0.', category: 'electronics', subCategory: 'accessories', image: img('1609091839311-d5365f9ff1c5', 43), rating: 4.5, reviews: 345, inStock: true },
  { id: 44, name: 'Samsung Galaxy Watch 6', price: 329, description: 'BioActive Sensor, sapphire crystal, sleep coaching.', category: 'electronics', subCategory: 'accessories', image: img('1523275335684-37898b6baf30', 44), rating: 4.4, reviews: 234, inStock: true },
  { id: 45, name: 'Logitech MX Master 3S', price: 99, description: '8K DPI, quiet clicks, MagSpeed scroll, multi-device.', category: 'electronics', subCategory: 'accessories', image: img('1527864550417-7fd91fc51a46', 45), rating: 4.7, reviews: 456, inStock: true },
  { id: 46, name: 'Belkin MagSafe 3-in-1', price: 149, description: 'Wireless charger for iPhone, Apple Watch, and AirPods.', category: 'electronics', subCategory: 'accessories', image: img('1609091839311-d5365f9ff1c5', 46), rating: 4.3, reviews: 198, inStock: true },
  { id: 47, name: 'JBL Charge 5', price: 179, description: 'Portable Bluetooth speaker, IP67, 20hr playtime.', category: 'electronics', subCategory: 'accessories', image: img('1608043152269-423dbba4e7e1', 47), rating: 4.5, reviews: 312, inStock: true },
  { id: 48, name: 'Keychron Q1 Pro', price: 199, description: 'Wireless mechanical keyboard, QMK/VIA, gasket mount.', category: 'electronics', subCategory: 'accessories', image: img('1587829741301-dc798b83add3', 48), rating: 4.6, reviews: 167, inStock: true },
  { id: 49, name: 'Apple iPad Mini 6', price: 499, description: '8.3" Liquid Retina, A15 Bionic, Apple Pencil 2 support.', category: 'electronics', subCategory: 'accessories', image: img('1544244015-0df4b3ffc6b0', 49), rating: 4.5, reviews: 289, inStock: true },
  { id: 50, name: 'DJI Osmo Action 4', price: 299, description: '4K 120fps action camera, 1/1.3" sensor, magnetic mount.', category: 'electronics', subCategory: 'accessories', image: img('1526170375885-4d8ecf77b99f', 50), rating: 4.4, reviews: 145, inStock: true },
  { id: 51, name: 'Bose QuietComfort Ultra', price: 429, description: 'Spatial audio, CustomTune, immersive sound, 24hr battery.', category: 'electronics', subCategory: 'accessories', image: img('1505740420928-5e560c06d30e', 51), rating: 4.6, reviews: 234, inStock: true },
  { id: 52, name: 'SanDisk Extreme Pro 1TB', price: 129, description: 'Portable SSD, 2000MB/s, IP65, forged aluminum.', category: 'electronics', subCategory: 'accessories', image: img('1609091839311-d5365f9ff1c5', 52), rating: 4.7, reviews: 456, inStock: true },
  { id: 53, name: 'Razer DeathAdder V3', price: 89, description: 'Ultra-light gaming mouse, Focus Pro sensor, 90hr battery.', category: 'electronics', subCategory: 'accessories', image: img('1527864550417-7fd91fc51a46', 53), rating: 4.5, reviews: 198, inStock: true },
  { id: 54, name: 'Apple Watch Ultra 2', price: 799, description: '49mm titanium, precision GPS, 36hr battery, dive computer.', category: 'electronics', subCategory: 'accessories', image: img('1523275335684-37898b6baf30', 54), rating: 4.8, reviews: 345, inStock: true },
  { id: 55, name: 'Marshall Emberton II', price: 149, description: 'Portable speaker, True Stereophonic, IP67, 30hr battery.', category: 'electronics', subCategory: 'accessories', image: img('1608043152269-423dbba4e7e1', 55), rating: 4.4, reviews: 176, inStock: true },
  { id: 56, name: 'GoPro HERO12 Black', price: 399, description: '5.3K 60fps, HyperSmooth 6.0, HDR video, GP-Log.', category: 'electronics', subCategory: 'accessories', image: img('1526170375885-4d8ecf77b99f', 56), rating: 4.5, reviews: 267, inStock: true },
  { id: 57, name: 'Satechi USB-C Hub', price: 79, description: '7-in-1 hub, 4K HDMI, SD reader, 100W PD pass-through.', category: 'electronics', subCategory: 'accessories', image: img('1609091839311-d5365f9ff1c5', 57), rating: 4.3, reviews: 312, inStock: true },
  { id: 58, name: 'Kindle Paperwhite 2024', price: 149, description: '6.8" glare-free, adjustable warm light, 16GB, waterproof.', category: 'electronics', subCategory: 'accessories', image: img('1544244015-0df4b3ffc6b0', 58), rating: 4.7, reviews: 534, inStock: true },
  { id: 59, name: 'AirTag 4-Pack', price: 99, description: 'Precision Finding, replaceable battery, built-in speaker.', category: 'electronics', subCategory: 'accessories', image: img('1572569511254-d8f925fe2cbb', 59), rating: 4.4, reviews: 678, inStock: true },
  { id: 60, name: 'Anker Soundcore Space A40', price: 79, originalPrice: 99, description: 'Adaptive ANC, Hi-Res wireless, 50hr total playtime.', category: 'electronics', subCategory: 'accessories', image: img('1505740420928-5e560c06d30e', 60), rating: 4.3, reviews: 423, inStock: true },
];

// ── Men's Clothing (61-80) ──
const menClothing: Product[] = [
  { id: 61, name: 'Merino Wool Crew Neck', price: 89, description: 'Ultra-soft 100% merino, temperature regulating, anti-odor.', category: 'clothing', subCategory: 'men', image: img('1521572163474-6864f9cf17ab', 61), rating: 4.6, reviews: 234, inStock: true, featured: true },
  { id: 62, name: 'Selvedge Denim Jeans', price: 148, description: 'Japanese selvedge denim, slim tapered fit, raw indigo.', category: 'clothing', subCategory: 'men', image: img('1542272604-787c3835535d', 62), rating: 4.5, reviews: 189, inStock: true },
  { id: 63, name: 'Oxford Button-Down Shirt', price: 79, description: 'Organic cotton oxford, classic collar, chest pocket.', category: 'clothing', subCategory: 'men', image: img('1596755094514-f87e34085b2c', 63), rating: 4.4, reviews: 267, inStock: true, featured: true },
  { id: 64, name: 'Quilted Bomber Jacket', price: 195, originalPrice: 245, description: 'Diamond quilted, brass hardware, insulated lining.', category: 'clothing', subCategory: 'men', image: img('1551028719-00167b16eac5', 64), rating: 4.7, reviews: 145, inStock: true },
  { id: 65, name: 'Stretch Chino Pants', price: 68, description: 'Performance stretch twill, flat front, wrinkle-resistant.', category: 'clothing', subCategory: 'men', image: img('1473966968600-fa801b869a1a', 65), rating: 4.3, reviews: 312, inStock: true },
  { id: 66, name: 'Linen Camp Collar Shirt', price: 72, description: 'Relaxed fit, pure linen, garment dyed, coconut buttons.', category: 'clothing', subCategory: 'men', image: img('1596755094514-f87e34085b2c', 66), rating: 4.2, reviews: 156, inStock: true },
  { id: 67, name: 'Technical Rain Shell', price: 225, description: '3-layer waterproof, taped seams, packable, 20K/20K.', category: 'clothing', subCategory: 'men', image: img('1551028719-00167b16eac5', 67), rating: 4.6, reviews: 98, inStock: true },
  { id: 68, name: 'Cashmere V-Neck Sweater', price: 165, description: 'Grade-A Mongolian cashmere, ribbed trim, relaxed fit.', category: 'clothing', subCategory: 'men', image: img('1521572163474-6864f9cf17ab', 68), rating: 4.5, reviews: 134, inStock: true },
  { id: 69, name: 'Performance Polo', price: 58, description: 'Moisture-wicking pique, UPF 50+, quick-dry, stretch.', category: 'clothing', subCategory: 'men', image: img('1596755094514-f87e34085b2c', 69), rating: 4.3, reviews: 245, inStock: true },
  { id: 70, name: 'Corduroy Trucker Jacket', price: 135, description: 'Wide wale cord, sherpa lined, brass snaps, heritage fit.', category: 'clothing', subCategory: 'men', image: img('1551028719-00167b16eac5', 70), rating: 4.4, reviews: 112, inStock: true },
  { id: 71, name: 'Heavyweight Hoodie', price: 95, description: '450GSM French terry, kangaroo pocket, double-lined hood.', category: 'clothing', subCategory: 'men', image: img('1521572163474-6864f9cf17ab', 71), rating: 4.6, reviews: 378, inStock: true },
  { id: 72, name: 'Tailored Wool Blazer', price: 295, description: 'Italian wool blend, half-canvas, notch lapel, slim fit.', category: 'clothing', subCategory: 'men', image: img('1507003211169-0a1dd7228f2d', 72), rating: 4.7, reviews: 89, inStock: true },
  { id: 73, name: 'Ripstop Cargo Shorts', price: 52, description: 'Military-grade ripstop, 6 pockets, drawcord waist.', category: 'clothing', subCategory: 'men', image: img('1473966968600-fa801b869a1a', 73), rating: 4.1, reviews: 198, inStock: true },
  { id: 74, name: 'Brushed Flannel Shirt', price: 75, description: 'Double-brushed cotton, heritage plaid, button-down collar.', category: 'clothing', subCategory: 'men', image: img('1596755094514-f87e34085b2c', 74), rating: 4.4, reviews: 223, inStock: true },
  { id: 75, name: 'Slim Fit Dress Shirt', price: 85, description: 'Wrinkle-free cotton, spread collar, barrel cuffs.', category: 'clothing', subCategory: 'men', image: img('1507003211169-0a1dd7228f2d', 75), rating: 4.3, reviews: 167, inStock: true },
  { id: 76, name: 'Down Puffer Vest', price: 145, description: '700-fill RDS down, water-resistant shell, stand collar.', category: 'clothing', subCategory: 'men', image: img('1551028719-00167b16eac5', 76), rating: 4.5, reviews: 134, inStock: true },
  { id: 77, name: 'Athletic Joggers', price: 65, description: 'Tech fleece, zippered pockets, tapered leg, stretch waist.', category: 'clothing', subCategory: 'men', image: img('1473966968600-fa801b869a1a', 77), rating: 4.4, reviews: 289, inStock: true },
  { id: 78, name: 'Pima Cotton T-Shirt', price: 38, description: 'Supima cotton, midweight, crew neck, pre-shrunk.', category: 'clothing', subCategory: 'men', image: img('1521572163474-6864f9cf17ab', 78), rating: 4.5, reviews: 456, inStock: true },
  { id: 79, name: 'Wool Overcoat', price: 345, originalPrice: 425, description: 'Italian wool-cashmere blend, knee length, fully lined.', category: 'clothing', subCategory: 'men', image: img('1507003211169-0a1dd7228f2d', 79), rating: 4.7, reviews: 76, inStock: true },
  { id: 80, name: 'Waxed Canvas Field Jacket', price: 198, description: 'British Millerain waxed cotton, moleskin collar, 4 pockets.', category: 'clothing', subCategory: 'men', image: img('1551028719-00167b16eac5', 80), rating: 4.6, reviews: 98, inStock: false },
];

// ── Women's Clothing (81-100) ──
const womenClothing: Product[] = [
  { id: 81, name: 'Silk Wrap Dress', price: 185, description: 'Mulberry silk, adjustable wrap tie, midi length, fluid drape.', category: 'clothing', subCategory: 'women', image: img('1496747611176-843222e1e57c', 81), rating: 4.7, reviews: 234, inStock: true, featured: true },
  { id: 82, name: 'High-Rise Wide Leg Jeans', price: 118, description: 'Organic cotton denim, full-length, vintage wash, no stretch.', category: 'clothing', subCategory: 'women', image: img('1509631179647-0177331693ae', 82), rating: 4.5, reviews: 312, inStock: true },
  { id: 83, name: 'Cashmere Turtleneck', price: 195, description: 'Pure cashmere, ribbed neck and cuffs, relaxed silhouette.', category: 'clothing', subCategory: 'women', image: img('1485968579996-35ef4287e5e0', 83), rating: 4.6, reviews: 178, inStock: true },
  { id: 84, name: 'Tailored Wool Trousers', price: 145, description: 'Italian wool blend, high waist, pressed crease, wide leg.', category: 'clothing', subCategory: 'women', image: img('1509631179647-0177331693ae', 84), rating: 4.4, reviews: 145, inStock: true },
  { id: 85, name: 'Leather Moto Jacket', price: 395, originalPrice: 495, description: 'Lamb leather, asymmetric zip, quilted panels, satin lined.', category: 'clothing', subCategory: 'women', image: img('1551028719-00167b16eac5', 85), rating: 4.8, reviews: 198, inStock: true, featured: true },
  { id: 86, name: 'Linen Midi Skirt', price: 78, description: 'A-line cut, pocketed, elastic waist, garment washed linen.', category: 'clothing', subCategory: 'women', image: img('1496747611176-843222e1e57c', 86), rating: 4.3, reviews: 156, inStock: true },
  { id: 87, name: 'Organic Cotton Blouse', price: 72, description: 'Puff sleeves, pearl buttons, relaxed fit, GOTS certified.', category: 'clothing', subCategory: 'women', image: img('1485968579996-35ef4287e5e0', 87), rating: 4.4, reviews: 189, inStock: true },
  { id: 88, name: 'Ponte Blazer', price: 155, description: 'Stretch ponte, single-button, lined, notch lapel.', category: 'clothing', subCategory: 'women', image: img('1509631179647-0177331693ae', 88), rating: 4.5, reviews: 134, inStock: true },
  { id: 89, name: 'Ribbed Knit Dress', price: 98, description: 'Merino wool blend, bodycon fit, mock neck, knee length.', category: 'clothing', subCategory: 'women', image: img('1496747611176-843222e1e57c', 89), rating: 4.3, reviews: 223, inStock: true },
  { id: 90, name: 'Cropped Trench Coat', price: 265, description: 'Water-resistant cotton, double-breasted, belted, storm flap.', category: 'clothing', subCategory: 'women', image: img('1551028719-00167b16eac5', 90), rating: 4.6, reviews: 112, inStock: true },
  { id: 91, name: 'Pleated Satin Skirt', price: 115, description: 'Accordion pleats, midi length, elastic waist, lustrous sheen.', category: 'clothing', subCategory: 'women', image: img('1496747611176-843222e1e57c', 91), rating: 4.4, reviews: 167, inStock: true },
  { id: 92, name: 'Oversized Denim Jacket', price: 125, description: 'Rigid cotton denim, dropped shoulders, vintage wash.', category: 'clothing', subCategory: 'women', image: img('1509631179647-0177331693ae', 92), rating: 4.5, reviews: 245, inStock: true },
  { id: 93, name: 'Silk Camisole', price: 68, description: 'Charmeuse silk, adjustable straps, lace trim, bias cut.', category: 'clothing', subCategory: 'women', image: img('1485968579996-35ef4287e5e0', 93), rating: 4.3, reviews: 198, inStock: true },
  { id: 94, name: 'Wool Cardigan', price: 135, description: 'Chunky knit, oversized fit, horn buttons, patch pockets.', category: 'clothing', subCategory: 'women', image: img('1496747611176-843222e1e57c', 94), rating: 4.5, reviews: 156, inStock: true },
  { id: 95, name: 'Performance Leggings', price: 85, description: 'Sculpting compression, high waist, hidden pocket, squat-proof.', category: 'clothing', subCategory: 'women', image: img('1509631179647-0177331693ae', 95), rating: 4.6, reviews: 389, inStock: true },
  { id: 96, name: 'Smocked Midi Dress', price: 108, description: 'Cotton voile, smocked bodice, puff sleeves, tiered skirt.', category: 'clothing', subCategory: 'women', image: img('1496747611176-843222e1e57c', 96), rating: 4.4, reviews: 178, inStock: true },
  { id: 97, name: 'Quilted Liner Jacket', price: 175, description: 'Recycled polyester, snap front, cinch waist, layering piece.', category: 'clothing', subCategory: 'women', image: img('1551028719-00167b16eac5', 97), rating: 4.3, reviews: 98, inStock: true },
  { id: 98, name: 'Tencel Jumpsuit', price: 128, description: 'Wide-leg, belted waist, back zip, sustainably made.', category: 'clothing', subCategory: 'women', image: img('1509631179647-0177331693ae', 98), rating: 4.5, reviews: 145, inStock: true },
  { id: 99, name: 'Mohair Blend Sweater', price: 142, description: 'Fuzzy texture, crew neck, dropped shoulders, relaxed fit.', category: 'clothing', subCategory: 'women', image: img('1485968579996-35ef4287e5e0', 99), rating: 4.4, reviews: 112, inStock: true },
  { id: 100, name: 'Puffer Coat Long', price: 285, originalPrice: 350, description: 'Recycled down, knee length, water-repellent, oversized hood.', category: 'clothing', subCategory: 'women', image: img('1551028719-00167b16eac5', 100), rating: 4.7, reviews: 234, inStock: true },
];

// ── Kids' Clothing (101-120) ──
const kidsClothing: Product[] = [
  { id: 101, name: 'Dinosaur Print Hoodie', price: 42, description: 'Organic cotton fleece, allover dino print, kangaroo pocket.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 101), rating: 4.6, reviews: 234, inStock: true, featured: true },
  { id: 102, name: 'Rainbow Stripe T-Shirt', price: 24, description: 'Soft jersey, multi-stripe, crew neck, pre-washed.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 102), rating: 4.4, reviews: 312, inStock: true },
  { id: 103, name: 'Denim Overall Shorts', price: 38, description: 'Stretchy denim, adjustable straps, snap buttons, easy on/off.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 103), rating: 4.5, reviews: 189, inStock: true },
  { id: 104, name: 'Waterproof Rain Jacket', price: 55, description: 'Seam sealed, reflective details, hood with brim, fleece lined.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 104), rating: 4.7, reviews: 156, inStock: true },
  { id: 105, name: 'Cozy Fleece Joggers', price: 32, description: 'Sherpa-lined, elastic waist, ribbed cuffs, side pockets.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 105), rating: 4.3, reviews: 267, inStock: true },
  { id: 106, name: 'Star Print Pajama Set', price: 28, description: 'Snug fit, glow-in-dark stars, long sleeve, soft cotton.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 106), rating: 4.5, reviews: 345, inStock: true },
  { id: 107, name: 'Puffer Vest Kids', price: 48, description: 'Lightweight insulation, stand collar, water-repellent.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 107), rating: 4.4, reviews: 134, inStock: true },
  { id: 108, name: 'Graphic Sweatshirt', price: 35, description: 'Brushed fleece, fun character print, crew neck, unisex.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 108), rating: 4.3, reviews: 198, inStock: true },
  { id: 109, name: 'Stretch Corduroy Pants', price: 42, description: 'Fine wale cord, elastic waist, reinforced knees.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 109), rating: 4.2, reviews: 145, inStock: true },
  { id: 110, name: 'Unicorn Tutu Dress', price: 45, description: 'Tulle skirt, sequin unicorn, cotton bodice, party ready.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 110), rating: 4.7, reviews: 267, inStock: true },
  { id: 111, name: 'Cargo Jogger Pants', price: 36, description: 'Ripstop fabric, side pockets, drawcord waist, durable.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 111), rating: 4.3, reviews: 178, inStock: true },
  { id: 112, name: 'Polka Dot Dress', price: 39, description: 'Cotton poplin, peter pan collar, full skirt, lined.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 112), rating: 4.5, reviews: 198, inStock: true },
  { id: 113, name: 'Superhero Cape T-Shirt', price: 28, description: 'Removable velcro cape, character print, 100% cotton.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 113), rating: 4.6, reviews: 312, inStock: true },
  { id: 114, name: 'Knit Beanie & Scarf Set', price: 25, description: 'Acrylic knit, fleece lining, pom pom, matching set.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 114), rating: 4.4, reviews: 156, inStock: true },
  { id: 115, name: 'Hooded Towel Poncho', price: 32, description: 'Terry cotton, animal hood, snap closure, pool/beach.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 115), rating: 4.5, reviews: 234, inStock: true },
  { id: 116, name: 'Printed Leggings Pack', price: 22, description: '3-pack, fun prints, soft jersey, wide waistband.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 116), rating: 4.3, reviews: 289, inStock: true },
  { id: 117, name: 'Sherpa Zip-Up Hoodie', price: 48, description: 'Plush sherpa, full zip, contrast lining, cozy warmth.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 117), rating: 4.6, reviews: 167, inStock: true },
  { id: 118, name: 'Swim Trunks UV50+', price: 26, description: 'Quick-dry, UPF 50+, mesh liner, elastic waist, fun print.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 118), rating: 4.4, reviews: 145, inStock: true },
  { id: 119, name: 'Fleece-Lined Snow Pants', price: 55, description: 'Waterproof shell, reinforced seat/knees, grow cuffs.', category: 'clothing', subCategory: 'kids', image: img('1519238263530-99bdd11df2ea', 119), rating: 4.5, reviews: 112, inStock: true },
  { id: 120, name: 'Organic Cotton Romper', price: 34, description: 'Snap closure, GOTS organic, soft jersey, unisex.', category: 'clothing', subCategory: 'kids', image: img('1503944583220-79d8926ad5e2', 120), rating: 4.6, reviews: 198, inStock: true },
];

export const allProducts: Product[] = [
  ...mobiles,
  ...laptops,
  ...accessories,
  ...menClothing,
  ...womenClothing,
  ...kidsClothing,
];

export const featuredProducts = allProducts.filter((p) => p.featured);

export const getProductById = (id: number) => allProducts.find((p) => p.id === id);

export const getProductsByCategory = (category: string) =>
  allProducts.filter((p) => p.category === category);

export const getProductsBySubCategory = (subCategory: string) =>
  allProducts.filter((p) => p.subCategory === subCategory);
