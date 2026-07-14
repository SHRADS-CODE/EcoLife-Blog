// blogs.js
// ---------
// All the blog section content lives here in one array.
// This makes it easy to add, remove, or edit a section without
// touching any component code.
//
// "image" uses free placeholder nature photos from Unsplash's source
// service. Feel free to swap these for your own images in
// src/assets/images/ - see the README for instructions.

const blogs = [
  {
    slug: 'climate',
    id: 'climate',
    title: 'Climate Change: Small Steps, Big Impact',
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=1200&q=80',
    excerpt:
      'Understand what is driving climate change and discover everyday habits that genuinely help.',
    content:`Climate change is one of the biggest challenges of our time, but it can feel overwhelming to know where to start.
    The good news is that small, consistent actions add up.Reducing energy use at home, choosing public transport or cycling when possible, and supporting renewable energy are all steps that make a real difference.
    Every degree of warming we prevent today protects ecosystems, food supplies, and communities for generations to come.
    Start small: unplug devices you're not using, switch to LED bulbs,and talk to friends and family about why this matters. Collective awareness is the first step toward collective action.`,
  },
  {
    slug: 'recycling',
    id: 'recycling',
    title: 'Recycling 101: Turning Waste Into Worth',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1200&q=80',
    excerpt:
      'Learn the basics of proper recycling and how to reduce landfill waste from home.',
    content: `Recycling helps conserve natural resources, saves energy, and reduces the amount of waste sent to landfills. But not everything can go in the recycling bin the same way - rinsing containers, separating materials like glass, plastic, and paper, and knowing your local guidelines all matter. 
    
    Beyond recycling, remember the other two R's: reduce and reuse. Buying less packaging, choosing reusable bags and bottles, and repairing items instead of replacing them all shrink your environmental footprint before recycling even becomes necessary. Every jar, can, and cardboard box you recycle correctly keeps materials in use and out of our oceans and soil.`,
  },
  {
    slug: 'sustainable-living',
    id: 'sustainable-living',
    title: 'Sustainable Living: A Greener Everyday',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80',
    excerpt:
      'Simple lifestyle swaps that make your daily routine kinder to the planet.',
    content: `Sustainable living is about making mindful choices in the everyday things we do -
    what we eat, buy, and how we get around. Try starting with your kitchen: shop local and
    seasonal produce, reduce food waste by planning meals, and cut back on single-use plastics.
    
    In your home, energy-efficient appliances and mindful water use can lower both your bills
    and your environmental impact. Sustainable living isn't about being perfect overnight - it's
    about progress. Choosing a reusable coffee cup, walking instead of driving for short trips,
    or shopping secondhand are all meaningful steps toward a lifestyle that respects the
    planet's limits.`,
  },
  {
    slug: 'gardening',
    id: 'gardening',
    title: 'Gardening for the Planet',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80',
    excerpt:
      'Grow your own food and support local ecosystems with eco-friendly gardening tips.',
    content: `A garden, even a small balcony one, can be a powerful tool for sustainability. Growing your own herbs and vegetables reduces the carbon footprint tied to store-bought produce and cuts down on packaging waste. Composting kitchen scraps enriches your soil naturally and diverts organic waste from landfills.
   
    Choosing native plants supports local pollinators like bees and butterflies, helping the surrounding ecosystem thrive. Avoid synthetic pesticides where you can, and consider collecting rainwater for irrigation.
    Gardening connects us to the seasons and reminds us that caring for the earth can be as simple as tending a few pots on a windowsill.`,
  },
  {
    slug: 'wildlife',
    id: 'wildlife',
    title: 'Protecting Wildlife, Preserving Balance',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80',
    excerpt:
      'Why biodiversity matters and how everyday people can help protect wild species.',
    content: `Wildlife plays an essential role in keeping ecosystems balanced, from pollinating plants to controlling pest populations. Habitat loss, pollution, and climate change all threaten species around the world, but individuals can still make a difference. 
   
    Creating wildlife-friendly spaces in your garden, avoiding harmful pesticides, and supporting conservation organizations all help protect biodiversity. Simple actions like properly  disposing of trash so it doesn't end up in waterways, or reducing your use of plastic that  can harm marine animals, go a long way. Every species we protect today keeps our planet's
    delicate balance intact for future generations.`,
  },
]

export default blogs
