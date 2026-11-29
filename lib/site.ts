// Single source of truth for company + product content.
// Items marked TODO need company-approved information before launch.

export const company = {
  name: 'BOOMA AGENCIES',
  tagline: 'One Destination. Every Construction Need.',
  address: ['9A Chinna Veethi, Pallipalayam – 638006', 'Namakkal (Dt), Tamil Nadu'],
  phone: '+91 96262 54541',
  whatsapp: '919626254541',
  hours: 'Monday to Saturday', // TODO: confirm opening hours
  mapsUrl: '', // TODO: verified Google Maps share link
  mapsEmbed: '', // TODO: Google Maps embed URL (Share → Embed a map → src)
  social: [] as { label: string; href: string }[], // TODO: verified social links
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Products', href: '/products/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact us', href: '/contact/' },
];

export type Product = {
  slug: string;
  no: string;
  name: string;
  line: string;
  pageTitle: string;
  intro: string;
  overview: string;
  applications: string[];
  typesLabel: string;
  types: string[]; // empty until confirmed by the company
  texture: string; // CSS class used for image placeholder
  tone: 'ivory' | 'charcoal' | 'warm';
};

export const products: Product[] = [
  {
    slug: 'cement', no: '01', name: 'Cement', line: 'The foundation of every great structure.',
    pageTitle: 'The Foundation of Strength',
    intro: 'Bagged cement for foundations, structure and finishing work.',
    overview: 'Cement binds every stage of a build together, from footings and columns to plastering and flooring. Booma Agencies supplies cement for residential, commercial and infrastructure requirements.',
    applications: ['Foundations & footings', 'RCC columns, beams & slabs', 'Masonry mortar', 'Plastering & flooring'],
    typesLabel: 'Available cement types', types: [], texture: 'tx-cement', tone: 'ivory',
  },
  {
    slug: 'bricks', no: '02', name: 'Bricks', line: 'Building possibilities, block by block.',
    pageTitle: 'Building Block by Block',
    intro: 'Clay bricks for load-bearing walls, partitions and boundary work.',
    overview: 'Bricks give a structure its form, warmth and durability. We supply bricks suited to walls, partitions, compound walls and a wide range of building needs.',
    applications: ['Load-bearing walls', 'Partition walls', 'Compound & boundary walls', 'Exposed brick façades'],
    typesLabel: 'Available brick types', types: [], texture: 'tx-brick', tone: 'warm',
  },
  {
    slug: 'steel', no: '03', name: 'Steel', line: 'Strength at the core of construction.',
    pageTitle: 'Strength Beyond the Surface',
    intro: 'Reinforcement bars that carry the load inside every slab and column.',
    overview: 'Reinforcement steel gives concrete its tensile strength. Booma Agencies supplies TMT reinforcement bars for structural work across project types.',
    applications: ['Slabs & beams', 'Columns & footings', 'Retaining walls', 'Industrial structures'],
    typesLabel: 'Available sizes & grades', types: [], texture: 'tx-steel', tone: 'charcoal',
  },
  {
    slug: 'jallis', no: '04', name: 'Jallis', line: 'Essential materials for solid foundations.',
    pageTitle: 'Strength in Every Particle',
    intro: 'Crushed stone aggregates for concrete, base layers and roads.',
    overview: 'Jallis, or crushed stone aggregates, form the body of concrete and the base of roads and floors. The right size grading makes a stronger, more durable mix.',
    applications: ['Concrete mixes', 'Foundation base layers', 'Road & pavement sub-base', 'Drainage & filling'],
    typesLabel: 'Available aggregate sizes', types: [], texture: 'tx-stone', tone: 'ivory',
  },
  {
    slug: 'pipes', no: '05', name: 'Pipes', line: 'Connecting every part of your project.',
    pageTitle: 'Connecting Every Structure',
    intro: 'Pipes and fittings for water supply, drainage and plumbing.',
    overview: 'Pipes carry water in and waste out, quietly connecting every part of a building. We supply pipes and fittings for plumbing, drainage and supply lines.',
    applications: ['Water supply lines', 'Drainage & sewerage', 'Building plumbing', 'Agricultural & borewell lines'],
    typesLabel: 'Available pipe types & sizes', types: [], texture: 'tx-pipe', tone: 'charcoal',
  },
];

export const applications = [
  {
    id: 'residential', name: 'Residential Buildings',
    text: 'Homes, villas and apartments: from the first footing to the final plaster.',
    products: ['cement', 'bricks', 'steel', 'jallis', 'pipes'], texture: 'tx-arch-res',
  },
  {
    id: 'commercial', name: 'Commercial Buildings',
    text: 'Shops, offices and complexes that need dependable materials at scale.',
    products: ['cement', 'steel', 'jallis', 'pipes'], texture: 'tx-arch-com',
  },
  {
    id: 'industrial', name: 'Industrial Construction',
    text: 'Factories, warehouses and sheds built for heavy loads and long service.',
    products: ['steel', 'cement', 'jallis'], texture: 'tx-arch-ind',
  },
  {
    id: 'infrastructure', name: 'Infrastructure Development',
    text: 'Roads, culverts, drainage and public works that carry a community.',
    products: ['jallis', 'cement', 'pipes', 'steel'], texture: 'tx-arch-inf',
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
