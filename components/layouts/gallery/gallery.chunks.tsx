import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import Galleryicon from "@/public/icons/gallery-icon"
import {
  Building2,
  Landmark,
  Home,
  Briefcase,
  Warehouse,
  Utensils,
  Building,
  HeartPulse,
  House
} from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Modern Apartment Renovation",
    icon: <Building2 size={64} strokeWidth={1.5} />,
    description:
      "Complete renovation of a 2-bedroom apartment with a focus on open-concept living and minimalist design.",
    category: "Residential",
    location: "Downtown",
    year: "2023",
    services: ["Design", "Contracting"],
    details:
      "This project involved removing walls to create an open floor plan, installing new hardwood flooring throughout, and completely renovating the kitchen and bathrooms. The design features a neutral color palette with accents of blue and brass, custom cabinetry, and integrated smart home technology.",
  },
  {
    id: 2,
    title: "Boutique Hotel Lobby",
    icon: <Landmark size={64} strokeWidth={1.5} />,
    description:
      "Design and implementation of a sophisticated hotel lobby that balances luxury and functionality.",
    category: "Commercial",
    location: "Riverside District",
    year: "2022",
    services: ["Design", "Sales"],
    details:
      "For this boutique hotel, we created a welcoming yet elegant lobby space that makes a strong first impression. The design incorporates custom reception desks, comfortable seating areas, and a carefully curated selection of artwork and lighting. Materials include marble, brass, and rich textiles to convey luxury while ensuring durability for this high-traffic area.",
  },
  {
    id: 3,
    title: "Family Home Expansion",
    icon: <Home size={64} strokeWidth={1.5} />,
    description:
      "Addition of a master suite and family room to a traditional suburban home, blending new construction with existing architecture.",
    category: "Residential",
    location: "Oakwood Neighborhood",
    year: "2023",
    services: ["Design", "Contracting", "Sales"],
    details:
      "This growing family needed more space but wanted to maintain the character of their beloved home. Our solution was a thoughtfully designed addition that seamlessly connects to the existing structure. The new master suite features a spacious bathroom and walk-in closet, while the family room provides a casual gathering space with built-in storage and a connection to the backyard.",
  },
  {
    id: 4,
    title: "Corporate Office Redesign",
    icon: <Briefcase size={64} strokeWidth={1.5} />,
    description:
      "Transformation of a traditional office into a modern, collaborative workspace for a tech company.",
    category: "Commercial",
    location: "Business District",
    year: "2022",
    services: ["Design", "Contracting"],
    details:
      "This project involved reimagining an outdated office space to reflect the client's innovative company culture. We created a mix of open workspaces, private meeting rooms, and casual collaboration areas. The design incorporates acoustic solutions, flexible furniture systems, and technology integration throughout. Biophilic elements and a vibrant color scheme enhance employee wellbeing and creativity.",
  },
  {
    id: 5,
    title: "Historic Home Restoration",
    icon: <Warehouse size={64} strokeWidth={1.5} />,
    description:
      "Careful restoration of a 19th-century home, preserving historical elements while adding modern conveniences.",
    category: "Residential",
    location: "Heritage District",
    year: "2021",
    services: ["Design", "Contracting", "Sales"],
    details:
      "This project required a delicate balance between preservation and modernization. We worked closely with historical preservation experts to restore original features like moldings, fireplaces, and hardwood floors. Modern updates included a completely renovated kitchen and bathrooms, updated electrical and plumbing systems, and energy-efficient windows that maintain the historical appearance.",
  },
  {
    id: 6,
    title: "Restaurant Interior",
    icon: <Utensils size={64} strokeWidth={1.5} />,
    description:
      "Design and implementation of a warm, inviting restaurant space with custom furniture and lighting.",
    category: "Commercial",
    location: "Arts District",
    year: "2023",
    services: ["Design", "Sales"],
    details:
      "For this farm-to-table restaurant, we created an environment that reflects the client's commitment to local, sustainable cuisine. The design features reclaimed wood elements, custom banquettes, and a mix of communal and intimate seating options. Lighting was carefully designed to create the right atmosphere throughout the day, from bright and airy for lunch to warm and intimate for dinner service.",
  },
  {
    id: 7,
    title: "Luxury Condominium",
    icon: <Building size={64} strokeWidth={1.5} />,
    description:
      "Complete interior design for a high-end urban condominium with panoramic city views.",
    category: "Residential",
    location: "City Center",
    year: "2022",
    services: ["Design", "Sales"],
    details:
      "This project for a discerning client focused on creating a sophisticated urban retreat. The design maximizes the spectacular views while providing comfortable, elegant living spaces. Features include custom millwork throughout, a chef's kitchen with premium appliances, automated window treatments, and a curated selection of contemporary furniture and artwork.",
  },
  {
    id: 8,
    title: "Wellness Center",
    icon: <HeartPulse size={64} strokeWidth={1.5} />,
    description:
      "Design of a holistic wellness center with a calming, nature-inspired aesthetic.",
    category: "Commercial",
    location: "Lakeside",
    year: "2021",
    services: ["Design", "Contracting"],
    details:
      "This wellness center required spaces for various therapeutic practices, from yoga and meditation to massage and counseling. Our design creates a sense of tranquility through natural materials, a soft color palette, and thoughtful space planning. Acoustic considerations were paramount to ensure privacy and peacefulness throughout the facility.",
  },
  {
    id: 9,
    title: "Vacation Home",
    icon: <House size={64} strokeWidth={1.5} />,
    description:
      "Interior design for a coastal vacation home that balances luxury with casual, beachy comfort.",
    category: "Residential",
    location: "Coastal Region",
    year: "2023",
    services: ["Design", "Sales"],
    details:
      "This second home needed to accommodate multiple generations and large gatherings while maintaining a relaxed, vacation atmosphere. The design features durable, easy-care materials, flexible furniture arrangements, and indoor-outdoor living spaces. A palette inspired by the coastal setting creates a serene backdrop for family memories.",
  },
];

export default function GalleryPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-beige-light px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:max-w-4xl">
          <div className="text-center">
            <Galleryicon />
            <h1 className="mt-2 text-4xl font-medium tracking-tight sm:text-5xl">Our Work</h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Explore our portfolio of completed projects across residential and commercial spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Tabs */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center">
              <TabsList className="mb-12">
                <TabsTrigger value="all">All Projects</TabsTrigger>
                <TabsTrigger value="residential">Residential</TabsTrigger>
                <TabsTrigger value="commercial">Commercial</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="residential" className="mt-0">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects
                  .filter((project) => project.category === "Residential")
                  .map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="commercial" className="mt-0">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {projects
                  .filter((project) => project.category === "Commercial")
                  .map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <Card className="overflow-hidden pt-0">
      <div className="aspect-[4/3] w-full bg-muted flex items-center justify-center text-wood">
        {project.icon}
      </div>
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium">Category</p>
            <p className="text-muted-foreground">{project.category}</p>
          </div>
          <div>
            <p className="font-medium">Location</p>
            <p className="text-muted-foreground">{project.location}</p>
          </div>
          <div>
            <p className="font-medium">Year</p>
            <p className="text-muted-foreground">{project.year}</p>
          </div>
          <div>
            <p className="font-medium">Services</p>
            <p className="text-muted-foreground">{project.services.join(", ")}</p>
          </div>
        </div>
        <Separator className="my-4" />
        <div>
          <p className="text-sm text-muted-foreground">{project.details}</p>
        </div>
      </CardContent>
    </Card>
  )
}
