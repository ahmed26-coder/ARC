import { Separator } from "@/components/ui/separator"
import Abouticon from "@/public/icons/about-icon"
import { Award, Clock, Heart, Lightbulb, Shield, Users } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-4xl">
                    <div className="text-center">
                        <Abouticon />
                        <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">About ARC</h1>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            Discover our story, our values, and the expertise that sets ARC apart in the world of interior design.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:max-w-4xl">
                        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Our Story</h2>
                        <div className="mt-10 space-y-6 text-base leading-7 text-muted-foreground">
                            <p>
                                Founded with a passion for transforming spaces, ARC has grown from a small design studio to a
                                comprehensive interior design company offering design, contracting, and sales services.
                            </p>
                            <p>
                                Our journey began with a simple belief: that thoughtful, well-executed design has the power to enhance
                                people&#39;s lives. This philosophy continues to guide our approach to every project we undertake.
                            </p>
                            <p>
                                Over the years, we&#39;ve built a reputation for excellence, attention to detail, and client satisfaction.
                                Our team has expanded to include talented designers, skilled craftspeople, and knowledgeable sales
                                professionals, all united by a commitment to quality and innovation.
                            </p>
                            <p>
                                Today, ARC stands as a leader in the interior design industry, known for creating spaces that are not
                                only beautiful but also functional, sustainable, and tailored to our clients&#39; unique needs and
                                preferences.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="bg-secondary py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Our Values</h2>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            The principles that guide our work and define our approach to interior design.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
                        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Heart className="h-8 w-8 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium">Passion</h3>
                                <p className="mt-2 text-base text-muted-foreground">
                                    We approach every project with enthusiasm and dedication, driven by our love for design and creating
                                    beautiful spaces.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Shield className="h-8 w-8 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium">Integrity</h3>
                                <p className="mt-2 text-base text-muted-foreground">
                                    We maintain the highest standards of honesty, transparency, and ethical conduct in all our business
                                    practices.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Lightbulb className="h-8 w-8 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium">Innovation</h3>
                                <p className="mt-2 text-base text-muted-foreground">
                                    We continuously seek new ideas, approaches, and solutions to push the boundaries of design and exceed
                                    expectations.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Award className="h-8 w-8 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium">Excellence</h3>
                                <p className="mt-2 text-base text-muted-foreground">
                                    We strive for perfection in every detail, ensuring the highest quality in our designs, materials, and
                                    execution.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Users className="h-8 w-8 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium">Collaboration</h3>
                                <p className="mt-2 text-base text-muted-foreground">
                                    We believe in the power of teamwork and partnership, working closely with clients and colleagues to
                                    achieve shared goals.
                                </p>
                            </div>
                            <div className="flex flex-col items-center text-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                                    <Clock className="h-8 w-8 text-primary" aria-hidden="true" />
                                </div>
                                <h3 className="mt-6 text-xl font-medium">Reliability</h3>
                                <p className="mt-2 text-base text-muted-foreground">
                                    We honor our commitments, deliver on time, and provide consistent, dependable service to all our
                                    clients.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Expertise */}
            <section className="py-16 sm:py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:max-w-4xl">
                        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Our Expertise</h2>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            With years of experience and a diverse portfolio, ARC offers specialized expertise across various aspects
                            of interior design.
                        </p>
                        <div className="mt-10">
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-xl font-medium">Residential Design</h3>
                                    <p className="mt-2 text-base text-muted-foreground">
                                        Creating beautiful, functional homes that reflect the personalities and lifestyles of their owners,
                                        from luxury apartments to family houses.
                                    </p>
                                </div>
                                <Separator />
                                <div>
                                    <h3 className="text-xl font-medium">Commercial Spaces</h3>
                                    <p className="mt-2 text-base text-muted-foreground">
                                        Designing productive, inspiring workplaces, retail environments, and hospitality venues that enhance
                                        brand identity and user experience.
                                    </p>
                                </div>
                                <Separator />
                                <div>
                                    <h3 className="text-xl font-medium">Sustainable Design</h3>
                                    <p className="mt-2 text-base text-muted-foreground">
                                        Implementing eco-friendly practices and materials to create spaces that are both beautiful and
                                        environmentally responsible.
                                    </p>
                                </div>
                                <Separator />
                                <div>
                                    <h3 className="text-xl font-medium">Space Planning</h3>
                                    <p className="mt-2 text-base text-muted-foreground">
                                        Optimizing layout and flow to maximize functionality, comfort, and aesthetic appeal in any space,
                                        regardless of size or purpose.
                                    </p>
                                </div>
                                <Separator />
                                <div>
                                    <h3 className="text-xl font-medium">Custom Furniture</h3>
                                    <p className="mt-2 text-base text-muted-foreground">
                                        Designing and crafting bespoke furniture pieces that perfectly complement the overall design concept
                                        and meet specific client needs.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Mission */}
            <section className="bg-beige-light py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Our Mission</h2>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            At ARC, our mission is to create spaces that inspire and improve everyday life.
                            We aim to merge functionality with beauty, crafting environments that reflect
                            individuality while enhancing comfort and efficiency.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Vision */}
            <section className="py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">Our Vision</h2>
                        <p className="mt-6 text-lg leading-8 text-muted-foreground">
                            We envision a future where every interior design project embraces sustainability,
                            innovation, and a deep respect for human needs. Through collaboration and creativity,
                            we strive to set new benchmarks in design excellence.
                        </p>
                    </div>
                </div>
            </section>

        </div>
    )
}
