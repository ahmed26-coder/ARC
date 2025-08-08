"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { Menu, Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Categories", href: "/categories" },
  { name: "Gallery", href: "/gallery" },
  { name: "Products", href: "/products" },
  { name: "Testimonials", href: "/testimonials" },
  { name: "Contact", href: "/contact" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()

  // منطق إظهار/إخفاء الناف
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-wood-light/40 bg-background/95 backdrop-blur transition-transform duration-300 supports-[backdrop-filter]:bg-background/60",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Global">
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="font-serif text-4xl font-bold tracking-tight text-wood-darkest">ARC</span>
            <span className="sr-only">ARC Interior Design</span>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-wood-dark"
              >
                <span className="sr-only">Open main menu</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs px-5">
              <div className="flex items-center justify-between">
                <Link href="/" className="-m-1.5 p-1.5" onClick={() => setMobileMenuOpen(false)}>
                  <span className="font-serif text-4xl font-bold tracking-tight text-wood-darkest">ARC</span>
                  <span className="sr-only">ARC Interior Design</span>
                </Link>
                <SheetClose asChild>
                  <Button variant="ghost" size="icon">
                    <span className="sr-only">Close menu</span>
                  </Button>
                </SheetClose>
              </div>

              <div className="mt-6 flow-root">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <SheetClose asChild key={item.name}>
                      <Link
                        href={item.href}
                        className={cn(
                          "block px-3 py-2 text-base font-medium transition-colors hover:text-wood",
                          pathname === item.href ? "text-wood" : "text-wood-dark"
                        )}
                      >
                        {item.name}
                      </Link>
                    </SheetClose>
                  ))}
                </div>

                <div className="border-t border-wood-light/40 py-6">
                  <div className="flex space-x-4 px-3">
                    <Link href="https://facebook.com" className="text-wood-dark hover:text-wood">
                      <span className="sr-only">Facebook</span>
                      <Facebook className="h-5 w-5" />
                    </Link>
                    <Link href="https://instagram.com" className="text-wood-dark hover:text-wood">
                      <span className="sr-only">Instagram</span>
                      <Instagram className="h-5 w-5" />
                    </Link>
                    <Link href="https://linkedin.com" className="text-wood-dark hover:text-wood">
                      <span className="sr-only">LinkedIn</span>
                      <Linkedin className="h-5 w-5" />
                    </Link>
                    <Link href="https://wa.me/1234567890" className="text-wood-dark hover:text-wood">
                      <span className="sr-only">WhatsApp</span>
                      <MessageCircle className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-wood",
                pathname === item.href ? "text-wood" : "text-wood-dark"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4">
          <Link href="https://facebook.com" className="text-wood-dark hover:text-wood">
            <span className="sr-only">Facebook</span>
            <Facebook className="h-5 w-5" />
          </Link>
          <Link href="https://instagram.com" className="text-wood-dark hover:text-wood">
            <span className="sr-only">Instagram</span>
            <Instagram className="h-5 w-5" />
          </Link>
          <Link href="https://linkedin.com" className="text-wood-dark hover:text-wood">
            <span className="sr-only">LinkedIn</span>
            <Linkedin className="h-5 w-5" />
          </Link>
          <Link
            href="https://wa.me/1234567890"
            className="inline-flex items-center gap-x-1.5 rounded-md bg-wood px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-wood-dark focus-visible:outline  focus-visible:outline-offset-2 focus-visible:outline-wood"
          >
            <MessageCircle className="-ml-0.5 h-4 w-4" aria-hidden="true" />
            WhatsApp
          </Link>
        </div>
      </nav>
    </header>
  )
}
