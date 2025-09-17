"use client"

import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUpRight, DollarSign, Package, ShoppingCart, Users, Download } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import AdminLayout from "@/components/admin-layout"
import { BarChart, LineChart } from "@/components/charts"
import { formatCurrency } from "@/lib/utils"

export default function AdminDashboardPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [dashboardData, setDashboardData] = useState({
    totalRevenue: 0,
    orders: 0,
    products: 0,
    customers: 0,
    recentSales: [],
    topProducts: [],
    isLoading: true,
  })

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated) {
        router.push("/auth/login?redirectTo=/admin/dashboard")
      } else if (user?.role !== "seller") {
        router.push("/") // Redirect customers to home page
      }
    }
  }, [isAuthenticated, isLoading, router, user])

  // Simulate fetching dashboard data
  useEffect(() => {
    if (isAuthenticated && user?.role === "seller") {
      // Simulate API call delay
      const timer = setTimeout(() => {
        // Generate random data for demonstration
        const revenue = Math.floor(Math.random() * 500000) + 100000 // Random revenue between 100,000 and 600,000
        const orderCount = Math.floor(Math.random() * 500) + 100 // Random orders between 100 and 600
        const productCount = Math.floor(Math.random() * 100) + 20 // Random products between 20 and 120
        const customerCount = Math.floor(Math.random() * 2000) + 500 // Random customers between 500 and 2500

        // Generate recent sales
        const recentSales = Array.from({ length: 5 }, (_, i) => ({
          id: `sale_${i + 1}`,
          customerName: `Customer ${i + 1}`,
          email: `customer${i + 1}@example.com`,
          amount: Math.floor(Math.random() * 5000) + 500, // Random amount between 500 and 5500
          date: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)).toISOString(), // Random date within last week
        }))

        // Generate top products
        const topProducts = Array.from({ length: 5 }, (_, i) => ({
          id: `prod_${i + 1}`,
          name: `Product ${i + 1}`,
          category: `Category ${Math.floor(Math.random() * 6) + 1}`,
          sold: Math.floor(Math.random() * 100) + 10, // Random sales between 10 and 110
        }))

        setDashboardData({
          totalRevenue: revenue,
          orders: orderCount,
          products: productCount,
          customers: customerCount,
          recentSales,
          topProducts,
          isLoading: false,
        })
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [isAuthenticated, user])

  if (isLoading || !isAuthenticated || user?.role !== "seller") {
    return <div className="container py-12 text-center">Loading...</div>
  }

  const handleDownloadReport = () => {
    // In a real app, this would generate and download a report
    alert(
      "Report download functionality would be implemented here. This would generate a PDF or CSV of your dashboard data.",
    )
  }

  return (
    <AdminLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <div className="flex items-center gap-2">
            <Button className="gap-1" onClick={handleDownloadReport}>
              <Download className="h-4 w-4" /> Download Report
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {dashboardData.isLoading ? (
              <div className="text-center py-8">Loading dashboard data...</div>
            ) : (
              <>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card className="border-l-4 border-l-primary">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                      <DollarSign className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{formatCurrency(dashboardData.totalRevenue)}</div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <span className="text-green-500 flex items-center">
                          <ArrowUpRight className="h-3 w-3" /> 20.1%
                        </span>
                        from last month
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-blue-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Orders</CardTitle>
                      <ShoppingCart className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">+{dashboardData.orders}</div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <span className="text-green-500 flex items-center">
                          <ArrowUpRight className="h-3 w-3" /> 12.4%
                        </span>
                        from last month
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-purple-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Products</CardTitle>
                      <Package className="h-4 w-4 text-purple-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{dashboardData.products}</div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <span className="text-green-500 flex items-center">
                          <ArrowUpRight className="h-3 w-3" /> 8
                        </span>
                        new products this month
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-l-4 border-l-amber-500">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Customers</CardTitle>
                      <Users className="h-4 w-4 text-amber-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">+{dashboardData.customers}</div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <span className="text-green-500 flex items-center">
                          <ArrowUpRight className="h-3 w-3" /> 18.1%
                        </span>
                        from last month
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                  <Card className="col-span-4">
                    <CardHeader>
                      <CardTitle>Revenue Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <LineChart />
                    </CardContent>
                  </Card>
                  <Card className="col-span-3">
                    <CardHeader>
                      <CardTitle>Recent Sales</CardTitle>
                      <CardDescription>You made {dashboardData.orders} sales this month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-8">
                        {dashboardData.recentSales.map((sale, i) => (
                          <div key={sale.id} className="flex items-center">
                            <div className="relative mr-4 h-10 w-10 overflow-hidden rounded-full bg-muted flex items-center justify-center">
                              <span className="text-lg font-semibold">{sale.customerName.charAt(0)}</span>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-medium leading-none">{sale.customerName}</p>
                              <p className="text-sm text-muted-foreground">{sale.email}</p>
                            </div>
                            <div className="ml-auto font-medium text-green-600">{formatCurrency(sale.amount)}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                  <Card className="col-span-3">
                    <CardHeader>
                      <CardTitle>Top Products</CardTitle>
                      <CardDescription>Your best selling products this month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-8">
                        {dashboardData.topProducts.map((product) => (
                          <div key={product.id} className="flex items-center">
                            <div className="relative mr-4 h-10 w-10 overflow-hidden rounded-md bg-muted flex items-center justify-center">
                              <span className="text-lg">
                                {product.category === "Category 1"
                                  ? "📱"
                                  : product.category === "Category 2"
                                    ? "👕"
                                    : product.category === "Category 3"
                                      ? "🏠"
                                      : product.category === "Category 4"
                                        ? "🏋️"
                                        : product.category === "Category 5"
                                          ? "💄"
                                          : "📚"}
                              </span>
                            </div>
                            <div className="space-y-1">
                              <p className="text-sm font-medium leading-none">{product.name}</p>
                              <p className="text-sm text-muted-foreground">{product.category}</p>
                            </div>
                            <div className="ml-auto font-medium">{product.sold} sold</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-4">
                    <CardHeader>
                      <CardTitle>Sales by Category</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <BarChart />
                    </CardContent>
                  </Card>
                </div>
              </>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Analytics</CardTitle>
                <CardDescription>Detailed analytics for your store.</CardDescription>
              </CardHeader>
              <CardContent className="pl-2">
                <LineChart />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Reports</CardTitle>
                <CardDescription>View and download reports.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["Sales Report", "Inventory Report", "Customer Report", "Tax Report"].map((report) => (
                    <div key={report} className="flex items-center justify-between border-b pb-4">
                      <div>
                        <p className="font-medium">{report}</p>
                        <p className="text-sm text-muted-foreground">Last updated: May 15, 2025</p>
                      </div>
                      <Button variant="outline" size="sm" className="gap-1" onClick={handleDownloadReport}>
                        Download <ArrowUpRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
