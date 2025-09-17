import { generateId } from "@/lib/utils"

export interface Product {
  id: string
  name: string
  price: number
  imageUrl?: string
  categoryId: string
  categoryName: string
  inventory: number
  description: string
  featured?: boolean
  sellerId?: string
}

// Mock products data with South African pricing and real product images
const mockProducts: Product[] = [
  // Electronics - Starting from R29
  {
    id: "prod_1",
    name: "Wireless Bluetooth Earbuds",
    price: 299,
    imageUrl: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
    categoryId: "cat_1",
    categoryName: "Electronics",
    inventory: 25,
    description:
      "Premium wireless earbuds with noise cancellation and 24-hour battery life. Perfect for music lovers and professionals.",
    featured: true,
  },
  {
    id: "prod_2",
    name: "Smartphone Fast Charger",
    price: 89,
    imageUrl: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
    categoryId: "cat_1",
    categoryName: "Electronics",
    inventory: 50,
    description:
      "65W fast charging adapter compatible with all major smartphone brands. Charges your device up to 80% in 30 minutes.",
    featured: false,
  },
  {
    id: "prod_3",
    name: "Portable Waterproof Speaker",
    price: 199,
    imageUrl: "/portable-waterproof-speaker.png",
    categoryId: "cat_1",
    categoryName: "Electronics",
    inventory: 15,
    description:
      "Waterproof portable speaker with 12-hour battery and premium sound quality. Perfect for outdoor adventures.",
    featured: true,
  },
  {
    id: "prod_4",
    name: "USB-C Hub Multi-Port",
    price: 149,
    imageUrl: "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&h=400&fit=crop",
    categoryId: "cat_1",
    categoryName: "Electronics",
    inventory: 30,
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card slots. Essential for modern laptops and tablets.",
    featured: false,
  },
  {
    id: "prod_5",
    name: "Wireless Phone Stand",
    price: 79,
    imageUrl: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
    categoryId: "cat_1",
    categoryName: "Electronics",
    inventory: 40,
    description: "Adjustable wireless charging stand for smartphones and tablets. Supports fast wireless charging.",
    featured: false,
  },
  {
    id: "prod_6",
    name: "LED Desk Lamp",
    price: 129,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    categoryId: "cat_1",
    categoryName: "Electronics",
    inventory: 20,
    description: "Smart LED desk lamp with adjustable brightness and color temperature. Perfect for work and study.",
    featured: false,
  },

  // Clothing & Fashion - Starting from R39
  {
    id: "prod_7",
    name: "Premium Cotton T-Shirt - Modern Fit",
    price: 89,
    imageUrl: "/premium-cotton-t-shirt-modern-fit.png",
    categoryId: "cat_2",
    categoryName: "Clothing & Fashion",
    inventory: 100,
    description:
      "100% organic cotton t-shirt with modern fit and premium quality. Available in multiple colors and sizes.",
    featured: true,
  },
  {
    id: "prod_8",
    name: "Contemporary Designer Jeans",
    price: 299,
    imageUrl: "/contemporary-designer-jeans.png",
    categoryId: "cat_2",
    categoryName: "Clothing & Fashion",
    inventory: 45,
    description: "Contemporary fit denim jeans with premium stretch fabric. Designed for comfort and style.",
    featured: true,
  },
  {
    id: "prod_9",
    name: "Casual Fleece Hoodie",
    price: 179,
    imageUrl: "/casual-fleece-hoodie.png",
    categoryId: "cat_2",
    categoryName: "Clothing & Fashion",
    inventory: 60,
    description: "Comfortable fleece hoodie perfect for casual wear and layering. Soft and warm material.",
    featured: false,
  },
  {
    id: "prod_10",
    name: "Lightweight Cushioned Running Shoes",
    price: 399,
    imageUrl: "/lightweight-cushioned-running-shoes.png",
    categoryId: "cat_2",
    categoryName: "Clothing & Fashion",
    inventory: 35,
    description: "Lightweight cushioned running shoes with breathable mesh upper. Perfect for daily runs and workouts.",
    featured: true,
  },
  {
    id: "prod_11",
    name: "Classic Baseball Cap",
    price: 69,
    imageUrl: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=400&fit=crop",
    categoryId: "cat_2",
    categoryName: "Clothing & Fashion",
    inventory: 80,
    description: "Classic adjustable baseball cap with embroidered logo. One size fits all.",
    featured: false,
  },
  {
    id: "prod_12",
    name: "Genuine Leather Wallet",
    price: 149,
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
    categoryId: "cat_2",
    categoryName: "Clothing & Fashion",
    inventory: 25,
    description:
      "Genuine leather bifold wallet with RFID blocking technology. Multiple card slots and bill compartments.",
    featured: false,
  },

  // Home & Garden - Starting from R49
  {
    id: "prod_13",
    name: "Ceramic Coffee Mug Set",
    price: 79,
    imageUrl: "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?w=400&h=400&fit=crop",
    categoryId: "cat_3",
    categoryName: "Home & Garden",
    inventory: 50,
    description: "Set of 4 handcrafted ceramic mugs perfect for coffee and tea. Dishwasher and microwave safe.",
    featured: false,
  },
  {
    id: "prod_14",
    name: "Indoor Plant Collection",
    price: 159,
    imageUrl: "/indoor-plant-collection.png",
    categoryId: "cat_3",
    categoryName: "Home & Garden",
    inventory: 20,
    description: "Set of 3 low-maintenance indoor plants in decorative pots. Perfect for improving air quality.",
    featured: true,
  },
  {
    id: "prod_15",
    name: "Scented Candle Set",
    price: 99,
    imageUrl: "https://images.unsplash.com/photo-1602874801006-e26d405c9c8f?w=400&h=400&fit=crop",
    categoryId: "cat_3",
    categoryName: "Home & Garden",
    inventory: 40,
    description: "Set of 3 premium soy wax candles with relaxing scents. Burns for up to 40 hours each.",
    featured: false,
  },
  {
    id: "prod_16",
    name: "Stainless Steel Kitchen Utensil Set",
    price: 129,
    imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
    categoryId: "cat_3",
    categoryName: "Home & Garden",
    inventory: 30,
    description: "Complete 12-piece stainless steel kitchen utensil set. Dishwasher safe and rust-resistant.",
    featured: false,
  },
  {
    id: "prod_17",
    name: "Decorative Throw Pillow Set",
    price: 89,
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop",
    categoryId: "cat_3",
    categoryName: "Home & Garden",
    inventory: 60,
    description: "Set of 2 decorative throw pillows with removable covers. Machine washable and fade-resistant.",
    featured: false,
  },
  {
    id: "prod_18",
    name: "Modern Abstract Wall Art",
    price: 69,
    imageUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=400&fit=crop",
    categoryId: "cat_3",
    categoryName: "Home & Garden",
    inventory: 25,
    description: "Modern abstract wall art print ready for framing. High-quality canvas print with vibrant colors.",
    featured: false,
  },

  // Sports & Fitness - Starting from R39
  {
    id: "prod_19",
    name: "Premium Yoga Mat",
    price: 149,
    imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop",
    categoryId: "cat_4",
    categoryName: "Sports & Fitness",
    inventory: 35,
    description: "Non-slip premium yoga mat with alignment lines and carrying strap. 6mm thick for extra comfort.",
    featured: true,
  },
  {
    id: "prod_20",
    name: "Insulated Water Bottle",
    price: 79,
    imageUrl: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=400&fit=crop",
    categoryId: "cat_4",
    categoryName: "Sports & Fitness",
    inventory: 70,
    description: "Double-wall insulated water bottle keeps drinks cold for 24 hours. BPA-free and leak-proof.",
    featured: false,
  },
  {
    id: "prod_21",
    name: "Resistance Bands Set",
    price: 59,
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    categoryId: "cat_4",
    categoryName: "Sports & Fitness",
    inventory: 45,
    description:
      "Set of 5 resistance bands with different resistance levels and door anchor. Perfect for home workouts.",
    featured: false,
  },
  {
    id: "prod_22",
    name: "Smart Fitness Tracker",
    price: 199,
    imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop",
    categoryId: "cat_4",
    categoryName: "Sports & Fitness",
    inventory: 25,
    description: "Smart fitness tracker with heart rate monitor and sleep tracking. 7-day battery life.",
    featured: true,
  },
  {
    id: "prod_23",
    name: "Quick-Dry Gym Towel Set",
    price: 49,
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
    categoryId: "cat_4",
    categoryName: "Sports & Fitness",
    inventory: 80,
    description:
      "Quick-dry microfiber towel set perfect for gym and sports activities. Antibacterial and odor-resistant.",
    featured: false,
  },
  {
    id: "prod_24",
    name: "Protein Shaker Bottle",
    price: 39,
    imageUrl: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=400&fit=crop",
    categoryId: "cat_4",
    categoryName: "Sports & Fitness",
    inventory: 100,
    description: "BPA-free protein shaker with mixing ball and measurement markings. Leak-proof and dishwasher safe.",
    featured: false,
  },

  // Beauty & Health - Starting from R29
  {
    id: "prod_25",
    name: "Moisturizing Face Cream",
    price: 89,
    imageUrl: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
    categoryId: "cat_5",
    categoryName: "Beauty & Health",
    inventory: 60,
    description: "Hydrating face cream with hyaluronic acid and vitamin E. Suitable for all skin types.",
    featured: true,
  },
  {
    id: "prod_26",
    name: "Natural Lip Balm Set",
    price: 29,
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop",
    categoryId: "cat_5",
    categoryName: "Beauty & Health",
    inventory: 120,
    description: "Set of 3 nourishing lip balms with natural ingredients. SPF 15 protection and long-lasting moisture.",
    featured: false,
  },
  {
    id: "prod_27",
    name: "Professional Makeup Brush Set",
    price: 79,
    imageUrl: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&h=400&fit=crop",
    categoryId: "cat_5",
    categoryName: "Beauty & Health",
    inventory: 40,
    description: "Professional 12-piece makeup brush set with synthetic bristles. Includes storage case.",
    featured: false,
  },
  {
    id: "prod_28",
    name: "Nourishing Hair Serum",
    price: 69,
    imageUrl: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop",
    categoryId: "cat_5",
    categoryName: "Beauty & Health",
    inventory: 50,
    description: "Nourishing hair serum for shine and frizz control. Contains argan oil and keratin.",
    featured: false,
  },
  {
    id: "prod_29",
    name: "Skincare Face Mask Set",
    price: 59,
    imageUrl: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=400&h=400&fit=crop",
    categoryId: "cat_5",
    categoryName: "Beauty & Health",
    inventory: 70,
    description: "Set of 5 different face masks for various skin concerns. Hydrating, purifying, and anti-aging.",
    featured: false,
  },
  {
    id: "prod_30",
    name: "Travel Perfume Set",
    price: 99,
    imageUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop",
    categoryId: "cat_5",
    categoryName: "Beauty & Health",
    inventory: 30,
    description: "Set of 3 travel-size perfumes with different scent profiles. Perfect for on-the-go freshness.",
    featured: false,
  },

  // Books & Media - Starting from R49
  {
    id: "prod_31",
    name: "Self-Help Book Collection",
    price: 149,
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop",
    categoryId: "cat_6",
    categoryName: "Books & Media",
    inventory: 25,
    description: "Collection of 3 bestselling self-improvement books. Transform your mindset and achieve your goals.",
    featured: true,
  },
  {
    id: "prod_32",
    name: "Healthy Recipe Cookbook",
    price: 89,
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=400&fit=crop",
    categoryId: "cat_6",
    categoryName: "Books & Media",
    inventory: 40,
    description: "Comprehensive cookbook with 200+ healthy and delicious recipes. Includes nutritional information.",
    featured: false,
  },
  {
    id: "prod_33",
    name: "Bestselling Fiction Novel",
    price: 79,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    categoryId: "cat_6",
    categoryName: "Books & Media",
    inventory: 60,
    description: "Award-winning fiction novel that topped bestseller lists. A captivating story you won't put down.",
    featured: false,
  },
  {
    id: "prod_34",
    name: "Business Strategy Guide",
    price: 119,
    imageUrl: "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=400&fit=crop",
    categoryId: "cat_6",
    categoryName: "Books & Media",
    inventory: 20,
    description: "Comprehensive guide to modern business strategy and leadership. Essential for entrepreneurs.",
    featured: false,
  },
  {
    id: "prod_35",
    name: "Travel Photography Book",
    price: 99,
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=400&fit=crop",
    categoryId: "cat_6",
    categoryName: "Books & Media",
    inventory: 15,
    description:
      "Stunning collection of travel photography from around the world. Coffee table book with inspiring images.",
    featured: false,
  },
  {
    id: "prod_36",
    name: "Children's Activity Book",
    price: 49,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    categoryId: "cat_6",
    categoryName: "Books & Media",
    inventory: 80,
    description: "Interactive activity book for children ages 5-10 with puzzles and games. Educational and fun.",
    featured: false,
  },
]

