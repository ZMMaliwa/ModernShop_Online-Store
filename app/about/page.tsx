import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Award, Heart, Sparkles, Zap, Globe, Star, TrendingUp } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Multi-layer Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/80 to-purple-50/60"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-indigo-50/40 to-pink-50/30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(236,72,153,0.06),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.04),transparent_70%)]"></div>

      {/* Animated Floating Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-pink-400/10 to-orange-400/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-indigo-400/8 to-cyan-400/8 rounded-full blur-3xl animate-pulse delay-2000"></div>
      <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-gradient-to-r from-violet-400/12 to-purple-400/12 rounded-full blur-xl animate-pulse delay-3000"></div>

      {/* Geometric Patterns */}
      <div className="absolute top-32 left-1/2 w-2 h-2 bg-blue-400/20 rounded-full animate-bounce"></div>
      <div className="absolute top-64 right-1/4 w-1 h-1 bg-purple-400/30 rounded-full animate-bounce delay-500"></div>
      <div className="absolute bottom-48 left-1/3 w-1.5 h-1.5 bg-pink-400/25 rounded-full animate-bounce delay-1000"></div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Enhanced Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6 px-6 py-3 bg-white/70 backdrop-blur-md rounded-full border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="p-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              About Our Journey
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 animate-fade-in-scale">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient bg-[length:300%_300%] leading-tight">
              About ShopSA
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 max-w-5xl mx-auto leading-relaxed font-light mb-8">
            Your premier destination for quality products at affordable prices. We're committed to bringing you the best
            shopping experience in South Africa.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100/80 to-purple-100/80 backdrop-blur-sm rounded-full border border-blue-200/50">
              <Star className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-800">Premium Quality</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100/80 to-emerald-100/80 backdrop-blur-sm rounded-full border border-green-200/50">
              <TrendingUp className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Fast Growing</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100/80 to-pink-100/80 backdrop-blur-sm rounded-full border border-purple-200/50">
              <Heart className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-800">Customer Loved</span>
            </div>
          </div>
        </div>

        {/* Enhanced Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-20 animate-stagger">
          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardHeader className="relative pb-4">
              <CardTitle className="flex items-center gap-4 text-2xl md:text-3xl">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl group-hover:bg-white/30 transition-colors duration-300">
                  <Target className="h-8 w-8" />
                </div>
                <span className="font-bold">Our Mission</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-blue-100 leading-relaxed text-lg mb-4">
                To provide South Africans with access to high-quality products at affordable prices, while delivering
                exceptional customer service and supporting local communities.
              </p>
              <div className="flex items-center gap-2 text-blue-200">
                <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Empowering Communities</span>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-purple-500 via-purple-600 to-violet-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardHeader className="relative pb-4">
              <CardTitle className="flex items-center gap-4 text-2xl md:text-3xl">
                <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl group-hover:bg-white/30 transition-colors duration-300">
                  <Award className="h-8 w-8" />
                </div>
                <span className="font-bold">Our Vision</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-purple-100 leading-relaxed text-lg mb-4">
                To become South Africa's most trusted online marketplace, connecting customers with quality products
                while fostering economic growth and digital inclusion.
              </p>
              <div className="flex items-center gap-2 text-purple-200">
                <div className="w-2 h-2 bg-purple-300 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Building Trust</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Story Section */}
        <Card className="mb-20 border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100/30 to-purple-100/20 rounded-full -translate-y-32 translate-x-32"></div>

          <CardHeader className="relative">
            <div className="text-center mb-6">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-blue-100/80 to-purple-100/80 backdrop-blur-sm rounded-full border border-blue-200/50">
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span className="text-sm font-semibold text-blue-800">Our Journey</span>
              </div>
              <CardTitle className="text-4xl md:text-5xl font-bold gradient-text">Our Story</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-gray-700 leading-relaxed text-lg">
                  Founded in 2024, ShopSA began with a simple vision: to make quality products accessible to every South
                  African household. What started as a small online store has grown into a comprehensive e-commerce
                  platform serving customers across the country.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  We understand the unique needs of South African consumers and work tirelessly to source products that
                  offer the best value for money. From electronics to fashion, home goods to beauty products, we curate
                  our selection with care.
                </p>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Today, we're proud to serve thousands of satisfied customers and continue to expand our reach while
                  maintaining our commitment to quality and affordability.
                </p>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium text-green-800">Quality First</span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 rounded-full">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse delay-200"></div>
                    <span className="text-sm font-medium text-blue-800">Customer Focused</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent"></div>
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl"></div>

                  <div className="relative text-center">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-6 shadow-xl">
                      <Users className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-4xl font-black text-gray-800 mb-2">10,000+</h3>
                    <p className="text-gray-600 font-semibold text-lg mb-4">Happy Customers</p>

                    <div className="flex justify-center gap-2 mb-4">
                      <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-3 h-3 bg-purple-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-3 h-3 bg-pink-500 rounded-full animate-bounce delay-200"></div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3">
                        <div className="font-bold text-blue-600">500+</div>
                        <div className="text-gray-600">Products</div>
                      </div>
                      <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3">
                        <div className="font-bold text-purple-600">50+</div>
                        <div className="text-gray-600">Categories</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Values Section */}
        <Card className="mb-20 border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>

          <CardHeader className="relative">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-purple-100/80 to-pink-100/80 backdrop-blur-sm rounded-full border border-purple-200/50">
                <Heart className="h-4 w-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-800">What We Stand For</span>
              </div>
              <CardTitle className="text-4xl md:text-5xl font-bold gradient-text">Our Values</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="relative">
            <div className="grid md:grid-cols-3 gap-8 animate-stagger">
              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 w-28 h-28 mx-auto flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                    <Heart className="h-14 w-14 text-blue-600 relative z-10" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-lg group-hover:scale-150 transition-transform duration-500"></div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Customer First</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  Every decision we make is guided by what's best for our customers. Your satisfaction is our top
                  priority.
                </p>
              </div>

              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-8 w-28 h-28 mx-auto flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                    <Award className="h-14 w-14 text-green-600 relative z-10" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-full blur-lg group-hover:scale-150 transition-transform duration-500"></div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Quality Assurance</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  We carefully vet every product and seller to ensure you receive only the highest quality items.
                </p>
              </div>

              <div className="text-center group">
                <div className="relative mb-6">
                  <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl p-8 w-28 h-28 mx-auto flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"></div>
                    <Globe className="h-14 w-14 text-purple-600 relative z-10" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-lg group-hover:scale-150 transition-transform duration-500"></div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">Community Focus</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  We're committed to supporting local businesses and contributing to South Africa's economic growth.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Why Choose Us Section */}
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-white/80 via-white/90 to-white/80 backdrop-blur-md hover-lift relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-pink-50/20"></div>
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-purple-400/10 to-transparent rounded-full translate-x-20 translate-y-20"></div>

          <CardHeader className="relative">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-gradient-to-r from-orange-100/80 to-red-100/80 backdrop-blur-sm rounded-full border border-orange-200/50">
                <Zap className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-semibold text-orange-800">Why Choose Us</span>
              </div>
              <CardTitle className="text-4xl md:text-5xl font-bold gradient-text">Why Choose ShopSA?</CardTitle>
            </div>
          </CardHeader>

          <CardContent className="relative">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-stagger">
              <div className="text-center group">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-3 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <Badge className="text-sm px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    Affordable Prices
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Competitive pricing with regular deals and discounts
                </p>
              </div>

              <div className="text-center group">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-2 bg-gradient-to-r from-green-500 to-teal-500 rounded-full mr-3 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <Badge className="text-sm px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    Fast Delivery
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Quick and reliable delivery across South Africa</p>
              </div>

              <div className="text-center group">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mr-3 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <Badge className="text-sm px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    Secure Shopping
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">Safe and secure payment processing</p>
              </div>

              <div className="text-center group">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full mr-3 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <Badge className="text-sm px-4 py-2 bg-gradient-to-r from-orange-500 to-red-500 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                    24/7 Support
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Round-the-clock customer support via chat and phone
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
