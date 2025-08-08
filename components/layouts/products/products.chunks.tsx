import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowRight, CupSoda, LampCeiling, Layers, ShowerHead, Sofa, Sparkles } from "lucide-react"
import Productsicon from "@/public/icons/products-icon"

const productCategories = [
  {
    id: "furniture",
    title: "Furniture",
    description: "High-quality furniture pieces for every room in your home or office.",
    icon: Sofa,
    items: [
      { name: "Sofas & Sectionals", description: "Comfortable, stylish seating options for your living space." },
      { name: "Dining Tables & Chairs", description: "Elegant dining furniture for memorable meals and gatherings." },
      { name: "Beds & Bedroom Sets", description: "Beautiful bedroom furniture for a restful retreat." },
      { name: "Office Furniture", description: "Functional, ergonomic pieces for productive work environments." },
      { name: "Accent Furniture", description: "Distinctive pieces that add character and style to any room." },
      { name: "Custom Furniture", description: "Bespoke pieces designed specifically for your space and needs." },
    ],
  },
  {
    id: "lighting",
    title: "Lighting",
    description: "Decorative and functional lighting solutions to enhance any space.",
    icon: LampCeiling,
    items: [
      { name: "Chandeliers", description: "Statement lighting fixtures for entryways, dining rooms, and more." },
      { name: "Pendant Lights", description: "Versatile lighting options for kitchens, dining areas, and bedrooms." },
      { name: "Table & Floor Lamps", description: "Portable lighting solutions for reading, ambient light, and decor." },
      { name: "Wall Sconces", description: "Space-saving fixtures that add warmth and character to walls." },
      { name: "Outdoor Lighting", description: "Weather-resistant fixtures for patios, gardens, and entryways." },
      { name: "Integrated Lighting", description: "Built-in lighting solutions for kitchens, closets, and architectural features." },
    ],
  },
  {
    id: "textiles",
    title: "Textiles",
    description: "Premium fabrics and soft furnishings to add comfort and style.",
    icon: Layers,
    items: [
      { name: "Window Treatments", description: "Custom drapery, blinds, and shades for privacy and light control." },
      { name: "Upholstery Fabrics", description: "High-performance textiles for furniture and custom pieces." },
      { name: "Rugs & Carpets", description: "Floor coverings in various styles, materials, and sizes." },
      { name: "Bedding & Linens", description: "Luxury sheets, duvets, and pillows for a comfortable night's sleep." },
      { name: "Decorative Pillows", description: "Accent pillows to add color, texture, and comfort to any room." },
      { name: "Throws & Blankets", description: "Cozy accessories that add warmth and style to living spaces." },
    ],
  },
  {
    id: "accessories",
    title: "Accessories",
    description: "Decorative objects and accents to personalize your space.",
    icon: Sparkles,
    items: [
      { name: "Art & Wall Decor", description: "Paintings, prints, and sculptures to enhance your walls and spaces." },
      { name: "Mirrors", description: "Decorative and functional mirrors to add light and dimension." },
      { name: "Vases & Vessels", description: "Decorative containers for flowers, plants, or standalone accents." },
      { name: "Decorative Objects", description: "Sculptural pieces, bookends, and other accents to style shelves and surfaces." },
      { name: "Candles & Fragrance", description: "Scented items to create ambiance and enhance the sensory experience." },
      { name: "Books & Bookends", description: "Curated design books and stylish bookends for shelves and coffee tables." },
    ],
  },
  {
    id: "kitchen-bath",
    title: "Kitchen & Bath",
    description: "High-quality fixtures and accessories for kitchens and bathrooms.",
    icon: ShowerHead,
    items: [
      { name: "Faucets & Fixtures", description: "Premium hardware for kitchens and bathrooms in various finishes." },
      { name: "Sinks & Tubs", description: "Functional and beautiful options for kitchen and bath installations." },
      { name: "Cabinetry & Storage", description: "Custom and semi-custom solutions for organized, stylish spaces." },
      { name: "Countertops", description: "Durable, beautiful surfaces in natural stone, quartz, and other materials." },
      { name: "Appliances", description: "High-performance kitchen appliances that combine function and style." },
      { name: "Bath Accessories", description: "Coordinated sets and individual pieces to complete your bathroom." },
    ],
  },
]

