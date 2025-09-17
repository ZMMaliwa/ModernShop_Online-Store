import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  FileText,
  Scale,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  CheckCircle,
  Clock,
  Gavel,
  CreditCard,
  Truck,
  RotateCcw,
} from "lucide-react"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Multi-layer Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-indigo-50/80 to-orange-50/60"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-violet-50/40 to-amber-50/30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(147,51,234,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(249,115,22,0.06),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.04),transparent_70%)]"></div>

      {/* Animated Floating Elements */}
      <div className="absolute top-24 left-20 w-32 h-32 bg-gradient-to-r from-purple-400/10 to-indigo-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-48 right-16 w-24 h-24 bg-gradient-to-r from-orange-400/10 to-pink-400/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-24 left-1/2 w-40 h-40 bg-gradient-to-r from-violet-400/8 to-purple-400/8 rounded-full blur-3xl animate-pulse delay-2000"></div>
      <div className="absolute top-1/2 right-1/5 w-20 h-20 bg-gradient-to-r from-indigo-400/12 to-blue-400/12 rounded-full blur-xl animate-pulse delay-3000"></div>

      {/* Geometric Patterns */}
      <div className="absolute top-36 left-1/2 w-2 h-2 bg-purple-400/20 rounded-full animate-bounce"></div>
      <div className="absolute top-80 right-1/3 w-1 h-1 bg-orange-400/30 rounded-full animate-bounce delay-500"></div>
      <div className="absolute bottom-60 left-1/4 w-1.5 h-1.5 bg-indigo-400/25 rounded-full animate-bounce delay-1000"></div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6 px-6 py-3 bg-white/70 backdrop-blur-md rounded-full border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="p-1 bg-gradient-to-r from-purple-500 to-orange-500 rounded-full">
              <Gavel className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold bg-gradient-to-r from-purple-600 to-orange-600 bg-clip-text text-transparent">
              Legal Terms
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 animate-fade-in-scale">
            <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-orange-600 bg-clip-text text-transparent animate-gradient bg-[length:300%_300%] leading-tight">
              Terms of Service
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 max-w-5xl mx-auto font-light mb-8">
            Please read these terms carefully before using our services. By using ShopSA, you agree to these terms.
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-100/80 to-orange-100/80 backdrop-blur-sm rounded-full border border-purple-200/50 shadow-lg">
            <Clock className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-semibold text-purple-800">Last updated: January 2024</span>
          </div>
        </div>

        {/* Enhanced Terms Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-16 animate-stagger">
          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-purple-500 via-purple-600 to-violet-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <FileText className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Agreement</h3>
              <p className="text-sm text-purple-100 leading-relaxed">Legal binding terms</p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <Scale className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Fair Use</h3>
              <p className="text-sm text-blue-100 leading-relaxed">Responsible usage</p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-green-500 via-green-600 to-emerald-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <ShieldCheck className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Protection</h3>
              <p className="text-sm text-green-100 leading-relaxed">Rights & obligations</p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-red-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <AlertTriangle className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Compliance</h3>
              <p className="text-sm text-orange-100 leading-relaxed">Follow the rules</p>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Terms Content */}
        <div className="space-y-10">
          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-purple-100/20 to-transparent rounded-full -translate-y-24 translate-x-24"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl shadow-lg">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Acceptance of Terms</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                By accessing and using ShopSA ("the Service"), you accept and agree to be bound by the terms and
                provision of this agreement. If you do not agree to abide by the above, please do not use this service.
              </p>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-10 rounded-2xl border border-blue-200/50 shadow-inner relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-blue-200/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-indigo-200/20 rounded-full blur-xl"></div>

                <h3 className="text-2xl font-bold mb-6 text-blue-800 flex items-center gap-3">
                  <CheckCircle className="h-6 w-6" />
                  What This Means
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-blue-700">These terms form a legal contract between you and ShopSA</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-blue-700">
                        By using our website, you automatically agree to these terms
                      </span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-blue-700">We may update these terms from time to time</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-blue-700">Continued use after changes means you accept the new terms</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-green-100/20 to-transparent rounded-full -translate-y-24 -translate-x-24"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl shadow-lg">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">User Accounts</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Account Creation
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>You must be 18 years or older to create an account</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Provide accurate and complete information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Keep your login credentials secure</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>One account per person</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Account Responsibilities
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>You are responsible for all account activity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Notify us immediately of unauthorized access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Keep your information up to date</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Do not share your account with others</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-10 rounded-2xl border border-yellow-200/50 shadow-inner relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-200/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-200/20 rounded-full blur-xl"></div>

                <h3 className="text-2xl font-bold mb-4 text-orange-800 flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6" />
                  Account Termination
                </h3>
                <p className="text-orange-700 text-lg leading-relaxed">
                  We reserve the right to suspend or terminate accounts that violate these terms, engage in fraudulent
                  activity, or pose a risk to other users.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl shadow-lg">
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Orders and Payments</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Order Process
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>All orders are subject to acceptance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Prices are in South African Rand (ZAR)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>We reserve the right to refuse any order</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Order confirmation does not guarantee availability</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Payment Terms
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Payment is required at time of order</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>We accept major credit cards and EFT</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>All payments are processed securely</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Failed payments may result in order cancellation</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-br from-gray-50 to-slate-50 p-10 rounded-2xl border border-gray-200/50 shadow-inner relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-gray-200/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-slate-200/20 rounded-full blur-xl"></div>

                <h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
                  <Scale className="h-6 w-6" />
                  Pricing and Availability
                </h3>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  Product prices and availability are subject to change without notice. We make every effort to ensure
                  accuracy, but errors may occur. In case of pricing errors, we will contact you before processing your
                  order.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Prices include VAT where applicable</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Shipping costs are calculated at checkout</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">Special offers are subject to terms and conditions</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-gray-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">We reserve the right to limit quantities</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                  <Truck className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Shipping and Delivery</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <Truck className="h-6 w-6" />
                    Delivery Terms
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Delivery times are estimates, not guarantees</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>We ship to addresses within South Africa</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Signature may be required for delivery</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Risk of loss transfers upon delivery</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Shipping Costs
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Shipping costs vary by location and weight</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Free shipping may be available for qualifying orders</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Express delivery options available</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Remote areas may incur additional charges</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl shadow-lg">
                  <RotateCcw className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Returns and Refunds</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-10 rounded-2xl border border-green-200/50 shadow-inner mb-8 relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-green-200/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-emerald-200/20 rounded-full blur-xl"></div>

                <h3 className="text-2xl font-bold mb-4 text-green-800 flex items-center gap-3">
                  <RotateCcw className="h-6 w-6" />
                  Return Policy
                </h3>
                <p className="text-green-700 mb-6 text-lg leading-relaxed">
                  We offer a 30-day return policy for most items. Items must be in original condition with all packaging
                  and accessories.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-green-700">Returns must be initiated within 30 days of delivery</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-green-700">Items must be unused and in original packaging</span>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-green-700">Some items may not be eligible for return</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-green-700">Return shipping costs may apply</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Refund Process
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Refunds processed within 5-10 business days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Refunds issued to original payment method</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Shipping costs are non-refundable</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Partial refunds may apply for damaged items</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-2xl border border-red-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-red-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-red-800 flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6" />
                    Non-Returnable Items
                  </h3>
                  <ul className="space-y-3 text-red-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Personalized or custom-made items</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Perishable goods</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Digital downloads</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Items damaged by misuse</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-red-500 to-orange-500 rounded-xl shadow-lg">
                  <AlertTriangle className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Prohibited Uses</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                You may not use our service for any unlawful purpose or to solicit others to perform unlawful acts. The
                following activities are strictly prohibited:
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-2xl border border-red-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-red-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-red-800 flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6" />
                    Illegal Activities
                  </h3>
                  <ul className="space-y-3 text-red-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Fraudulent transactions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Money laundering</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Identity theft</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Violation of any laws</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 p-8 rounded-2xl border border-orange-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-orange-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-orange-800 flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6" />
                    Harmful Behavior
                  </h3>
                  <ul className="space-y-3 text-orange-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Harassment of other users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Spreading malware or viruses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Attempting to hack our systems</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Creating fake accounts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl shadow-lg">
                  <Scale className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Limitation of Liability</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-10 rounded-2xl border border-yellow-200/50 shadow-inner mb-8 relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-200/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-amber-200/20 rounded-full blur-xl"></div>

                <h3 className="text-2xl font-bold mb-4 text-yellow-800 flex items-center gap-3">
                  <AlertTriangle className="h-6 w-6" />
                  Important Notice
                </h3>
                <p className="text-yellow-700 text-lg leading-relaxed">
                  Our liability is limited to the maximum extent permitted by South African law. We provide our service
                  "as is" without warranties of any kind.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-red-50 to-pink-50 p-8 rounded-2xl border border-red-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-red-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-red-800 flex items-center gap-3">
                    <AlertTriangle className="h-6 w-6" />
                    What We're Not Liable For
                  </h3>
                  <ul className="space-y-3 text-red-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Indirect or consequential damages</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Loss of profits or business</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Data loss or corruption</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Third-party actions</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Maximum Liability
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Limited to the amount you paid for the product</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Does not exceed R1,000 in any case</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Subject to South African consumer protection laws</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Some exclusions may not apply to you</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-to-r from-white/80 via-white/90 to-white/80 backdrop-blur-md hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-indigo-50/30 to-orange-50/20"></div>
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-orange-400/10 to-transparent rounded-full translate-x-20 translate-y-20"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl shadow-lg">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Contact Information</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                If you have any questions about these Terms of Service, please contact us:
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-10">
                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-purple-100/80 to-indigo-100/80 backdrop-blur-sm rounded-2xl border border-purple-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-3 bg-purple-500 rounded-xl shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-purple-800 text-lg">Email</h3>
                    <p className="text-purple-700 font-medium">legal@shopsa.co.za</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-blue-100/80 to-cyan-100/80 backdrop-blur-sm rounded-2xl border border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-3 bg-blue-500 rounded-xl shadow-lg">
                    <Scale className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-800 text-lg">Phone</h3>
                    <p className="text-blue-700 font-medium">+27 11 123 4567</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-orange-100/80 to-yellow-100/80 backdrop-blur-sm rounded-2xl border border-orange-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-3 bg-orange-500 rounded-xl shadow-lg">
                    <Gavel className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-orange-800 text-lg">Address</h3>
                    <p className="text-orange-700 font-medium">
                      123 Commerce Street
                      <br />
                      Johannesburg, 2000
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-gradient-to-r from-indigo-100/60 to-purple-100/60 backdrop-blur-sm rounded-2xl border border-indigo-200/30 shadow-inner">
                <p className="text-gray-700 text-center leading-relaxed flex items-center justify-center gap-3">
                  <Gavel className="h-6 w-6 text-indigo-600 flex-shrink-0" />
                  <span className="font-medium text-lg">
                    <strong>Governing Law:</strong> These terms are governed by the laws of South Africa. Any disputes
                    will be resolved in the courts of South Africa.
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
