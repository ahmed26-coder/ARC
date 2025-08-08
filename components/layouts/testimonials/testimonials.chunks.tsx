import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import Testimonialsicon from "@/public/icons/testimonials-icon"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    content:
      "Working with ARC was an absolute pleasure. Their design team understood our vision perfectly and created a space that exceeded our expectations. The attention to detail and quality of work was exceptional.",
    author: "Sarah Johnson",
    role: "Homeowner",
    rating: 5,
    category: "Design",
  },
  {
    id: 2,
    content:
      "The contracting team at ARC is top-notch. They completed our office renovation on time and within budget, with minimal disruption to our business operations. Their craftsmanship and professionalism are unmatched.",
    author: "Michael Chen",
    role: "Business Owner",
    rating: 5,
    category: "Contracting",
  },
  {
    id: 3,
    content:
      "ARC helped us furnish our new home with beautiful, high-quality pieces that perfectly complement our style. Their sales team was knowledgeable, patient, and helped us find exactly what we were looking for within our budget.",
    author: "Emily Rodriguez",
    role: "Homeowner",
    rating: 5,
    category: "Sales",
  },
  {
    id: 4,
    content:
      "I was impressed by ARC's ability to transform our outdated living room into a modern, functional space while preserving its character. Their design expertise and attention to our needs made the process enjoyable and stress-free.",
    author: "David Thompson",
    role: "Homeowner",
    rating: 4,
    category: "Design",
  },
  {
    id: 5,
    content:
      "The contracting team at ARC executed our kitchen renovation flawlessly. Their attention to detail, problem-solving skills, and communication throughout the project were exceptional. We couldn't be happier with the results.",
    author: "Jennifer Lee",
    role: "Homeowner",
    rating: 5,
    category: "Contracting",
  },
  {
    id: 6,
    content:
      "ARC's sales department helped us select the perfect furniture and accessories for our new office. Their curated selection of high-quality items and personalized service made the process efficient and enjoyable.",
    author: "Robert Wilson",
    role: "Office Manager",
    rating: 5,
    category: "Sales",
  },
  {
    id: 7,
    content:
      "We hired ARC to redesign our restaurant, and they delivered beyond our expectations. Their understanding of hospitality design and ability to create a cohesive, inviting atmosphere has significantly improved our customers' experience.",
    author: "Maria Garcia",
    role: "Restaurant Owner",
    rating: 5,
    category: "Design",
  },
  {
    id: 8,
    content:
      "The contracting team at ARC handled our complex renovation with expertise and precision. Their project management was impeccable, and they navigated unexpected challenges with creative solutions and minimal delays.",
    author: "James Anderson",
    role: "Property Developer",
    rating: 4,
    category: "Contracting",
  },
  {
    id: 9,
    content:
      "ARC's sales team helped us furnish multiple properties with consistency and style. Their ability to source unique, high-quality items and manage deliveries across different locations made our job much easier.",
    author: "Lisa Brown",
    role: "Property Manager",
    rating: 5,
    category: "Sales",
  },
]

export default function TestimonialsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-4xl">
          <div className="text-center">
           <Testimonialsicon />
            <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Client Testimonials</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Hear what our clients have to say about their experience working with ARC.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="flex flex-col justify-between">
                <CardHeader className="pb-0">
                  <div className="flex justify-between">
                    <div className="text-sm text-muted-foreground">{testimonial.category}</div>
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                      {[...Array(5 - testimonial.rating)].map((_, i) => (
                        <Star key={i + testimonial.rating} className="h-4 w-4 text-muted-foreground" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex flex-col pt-0 mt-0 justify-between">
                  <div>
                    <p className=" text-base items-center text-muted-foreground">{testimonial.content}</p>
                  </div>
                  <div className="mt-6">
                    <Separator className="mb-4" />
                    <div>
                      <p className="font-medium">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Ready to transform your space?</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Join our satisfied clients and experience the ARC difference for yourself.
            </p>
            <div className="mt-10 flex items-center justify-center">
              <a
                href="/contact"
                className="rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Contact Us Today
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