const featuredProducts = [
  {
    name: "Artisan Dining Table",
    description: "Handcrafted solid wood dining table with customizable finish options.",
    category: "Furniture",
    price: "Starting at $2,800",
    icon: Sofa,
  },
  {
    name: "Modern Pendant Light Collection",
    description: "Contemporary lighting fixtures in various sizes and finishes.",
    category: "Lighting",
    price: "Starting at $450",
    icon: LampCeiling,
  },
  {
    name: "Luxury Performance Fabric",
    description: "Stain-resistant, durable upholstery fabric in over 50 colors and patterns.",
    category: "Textiles",
    price: "$85/yard",
    icon: Layers,
  },
  {
    name: "Artisan Ceramic Vase Set",
    description: "Handmade ceramic vases in complementary shapes and glazes.",
    category: "Accessories",
    price: "$220 for set of 3",
    icon: CupSoda,
  },
]

export default function ProductsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-4xl">
          <div className="text-center">
            <Productsicon />
            <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Our Products</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Discover our curated selection of high-quality furniture, fixtures, and accessories for your home or
              business.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Featured Products</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Explore our selection of premium products, carefully chosen for their quality, design, and craftsmanship.
            </p>
          </div>
          <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 sm:mt-20 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {featuredProducts.map((product, index) => {
              const Icon = product.icon
              return (
                <div key={index} className="flex flex-col">
                  <div className="aspect-[4/3] w-full bg-muted flex items-center justify-center">
                    <Icon size={64} className="text-primary" />
                  </div>
                  <h3 className="mt-6 text-lg font-medium">{product.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{product.description}</p>
                  <div className="mt-auto">
                    <p className="mt-4 text-sm font-medium">{product.category}</p>
                    <p className="text-sm text-primary">{product.price}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact">
              <Button>
                Request Product Information
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Product Categories</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Browse our extensive collection of products for every room and purpose.
            </p>
          </div>
          <div className="mx-auto mt-16 sm:mt-20">
            <Tabs defaultValue="furniture" className="w-full">
              <div className="flex justify-center">
                <TabsList className="mb-12 border-2 border-gray-200">
                  {productCategories.map((category) => (
                    <TabsTrigger key={category.id} value={category.id}>
                      {category.title}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {productCategories.map((category) => {
                const Icon = category.icon
                return (
                  <TabsContent key={category.id} value={category.id} className="mt-0">
                    <div className="mx-auto max-w-2xl lg:text-center">
                      <h3 className="text-2xl font-medium">{category.title}</h3>
                      <p className="mt-4 text-lg text-muted-foreground">{category.description}</p>
                    </div>
                    <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                      {category.items.map((item, index) => (
                        <Card key={index}>
                          <CardHeader>
                            <CardTitle>{item.name}</CardTitle>
                            <CardDescription>{item.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="aspect-[3/2] w-full bg-muted flex items-center justify-center">
                              <Icon size={48} className="text-primary" />
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button variant="outline" className="w-full">
                              Learn More
                            </Button>
                          </CardFooter>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>
                )
              })}
            </Tabs>
          </div>
        </div>
      </section>

      {/* Custom Orders */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Custom Orders</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Can&#39;t find exactly what you&#39;re looking for? We specialize in sourcing and creating custom pieces tailored
              to your specific needs and preferences.
            </p>
            <div className="mt-10">
              <Link href="/contact">
                <Button className="rounded-md">
                  Inquire About Custom Orders
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Ordering Process */}
      <section className="bg-beige-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">How to Order</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Our streamlined process makes it easy to find and purchase the perfect products for your space.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  number: "01",
                  title: "Consultation",
                  description: "Schedule a meeting with our sales team to discuss your needs and preferences.",
                },
                {
                  number: "02",
                  title: "Selection",
                  description: "Browse our catalog and samples to find the perfect products for your space.",
                },
                {
                  number: "03",
                  title: "Order",
                  description: "Place your order with our team, who will handle all details and logistics.",
                },
                {
                  number: "04",
                  title: "Delivery",
                  description: "Receive your products and enjoy our white-glove delivery and installation service.",
                },
              ].map((step) => (
                <div key={step.number} className="relative flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                    {step.number}
                  </div>
                  <h3 className="mt-6 text-xl font-medium">{step.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
