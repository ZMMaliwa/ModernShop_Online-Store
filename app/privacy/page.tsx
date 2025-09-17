import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, Eye, Lock, UserCheck, CheckCircle, AlertCircle, Database, FileText } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Multi-layer Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-green-50/80 to-blue-50/60"></div>
      <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-teal-50/40 to-cyan-50/30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(34,197,94,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.06),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.04),transparent_70%)]"></div>

      {/* Animated Floating Elements */}
      <div className="absolute top-32 left-16 w-28 h-28 bg-gradient-to-r from-green-400/10 to-emerald-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-64 right-24 w-20 h-20 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute bottom-32 left-1/3 w-36 h-36 bg-gradient-to-r from-teal-400/8 to-green-400/8 rounded-full blur-3xl animate-pulse delay-2000"></div>
      <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-gradient-to-r from-emerald-400/12 to-teal-400/12 rounded-full blur-xl animate-pulse delay-3000"></div>

      {/* Geometric Patterns */}
      <div className="absolute top-40 left-1/2 w-2 h-2 bg-green-400/20 rounded-full animate-bounce"></div>
      <div className="absolute top-72 right-1/3 w-1 h-1 bg-blue-400/30 rounded-full animate-bounce delay-500"></div>
      <div className="absolute bottom-56 left-1/4 w-1.5 h-1.5 bg-teal-400/25 rounded-full animate-bounce delay-1000"></div>

      <div className="relative container mx-auto px-4 py-12">
        {/* Enhanced Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6 px-6 py-3 bg-white/70 backdrop-blur-md rounded-full border border-white/30 shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="p-1 bg-gradient-to-r from-green-500 to-blue-500 rounded-full">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-semibold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Your Privacy Matters
            </span>
          </div>

          <h1 className="text-5xl md:text-8xl font-black mb-8 animate-fade-in-scale">
            <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-blue-600 bg-clip-text text-transparent animate-gradient bg-[length:300%_300%] leading-tight">
              Privacy Policy
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-700 max-w-5xl mx-auto font-light mb-8">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-100/80 to-blue-100/80 backdrop-blur-sm rounded-full border border-green-200/50 shadow-lg">
            <CheckCircle className="h-5 w-5 text-green-600" />
            <span className="text-sm font-semibold text-green-800">Last updated: January 2024</span>
          </div>
        </div>

        {/* Enhanced Privacy Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-16 animate-stagger">
          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-green-500 via-green-600 to-emerald-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <Shield className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Data Protection</h3>
              <p className="text-sm text-green-100 leading-relaxed">We protect your personal information</p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <Eye className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Transparency</h3>
              <p className="text-sm text-blue-100 leading-relaxed">Clear about data usage</p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-purple-500 via-purple-600 to-violet-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <Lock className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Secure Storage</h3>
              <p className="text-sm text-purple-100 leading-relaxed">Encrypted data storage</p>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-red-700 text-white hover-lift hover-glow relative overflow-hidden transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-white/15 via-white/5 to-transparent"></div>
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/10 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
            <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>

            <CardContent className="p-6 text-center relative">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl w-fit mx-auto mb-4 group-hover:bg-white/30 transition-colors duration-300">
                <UserCheck className="h-12 w-12" />
              </div>
              <h3 className="font-bold mb-2 text-lg">Your Rights</h3>
              <p className="text-sm text-orange-100 leading-relaxed">Control over your data</p>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Privacy Policy Content */}
        <div className="space-y-10">
          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-green-100/20 to-transparent rounded-full -translate-y-24 translate-x-24"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl shadow-lg">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Information We Collect</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Personal Information
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Name, email address, and phone number</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Billing and shipping addresses</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Payment information (processed securely by our payment partners)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Account preferences and settings</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Usage Information
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Pages visited and products viewed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Search queries and filters used</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Device information and browser type</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>IP address and location data</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl card-enhanced hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-white/20 backdrop-blur-sm"></div>
            <div className="absolute top-0 left-0 w-48 h-48 bg-gradient-to-br from-blue-100/20 to-transparent rounded-full -translate-y-24 -translate-x-24"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl shadow-lg">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">
                  How We Use Your Information
                </CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Service Delivery
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Process and fulfill your orders</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Provide customer support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Send order confirmations and updates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Handle returns and refunds</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-purple-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-purple-800 flex items-center gap-3">
                    <CheckCircle className="h-6 w-6" />
                    Improvement & Marketing
                  </h3>
                  <ul className="space-y-3 text-purple-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Improve our website and services</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Personalize your shopping experience</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Send promotional offers (with consent)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Analyze usage patterns and trends</span>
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
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg">
                  <AlertCircle className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Information Sharing</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                We do not sell, trade, or rent your personal information to third parties. We may share your information
                only in the following circumstances:
              </p>

              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-10 rounded-2xl border border-yellow-200/50 shadow-inner relative overflow-hidden">
                <div className="absolute -top-6 -right-6 w-20 h-20 bg-yellow-200/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-200/20 rounded-full blur-xl"></div>

                <h3 className="text-2xl font-bold mb-6 text-orange-800 flex items-center gap-3">
                  <AlertCircle className="h-6 w-6" />
                  When We Share Information
                </h3>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-orange-800">Service Providers:</strong>
                        <span className="text-orange-700">
                          {" "}
                          Trusted partners who help us operate our business (payment processors, shipping companies)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-orange-800">Legal Requirements:</strong>
                        <span className="text-orange-700"> When required by law or to protect our rights</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-orange-800">Business Transfers:</strong>
                        <span className="text-orange-700"> In the event of a merger or acquisition</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <strong className="text-orange-800">With Your Consent:</strong>
                        <span className="text-orange-700"> When you explicitly agree to share information</span>
                      </div>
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
                <div className="p-3 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl shadow-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Data Security</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                We implement industry-standard security measures to protect your personal information:
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-green-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-green-800 flex items-center gap-3">
                    <Lock className="h-6 w-6" />
                    Technical Safeguards
                  </h3>
                  <ul className="space-y-3 text-green-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>SSL encryption for data transmission</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Secure servers and databases</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Regular security audits</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Access controls and authentication</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-200/50 shadow-lg relative overflow-hidden">
                  <div className="absolute -top-4 -right-4 w-16 h-16 bg-blue-200/30 rounded-full blur-xl"></div>
                  <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <UserCheck className="h-6 w-6" />
                    Operational Safeguards
                  </h3>
                  <ul className="space-y-3 text-blue-700">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Employee training on data protection</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Limited access to personal information</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Regular backup and recovery procedures</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span>Incident response protocols</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-2xl bg-gradient-to-r from-white/80 via-white/90 to-white/80 backdrop-blur-md hover-lift relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-50/50 via-blue-50/30 to-teal-50/20"></div>
            <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-transparent rounded-full -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-blue-400/10 to-transparent rounded-full translate-x-20 translate-y-20"></div>

            <CardHeader className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl shadow-lg">
                  <Shield className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold gradient-text">Contact Us</CardTitle>
              </div>
            </CardHeader>

            <CardContent className="relative">
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                If you have any questions about this Privacy Policy or how we handle your data, please contact us:
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-green-100/80 to-emerald-100/80 backdrop-blur-sm rounded-2xl border border-green-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-3 bg-green-500 rounded-xl shadow-lg">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-green-800 text-lg">Email</h3>
                    <p className="text-green-700 font-medium">privacy@shopsa.co.za</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-blue-100/80 to-cyan-100/80 backdrop-blur-sm rounded-2xl border border-blue-200/50 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="p-3 bg-blue-500 rounded-xl shadow-lg">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-blue-800 text-lg">Phone</h3>
                    <p className="text-blue-700 font-medium">+27 11 123 4567</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-r from-green-100/60 to-blue-100/60 backdrop-blur-sm rounded-2xl border border-green-200/30 shadow-inner">
                <p className="text-gray-700 text-center leading-relaxed flex items-center justify-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <span className="font-medium">We will respond to your privacy-related inquiries within 30 days.</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
