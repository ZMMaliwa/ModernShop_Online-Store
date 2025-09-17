"use client"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/components/ui/use-toast"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { formatCurrency } from "@/lib/utils"
import { Loader2, ShoppingBag, Eye, Package, CheckCircle2, Clock, Truck, XCircle } from "lucide-react"
import Link from "next/link"

export default function OrdersPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const { toast } = useToast()

  const [orders, setOrders] = useState([])
  const [isLoadingOrders, setIsLoadingOrders] = useState(true)

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push("/auth/login?redirectTo=/orders")
    } else if (isAuthenticated) {
      loadOrders()
    }
  }, [isAuthenticated, isLoading, router])

  const loadOrders = async () => {
    setIsLoadingOrders(true)
    try {
      // Simulate API call
      setTimeout(() => {
        // Check if we should show mock orders or empty state
        // For demo purposes, we'll randomly decide
        const showMockOrders = Math.random() > 0.5

        if (showMockOrders) {
          // Generate mock orders
          const mockOrders = Array.from({ length: 5 }, (_, i) => {
            const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"]
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)]
            const randomDate = new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000))
            const randomTotal = Math.floor(Math.random() * 5000) + 500
            const randomItems = Math.floor(Math.random() * 5) + 1

            return {
              id: `order_${i + 1}`,
              orderNumber: `ORD-${10000 + i}`,
              date: randomDate.toISOString(),
              total: randomTotal,
              status: randomStatus,
              items: randomItems,
              products: Array.from({ length: randomItems }, (_, j) => ({
                id: `prod_${j}`,
                name: `Product ${j + 1}`,
                price: Math.floor(Math.random() * 1000) + 100,
                quantity: Math.floor(Math.random() * 3) + 1,
              })),
            }
          })

          setOrders(mockOrders)
        } else {
          // Empty orders
          setOrders([])
        }
        setIsLoadingOrders(false)
      }, 1000)
    } catch (error) {
      console.error("Error loading orders:", error)
      toast({
        title: "Error",
        description: "Failed to load your orders. Please try again.",
        variant: "destructive",
      })
      setIsLoadingOrders(false)
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "processing":
        return <Package className="h-4 w-4 text-blue-500" />
      case "shipped":
        return <Truck className="h-4 w-4 text-purple-500" />
      case "delivered":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "cancelled":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case "pending":
        return "outline"
      case "processing":
        return "secondary"
      case "shipped":
        return "default"
      case "delivered":
        return "success"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  // Custom Badge component with status styling
  const StatusBadge = ({ status }) => {
    const variant = getStatusBadgeVariant(status)
    const icon = getStatusIcon(status)

    return (
      <Badge variant={variant} className="flex items-center gap-1">
        {icon}
        <span className="capitalize">{status}</span>
      </Badge>
    )
  }

  if (isLoading) {
    return (
      <div className="container flex items-center justify-center min-h-[calc(100vh-200px)]">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p>Loading your orders...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null // Will redirect in useEffect
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {isLoadingOrders ? (
        <div className="text-center py-12">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4 text-primary" />
          <p>Loading your orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-12 bg-background rounded-lg border">
          <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h2 className="text-2xl font-semibold mb-2">No orders yet</h2>
          <p className="text-muted-foreground mb-6">You haven't placed any orders yet.</p>
          <Link href="/products">
            <Button>Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Orders</TabsTrigger>
              <TabsTrigger value="processing">Processing</TabsTrigger>
              <TabsTrigger value="shipped">Shipped</TabsTrigger>
              <TabsTrigger value="delivered">Delivered</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-0">
              <div className="space-y-4">
                {orders.map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="processing" className="mt-0">
              <div className="space-y-4">
                {orders
                  .filter((order) => order.status === "pending" || order.status === "processing")
                  .map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="shipped" className="mt-0">
              <div className="space-y-4">
                {orders
                  .filter((order) => order.status === "shipped")
                  .map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="delivered" className="mt-0">
              <div className="space-y-4">
                {orders
                  .filter((order) => order.status === "delivered")
                  .map((order) => (
                    <OrderCard key={order.id} order={order} />
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  )
}

function OrderCard({ order }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <CardTitle className="text-lg">Order #{order.orderNumber}</CardTitle>
            <CardDescription>
              Placed on {new Date(order.date).toLocaleDateString()} • {order.items} item
              {order.items !== 1 ? "s" : ""}
            </CardDescription>
          </div>
          <StatusBadge status={order.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium text-sm mb-2">Order Summary</h3>
                <div className="space-y-1 text-sm">
                  {order.products.map((product) => (
                    <div key={product.id} className="flex justify-between">
                      <span>
                        {product.name} <span className="text-muted-foreground">x{product.quantity}</span>
                      </span>
                      <span>{formatCurrency(product.price * product.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-2 pt-2 flex justify-between font-medium">
                  <span>Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
              <div>
                <h3 className="font-medium text-sm mb-2">Shipping Information</h3>
                <div className="text-sm text-muted-foreground">
                  <p>123 Main Street</p>
                  <p>Apartment 4B</p>
                  <p>Cape Town, Western Cape 8001</p>
                  <p>South Africa</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <Button variant="outline" size="sm" className="gap-1">
              <Eye className="h-4 w-4" /> View Order Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Custom Badge component with status styling
function StatusBadge({ status }) {
  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />
      case "processing":
        return <Package className="h-4 w-4" />
      case "shipped":
        return <Truck className="h-4 w-4" />
      case "delivered":
        return <CheckCircle2 className="h-4 w-4" />
      case "cancelled":
        return <XCircle className="h-4 w-4" />
      default:
        return <Clock className="h-4 w-4" />
    }
  }

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case "pending":
        return "outline"
      case "processing":
        return "secondary"
      case "shipped":
        return "default"
      case "delivered":
        return "success"
      case "cancelled":
        return "destructive"
      default:
        return "outline"
    }
  }

  const variant = getStatusBadgeVariant(status)
  const icon = getStatusIcon(status)

  return (
    <Badge variant={variant} className="flex items-center gap-1">
      {icon}
      <span className="capitalize">{status}</span>
    </Badge>
  )
}
