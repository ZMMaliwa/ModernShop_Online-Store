"use client"

import { useAuth } from "@/components/auth-provider"
import AdminLayout from "@/components/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowUpRight, Download, Calendar, TrendingUp, Users, ShoppingBag, Map, BarChartIcon } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BarChart, LineChart } from "@/components/charts"
import { formatCurrency } from "@/lib/utils"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AdminAnalyticsPage() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  const [timeRange, setTimeRange] = useState("30days")
  const [isLoadingData, setIsLoadingData] = useState(true)
  const [analyticsData, setAnalyticsData] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    averageOrderValue: 0,
    conversionRate: 0,
    topProducts: [],
    topCategories: [],
    customerAcquisition: [],
  })

  useEffect(() => {
    if (!isLoading && (!isAuthenticated || user?.role !== "seller")) {
      router.push("/auth/login?redirectTo=/admin/analytics")
    }
  }, [isAuthenticated, isLoading, router, user])

  useEffect(() => {
    if (isAuthenticated && user?.role === "seller") {
      loadAnalyticsData()
    }
  }, [isAuthenticated, user, timeRange])

  const loadAnalyticsData = () => {
    setIsLoadingData(true)

    // Simulate API call
    setTimeout(() => {
      // Generate random analytics data based on time range
      const multiplier = timeRange === "365days" ? 12 : timeRange === "90days" ? 3 : 1

      const data = {
        totalRevenue: Math.floor(Math.random() * 500000 * multiplier) + 100000,
        totalOrders: Math.floor(Math.random() * 1000 * multiplier) + 200,
        averageOrderValue: Math.floor(Math.random() * 2000) + 500,
        conversionRate: (Math.random() * 10 + 2).toFixed(2),
        topProducts: [
          {
            name: "Wireless Headphones",
            sales: Math.floor(Math.random() * 200 * multiplier) + 50,
            revenue: Math.floor(Math.random() * 50000 * multiplier) + 10000,
          },
          {
            name: "Smart Watch",
            sales: Math.floor(Math.random() * 150 * multiplier) + 40,
            revenue: Math.floor(Math.random() * 40000 * multiplier) + 8000,
          },
          {
            name: "Bluetooth Speaker",
            sales: Math.floor(Math.random() * 120 * multiplier) + 30,
            revenue: Math.floor(Math.random() * 30000 * multiplier) + 6000,
          },
          {
            name: "Laptop Bag",
            sales: Math.floor(Math.random() * 100 * multiplier) + 20,
            revenue: Math.floor(Math.random() * 20000 * multiplier) + 4000,
          },
          {
            name: "Fitness Tracker",
            sales: Math.floor(Math.random() * 80 * multiplier) + 10,
            revenue: Math.floor(Math.random() * 15000 * multiplier) + 3000,
          },
        ],
        topCategories: [
          {
            name: "Electronics",
            sales: Math.floor(Math.random() * 500 * multiplier) + 100,
            revenue: Math.floor(Math.random() * 100000 * multiplier) + 20000,
          },
          {
            name: "Clothing",
            sales: Math.floor(Math.random() * 400 * multiplier) + 80,
            revenue: Math.floor(Math.random() * 80000 * multiplier) + 16000,
          },
          {
            name: "Home",
            sales: Math.floor(Math.random() * 300 * multiplier) + 60,
            revenue: Math.floor(Math.random() * 60000 * multiplier) + 12000,
          },
          {
            name: "Sports",
            sales: Math.floor(Math.random() * 200 * multiplier) + 40,
            revenue: Math.floor(Math.random() * 40000 * multiplier) + 8000,
          },
          {
            name: "Beauty",
            sales: Math.floor(Math.random() * 100 * multiplier) + 20,
            revenue: Math.floor(Math.random() * 20000 * multiplier) + 4000,
          },
        ],
        customerAcquisition: [
          { source: "Direct", customers: Math.floor(Math.random() * 300 * multiplier) + 50 },
          { source: "Organic Search", customers: Math.floor(Math.random() * 250 * multiplier) + 40 },
          { source: "Social Media", customers: Math.floor(Math.random() * 200 * multiplier) + 30 },
          { source: "Email", customers: Math.floor(Math.random() * 150 * multiplier) + 20 },
          { source: "Referral", customers: Math.floor(Math.random() * 100 * multiplier) + 10 },
        ],
      }

      setAnalyticsData(data)
      setIsLoadingData(false)
    }, 1000)
  }

  const handleExportData = () => {
    // In a real app, this would generate and download a report
    alert("This would download an analytics report for the selected time period.")
  }

  if (isLoading || !isAuthenticated || user?.role !== "seller") {
    return <div className="container py-12 text-center">Loading...</div>
  }

  return (
    <AdminLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
            <p className="text-muted-foreground">Detailed insights into your store's performance.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Select time range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="90days">Last 90 Days</SelectItem>
                <SelectItem value="365days">Last Year</SelectItem>
              </SelectContent>
            </Select>
            <Button className="gap-1" onClick={handleExportData}>
              <Download className="h-4 w-4" /> Export Data
            </Button>
          </div>
        </div>

        {isLoadingData ? (
          <div className="text-center py-12">Loading analytics data...</div>
        ) : (
          <>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <TrendingUp className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(analyticsData.totalRevenue)}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <span className="text-green-500 flex items-center">
                      <ArrowUpRight className="h-3 w-3" /> 12.5%
                    </span>
                    from previous period
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <ShoppingBag className="h-4 w-4 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.totalOrders}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <span className="text-green-500 flex items-center">
                      <ArrowUpRight className="h-3 w-3" /> 8.2%
                    </span>
                    from previous period
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Order Value</CardTitle>
                  <BarChartIcon className="h-4 w-4 text-purple-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(analyticsData.averageOrderValue)}</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <span className="text-green-500 flex items-center">
                      <ArrowUpRight className="h-3 w-3" /> 3.1%
                    </span>
                    from previous period
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
                  <Users className="h-4 w-4 text-amber-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{analyticsData.conversionRate}%</div>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                    <span className="text-green-500 flex items-center">
                      <ArrowUpRight className="h-3 w-3" /> 1.2%
                    </span>
                    from previous period
                  </p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="overview" className="space-y-4">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="products">Products</TabsTrigger>
                <TabsTrigger value="customers">Customers</TabsTrigger>
                <TabsTrigger value="geography">Geography</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                  <Card className="col-span-4">
                    <CardHeader>
                      <CardTitle>Revenue Over Time</CardTitle>
                      <CardDescription>
                        {timeRange === "30days"
                          ? "Daily revenue for the past 30 days"
                          : timeRange === "90days"
                            ? "Weekly revenue for the past 90 days"
                            : "Monthly revenue for the past year"}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <LineChart />
                    </CardContent>
                  </Card>
                  <Card className="col-span-3">
                    <CardHeader>
                      <CardTitle>Top Products</CardTitle>
                      <CardDescription>Best selling products by revenue</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {analyticsData.topProducts.map((product, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium leading-none">{product.name}</p>
                              <p className="text-sm text-muted-foreground">{product.sales} units sold</p>
                            </div>
                            <div className="font-medium">{formatCurrency(product.revenue)}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                  <Card className="col-span-3">
                    <CardHeader>
                      <CardTitle>Customer Acquisition</CardTitle>
                      <CardDescription>Where your customers are coming from</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {analyticsData.customerAcquisition.map((source, i) => (
                          <div key={i} className="flex items-center justify-between">
                            <div className="space-y-1">
                              <p className="text-sm font-medium leading-none">{source.source}</p>
                            </div>
                            <div className="font-medium">{source.customers} customers</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="col-span-4">
                    <CardHeader>
                      <CardTitle>Sales by Category</CardTitle>
                      <CardDescription>Revenue distribution across product categories</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-2">
                      <BarChart />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="products" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Product Performance</CardTitle>
                    <CardDescription>Detailed analysis of your product sales and performance</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Product Analytics</h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Detailed product analytics would be displayed here, showing performance metrics, inventory
                        turnover, and product-specific conversion rates.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="customers" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Insights</CardTitle>
                    <CardDescription>Understand your customer behavior and demographics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Customer Analytics</h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        Detailed customer analytics would be displayed here, showing demographics, lifetime value,
                        retention rates, and purchasing patterns.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="geography" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Geographic Distribution</CardTitle>
                    <CardDescription>See where your customers are located</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <Map className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Geographic Analytics</h3>
                      <p className="text-muted-foreground max-w-md mx-auto">
                        A map visualization would be displayed here, showing the geographic distribution of your
                        customers and sales across different regions.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </AdminLayout>
  )
}
