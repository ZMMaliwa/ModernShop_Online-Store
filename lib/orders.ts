import { generateId } from "@/lib/utils"

// Mock orders data
const mockOrders = [
  {
    id: "order_1",
    userId: "user_1",
    items: [
      {
        productId: "prod_1",
        quantity: 1,
        price: 199.99,
      },
      {
        productId: "prod_3",
        quantity: 2,
        price: 24.99,
      },
    ],
    total: 249.97,
    status: "delivered",
    shippingAddress: {
      firstName: "John",
      lastName: "Doe",
      address: "123 Main St",
      city: "Anytown",
      state: "CA",
      postalCode: "12345",
      country: "US",
    },
    paymentMethod: "card",
    paymentSessionId: "pm_123456789",
    createdAt: "2023-12-10T14:30:00Z",
  },
]

// Simulate a delay for API calls
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Create a new order
export async function createOrder(orderData: {
  items: Array<{
    productId: string
    quantity: number
    price: number
  }>
  shippingAddress: {
    firstName: string
    lastName: string
    address: string
    city: string
    state: string
    postalCode: string
    country: string
  }
  paymentMethod: string
  userId?: string
}) {
  await delay(1000) // Simulate API delay

  const total = orderData.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const newOrder = {
    id: `order_${generateId()}`,
    userId: orderData.userId || "guest",
    items: orderData.items,
    total,
    status: "pending",
    shippingAddress: orderData.shippingAddress,
    paymentMethod: orderData.paymentMethod,
    paymentSessionId: `pm_${generateId()}`,
    createdAt: new Date().toISOString(),
  }

  // Add to mock database
  mockOrders.push(newOrder)

  return newOrder
}

// Get orders by user ID
export async function getUserOrders(userId: string) {
  await delay(500) // Simulate API delay
  return mockOrders.filter((order) => order.userId === userId)
}

// Get order by ID
export async function getOrderById(id: string) {
  await delay(300) // Simulate API delay
  return mockOrders.find((order) => order.id === id)
}

// Update order status
export async function updateOrderStatus(id: string, status: string) {
  await delay(500) // Simulate API delay

  const order = mockOrders.find((order) => order.id === id)
  if (!order) {
    throw new Error("Order not found")
  }

  order.status = status
  return order
}
