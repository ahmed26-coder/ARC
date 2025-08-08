"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageCircle, Phone, MapPin, Loader2 } from "lucide-react"
import Contacticon from "@/public/icons/contact-icon"
import { toast } from "sonner"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // محاكاة عملية إرسال
    setTimeout(() => {
      console.log("Form submitted:", formData)
      setLoading(false)

      toast.success("Your message has been sent successfully!", {
        description: "We will get back to you soon.",
      })

      setFormData({ name: "", email: "", phone: "", message: "" })
    }, 2000)
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-4xl">
          <div className="text-center">
            <Contacticon />
            <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Contact Us</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              We&#39;d love to hear from you. Get in touch with our team to discuss your interior design needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-x-12 gap-y-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-medium tracking-tight">Get in Touch</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Fill out the form below, and our team will get back to you as soon as possible.
              </p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    rows={5}
                    className="h-55"
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Send Message"}
                </Button>
              </form>
            </div>
            <div>
              <h2 className="text-3xl font-medium tracking-tight">Contact Information</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Reach out to us directly through any of the following channels.
              </p>
              <div className="mt-8 space-y-8">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium">Email</h3>
                    <p className="mt-1 text-muted-foreground">
                      <a href="mailto:info@arc.com" className="hover:text-primary">
                        info@arc.com
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium">Phone</h3>
                    <p className="mt-1 text-muted-foreground">
                      <a href="tel:+1234567890" className="hover:text-primary">
                        +123 456 7890
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <MessageCircle className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium">WhatsApp</h3>
                    <p className="mt-1 text-muted-foreground">
                      <a href="https://wa.me/1234567890" className="hover:text-primary">
                        Connect on WhatsApp
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex">
                  <div className="flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium">Office Location</h3>
                    <p className="mt-1 text-muted-foreground">
                      123 Design Street
                      <br />
                      Creative District
                      <br />
                      City, Country 12345
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-12">
                <h3 className="text-lg font-medium">Business Hours</h3>
                <div className="mt-4 space-y-2 text-muted-foreground">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
