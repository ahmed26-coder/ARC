import Link from "next/link"
import { Facebook, Instagram, Linkedin, MessageCircle, Mail, Phone } from "lucide-react"

const navigation = {
  main: [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Categories", href: "/categories" },
    { name: "Gallery", href: "/gallery" },
    { name: "Products", href: "/products" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "Facebook", href: "https://facebook.com", icon: Facebook },
    { name: "Instagram", href: "https://instagram.com", icon: Instagram },
    { name: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
    { name: "WhatsApp", href: "https://wa.me/1234567890", icon: MessageCircle },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-wood-light/40 bg-background">
      <div className="mx-auto max-w-7xl overflow-hidden px-6 py-12 sm:py-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center">
              <span className="font-serif text-4xl font-bold tracking-tight text-wood-darkest">ARC</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-wood-dark">
              Transforming spaces with exceptional interior design, contracting, and sales services.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-wood-darkest">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start">
                <Mail className="mr-2 h-6 w-6 flex-shrink-0 text-wood-dark" />
                <a href="mailto:info@hdf.com" className="text-sm text-wood-dark hover:text-wood">
                  info@arc.com
                </a>
              </li>
              <li className="flex items-start">
                <Phone className="mr-2 h-6 w-6 flex-shrink-0 text-wood-dark" />
                <a href="tel:+1234567890" className="text-sm text-wood-dark hover:text-wood">
                  +123 456 7890
                </a>
              </li>
              <li className="flex items-start">
                <MessageCircle className="mr-2 h-6 w-6 flex-shrink-0 text-wood-dark" />
                <a href="https://wa.me/1234567890" className="text-sm text-wood-dark hover:text-wood">
                  WhatsApp Chat
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-wood-darkest">Quick Links</h3>
            <ul className="mt-4 space-y-2 grid grid-cols-2">
              {navigation.main.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="relative text-sm text-wood-dark hover:text-wood transition-colors duration-300
                 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-wood
                 after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}

            </ul>
          </div>
        </div>
        <div className="mt-5 border-t border-wood-light/40 pt-5">
          <div className="flex justify-between">
            <p className="text-xs text-wood-dark">
              &copy; {new Date().getFullYear()} <span className=" font-medium inline ">ARC</span> Interior Design. All rights reserved.
            </p>
            <div className="flex space-x-6">
              {navigation.social.map((item) => (
                <a key={item.name} href={item.href} className="text-wood-dark hover:text-wood">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
