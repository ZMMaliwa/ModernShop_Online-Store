export interface Category {
  id: string
  name: string
  imageUrl: string
  description: string
}

const categories: Category[] = [
  {
    id: "cat_1",
    name: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=400&h=300&fit=crop",
    description: "Latest gadgets and tech accessories",
  },
  {
    id: "cat_2",
    name: "Clothing & Fashion",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
    description: "Trendy clothing for all occasions",
  },
  {
    id: "cat_3",
    name: "Home & Garden",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    description: "Everything for your home and garden",
  },
  {
    id: "cat_4",
    name: "Sports & Fitness",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
    description: "Fitness equipment and sportswear",
  },
  {
    id: "cat_5",
    name: "Beauty & Health",
    imageUrl: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop",
    description: "Beauty products and health essentials",
  },
  {
    id: "cat_6",
    name: "Books & Media",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop",
    description: "Books, magazines, and digital media",
  },
  {
    id: "cat_7",
    name: "Toys & Games",
    imageUrl: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop",
    description: "Fun toys and games for all ages",
  },
  {
    id: "cat_8",
    name: "Automotive",
    imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop",
    description: "Car accessories and automotive parts",
  },
  {
    id: "cat_9",
    name: "Food & Beverages",
    imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop",
    description: "Gourmet food and premium beverages",
  },
  {
    id: "cat_10",
    name: "Pet Supplies",
    imageUrl: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop",
    description: "Everything your pets need",
  },
]

export async function getCategories(): Promise<Category[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return categories
}

export async function getCategoryById(id: string): Promise<Category | null> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 100))
  return categories.find((category) => category.id === id) || null
}
