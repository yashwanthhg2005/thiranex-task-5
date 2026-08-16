import type { Product } from '../types/product';

export const PRODUCTS: Product[] = [
  // ==================== ELECTRONICS ====================
  {
    id: 'elec-headphones',
    name: 'NOVA Apex Wireless Headphones',
    slug: 'nova-apex-wireless-headphones',
    description: 'Experience pure acoustic bliss with active noise cancellation, custom-tuned high-fidelity drivers, and an industry-leading 40 hours of battery life. Engineered with plush memory foam earcups and a lightweight headband for premium, all-day comfort.',
    category: 'Electronics',
    price: 249.00,
    originalPrice: 299.00,
    rating: 4.8,
    reviewCount: 124,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Charcoal Black', 'Platinum Silver', 'Navy Blue'],
    inStock: true,
    featured: true,
    tags: ['wireless', 'headphones', 'anc', 'audio', 'premium'],
    specifications: [
      { name: 'Driver Size', value: '40mm Dynamic' },
      { name: 'Frequency Response', value: '20Hz - 20kHz' },
      { name: 'Battery Life', value: 'Up to 40 Hours (ANC On)' },
      { name: 'Connectivity', value: 'Bluetooth 5.2 / 3.5mm Aux' },
      { name: 'Weight', value: '250g' }
    ],
    features: [
      'Hybrid Active Noise Cancellation (ANC)',
      'High-Resolution Audio Certified',
      '40-Hour Battery with Fast Charge (10 min = 5 hours)',
      'Multi-Point Connection (Switch between phone and laptop)',
      'Crystal-Clear Calls with Quad Microphone Array'
    ],
    reviews: [
      { id: 'r1', userName: 'Alex M.', rating: 5, comment: 'Sound quality is outstanding. The ANC blocks out my noisy office entirely.', date: '2026-07-15' },
      { id: 'r2', userName: 'Sarah L.', rating: 4, comment: 'Very comfortable for long hours, though they get a little warm in summer.', date: '2026-08-01' }
    ]
  },
  {
    id: 'elec-keyboard',
    name: 'NOVA ClickPro Mechanical Keyboard',
    slug: 'nova-clickpro-mechanical-keyboard',
    description: 'Elevate your typing experience with hot-swappable tactile brown switches, double-shot PBT keycaps, and a sleek bead-blasted aluminum top frame. Customizable white backlighting creates a clean aesthetic suitable for any office environment.',
    category: 'Electronics',
    price: 119.00,
    originalPrice: 139.00,
    rating: 4.7,
    reviewCount: 88,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Off-White', 'Slate Gray'],
    inStock: true,
    featured: true,
    tags: ['keyboard', 'mechanical', 'gaming', 'office', 'ergonomic'],
    specifications: [
      { name: 'Form Factor', value: 'Tenkeyless (80% Layout)' },
      { name: 'Switch Type', value: 'Hot-Swappable Tactile Brown' },
      { name: 'Keycap Material', value: 'Double-Shot PBT' },
      { name: 'Backlight', value: 'Adjustable White LED' },
      { name: 'Interface', value: 'USB-C Detachable Cable' }
    ],
    features: [
      'Hot-Swappable Switches for easy customization',
      'Solid Aluminum Top Plate ensures zero deck flex',
      'Ergonomic Adjustable Legs with rubber grips',
      'Compatible with Windows, macOS, and Linux'
    ],
    reviews: [
      { id: 'r3', userName: 'David K.', rating: 5, comment: 'The feel of the PBT keycaps is fantastic. Perfect tactile bump without being overly loud.', date: '2026-06-22' }
    ]
  },
  {
    id: 'elec-mouse',
    name: 'NOVA Glide Wireless Mouse',
    slug: 'nova-glide-wireless-mouse',
    description: 'An ergonomic wireless mouse designed for productivity and precision. Features a high-accuracy 16,000 DPI optical sensor, ultra-quiet click switches, and dual connectivity via 2.4GHz wireless dongle or Bluetooth.',
    category: 'Electronics',
    price: 59.00,
    originalPrice: 59.00,
    rating: 4.5,
    reviewCount: 94,
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1625842268584-8f3290447036?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Midnight Black', 'Frost White'],
    inStock: true,
    featured: false,
    tags: ['mouse', 'wireless', 'ergonomic', 'office'],
    specifications: [
      { name: 'Sensor Type', value: 'High-Precision Optical' },
      { name: 'Max DPI', value: '16,000 DPI' },
      { name: 'Connectivity', value: '2.4GHz Wireless / Bluetooth' },
      { name: 'Battery Life', value: 'Up to 120 Hours' },
      { name: 'Buttons', value: '6 Programmable Buttons' }
    ],
    features: [
      'Ergonomic thumb rest design',
      'Silent switches reduce click noise by 90%',
      'USB-C quick charging capability',
      'On-board profile storage'
    ],
    reviews: [
      { id: 'r4', userName: 'Emily T.', rating: 4, comment: 'Very comfortable grip, but it might feel a little large if you have small hands.', date: '2026-08-10' }
    ]
  },
  {
    id: 'elec-watch',
    name: 'NOVA Horizon Smart Watch',
    slug: 'nova-horizon-smart-watch',
    description: 'Track your fitness, notifications, and wellness goals on a stunning 1.4-inch AMOLED always-on display. Features 24/7 heart rate monitoring, blood oxygen levels tracking, GPS, and up to 7 days of battery life per charge.',
    category: 'Electronics',
    price: 189.00,
    originalPrice: 229.00,
    rating: 4.6,
    reviewCount: 154,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Obsidian Black', 'Sandstone Gold', 'Alpine Green'],
    inStock: true,
    featured: true,
    tags: ['smartwatch', 'fitness', 'wearables', 'gps'],
    specifications: [
      { name: 'Display', value: '1.43-inch Always-on AMOLED' },
      { name: 'Water Resistance', value: '5 ATM (50 meters)' },
      { name: 'Sensors', value: 'Optical Heart Rate, SpO2, Accelerometer, GPS' },
      { name: 'Battery Life', value: 'Up to 7 Days' },
      { name: 'Compatibility', value: 'iOS 12.0+ / Android 8.0+' }
    ],
    features: [
      'Built-in Multi-System GPS for tracking workouts',
      '24/7 Health Monitoring (Sleep, Heart Rate, SpO2, Stress)',
      'Smartphone notifications and music playback controls',
      'Durable gorilla glass and stainless steel bezel'
    ],
    reviews: [
      { id: 'r5', userName: 'James G.', rating: 5, comment: 'The display is bright and easily readable even under direct sunlight. Battery lasts a full week!', date: '2026-07-28' }
    ]
  },
  {
    id: 'elec-speaker',
    name: 'NOVA Aura Smart Speaker',
    slug: 'nova-aura-smart-speaker',
    description: 'Immerse your space in rich 360-degree sound. Featuring a powerful woofer and dual passive radiators, the Aura delivers deep bass and crisp highs. Integrates seamlessly with your favorite voice assistants.',
    category: 'Electronics',
    price: 89.00,
    originalPrice: 99.00,
    rating: 4.4,
    reviewCount: 62,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Charcoal Gray', 'Chalk White'],
    inStock: true,
    featured: false,
    tags: ['speaker', 'smart-home', 'audio', 'wireless'],
    specifications: [
      { name: 'Output Power', value: '30W RMS' },
      { name: 'Audio Profile', value: '360° Omnidirectional Sound' },
      { name: 'Connectivity', value: 'Wi-Fi 5 / Bluetooth 5.0' },
      { name: 'Microphones', value: 'Far-field microphone array' },
      { name: 'Dimensions', value: '120mm x 120mm x 150mm' }
    ],
    features: [
      'Rich room-filling audio profile',
      'Voice Assistant integration (Google/Alexa support)',
      'Multi-room audio sync capabilities',
      'Touch-sensitive volume controls'
    ],
    reviews: [
      { id: 'r6', userName: 'Lily H.', rating: 4, comment: 'Surprisingly good bass for its size. Clean aesthetics that match my living room.', date: '2026-08-04' }
    ]
  },

  // ==================== FASHION ====================
  {
    id: 'fash-backpack',
    name: 'NOVA Commuter Tech Backpack',
    slug: 'nova-commuter-tech-backpack',
    description: 'Designed for the modern professional. This water-resistant backpack features a dedicated TSA-friendly 16-inch laptop pocket, integrated USB charging port, hidden security compartments, and ergonomic mesh shoulder straps.',
    category: 'Fashion',
    price: 85.00,
    originalPrice: 99.00,
    rating: 4.8,
    reviewCount: 201,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1581605405669-fcdf81165afa?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Slate Black', 'Heather Gray', 'Olive Green'],
    sizes: ['Standard 20L', 'Large 25L'],
    inStock: true,
    featured: true,
    tags: ['backpack', 'travel', 'fashion', 'waterproof'],
    specifications: [
      { name: 'Capacity', value: '20 Liters (Standard) / 25 Liters (Large)' },
      { name: 'Material', value: '1680D Ballistic Nylon' },
      { name: 'Laptop Compatibility', value: 'Up to 16-inch MacBook Pro' },
      { name: 'Water Resistance', value: 'IPX4 Water-repellent coating' },
      { name: 'Dimensions', value: '45 x 30 x 15 cm' }
    ],
    features: [
      'Dedicated padded tech compartment',
      'Hidden RFID-blocking passport pocket',
      'Luggage strap for convenient airport travel',
      'Side expandable water bottle pockets'
    ],
    reviews: [
      { id: 'r7', userName: 'Tom S.', rating: 5, comment: 'Loads of pockets and highly structured. Feels solid and looks extremely premium.', date: '2026-08-05' }
    ]
  },
  {
    id: 'fash-shirt',
    name: 'NOVA Premium Linen Shirt',
    slug: 'nova-premium-linen-shirt',
    description: 'Woven from 100% sustainably-sourced European flax, this lightweight linen shirt offers relaxed elegance and superb breathability. Features a soft-washed texture, casual button-down collar, and modern tailored fit.',
    category: 'Fashion',
    price: 65.00,
    originalPrice: 75.00,
    rating: 4.4,
    reviewCount: 47,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Off-White', 'Sky Blue', 'Sage Green'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featured: false,
    tags: ['apparel', 'shirt', 'summer', 'linen'],
    specifications: [
      { name: 'Material', value: '100% Linen' },
      { name: 'Fit', value: 'Modern Tailored' },
      { name: 'Collar Style', value: 'Button-Down' },
      { name: 'Care', value: 'Machine Wash Cold, Hang Dry' }
    ],
    features: [
      'Pre-washed for extra softness and shrinkage prevention',
      'Highly breathable flax weave',
      'Sustainable and biodegradeable source fibers',
      'Durable double-needle stitched seams'
    ],
    reviews: [
      { id: 'r8', userName: 'Mark J.', rating: 4, comment: 'Beautiful texture and fits perfectly, though it wrinkles easily, which is normal for linen.', date: '2026-07-20' }
    ]
  },
  {
    id: 'fash-boots',
    name: 'NOVA Classic Leather Chelsea Boots',
    slug: 'nova-classic-leather-chelsea-boots',
    description: 'Crafted from full-grain vegetable-tanned leather, these Chelsea boots feature flexible elastic side panels, a cushioned leather footbed, and a durable Goodyear-welted rubber outsole. Perfect for smart-casual dressing.',
    category: 'Fashion',
    price: 160.00,
    originalPrice: 199.00,
    rating: 4.7,
    reviewCount: 83,
    image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Tan Brown', 'Stealth Black'],
    sizes: ['8', '9', '10', '11', '12'],
    inStock: true,
    featured: true,
    tags: ['footwear', 'leather', 'boots', 'premium'],
    specifications: [
      { name: 'Upper Material', value: 'Full-Grain Calfskin Leather' },
      { name: 'Outsole', value: 'Studded Rubber Outsole' },
      { name: 'Construction', value: 'Goodyear Welted (Recraftable)' },
      { name: 'Lining', value: 'Soft Sheepskin Leather' }
    ],
    features: [
      'Full-grain leather that develops a beautiful patina over time',
      'Comfortable EVA cushioning insert',
      'Sturdy pull tab for easy slip-on',
      'Water-resistant storm welt'
    ],
    reviews: [
      { id: 'r9', userName: 'Robert W.', rating: 5, comment: 'Break-in period was minimal. Solid construction and look great with slim denim.', date: '2026-06-15' }
    ]
  },
  {
    id: 'fash-jacket',
    name: 'NOVA Heritage Denim Jacket',
    slug: 'nova-heritage-denim-jacket',
    description: 'Constructed from heavy 14oz raw selvedge denim, this jacket offers a structured silhouette that contours to your body over time. Finished with customized brass buttons, double chest pockets, and waist adjusters.',
    category: 'Fashion',
    price: 95.00,
    originalPrice: 115.00,
    rating: 4.5,
    reviewCount: 55,
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Indigo Raw', 'Light Wash'],
    sizes: ['S', 'M', 'L', 'XL'],
    inStock: true,
    featured: false,
    tags: ['apparel', 'jacket', 'denim', 'heritage'],
    specifications: [
      { name: 'Fabric Weight', value: '14 oz Selvedge' },
      { name: 'Material', value: '100% Organic Cotton' },
      { name: 'Hardware', value: 'Antiqued Brass Buttons' },
      { name: 'Origin', value: 'Ethically crafted in Portugal' }
    ],
    features: [
      'Stiff raw denim that fades uniquely per wearer',
      'Reinforced chain stitching at stress points',
      'Interior welt pockets for phone storage',
      'Adjustable side waist tabs'
    ],
    reviews: [
      { id: 'r10', userName: 'Lucas C.', rating: 4, comment: 'Very stiff initially but softening up beautifully. Excellent craftsmanship.', date: '2026-05-10' }
    ]
  },
  {
    id: 'fash-sneakers',
    name: 'NOVA Eco Canvas Sneakers',
    slug: 'nova-eco-canvas-sneakers',
    description: 'A classic low-top profile crafted with certified organic cotton canvas, natural wild rubber outsoles, and cork cushioning. Lightweight, highly breathable, and 100% vegan.',
    category: 'Fashion',
    price: 68.00,
    originalPrice: 68.00,
    rating: 4.6,
    reviewCount: 71,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Natural White', 'Midnight Blue', 'Washed Black'],
    sizes: ['7', '8', '9', '10', '11'],
    inStock: true,
    featured: false,
    tags: ['footwear', 'sneakers', 'eco', 'vegan'],
    specifications: [
      { name: 'Upper', value: '100% Organic Cotton Canvas' },
      { name: 'Sole', value: 'Natural Wild Amazonian Rubber' },
      { name: 'Insole', value: 'Organic Castor Oil & Cork' },
      { name: 'Laces', value: 'Organic Cotton Laces' }
    ],
    features: [
      'Eco-friendly materials and fair-trade production',
      'Breathable canvas weave keeps feet cool',
      'Removable contoured cork footbed',
      'Durable vulcanized sole construction'
    ],
    reviews: [
      { id: 'r11', userName: 'Nina A.', rating: 5, comment: 'Super comfortable sneakers! Perfect for walking around the city and easy to wash.', date: '2026-08-07' }
    ]
  },

  // ==================== HOME ====================
  {
    id: 'home-mugs',
    name: 'NOVA Artisan Ceramic Mug Set',
    slug: 'nova-artisan-ceramic-mug-set',
    description: 'A set of four hand-thrown ceramic mugs with a speckled earthy glaze and unglazed tactile bases. Perfectly balanced handles and heavy-rimmed tops maintain your coffee or tea temperature for longer.',
    category: 'Home',
    price: 45.00,
    originalPrice: 50.00,
    rating: 4.9,
    reviewCount: 78,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Earthy Speckle', 'Ocean Blue'],
    inStock: true,
    featured: true,
    tags: ['kitchen', 'ceramic', 'decor', 'mugs'],
    specifications: [
      { name: 'Quantity', value: 'Set of 4' },
      { name: 'Capacity', value: '350ml (12 oz) each' },
      { name: 'Material', value: 'Stoneware Ceramic' },
      { name: 'Safety', value: 'Microwave and Dishwasher Safe' }
    ],
    features: [
      'Individually handcrafted; no two mugs are identical',
      'Thick stoneware walls retain beverage heat',
      'Unglazed textured bottom prevents slipping',
      'Ergonomic multi-finger handle'
    ],
    reviews: [
      { id: 'r12', userName: 'Chloe F.', rating: 5, comment: 'Beautiful artisan feel. They look gorgeous sitting on my open kitchen shelves.', date: '2026-08-11' }
    ]
  },
  {
    id: 'home-candle',
    name: 'NOVA Soy Wax Scented Candle',
    slug: 'nova-soy-wax-scented-candle',
    description: 'Fill your home with the calming scent of sandalwood, cedarwood, and cardamon. Hand-poured in a reusable amber glass jar using 100% natural soy wax and a premium crackling wooden wick.',
    category: 'Home',
    price: 24.00,
    originalPrice: 28.00,
    rating: 4.6,
    reviewCount: 110,
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1602872030219-c09a8d424b96?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Amber Jar'],
    inStock: true,
    featured: false,
    tags: ['decor', 'candle', 'soy', 'aromatherapy'],
    specifications: [
      { name: 'Wax Type', value: '100% Natural Soy' },
      { name: 'Burn Time', value: '50-60 Hours' },
      { name: 'Wick', value: 'Sustainably sourced Wood Wick' },
      { name: 'Weight', value: '250g (8.8 oz)' }
    ],
    features: [
      'Clean soot-free burn with premium fragrance oils',
      'Soothing campfire-like crackling sound from the wood wick',
      'Eco-friendly biodegradable wax composition',
      'Jar can be cleaned and repurposed as a planter or organizer'
    ],
    reviews: [
      { id: 'r13', userName: 'Sophia V.', rating: 5, comment: 'The smell is sophisticated, woody and warm. Not overpowering at all.', date: '2026-07-30' }
    ]
  },
  {
    id: 'home-blanket',
    name: 'NOVA Merino Wool Throw Blanket',
    slug: 'nova-merino-wool-throw-blanket',
    description: 'Woven from extra-fine Australian Merino wool, this throw blanket provides unmatched warmth and softness. Features a classic herringbone pattern with hand-twisted fringe details. A cozy addition to any sofa or bed.',
    category: 'Home',
    price: 110.00,
    originalPrice: 130.00,
    rating: 4.8,
    reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1528938102132-4a9276b8e320?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Oatmeal Beige', 'Slate Gray', 'Olive Green'],
    inStock: true,
    featured: false,
    tags: ['bedroom', 'blanket', 'wool', 'decor'],
    specifications: [
      { name: 'Material', value: '100% Australian Merino Wool' },
      { name: 'Dimensions', value: '130cm x 180cm (51" x 71")' },
      { name: 'Weight', value: '650g' },
      { name: 'Care', value: 'Dry Clean Recommended' }
    ],
    features: [
      'Natural temperature-regulating and hypoallergenic fibers',
      'Luxuriously soft texture without scratchiness',
      'Timeless herringbone pattern with hand-knotted fringes',
      'Lightweight yet incredibly insulating'
    ],
    reviews: [
      { id: 'r14', userName: 'Oliver P.', rating: 5, comment: 'Exquisite wool, so warm and lightweight. The oatmeal color matches my furniture perfectly.', date: '2026-08-02' }
    ]
  },
  {
    id: 'home-lamp',
    name: 'NOVA Minimalist Desk Lamp',
    slug: 'nova-minimalist-desk-lamp',
    description: 'An elegant desk lamp featuring a solid oak wood block base, adjustable matte-painted steel arm, and soft diffuse lighting. Ideal for bedtime reading or workspace illumination.',
    category: 'Home',
    price: 75.00,
    originalPrice: 75.00,
    rating: 4.5,
    reviewCount: 49,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Matte Black', 'Powder White'],
    inStock: true,
    featured: true,
    tags: ['lighting', 'decor', 'desk', 'wood'],
    specifications: [
      { name: 'Base Material', value: 'FSC Certified Solid Red Oak' },
      { name: 'Arm Material', value: 'Powder-Coated Steel' },
      { name: 'Bulb Base', value: 'E26 (Warm LED Bulb Included)' },
      { name: 'Cord Length', value: '1.8m Woven Fabric Cord' },
      { name: 'Switch Type', value: 'Inline Toggle Switch' }
    ],
    features: [
      'Adjustable shade pivots 90 degrees',
      'Warm LED bulb creates a cozy workspace glare-free environment',
      'Beautiful natural wood grain accents',
      'Woven vintage-style cloth power cable'
    ],
    reviews: [
      { id: 'r15', userName: 'Clara E.', rating: 4, comment: 'Nice light, wood base is high quality. I wish the arm was slightly longer.', date: '2026-07-10' }
    ]
  },
  {
    id: 'home-planter',
    name: 'NOVA Ceramic Planter with Stand',
    slug: 'nova-ceramic-planter-with-stand',
    description: 'Give your plants a modern home. This matte white cylindrical ceramic pot sits elevated in a mid-century style hand-turned walnut stand. Includes drainage hole and silicone plug.',
    category: 'Home',
    price: 38.00,
    originalPrice: 45.00,
    rating: 4.7,
    reviewCount: 56,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Matte White', 'Charcoal Gray'],
    sizes: ['6-inch', '8-inch'],
    inStock: true,
    featured: false,
    tags: ['garden', 'decor', 'planter', 'indoor-plants'],
    specifications: [
      { name: 'Pot Diameter', value: '6 inches / 8 inches' },
      { name: 'Stand Material', value: 'Solid American Walnut' },
      { name: 'Pot Material', value: 'High-temperature Stoneware' },
      { name: 'Drainage', value: 'Bottom hole with plug' }
    ],
    features: [
      'Sturdy hand-stained hardwood stand',
      'Thick high-quality ceramic glaze',
      'Indoor/Outdoor versatile design',
      'Elevated profile display for trailing foliage'
    ],
    reviews: [
      { id: 'r16', userName: 'Gary D.', rating: 5, comment: 'Very sturdy, looks classy on the window sill. Standard plastic pots fit right inside.', date: '2026-08-12' }
    ]
  },

  // ==================== BEAUTY ====================
  {
    id: 'beau-serum',
    name: 'NOVA Hydrating Serum with Hyaluronic Acid',
    slug: 'nova-hydrating-serum-hyaluronic-acid',
    description: 'Deeply quench dehydrated skin. This concentrated multi-molecular weight hyaluronic acid serum penetrates deep skin layers, locking in moisture to plump fine lines and restore dynamic radiance. Fragrance-free and vegan.',
    category: 'Beauty',
    price: 32.00,
    originalPrice: 38.00,
    rating: 4.8,
    reviewCount: 145,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Clear Bottle'],
    inStock: true,
    featured: true,
    tags: ['skincare', 'serum', 'moisturizer', 'beauty'],
    specifications: [
      { name: 'Volume', value: '30ml (1 fl oz)' },
      { name: 'Skin Type', value: 'All Types (Sensitive Skin Approved)' },
      { name: 'Ingredients', value: 'Hyaluronic Acid 2%, Provitamin B5, Aloe' },
      { name: 'PH Level', value: '5.5 - 6.0' }
    ],
    features: [
      'Multi-depth hydration layers',
      'Non-sticky, fast-absorbing water gel formula',
      'Cruelty-free, paraben-free, silicone-free, vegan',
      'Locks in moisture for up to 24 hours'
    ],
    reviews: [
      { id: 'r17', userName: 'Hannah B.', rating: 5, comment: 'Changed my skincare routine. My dry patches disappeared in just one week!', date: '2026-08-01' }
    ]
  },
  {
    id: 'beau-mask',
    name: 'NOVA Detoxifying Pink Clay Mask',
    slug: 'nova-detoxifying-pink-clay-mask',
    description: 'Refine pores and brighten dull skin in 10 minutes. Formulated with mineral-rich French pink clay, organic rosehip oil, and calming chamomile to extract impurities without drying out your skin barrier.',
    category: 'Beauty',
    price: 26.00,
    originalPrice: 26.00,
    rating: 4.5,
    reviewCount: 92,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1590156546746-c2370ae25d75?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Pink Paste'],
    inStock: true,
    featured: false,
    tags: ['skincare', 'mask', 'clay', 'pores'],
    specifications: [
      { name: 'Volume', value: '60g (2.1 oz)' },
      { name: 'Main Active', value: 'French Pink Kaolin Clay' },
      { name: 'Frequency', value: 'Use 2-3 times per week' },
      { name: 'Texture', value: 'Creamy Paste' }
    ],
    features: [
      'Deeply cleanses pores of sebum and pollutants',
      'Infused with rosehip oil to nourish skin barrier',
      'Includes wood applicator spatula',
      'Dermatologist tested and hypoallergenic'
    ],
    reviews: [
      { id: 'r18', userName: 'Maya L.', rating: 4, comment: 'Cleaned my blackheads and smells nice. Feels a little tight if left on too long.', date: '2026-07-15' }
    ]
  },
  {
    id: 'beau-balm',
    name: 'NOVA Nourishing Lip Balm Tri-Pack',
    slug: 'nova-nourishing-lip-balm-tri-pack',
    description: 'A set of three organic lip balms formulated with natural beeswax, nourishing coconut oil, and vitamin E. Provides deep healing hydration with subtle natural scents: Peppermint, Vanilla, and Wild Berry.',
    category: 'Beauty',
    price: 18.00,
    originalPrice: 22.00,
    rating: 4.7,
    reviewCount: 65,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1628149455678-16f37bc392f4?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Multi-flavor Set'],
    inStock: true,
    featured: false,
    tags: ['lips', 'organic', 'beauty', 'care'],
    specifications: [
      { name: 'Quantity', value: '3 sticks (4.25g each)' },
      { name: 'Flavors Included', value: 'Peppermint, Vanilla Bean, Wild Berry' },
      { name: 'Base', value: 'Organic Beeswax & Coconut Oil' }
    ],
    features: [
      '100% natural, petroleum-free barrier',
      'Long-lasting hydration seals moisture in',
      'Soothing relief for chapped lips',
      'Matte finish suitable for men and women'
    ],
    reviews: [
      { id: 'r19', userName: 'Zoe R.', rating: 5, comment: 'Love these balms. Not sticky at all and they actually heal my lips instead of just sitting on top.', date: '2026-08-09' }
    ]
  },
  {
    id: 'beau-moisturizer',
    name: 'NOVA Daily Defense Moisturizer',
    slug: 'nova-daily-defense-moisturizer',
    description: 'A lightweight daily moisturizer infused with ceramides, squalane, and green tea extract. Nourishes, repairs, and protects the skin barrier from daily environmental stressors while absorbing to a soft demi-matte finish.',
    category: 'Beauty',
    price: 36.00,
    originalPrice: 36.00,
    rating: 4.6,
    reviewCount: 118,
    image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['White Pump'],
    inStock: true,
    featured: true,
    tags: ['skincare', 'moisturizer', 'barrier-repair', 'spf'],
    specifications: [
      { name: 'Volume', value: '50ml (1.7 fl oz)' },
      { name: 'Skin Type', value: 'Normal, Combination, Sensitive' },
      { name: 'Active Ingredients', value: 'Ceramides NP/AP, Squalane, Green Tea' },
      { name: 'Texture', value: 'Light Cream' }
    ],
    features: [
      'Locks in barrier lipid ceramides to prevent hydration loss',
      'Squalane balances excess sebum production',
      'Rich in antioxidants to protect from oxidative damage',
      'Fragrance-free and non-comedogenic'
    ],
    reviews: [
      { id: 'r20', userName: 'Justin Y.', rating: 4, comment: 'Nice light moisturizer. Plays well under sunscreen and doesn’t break me out.', date: '2026-07-22' }
    ]
  },
  {
    id: 'beau-sunscreen',
    name: 'NOVA Daily Invisible Sunscreen SPF 50',
    slug: 'nova-daily-invisible-sunscreen-spf-50',
    description: 'Protect your skin without the chalky white cast. This ultra-light broad-spectrum mineral sunscreen goes on completely clear, feels weightless, and doubles as an hydrating primer under makeup.',
    category: 'Beauty',
    price: 28.00,
    originalPrice: 32.00,
    rating: 4.7,
    reviewCount: 130,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Yellow Tube'],
    inStock: true,
    featured: false,
    tags: ['sunscreen', 'sun-protection', 'spf', 'skincare'],
    specifications: [
      { name: 'SPF Level', value: 'SPF 50 / PA++++ Broad-Spectrum' },
      { name: 'Volume', value: '50ml (1.7 fl oz)' },
      { name: 'UV Filter', value: 'Non-nano Zinc Oxide' },
      { name: 'Finish', value: 'Dewy Clear' }
    ],
    features: [
      'Broad spectrum protection against UVA & UVB rays',
      'Completely transparent formula; zero white residue',
      'Reef-safe and water-resistant for up to 80 minutes',
      'Soothing centella asiatica calms redness'
    ],
    reviews: [
      { id: 'r21', userName: 'Lucas P.', rating: 5, comment: 'Finally, a mineral sunscreen that doesn’t turn my beard purple. Lightweight and moisturizing.', date: '2026-08-14' }
    ]
  },

  // ==================== SPORTS ====================
  {
    id: 'spor-mat',
    name: 'NOVA Grip-Sync Yoga Mat',
    slug: 'nova-grip-sync-yoga-mat',
    description: 'Achieve total stability. This premium yoga mat features an ultra-grippy polyurethane top surface that gets stickier when wet, a natural rubber base for joint cushioning, and subtle laser-etched alignment guides.',
    category: 'Sports',
    price: 78.00,
    originalPrice: 88.00,
    rating: 4.8,
    reviewCount: 96,
    image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Olive Green', 'Slate Gray', 'Dusty Rose'],
    inStock: true,
    featured: true,
    tags: ['fitness', 'yoga', 'mat', 'exercise'],
    specifications: [
      { name: 'Thickness', value: '4.5mm' },
      { name: 'Dimensions', value: '183cm x 68cm (72" x 26.8")' },
      { name: 'Material', value: 'Eco-Polyurethane top / Natural Rubber base' },
      { name: 'Weight', value: '2.8kg' }
    ],
    features: [
      'Anti-slip grip technology active even during hot yoga sweat',
      'High-density rubber core protects knees and elbows',
      'Laser-etched lines assist with spatial alignment',
      'PVC-free, non-toxic manufacturing processes'
    ],
    reviews: [
      { id: 'r22', userName: 'Fiona G.', rating: 5, comment: 'Worth every penny. Hands do not slip in down dog anymore, alignment marks are very useful.', date: '2026-08-03' }
    ]
  },
  {
    id: 'spor-bottle',
    name: 'NOVA Thermal insulated Water Bottle',
    slug: 'nova-thermal-insulated-water-bottle',
    description: 'Keep your drinks ice-cold for 24 hours or piping hot for 12. Constructed from premium kitchen-grade 18/8 stainless steel, it features a durable textured powder coat, leak-proof straw lid, and convenient carry handle.',
    category: 'Sports',
    price: 32.00,
    originalPrice: 32.00,
    rating: 4.7,
    reviewCount: 142,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618506557292-ec1862b3c506?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Stealth Black', 'Arctic White', 'Pacific Blue'],
    sizes: ['24 oz', '32 oz'],
    inStock: true,
    featured: false,
    tags: ['hydration', 'bottle', 'thermal', 'gym'],
    specifications: [
      { name: 'Material', value: '18/8 Food-Grade Stainless Steel' },
      { name: 'Insulation', value: 'Double-Wall Vacuum Sealed' },
      { name: 'Volume', value: '24 oz (710ml) / 32 oz (950ml)' },
      { name: 'BPA Status', value: '100% BPA-Free' }
    ],
    features: [
      'Zero condensation exterior stays dry in your pack',
      'Tough powder-coat finish prevents scratches and dents',
      'Interchangeable wide-mouth lid compatibility',
      'Wide mouth opening fits standard ice cubes'
    ],
    reviews: [
      { id: 'r23', userName: 'Daniel N.', rating: 5, comment: 'Left it in a hot car all afternoon and the water inside was still ice cold. Sturdy straw lid.', date: '2026-08-11' }
    ]
  },
  {
    id: 'spor-dumbbells',
    name: 'NOVA SelectFit Adjustable Dumbbells',
    slug: 'nova-selectfit-adjustable-dumbbells',
    description: 'Reclaim your home gym footprint. Replaces 5 sets of weights in a single compact system. Simply turn the dial to adjust weight in increments from 5 lbs up to 25 lbs. Comes with a heavy-duty holding tray.',
    category: 'Sports',
    price: 199.00,
    originalPrice: 249.00,
    rating: 4.6,
    reviewCount: 52,
    image: 'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Gloss Black'],
    inStock: true,
    featured: true,
    tags: ['fitness', 'dumbbells', 'weights', 'gym', 'home-workout'],
    specifications: [
      { name: 'Weight Range', value: '5 - 25 lbs (2.3 - 11.3 kg) per dumbbell' },
      { name: 'Weight Increments', value: '5, 10, 15, 20, 25 lbs' },
      { name: 'Material', value: 'Urethane-Coated Steel Plates' },
      { name: 'Grip', value: 'Knurled Steel Handle' }
    ],
    features: [
      'Patented dial selection mechanism is quick and secure',
      'Textured knurled grip prevents slipping during heavy reps',
      'Silent lock-system plate design eliminates rattling',
      'Durable custom molding tray protects floor surfaces'
    ],
    reviews: [
      { id: 'r24', userName: 'Keith P.', rating: 4, comment: 'Mechanism is very smooth. Saves a massive amount of room in my apartment studio.', date: '2026-07-19' }
    ]
  },
  {
    id: 'spor-shoes',
    name: 'NOVA SwiftRun Trainers',
    slug: 'nova-swiftrun-trainers',
    description: 'Designed for active performance. Features a breathable engineered knit mesh upper, dynamic energy-returning EVA midsole, and high-abrasion rubber lug pattern for reliable multi-surface traction.',
    category: 'Sports',
    price: 110.00,
    originalPrice: 130.00,
    rating: 4.7,
    reviewCount: 119,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Neon Red', 'Stealth Grey'],
    sizes: ['8', '9', '10', '11'],
    inStock: true,
    featured: true,
    tags: ['footwear', 'running', 'fitness', 'sports'],
    specifications: [
      { name: 'Heel Drop', value: '8mm' },
      { name: 'Weight', value: '280g (Size 9)' },
      { name: 'Midsole', value: 'React-Active EVA' },
      { name: 'Terrain', value: 'Road / Gym Track' }
    ],
    features: [
      'Engineered mesh upper adapts to foot swelling during long runs',
      'Padded tongue and ankle collar reduce friction points',
      'Ortholite moisture-wicking foam insoles',
      'Reflective safety detailing for night runs'
    ],
    reviews: [
      { id: 'r25', userName: 'Brandon F.', rating: 5, comment: 'Incredibly bouncy! Feels like running on clouds. Excellent heel lock support.', date: '2026-08-05' }
    ]
  },
  {
    id: 'spor-bands',
    name: 'NOVA Resistance Band Set',
    slug: 'nova-resistance-band-set',
    description: 'A versatile strength training set containing 5 color-coded latex loop bands ranging from Light to Extra Heavy. Perfect for mobility training, physical therapy, and home gym workouts. Includes mesh storage bag.',
    category: 'Sports',
    price: 18.00,
    originalPrice: 18.00,
    rating: 4.5,
    reviewCount: 38,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Multi-color Pack'],
    inStock: true,
    featured: false,
    tags: ['fitness', 'resistance-bands', 'mobility', 'home-workout'],
    specifications: [
      { name: 'Quantity', value: '5 Bands + Carry Case' },
      { name: 'Materials', value: '100% Eco-Friendly Natural Latex' },
      { name: 'Tension Range', value: '5 lbs (Light) to 40 lbs (X-Heavy)' },
      { name: 'Dimensions', value: '30cm x 5cm (12" x 2")' }
    ],
    features: [
      'Vibrant color tags display tension level clearly',
      'Snap-resistant natural latex stretch limits deformation',
      'Skin-friendly texture doesn’t roll or pull hairs',
      'Includes illustrated instruction guide with 15 exercises'
    ],
    reviews: [
      { id: 'r26', userName: 'Tanya M.', rating: 4, comment: 'Solid bands. They do not roll up as much as other brands, and the pouch is handy.', date: '2026-07-14' }
    ]
  },

  // ==================== ACCESSORIES ====================
  {
    id: 'acce-sunglasses',
    name: 'NOVA Horizon Polarized Sunglasses',
    slug: 'nova-horizon-polarized-sunglasses',
    description: 'A classic silhouette constructed with lightweight, matte-finished acetate frames and scratch-resistant polarized lenses. Protects your eyes from 100% of harmful UVA and UVB rays while reducing glare.',
    category: 'Accessories',
    price: 55.00,
    originalPrice: 65.00,
    rating: 4.6,
    reviewCount: 84,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Tortoise Shell', 'Classic Black'],
    inStock: true,
    featured: true,
    tags: ['sunglasses', 'summer', 'accessories', 'polarized'],
    specifications: [
      { name: 'Frame Material', value: 'Bio-Acetate Cellulose' },
      { name: 'Lens Tech', value: 'Polarized TAC Triacetate' },
      { name: 'UV Rating', value: 'UV400 (100% UVA/UVB Protection)' },
      { name: 'Fit', value: 'Medium / Unisex' }
    ],
    features: [
      'Polarized lenses sharpen contrast and block reflections',
      'Sturdy five-barrel metal hinges',
      'Made from plant-based acetate frames',
      'Includes recycled felt protective sleeve & cleaning cloth'
    ],
    reviews: [
      { id: 'r27', userName: 'Jared T.', rating: 5, comment: 'Outstanding optical clarity. The frames feel premium and weigh almost nothing.', date: '2026-08-01' }
    ]
  },
  {
    id: 'acce-wallet',
    name: 'NOVA Minimalist Leather Wallet',
    slug: 'nova-minimalist-leather-wallet',
    description: 'A slim bi-fold wallet engineered from full-grain vegetable-tanned leather. Holds up to 8 cards and folded cash in a thin profile designed for front-pocket comfort. Equipped with RFID-blocking liners.',
    category: 'Accessories',
    price: 42.00,
    originalPrice: 48.00,
    rating: 4.7,
    reviewCount: 112,
    image: 'https://images.unsplash.com/photo-1627124118304-6277d779b242?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1627124118304-6277d779b242?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1627124118408-251c5fdf6861?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Cognac Brown', 'Obsidian Black'],
    inStock: true,
    featured: false,
    tags: ['wallet', 'leather', 'accessories', 'rfid'],
    specifications: [
      { name: 'Material', value: 'Vegetable-Tanned Cowhide Leather' },
      { name: 'Capacity', value: '6-8 Cards + Bill Slot' },
      { name: 'Security', value: 'Integrated RFID Blocking Shielding' },
      { name: 'Dimensions', value: '10.5cm x 7.8cm x 0.8cm' }
    ],
    features: [
      'Ultra-thin footprint prevents unsightly pocket bulges',
      'Hand-burnished leather edges',
      'Quick-access external card slot',
      'Soft fabric interior divider'
    ],
    reviews: [
      { id: 'r28', userName: 'Henry L.', rating: 5, comment: 'Beautiful stitching and leather smell. Compacted my old thick wallet into a tiny sleeve.', date: '2026-07-25' }
    ]
  },
  {
    id: 'acce-notebook',
    name: 'NOVA Premium Grid Notebook',
    slug: 'nova-premium-grid-notebook',
    description: 'A hardbound notebook filled with bleed-resistant 100gsm acid-free grid paper. Featuring an elegant bookbinding that lays completely flat, dual page marker ribbons, and an expandable back pocket.',
    category: 'Accessories',
    price: 20.00,
    originalPrice: 20.00,
    rating: 4.8,
    reviewCount: 61,
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Forest Green', 'Navy Blue', 'Mustard Yellow'],
    inStock: true,
    featured: false,
    tags: ['stationery', 'notebook', 'accessories', 'writing'],
    specifications: [
      { name: 'Pages', value: '160 Pages (80 Sheets)' },
      { name: 'Paper Weight', value: '100 gsm Acid-Free' },
      { name: 'Layout', value: '5mm Dotted / Grid Pattern' },
      { name: 'Size', value: 'A5 Medium (14.8cm x 21.0cm)' }
    ],
    features: [
      'Thread-bound spine allows notebook to open 180 degrees flat',
      'Thick paper holds up well to fountain pens with zero bleed-through',
      'Elastic retention band closure',
      'Back expandable pocket for loose notes or receipts'
    ],
    reviews: [
      { id: 'r29', userName: 'Grace N.', rating: 5, comment: 'The paper is incredibly smooth. Fountains pens write cleanly with no ghosting.', date: '2026-08-08' }
    ]
  },
  {
    id: 'acce-keyring',
    name: 'NOVA Solid Brass Key Organizer',
    slug: 'nova-solid-brass-key-organizer',
    description: 'Streamline your keys. This pocket organizer is machined from high-grade solid brass and stores up to 6 keys in a quiet, swing-out stack. Eliminates key jangling and protects phone screens in-pocket.',
    category: 'Accessories',
    price: 35.00,
    originalPrice: 40.00,
    rating: 4.4,
    reviewCount: 30,
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524143831885-364bb52f20dc?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Brushed Brass', 'Stealth Titanium'],
    inStock: true,
    featured: false,
    tags: ['keychain', 'brass', 'accessories', 'edc'],
    specifications: [
      { name: 'Material', value: 'C360 Solid Brass' },
      { name: 'Key Capacity', value: '2-6 Standard Keys' },
      { name: 'Hardware', value: 'Stainless steel washers and screw pins' },
      { name: 'Length', value: '7.4cm (2.9")' }
    ],
    features: [
      'Compact linear configuration prevents jingle noise',
      'Durable solid brass housing gains character over time',
      'Includes D-ring attachment for larger car keys',
      'Spring-loaded lock washers prevent loose screws'
    ],
    reviews: [
      { id: 'r30', userName: 'Alan R.', rating: 4, comment: 'Nice heavy feel. Keys are quiet now. Fitting the washers took a little patience.', date: '2026-07-28' }
    ]
  },
  {
    id: 'acce-belt',
    name: 'NOVA Full-Grain Leather Belt',
    slug: 'nova-full-grain-leather-belt',
    description: 'A classic daily belt cut from heavy 10oz vegetable-tanned harness leather. Features a solid brass buckle held in place by Chicago screws, allowing for quick buckle replacements.',
    category: 'Accessories',
    price: 48.00,
    originalPrice: 48.00,
    rating: 4.7,
    reviewCount: 39,
    image: 'https://images.unsplash.com/photo-1624224971170-2f84fed5eb5e?w=800&auto=format&fit=crop&q=80',
    images: [
      'https://images.unsplash.com/photo-1624224971170-2f84fed5eb5e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=800&auto=format&fit=crop&q=80'
    ],
    colors: ['Rich Tan', 'Deep Black'],
    sizes: ['32', '34', '36', '38'],
    inStock: true,
    featured: false,
    tags: ['belt', 'leather', 'accessories', 'premium'],
    specifications: [
      { name: 'Leather Weight', value: '10 oz (approx 4mm thick)' },
      { name: 'Material', value: 'Full-Grain English Harness Leather' },
      { name: 'Buckle', value: 'Solid Sand-Cast Brass' },
      { name: 'Strap Width', value: '38mm (1.5")' }
    ],
    features: [
      'One solid cut of leather; will not split or crack',
      'Chicago screw tabs for easy hardware swap',
      'Hand-beveled and burnished edges',
      'Designed to last a lifetime of wear'
    ],
    reviews: [
      { id: 'r31', userName: 'Will S.', rating: 5, comment: 'Thick, heavy leather that feels indestructible. Buckle is solid, not cheap plated metal.', date: '2026-08-02' }
    ]
  }
];

export const CATEGORIES = [
  { name: 'Electronics', description: 'Innovative sound, precision input, and everyday tech essentials.', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80' },
  { name: 'Fashion', description: 'Tailored silhouettes, durable bags, and organic fabrics.', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80' },
  { name: 'Home', description: 'Artisanal ceramics, warm light, and natural fabrics.', image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80' },
  { name: 'Beauty', description: 'Vegan serums, natural clay formulas, and invisible barriers.', image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&auto=format&fit=crop&q=80' },
  { name: 'Sports', description: 'Grip-sync stability, high-performance trainers, and heavy gear.', image: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&auto=format&fit=crop&q=80' },
  { name: 'Accessories', description: 'Polarized acetate optics, slim leather goods, and EDC items.', image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80' }
];