// Simulate a delay for API calls
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Get all products with optional filtering
export async function getProducts(filters?: {
  categoryId?: string
  minPrice?: number
  maxPrice?: number
  sort?: string
  search?: string
}): Promise<Product[]> {
  await delay(300) // Simulate API delay

  let filteredProducts = [...mockProducts]

  // Apply category filter
  if (filters?.categoryId) {
    filteredProducts = filteredProducts.filter((product) => product.categoryId === filters.categoryId)
  }

  // Apply price filters
  if (filters?.minPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price >= filters.minPrice!)
  }

  if (filters?.maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price <= filters.maxPrice!)
  }

  // Apply search filter
  if (filters?.search) {
    const searchTerm = filters.search.toLowerCase()
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm) ||
        product.categoryName.toLowerCase().includes(searchTerm),
    )
  }

  // Apply sorting
  if (filters?.sort) {
    switch (filters.sort) {
      case "price-asc":
        filteredProducts.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        filteredProducts.sort((a, b) => b.price - a.price)
        break
      case "newest":
        // For demo purposes, we'll randomize the order
        filteredProducts.sort(() => Math.random() - 0.5)
        break
      case "featured":
      default:
        // Sort by featured first, then by price
        filteredProducts.sort((a, b) => {
          if (a.featured && !b.featured) return -1
          if (!a.featured && b.featured) return 1
          return a.price - b.price
        })
        break
    }
  }

  return filteredProducts
}

