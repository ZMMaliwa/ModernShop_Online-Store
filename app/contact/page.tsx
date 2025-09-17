import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Contact Us</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Have questions or need assistance? We're here to help. Reach out to our team using any of the methods below.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-l-4 border-l-primary">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" /> Phone
            </CardTitle>
            <CardDescription>Call us directly</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium">Customer Support</p>
            <p className="text-muted-foreground">+1 (555) 123-4567</p>
            <p className="mt-2 font-medium">Sales Inquiries</p>
            <p className="text-muted-foreground">+1 (555) 987-6543</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-blue-500" /> Email
            </CardTitle>
            <CardDescription>Send us an email</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium">Customer Support</p>
            <p className="text-muted-foreground">support@modernshop.com</p>
            <p className="mt-2 font-medium">Sales Inquiries</p>
            <p className="text-muted-foreground">sales@modernshop.com</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-purple-500" /> Business Hours
            </CardTitle>
            <CardDescription>When we're available</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="font-medium">Monday - Friday</p>
            <p className="text-muted-foreground">9:00 AM - 6:00 PM EST</p>
            <p className="mt-2 font-medium">Saturday</p>
            <p className="text-muted-foreground">10:00 AM - 4:00 PM EST</p>
            <p className="mt-2 font-medium">Sunday</p>
            <p className="text-muted-foreground">Closed</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Send Us a Message</CardTitle>
            <CardDescription>Fill out the form below and we'll get back to you as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium">
                    First Name
                  </label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium">
                    Last Name
                  </label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input id="email" type="email" placeholder="john.doe@example.com" />
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium">
                  Subject
                </label>
                <Input id="subject" placeholder="How can we help you?" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <Textarea id="message" placeholder="Your message here..." rows={5} />
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" /> Our Location
              </CardTitle>
              <CardDescription>Visit our headquarters</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-medium">ModernShop Headquarters</p>
              <p className="text-muted-foreground">123 E-Commerce Street</p>
              <p className="text-muted-foreground">Suite 456</p>
              <p className="text-muted-foreground">New York, NY 10001</p>
              <p className="text-muted-foreground">United States</p>
            </CardContent>
          </Card>

          <div className="rounded-lg overflow-hidden border h-[300px] bg-muted flex items-center justify-center">
            <div className="text-center p-4">
              <MapPin className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Map would be displayed here</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
