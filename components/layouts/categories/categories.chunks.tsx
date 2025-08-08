import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Brush, Building, ShoppingBag, ArrowRight } from "lucide-react"
import Categoriesicon from "@/public/icons/categories-icon"

const categories = [
    {
        id: "design",
        title: "Design",
        description: "Creative interior design solutions tailored to your style, needs, and budget.",
        icon: Brush,
        features: [
            "Space planning and layout optimization",
            "Color scheme and material selection",
            "Custom furniture and fixture design",
            "3D visualization and concept development",
            "Lighting design and specification",
        ],
    },
    {
        id: "contracting",
        title: "Contracting",
        description: "Expert implementation of design plans with precision and attention to detail.",
        icon: Building,
        features: [
            "Project management and coordination",
            "Construction and renovation services",
            "Custom millwork and cabinetry",
            "Painting and wallpaper installation",
            "Flooring and tile installation",
        ],
    },
    {
        id: "sales",
        title: "Sales",
        description: "Curated selection of high-quality furniture, fixtures, and accessories.",
        icon: ShoppingBag,
        features: [
            "Furniture and home accessories",
            "Lighting fixtures and solutions",
            "Textiles and soft furnishings",
            "Art and decorative objects",
            "Kitchen and bathroom fixtures",
        ],
    },
]

export default function CategoriesPage() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                    <div className="text-center">
                        <Categoriesicon />
                        <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Our Services</h1>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            ARC offers comprehensive interior design services across three specialized departments.
                        </p>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto grid max-w-4xl gap-8 lg:gap-12">
                        {categories.map((category) => (
                            <Card key={category.id} className="overflow-hidden pt-0">
                                <CardHeader className="bg-secondary/50 pb-8 pt-6">
                                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                                        <category.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                                    </div>
                                    <CardTitle className="text-2xl">{category.title}</CardTitle>
                                    <CardDescription className="text-base">{category.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="pt-6">
                                    <h3 className="mb-4 text-lg font-medium">What we offer:</h3>
                                    <ul className="space-y-2">
                                        {category.features.map((feature, index) => (
                                            <li key={index} className="flex items-start">
                                                <span className="mr-2 text-primary">•</span>
                                                <span className="text-muted-foreground">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                                <CardFooter>
                                    <Link href={`/categories/${category.id}`}>
                                        <Button variant="outline" className="w-full">
                                            Learn More
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </Link>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="bg-secondary py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Our Process</h2>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            We follow a structured approach to ensure every project is completed to the highest standards.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                {
                                    number: "01",
                                    title: "Consultation",
                                    description:
                                        "We begin with a detailed discussion to understand your vision, requirements, and budget.",
                                },
                                {
                                    number: "02",
                                    title: "Concept Development",
                                    description: "Our team creates design concepts tailored to your needs and preferences.",
                                },
                                {
                                    number: "03",
                                    title: "Implementation",
                                    description: "Once approved, we bring the design to life with meticulous attention to detail.",
                                },
                                {
                                    number: "04",
                                    title: "Completion",
                                    description: "We finalize the project, ensuring everything meets our high standards of quality.",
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
