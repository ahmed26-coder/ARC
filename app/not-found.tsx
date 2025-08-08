import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home } from "lucide-react"
import Notfoundicon from "@/public/icons/not-found-icon"

export default function NotFoundPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-4xl">
          <div className="text-center">
            <Notfoundicon />
            <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Page Not Found</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Sorry, we couldn&#39;t find the page you&#39;re looking for. It might have been moved, deleted, or never existed.
            </p>
          </div>
        </div>
      </section>

      {/* Actions Section */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-4xl text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Let&#39;s Get You Back on Track</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Here are some helpful links to guide you to where you want to go.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/">
                <Button className="rounded-md">
                  Return to Home
                  <Home className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/categories">
                <Button variant="outline" className="rounded-md">
                  Browse Services
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="rounded-md">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
