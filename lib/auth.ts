import { generateId } from "@/lib/utils"

// Mock user data
const mockUsers = [
  {
    id: "user_1",
    email: "customer@example.com",
    password: "password123",
    firstName: "John",
    lastName: "Doe",
    role: "customer",
  },
  {
    id: "seller_1",
    email: "seller@example.com",
    password: "password123",
    firstName: "Jane",
    lastName: "Smith",
    role: "seller",
  },
]

// Simulate a delay for API calls
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Login user
export async function loginUser(email: string, password: string) {
  await delay(800) // Simulate API delay

  const user = mockUsers.find((user) => user.email.toLowerCase() === email.toLowerCase() && user.password === password)

  if (!user) {
    throw new Error("Invalid email or password")
  }

  // Store user in localStorage (in a real app, this would be a JWT token)
  localStorage.setItem(
    "currentUser",
    JSON.stringify({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    }),
  )

  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    role: user.role,
  }
}

// Register user
export async function registerUser(userData: {
  firstName: string
  lastName: string
  email: string
  password: string
  role: "customer" | "seller"
}) {
  await delay(1000) // Simulate API delay

  // Check if email already exists
  const existingUser = mockUsers.find((user) => user.email.toLowerCase() === userData.email.toLowerCase())

  if (existingUser) {
    throw new Error("Email already in use")
  }

  // Create new user
  const newUser = {
    id: userData.role === "seller" ? `seller_${generateId()}` : `user_${generateId()}`,
    email: userData.email,
    password: userData.password,
    firstName: userData.firstName,
    lastName: userData.lastName,
    role: userData.role,
  }

  // Add to mock database
  mockUsers.push(newUser)

  // Store user in localStorage (in a real app, this would be a JWT token)
  localStorage.setItem(
    "currentUser",
    JSON.stringify({
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      role: newUser.role,
    }),
  )

  return {
    id: newUser.id,
    email: newUser.email,
    firstName: newUser.firstName,
    lastName: newUser.lastName,
    role: newUser.role,
  }
}

// Get current user
export async function getCurrentUser() {
  await delay(300) // Simulate API delay

  const userJson = localStorage.getItem("currentUser")
  if (!userJson) {
    return null
  }

  return JSON.parse(userJson)
}

// Logout user
export async function logoutUser() {
  await delay(300) // Simulate API delay
  localStorage.removeItem("currentUser")
  return { success: true }
}
