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
  featured?: boolean;
};

export const products: Product[] = [
  {
    slug: 'blue-metals', no: '01', name: 'Blue Metals', line: 'Our speciality: strength in every stone.',
    pageTitle: 'Strength in Every Stone',
    intro: 'Crushed blue granite aggregate for concrete, foundations and roads.',
    overview: 'Blue metal is crushed blue granite: hard, angular stone that locks together to give concrete its body and strength. It is our main line, supplied for slabs, foundations, roads and base layers.',
    applications: ['Concrete & RCC work', 'Foundation base layers', 'Road & pavement sub-base', 'Drainage & filling'],
    typesLabel: 'Available sizes', types: [], texture: 'tx-stone', tone: 'charcoal', featured: true,
  },
  {
    slug: 'm-sand', no: '02', name: 'M Sand', line: 'Consistent sand for strong concrete.',
    pageTitle: 'Made for Concrete',
    intro: 'Manufactured sand for concrete, block work and masonry.',
    overview: 'M Sand is made by crushing hard stone into fine, evenly graded particles. It is used in place of river sand for concrete and masonry work.',
    applications: ['Concrete mixes', 'RCC slabs & columns', 'Block & brick masonry', 'Foundations'],
    typesLabel: 'Available grades', types: [], texture: 'tx-stone', tone: 'warm',
  },
  {
    slug: 'p-sand', no: '03', name: 'P Sand', line: 'Fine sand for a smooth finish.',
    pageTitle: 'The Smooth Finish',
    intro: 'Plastering sand for smooth, even wall and ceiling finishes.',
    overview: 'P Sand is finer, washed sand graded for plastering. It gives walls and ceilings a smooth, even surface.',
    applications: ['Wall plastering', 'Ceiling plastering', 'Finishing coats', 'Tile bedding'],
    typesLabel: 'Available grades', types: [], texture: 'tx-cement', tone: 'ivory',
  },
  {
    slug: 'cement', no: '04', name: 'Cement', line: 'The binder behind every structure.',
    pageTitle: 'The Foundation of Strength',
    intro: 'Bagged cement for foundations, structure and finishing work.',
    overview: 'Cement binds every stage of a build together, from footings and columns to plastering and flooring. Booma Agencies supplies cement for residential, commercial and infrastructure requirements.',
    applications: ['Foundations & footings', 'RCC columns, beams & slabs', 'Masonry mortar', 'Plastering & flooring'],
    typesLabel: 'Available cement types', types: [], texture: 'tx-cement', tone: 'ivory',
  },
];

export const applications = [
  {
    id: 'residential', name: 'Residential Buildings',
    text: 'Homes, villas and apartments: from the first footing to the final plaster.',
    products: ['blue-metals', 'm-sand', 'p-sand', 'cement'], texture: 'tx-arch-res',
  },
  {
    id: 'commercial', name: 'Commercial Buildings',
    text: 'Shops, offices and complexes that need dependable materials at scale.',
    products: ['blue-metals', 'm-sand', 'cement'], texture: 'tx-arch-com',
  },
  {
    id: 'industrial', name: 'Industrial Construction',
    text: 'Factories, warehouses and sheds built for heavy loads and long service.',
    products: ['blue-metals', 'cement', 'm-sand'], texture: 'tx-arch-ind',
  },
  {
    id: 'infrastructure', name: 'Infrastructure Development',
    text: 'Roads, culverts, drainage and public works that carry a community.',
    products: ['blue-metals', 'cement', 'm-sand'], texture: 'tx-arch-inf',
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
