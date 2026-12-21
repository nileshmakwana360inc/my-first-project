export type Project = {
  slug: string
  title: string
  place: string
  year: string
  category: 'Residential' | 'Interiors'
  image: string
  summary: string
  area: string
  scope: string
  story: string[]
  gallery: { image: string; caption: string }[]
}

export const projects: Project[] = [
  {
    slug: 'the-sunlit-house',
    title: 'The Sunlit House',
    place: 'South Tangerang',
    year: '2026',
    category: 'Residential',
    image: '/media/new-home-1.jpg',
    summary: 'Warm stone, open light, and a garden that lives with the home.',
    area: '310 m²',
    scope: 'Architecture · Interiors · Styling',
    story: [
      'The Sunlit House began with a simple request: make the everyday feel generous. We opened the ground floor toward the garden and let a single stone spine carry the eye from the entrance through to the dining room.',
      'Material choices stay quiet on purpose. Limewashed walls, pale timber, and woven linen give the light somewhere to land, while small changes in level keep the plan interesting without breaking its calm.',
    ],
    gallery: [
      { image: '/media/new-home-1.jpg', caption: 'The living room opens toward the garden.' },
      { image: '/media/about-space.jpg', caption: 'A quiet corner finished in warm stone.' },
      { image: '/media/home-tour-poster.jpg', caption: 'Daylight moves slowly through the plan.' },
    ],
  },
  {
    slug: 'quiet-courtyard-home',
    title: 'Quiet Courtyard Home',
    place: 'Ahmedabad',
    year: '2025',
    category: 'Residential',
    image: '/media/new-home-2.jpg',
    summary: 'A calm inner court that brings daylight deep into the plan.',
    area: '260 m²',
    scope: 'Architecture · Interior design',
    story: [
      'In a dense neighbourhood, this home turns inward. A planted courtyard sits at the centre of the plan, giving every main room a second view and a soft, moving source of light.',
      'The palette is deliberately restrained—warm plaster, dark timber, and handmade tile. Together they give the house a sense of age from the moment it was finished.',
    ],
    gallery: [
      { image: '/media/new-home-2.jpg', caption: 'The courtyard brings light into the heart of the home.' },
      { image: '/media/new-home-1.jpg', caption: 'Timber and plaster keep the rooms warm.' },
      { image: '/media/about-space.jpg', caption: 'A detail from the main living space.' },
    ],
  },
  {
    slug: 'the-linen-room',
    title: 'The Linen Room',
    place: 'Udaipur',
    year: '2025',
    category: 'Interiors',
    image: '/media/new-home-3.jpg',
    summary: 'Soft textures and a palette borrowed from the landscape.',
    area: '180 m²',
    scope: 'Interiors · Furniture · Styling',
    story: [
      'The Linen Room is an interiors project for a home that already had good bones. Our work was to soften it—layering texture and colour until the rooms felt lived in rather than arranged.',
      'Custom furniture in pale oak and undyed linen sits alongside older family pieces. The result is layered but never busy, with every object earning its place.',
    ],
    gallery: [
      { image: '/media/new-home-3.jpg', caption: 'Undyed linen and pale oak set the tone.' },
      { image: '/media/about-space.jpg', caption: 'A quiet reading corner.' },
      { image: '/media/work-banner.jpg', caption: 'Soft colour drawn from the surrounding landscape.' },
    ],
  },
  {
    slug: 'windflower-house',
    title: 'Windflower House',
    place: 'South Tangerang',
    year: '2024',
    category: 'Residential',
    image: '/media/work-banner.jpg',
    summary: 'A family home shaped around shade, air, and slow mornings.',
    area: '420 m²',
    scope: 'Architecture · Interiors',
    story: [
      'Windflower House is built for early risers. Deep verandas, cross ventilation, and a sequence of sheltered outdoor rooms make the home comfortable long before the day gets hot.',
      'Inside, the rooms are simple and generous. We kept the finishes honest and let changes in light and breeze provide the decoration.',
    ],
    gallery: [
      { image: '/media/work-banner.jpg', caption: 'Shaded thresholds blur inside and outside.' },
      { image: '/media/new-home-1.jpg', caption: 'The main living room at midday.' },
      { image: '/media/home-tour-poster.jpg', caption: 'A quiet passage between the wings.' },
    ],
  },
  {
    slug: 'a-study-in-warm-stone',
    title: 'A Study in Warm Stone',
    place: 'Mumbai',
    year: '2024',
    category: 'Interiors',
    image: '/media/about-space.jpg',
    summary: 'An apartment made cooler and calmer through honest materials.',
    area: '165 m²',
    scope: 'Interiors · Joinery · Styling',
    story: [
      'This apartment had good proportions but too many competing finishes. We reduced the palette to warm stone, smoked oak, and soft white, then rebuilt the storage so the rooms could breathe.',
      'The result is a home that feels cooler and more settled—a small urban retreat that still opens easily to family life.',
    ],
    gallery: [
      { image: '/media/about-space.jpg', caption: 'Warm stone anchors the living room.' },
      { image: '/media/new-home-3.jpg', caption: 'Smoked oak joinery adds depth.' },
      { image: '/media/work-banner.jpg', caption: 'A softer, quieter palette throughout.' },
    ],
  },
  {
    slug: 'the-long-veranda',
    title: 'The Long Veranda',
    place: 'Bengaluru',
    year: '2023',
    category: 'Residential',
    image: '/media/home-tour-poster.jpg',
    summary: 'A long shaded edge becomes the heart of the home.',
    area: '360 m²',
    scope: 'Architecture · Interiors · Landscape',
    story: [
      'The Long Veranda started as a way to manage heat and ended up becoming the place everyone gathers. It runs the length of the house, connecting bedrooms, dining, and garden.',
      'We used simple materials and careful proportions so the veranda feels like an old part of the site—quiet, useful, and deeply familiar.',
    ],
    gallery: [
      { image: '/media/home-tour-poster.jpg', caption: 'The veranda runs the full length of the house.' },
      { image: '/media/new-home-2.jpg', caption: 'A shaded view back toward the courtyard.' },
      { image: '/media/about-space.jpg', caption: 'Interior rooms stay calm and simple.' },
    ],
  },
]
