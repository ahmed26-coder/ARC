import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Brush, Building, ShoppingBag, Star, Users, CheckCircle , Sofa, Layers } from "lucide-react"
import Homeicon from "@/public/icons/home-icon"

export default function Home() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative isolate overflow-hidden bg-beige px-6 py-24 sm:py-32 lg:px-8">
                <div
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#F5EFE6,#E5D3B3,#D4B996)]"
                    aria-hidden="true"
                />
                <div className="absolute inset-y-0 right-0 -z-10 mr-16 w-[50%] origin-bottom-left skew-x-[-15deg] transform-gpu bg-beige shadow-xl shadow-wood-dark/20 ring-1 ring-wood-dark/10 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                    <div className="text-center">
                        <Homeicon />
                        <h1 className="mt-2 text-4xl font-medium tracking-tight text-wood-darkest sm:text-5xl md:text-6xl">
                            Exceptional Interior Design
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-wood-dark">
                            ARC is committed to quality and excellence in every project. We transform spaces with innovative design,
                            precise contracting, and curated product selection.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link href="/categories">
                                <Button className="rounded-md bg-wood px-6 py-6 text-white hover:bg-wood-dark">
                                    Explore Our Services
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                            <Link href="/contact" className="text-sm font-semibold leading-6 text-wood-dark hover:text-wood">
                                Contact Us <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-3xl font-medium tracking-tight text-wood-darkest sm:text-4xl">About ARC</h2>
                        <p className="mt-6 text-lg leading-8 text-wood-dark">
                            We are a premier interior design company dedicated to creating spaces that inspire, function perfectly,
                            and reflect our clients&#39; unique vision.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-wood-darkest">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-wood">
                                        <Star className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    Our Mission
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-wood-dark">
                                    To deliver exceptional interior design solutions that exceed client expectations and transform spaces
                                    into functional works of art.
                                </dd>
                            </div>
                            <div className="relative pl-16">
                                <dt className="text-base font-semibold leading-7 text-wood-darkest">
                                    <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-wood">
                                        <Users className="h-6 w-6 text-white" aria-hidden="true" />
                                    </div>
                                    Our Team
                                </dt>
                                <dd className="mt-2 text-base leading-7 text-wood-dark">
                                    A collective of passionate designers, skilled contractors, and knowledgeable sales professionals
                                    dedicated to bringing your vision to life.
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </section>

            {/* What We Do Section */}
            <section className="bg-beige-light py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-3xl font-medium tracking-tight text-wood-darkest sm:text-4xl">What We Do</h2>
                        <p className="mt-6 text-lg leading-8 text-wood-dark">
                            ARC offers comprehensive interior design services across three specialized departments.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-wood/10">
                                    <Brush className="h-8 w-8 text-wood" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium text-wood-darkest">Design</h3>
                                <p className="mt-2 text-base text-wood-dark">
                                    Creative interior design solutions tailored to your style, needs, and budget.
                                </p>
                                <Link href="/categories/design" className="mt-4 text-sm font-medium text-wood hover:underline">
                                    Learn more →
                                </Link>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-wood/10">
                                    <Building className="h-8 w-8 text-wood" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium text-wood-darkest">Contracting</h3>
                                <p className="mt-2 text-base text-wood-dark">
                                    Expert implementation of design plans with precision and attention to detail.
                                </p>
                                <Link href="/categories/contracting" className="mt-4 text-sm font-medium text-wood hover:underline">
                                    Learn more →
                                </Link>
                            </div>
                            <div className="flex flex-col items-center text-center sm:col-span-2 lg:col-span-1">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-wood/10">
                                    <ShoppingBag className="h-8 w-8 text-wood" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium text-wood-darkest">Sales</h3>
                                <p className="mt-2 text-base text-wood-dark">
                                    Curated selection of high-quality furniture, fixtures, and accessories.
                                </p>
                                <Link href="/categories/sales" className="mt-4 text-sm font-medium text-wood hover:underline">
                                    Learn more →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="py-16 sm:py-24 bg-beige-light">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-3xl font-medium tracking-tight text-wood-darkest sm:text-4xl">
                            Our Services
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-wood-dark">
                            We offer a complete range of architecture and interior design solutions,
                            tailored to bring your vision to life.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: "Architectural Design",
                                icon: <Building className="w-10 h-10 text-wood-darkest" />,
                                description: "Innovative and functional designs for residential and commercial spaces.",
                            },
                            {
                                title: "Interior Decoration",
                                icon: <Sofa className="w-10 h-10 text-wood-darkest" />,
                                description: "Stylish and comfortable interiors reflecting your personal taste.",
                            },
                            {
                                title: "3D Visualization",
                                icon: <Layers  className="w-10 h-10 text-wood-darkest" />,
                                description: "Realistic 3D renders to help you see the final result before construction.",
                            },
                        ].map((service) => (
                            <div
                                key={service.title}
                                className=" rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition"
                            >
                                <div className="text-4xl mb-4">{service.icon}</div>
                                <h3 className="text-xl font-semibold text-wood-darkest">
                                    {service.title}
                                </h3>
                                <p className="mt-2 text-sm text-wood-dark">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            {/* Why Choose Us */}
            <section className="bg-beige py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-3xl font-medium tracking-tight text-wood-darkest sm:text-4xl">Why Choose ARC</h2>
                        <p className="mt-6 text-lg leading-8 text-wood-dark">
                            Our commitment to excellence sets us apart in the interior design industry.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                            {[
                                {
                                    title: "Quality Craftsmanship",
                                    description: "Meticulous attention to detail in every aspect of our work.",
                                },
                                {
                                    title: "Innovative Design",
                                    description: "Creative solutions that push boundaries while maintaining functionality.",
                                },
                                {
                                    title: "Personalized Service",
                                    description: "Tailored approach to meet each client's unique needs and preferences.",
                                },
                                {
                                    title: "Timely Delivery",
                                    description: "Commitment to completing projects on schedule without compromising quality.",
                                },
                            ].map((item) => (
                                <div key={item.title} className="flex gap-x-4">
                                    <div className="flex-none">
                                        <CheckCircle className="h-6 w-6 text-wood" aria-hidden="true" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-medium text-wood-darkest">{item.title}</h3>
                                        <p className="mt-2 text-base text-wood-dark">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-medium tracking-tight text-wood-darkest sm:text-4xl">
                            Ready to transform your space?
                        </h2>
                        <p className="mt-6 text-lg leading-8 text-wood-dark">
                            Contact us today to schedule a consultation and discover how ARC can bring your vision to life.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link href="/contact">
                                <Button className="rounded-md bg-wood px-6 py-6 text-white hover:bg-wood-dark">
                                    Get in Touch
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                            <Link href="/gallery" className="text-sm font-semibold leading-6 text-wood-dark hover:text-wood">
                                View Our Work <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
