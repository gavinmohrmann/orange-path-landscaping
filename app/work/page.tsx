import type { Metadata } from 'next'
import Lightbox from '@/components/Lightbox'

export const metadata: Metadata = {
  title: 'Portfolio | Landscape Projects — Orange Path Landscaping, Orange County CA',
  description: 'Browse completed landscape projects by Orange Path Landscaping across Orange County — paver patios, exposed-aggregate concrete, retaining walls, xeriscape front yards, decks, and custom outdoor living spaces.',
  openGraph: {
    title: 'Landscape Portfolio — Orange Path Landscaping | Orange County, CA',
    description: 'Completed projects: paver patios, retaining walls, xeriscape, decks, and outdoor living spaces across Orange County.',
    url: 'https://orangepathlandscaping.com/work',
  },
}

const projects = [
  {
    id: 17,
    title: 'Two-Tier Plantable Retaining Wall',
    location: 'San Juan Capistrano, CA',
    category: 'Completed Build — Retaining Wall',
    description: 'A failing railroad-tie wall at the base of a backyard slope, replaced with two tiers of plantable Verdura block, each roughly 80 feet long. We removed the old wall, cut and terraced the slope, and set each tier on a compacted base, curving the block into the stair openings. The stairs are built from the salvaged ties, pinned with rebar. Drip irrigation runs on both tiers, with a filter and flush valve, so the terraces and the pockets in the wall face are ready to plant. Built in ten working days. Open the photo to see the stairs and the block up close.',
    images: [
      '/images/projects/guerrero-wall-1-finished.jpg',
      '/images/projects/guerrero-wall-2-wide-steps.jpg',
      '/images/projects/guerrero-wall-3-steps.jpg',
      '/images/projects/guerrero-wall-4-block-detail.jpg',
    ],
    alts: [
      'Finished two-tier plantable retaining wall at the base of a backyard slope, San Juan Capistrano CA',
      'Two-tier Verdura block retaining wall with railroad-tie stairs, San Juan Capistrano CA',
      'Railroad-tie stairs through the two-tier retaining wall, block curved into the stair opening, San Juan Capistrano CA',
      'Close-up of plantable Verdura retaining wall block with drip irrigation on the terrace, San Juan Capistrano CA',
    ],
    featured: true,
    gallery: true,
  },
  {
    id: 16,
    title: 'Exposed Aggregate Concrete at Capo Leisure House',
    location: 'River Street Marketplace, San Juan Capistrano, CA',
    category: 'Completed Build — Decorative Concrete',
    description: 'A loose-pebble area outside Capo Leisure House, replaced with a 5-inch seeded exposed-aggregate slab. We removed the old pebble, compacted the base and set steel, working to the stepped edge of the surrounding pavers. The slab was poured in a single day, then decorative stone was broadcast by hand, pressed in, and washed back to expose it. Control joints were saw-cut afterward, and the new concrete meets the surrounding pavers flush. Open the photo to see it from base prep to finished surface.',
    images: [
      '/images/projects/capo-leisure-concrete-1-finished.jpg',
      '/images/projects/capo-leisure-concrete-2-finished-detail.jpg',
      '/images/projects/capo-leisure-concrete-3-base-steel.jpg',
      '/images/projects/capo-leisure-concrete-4-pour.jpg',
      '/images/projects/capo-leisure-concrete-5-exposing.jpg',
    ],
    alts: [
      'Finished seeded exposed-aggregate concrete outside Capo Leisure House, River Street Marketplace, San Juan Capistrano CA',
      'Exposed-aggregate concrete meeting the existing pavers along the planting bed, San Juan Capistrano CA',
      'Before the pour: loose pebble removed, base compacted and steel set against the stepped paver edge, San Juan Capistrano CA',
      'Pour day: crew placing and screeding the concrete slab, San Juan Capistrano CA',
      'Exposing the stone: washing back the surface after the decorative aggregate was seeded, San Juan Capistrano CA',
    ],
    featured: true,
    gallery: true,
  },
  {
    id: 13,
    title: 'River Street Marketplace',
    location: 'San Juan Capistrano, CA',
    category: 'Completed Build — Commercial Planting',
    description: 'Planting restoration across an open-air retail marketplace, working to the landscape architect\'s replacement plan. Over 100 California natives and drought-tolerant specimens installed around specimen sycamores, with drip irrigation retrofit and post-and-rope barriers set to protect new plantings from foot traffic — the reason the previous round failed. Installed on a working property, around open shops and outdoor dining, without closing the walkways.',
    images: ['/images/projects/riverstreet-built-1-oct28.jpg', '/images/projects/riverstreet-built-2-nov19.jpg'],
    alts: ['Completed commercial planting beds with post-and-rope barriers at River Street Marketplace, San Juan Capistrano CA', 'Native and drought-tolerant planting around specimen sycamore in retail courtyard, San Juan Capistrano CA'],
    featured: true,
  },
  {
    id: 11,
    title: 'Church Courtyard Labyrinth',
    location: '32202 Del Obispo St, San Juan Capistrano, CA',
    category: 'Completed Build — Commercial Hardscape',
    description: 'A patchy, weed-worn courtyard rebuilt as a walking labyrinth in paver. Concentric paths laid in two tones with a cross at the center, wrapped in turf and drought-tolerant planting beds, tied into the existing concrete walkways and bench seating. Every curve is cut and set by hand — no straight lines to hide behind.',
    images: ['/images/projects/hardscape-before.png', '/images/projects/hardscape-after.png'],
    alts: ['Church courtyard before renovation, patchy groundcover, San Juan Capistrano CA', 'Completed paver walking labyrinth with cross at center and turf surround, church courtyard, San Juan Capistrano CA'],
    featured: true,
  },
  {
    id: 1,
    title: 'Front Yard Redesign with Pavers',
    location: 'Orange County, CA',
    category: 'Design → Build · Completed',
    description: 'Designed in 3D so the owner could make decisions before anything was built — and she did, simplifying the plan by removing the entry pillars and the island planter. The finished yard features a paver driveway approach, wide paver entry steps, a drought-tolerant planting bed, and turf. Shown as designed and as built; plantings photographed at install size, before fill-in.',
    images: ['/images/projects/sand-point-render-day.jpg', '/images/projects/sand-point-built-1.jpg'],
    alts: ['3D daytime design render of front yard paver redesign, Orange County CA', 'Completed front yard paver driveway and entry steps as built, Orange County CA'],
    featured: true,
  },
  {
    id: 15,
    title: 'Trex Deck Build',
    location: 'Orange County, CA',
    category: 'Completed Build — Deck',
    description: '18 × 14 ft floating deck in Trex composite decking. Three-step entry, clean fascia wrap, set over a compacted base. Composite holds its color and doesn\'t splinter, warp, or need sealing — it just looks good and stays that way.',
    images: ['/images/projects/deck-stage.jpg', '/images/projects/deck-front.jpeg'],
    alts: ['Completed 18x14 Trex composite deck with three-step entry and turf surround, Orange County CA', 'Side view of Trex deck showing clean fascia wrap and step detail, Orange County CA'],
    featured: false,
  },
  {
    id: 8,
    title: 'Paver Patio Installation',
    location: 'Orange County, CA',
    category: 'Completed Build — Hardscape',
    description: '200 sq ft backyard paver patio installation. Random pattern layout with tight joints, proper base compaction, and seamless transition from the existing structure.',
    images: ['/images/projects/paver-patio.jpg'],
    alts: ['Completed 200 sq ft random pattern paver patio installation, Orange County CA'],
    featured: false,
  },
  {
    id: 9,
    title: 'Tropical Planting Install',
    location: 'Orange County, CA',
    category: 'Completed Build — Planting',
    description: 'Tropical planting installation featuring sago palms, colorful cordylines, and lush ground cover set in lava rock mulch — plus a cedar fence planting bed with fresh plantings along a patio.',
    images: ['/images/projects/native-plants-1.jpg', '/images/projects/native-plants-2.jpg'],
    alts: ['Tropical planting installation with sago palms and cordylines in lava rock mulch, Orange County CA', 'Cedar fence planting bed with colorful tropical plants, Orange County CA'],
    featured: false,
  },
  {
    id: 10,
    title: 'Paver Driveway & Entry — Built',
    location: 'Orange County, CA',
    category: 'Completed Build — Hardscape',
    description: 'The finished hardscape from our front yard redesign: a full paver driveway approach and wide entry steps, laid over a compacted base with geotextile separation and a sand-set bed. Interlocking pavers, tight joint lines, and a clean edge against the planting bed.',
    images: ['/images/projects/sand-point-built-detail.jpg', '/images/projects/sand-point-built-2.jpg'],
    alts: ['Close-up of interlocking paver driveway field and clean edge detail, Orange County CA', 'Completed paver driveway approach and front yard planting, Orange County CA'],
    featured: false,
  },
  {
    id: 14,
    title: 'Commercial Bed Protection',
    location: 'San Juan Capistrano, CA',
    category: 'Completed Build — Detail',
    description: 'Post-and-rope barriers set around new planting beds at a retail marketplace. The previous planting failed to trampling, so the barrier is not decoration — it is the reason this round survives. Posts set in concrete, rope tensioned and whipped at the ends, drip lines run beneath.',
    images: ['/images/projects/riverstreet-built-3.jpg', '/images/projects/riverstreet-built-4.jpg'],
    alts: ['Post-and-rope barrier detail protecting new commercial planting bed, San Juan Capistrano CA', 'Planting bed with protective rope barrier alongside turf and outdoor dining, San Juan Capistrano CA'],
    featured: false,
  },
  {
    id: 12,
    title: 'Labyrinth Centerpiece — Paver Detail',
    location: 'San Juan Capistrano, CA',
    category: 'Completed Build — Detail',
    description: 'The center of the church labyrinth. Every paver on the radius is cut individually so the concentric rings hold true, with the cross set in contrasting stone. Curved paver work has nowhere to hide — the joint lines either run clean or they do not.',
    images: ['/images/projects/hardscape-detail.png'],
    alts: ['Close-up of curved paver labyrinth centerpiece with cross set in contrasting stone, San Juan Capistrano CA'],
    featured: false,
  },
  {
    id: 2,
    title: 'Front Yard Desertscape',
    location: 'Orange County, CA',
    category: 'Xeriscape Design & Build',
    description: 'A drought-tolerant xeriscape transformation featuring bold desert specimens — saguaro cactus, agave, golden barrel cactus, and flagstone stepping pathways lit by warm garden lights.',
    images: ['/images/projects/monica-render-1.jpg', '/images/projects/monica-render-2.jpg'],
    alts: ['3D xeriscape design render with saguaro cactus and agave, Orange County CA', 'Xeriscape front yard design with flagstone pathways and desert plants, Orange County CA'],
    featured: false,
  },
  {
    id: 3,
    title: 'The Dream Backyard',
    location: 'Orange County, CA',
    category: 'Design Concept — California Room',
    description: 'A full outdoor living transformation centered around a California Room with outdoor kitchen, built-in grill, wine fridge, fireplace lounge, and resort-style pool patio. Designed with photorealistic 3D renders so the client could see the vision before breaking ground.',
    images: ['/images/projects/dream-backyard-render-1.jpg', '/images/projects/dream-backyard-render-2.jpg'],
    alts: ['3D render of California Room outdoor kitchen with fireplace and pool patio, Orange County CA', 'Photorealistic backyard design render with outdoor living space and pool, Orange County CA'],
    featured: false,
  },
  {
    id: 7,
    title: 'Riverstreet Marketplace Courtyard',
    location: 'Orange County, CA',
    category: 'Commercial Design',
    description: 'Full landscape design for a commercial marketplace courtyard — shade trees, agave and pink muhly planting beds, decorative boulders, a central pergola, and paver hardscape to create a gathering destination.',
    images: ['/images/projects/riverstreet-render-1.jpg', '/images/projects/riverstreet-render-2.jpg'],
    alts: ['Commercial courtyard landscape design with pergola and paver hardscape, Orange County CA', 'Marketplace courtyard design with shade trees and agave planting beds, Orange County CA'],
    featured: false,
  },
  {
    id: 5,
    title: 'Avenida Evita',
    location: 'Orange County, CA',
    category: 'Landscape Design',
    description: 'On-site photography and design brief development for a custom residential landscape project.',
    images: [],
    featured: false,
    comingSoon: true,
  },
  {
    id: 6,
    title: 'Paseo Pinto',
    location: 'Orange County, CA',
    category: 'Planting Plan',
    description: 'Whole-house planting plan delivered with detailed plant lists and irrigation layout.',
    images: [],
    featured: false,
    comingSoon: true,
  },
]