// Get featured products
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  await delay(200) // Simulate API delay
  return mockProducts.filter((product) => product.featured).slice(0, limit)
}

// Get product by ID
export async function getProductById(id: string): Promise<Product | null> {
  await delay(200) // Simulate API delay
  return mockProducts.find((product) => product.id === id) || null
}

// Get related products
export async function getRelatedProducts(productId: string, categoryId: string, limit = 4): Promise<Product[]> {
  await delay(200) // Simulate API delay
  return mockProducts.filter((product) => product.categoryId === categoryId && product.id !== productId).slice(0, limit)
}

// Get products by category
export async function getProductsByCategory(categoryId: string): Promise<Product[]> {
  await delay(200) // Simulate API delay
  return mockProducts.filter((product) => product.categoryId === categoryId)
}

// Search products
export async function searchProducts(query: string): Promise<Product[]> {
  await delay(300) // Simulate API delay
  const searchTerm = query.toLowerCase()
  return mockProducts.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.categoryName.toLowerCase().includes(searchTerm),
  )
}

// Admin functions for sellers
export async function getSellerProducts(sellerId: string): Promise<Product[]> {
  await delay(300) // Simulate API delay
  // For demo purposes, return a subset of products
  return mockProducts.slice(0, 10).map((product) => ({ ...product, sellerId }))
}

export async function createProduct(productData: Omit<Product, "id">): Promise<Product> {
  await delay(500) // Simulate API delay
  const newProduct: Product = {
    ...productData,
    id: `prod_${generateId()}`,
  }
  // In a real app, this would save to database
  return newProduct
}

export async function updateProduct(id: string, productData: Partial<Product>): Promise<Product> {
  await delay(500) // Simulate API delay
  const existingProduct = mockProducts.find((p) => p.id === id)
  if (!existingProduct) {
    throw new Error("Product not found")
  }
  // In a real app, this would update in database
  return { ...existingProduct, ...productData }
}

export async function deleteProduct(id: string): Promise<void> {
  await delay(300) // Simulate API delay
  // In a real app, this would delete from database
  console.log(`Product ${id} deleted`)
}