export default function WorkPage() {
  const featured = projects.filter((p) => p.featured)
  const all = projects.filter((p) => !p.featured)

  return (
    <>
      {/* Page Header */}
      <section className="bg-green-900 pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label text-orange-light mb-4">Portfolio</p>
          <h1 className="font-serif text-white text-5xl md:text-7xl font-normal">Our Work</h1>
          <p className="text-white/55 mt-6 text-lg max-w-xl leading-relaxed">
            Every project begins with listening — to the land, to your lifestyle, and to what you want to feel when you&apos;re home.
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-white py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label mb-10">Featured Projects</p>
          <div className="space-y-24">
            {featured.map((project, i) => (
              <div key={project.id} className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                {'gallery' in project && project.gallery ? (
                  <div className="relative overflow-hidden aspect-[4/5]">
                    <Lightbox
                      src={project.images[0]}
                      alt={(project.alts ?? [])[0] ?? project.title}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      gallery={project.images.map((img, j) => ({ src: img, alt: (project.alts ?? [])[j] ?? project.title }))}
                    />
                  </div>
                ) : (
                  <div className={`grid gap-3 ${project.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
                    {project.images.map((img, j) => (
                      <div key={j} className="relative overflow-hidden aspect-[3/4]">
                        <Lightbox src={img} alt={(project.alts ?? [])[j] ?? project.title} sizes="(max-width: 768px) 50vw, 25vw" />
                      </div>
                    ))}
                  </div>
                )}
                <div className={i % 2 === 1 ? 'md:order-first' : ''}>
                  <p className="section-label mb-3">{project.category}</p>
                  <h2 className="font-serif text-green-900 text-3xl md:text-4xl mb-2">{project.title}</h2>
                  <p className="text-stone-400 text-sm tracking-wide mb-6">{project.location}</p>
                  <p className="text-stone-600 leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="bg-cream py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="section-label mb-10">All Projects</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {all.map((project) => (
              <div key={project.id} className="bg-white">
                {project.images.length > 0 ? (
                  <div className="relative aspect-[4/3] overflow-hidden project-card">
                    <Lightbox src={project.images[0]} alt={project.alts?.[0] ?? project.title} sizes="(max-width: 768px) 100vw, 33vw" />
                    <div className="project-overlay pointer-events-none absolute inset-0 bg-green-950/60 flex items-end p-5">
                      <p className="text-white font-serif text-lg">{project.title}</p>
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-stone-100 flex items-center justify-center">
                    <p className="text-stone-400 text-sm tracking-widest uppercase">Photos Coming Soon</p>
                  </div>
                )}
                <div className="p-6">
                  <p className="section-label mb-2">{project.category}</p>
                  <h3 className="font-serif text-green-900 text-xl mb-1">{project.title}</h3>
                  <p className="text-stone-400 text-xs tracking-wide mb-3">{project.location}</p>
                  <p className="text-stone-500 text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-900 py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-serif text-white text-4xl mb-4">Ready to Start Your Project?</h2>
          <p className="text-white/55 mb-8 leading-relaxed">
            We&apos;d love to learn about your space and share what&apos;s possible.
          </p>
          <a href="https://calendly.com/gavin-orangepathlandscaping/30min" target="_blank" rel="noopener noreferrer" className="btn-outline">Book a Free Phone Consultation</a>
        </div>
      </section>
    </>
  )
}
