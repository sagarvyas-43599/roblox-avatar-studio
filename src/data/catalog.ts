export type CatalogCategory = 'Shirts' | 'Pants' | 'Gear' | 'Hair' | 'Shoes' | 'Accessories';

export type CatalogItem = {
  id: string;
  name: string;
  category: CatalogCategory;
  emoji: string;
  colors: [string, string];
  description: string;
  tag: string;
  previewMode?: 'avatar' | 'product';
  avatarTopColor?: string;
  avatarHairColor?: string;
  avatarHairStyle?: 'swept' | 'spiky' | 'curly' | 'bob' | 'long' | 'ponytail';
  avatarTopStyle?: 'hoodie' | 'jacket' | 'tee';
};

export const categories: {
  name: CatalogCategory;
  emoji: string;
  color: string;
  subtitle: string;
}[] = [
  { name: 'Shirts', emoji: '👕', color: '#5635A5', subtitle: 'Fresh tops & layers' },
  { name: 'Gear', emoji: '🎒', color: '#85472B', subtitle: 'Stand-out extras' },
  { name: 'Pants', emoji: '👖', color: '#1C5982', subtitle: 'Everyday essentials' },
  { name: 'Hair', emoji: '💇', color: '#703767', subtitle: 'Find your signature style' },
  { name: 'Shoes', emoji: '👟', color: '#3657B7', subtitle: 'Step into a new look' },
  { name: 'Accessories', emoji: '🕶️', color: '#315B59', subtitle: 'The final details' },
];

const featuredCatalogItems: CatalogItem[] = [
  {
    id: 'shirt-chill',
    name: 'Chill Day Tee',
    category: 'Shirts',
    emoji: '👕',
    colors: ['#315D85', '#212942'],
    description: 'A relaxed graphic tee for easy-going everyday looks.',
    tag: 'POPULAR',
    previewMode: 'product',
  },
  {
    id: 'shirt-sweater',
    name: 'Cloud Knit Sweater',
    category: 'Shirts',
    emoji: '🧥',
    colors: ['#916DA4', '#29253E'],
    description: 'A soft oversized layer with cozy weekend energy.',
    tag: 'NEW',
    previewMode: 'product',
  },
  {
    id: 'shirt-varsity',
    name: 'Varsity Jacket',
    category: 'Shirts',
    emoji: '🥼',
    colors: ['#397BA0', '#242C49'],
    description: 'A sporty color-block jacket that makes any outfit pop.',
    tag: 'TRENDING',
    previewMode: 'avatar',
    avatarTopColor: '#397BA0',
    avatarHairColor: '#24203C',
    avatarHairStyle: 'spiky',
    avatarTopStyle: 'jacket',
  },
  {
    id: 'shirt-street',
    name: 'Streetwear Hoodie',
    category: 'Shirts',
    emoji: '🧥',
    colors: ['#9A593E', '#33283A'],
    description: 'A bold hoodie made for a laid-back streetwear fit.',
    tag: 'FAN FAVE',
    previewMode: 'avatar',
    avatarTopColor: '#9A593E',
    avatarHairColor: '#3A261F',
    avatarHairStyle: 'curly',
    avatarTopStyle: 'hoodie',
  },
  {
    id: 'shirt-court-jersey',
    name: 'Court Side Jersey',
    category: 'Shirts',
    emoji: '🏀',
    colors: ['#C84A61', '#35243B'],
    description: 'A bright team-style jersey with contrasting trim.',
    tag: 'TRENDING',
    previewMode: 'avatar',
    avatarTopColor: '#C84A61',
    avatarHairColor: '#27202B',
    avatarHairStyle: 'swept',
    avatarTopStyle: 'tee',
  },
  {
    id: 'shirt-frost-puffer',
    name: 'Frost Puffer Jacket',
    category: 'Shirts',
    emoji: '🧥',
    colors: ['#7BA9B8', '#27364A'],
    description: 'A cool-toned puffer layer with a cozy silhouette.',
    tag: 'NEW',
    previewMode: 'avatar',
    avatarTopColor: '#7BA9B8',
    avatarHairColor: '#4B342B',
    avatarHairStyle: 'curly',
    avatarTopStyle: 'jacket',
  },
  {
    id: 'pants-cargo',
    name: 'Utility Cargo Pants',
    category: 'Pants',
    emoji: '👖',
    colors: ['#287A70', '#202D3B'],
    description: 'Roomy cargos with a clean utility-inspired silhouette.',
    tag: 'POPULAR',
    previewMode: 'avatar',
    avatarTopColor: '#E8D4AE',
    avatarHairStyle: 'swept',
    avatarTopStyle: 'tee',
  },
  {
    id: 'pants-denim',
    name: 'Classic Dark Denim',
    category: 'Pants',
    emoji: '👖',
    colors: ['#3855A2', '#252B46'],
    description: 'A versatile dark wash that pairs with nearly everything.',
    tag: 'CLASSIC',
    previewMode: 'avatar',
    avatarTopColor: '#E6E0D4',
    avatarHairColor: '#33273C',
    avatarHairStyle: 'curly',
    avatarTopStyle: 'jacket',
  },
  {
    id: 'pants-joggers',
    name: 'Comfy Joggers',
    category: 'Pants',
    emoji: '👖',
    colors: ['#61708C', '#272D44'],
    description: 'Comfort-first joggers for your next casual look.',
    tag: 'COMFY',
    previewMode: 'avatar',
    avatarTopColor: '#B65B42',
    avatarHairColor: '#3A2A22',
    avatarHairStyle: 'spiky',
    avatarTopStyle: 'tee',
  },
  {
    id: 'pants-plaid',
    name: 'Crimson Check Trousers',
    category: 'Pants',
    emoji: '👖',
    colors: ['#A9364E', '#302539'],
    description: 'A playful red checked look for a bold outfit.',
    tag: 'NEW',
    previewMode: 'avatar',
    avatarTopColor: '#3E78A7',
    avatarHairColor: '#31253B',
    avatarHairStyle: 'swept',
    avatarTopStyle: 'jacket',
  },
  {
    id: 'pants-neon',
    name: 'Neon Circuit Pants',
    category: 'Pants',
    emoji: '👖',
    colors: ['#56C94B', '#27207E'],
    description: 'Bright color-block pants with a futuristic edge.',
    tag: 'FAN FAVE',
    previewMode: 'product',
  },
  {
    id: 'pants-cloud',
    name: 'Cloud Track Pants',
    category: 'Pants',
    emoji: '👖',
    colors: ['#D1D8E2', '#758397'],
    description: 'Light neutral track pants with a clean sporty finish.',
    tag: 'CLASSIC',
    previewMode: 'product',
  },
  {
    id: 'shoes-street',
    name: 'Street Court Sneakers',
    category: 'Shoes',
    emoji: '👟',
    colors: ['#426DD5', '#242C49'],
    description: 'A crisp pair of sneakers to finish a casual avatar look.',
    tag: 'NEW',
    previewMode: 'product',
  },
  {
    id: 'shoes-cloud-runner',
    name: 'Cloud Runner Sneakers',
    category: 'Shoes',
    emoji: '👟',
    colors: ['#77A9D8', '#27364A'],
    description: 'Lightweight runners with a cool, everyday colorway.',
    tag: 'POPULAR',
    previewMode: 'product',
  },
  {
    id: 'shoes-neon-high-tops',
    name: 'Neon High-Tops',
    category: 'Shoes',
    emoji: '👟',
    colors: ['#D45563', '#37233B'],
    description: 'High-top sneakers with a bold pop of color.',
    tag: 'TRENDING',
    previewMode: 'product',
  },
  {
    id: 'shoes-gold-trainers',
    name: 'Golden Hour Trainers',
    category: 'Shoes',
    emoji: '👟',
    colors: ['#D7A843', '#49384A'],
    description: 'Warm-toned trainers made for a standout finish.',
    tag: 'NEW',
    previewMode: 'product',
  },
  {
    id: 'gear-backpack',
    name: 'Trailblazer Pack',
    category: 'Gear',
    emoji: '🎒',
    colors: ['#B66B3E', '#3A2932'],
    description: 'A bright backpack that is ready to go wherever you are.',
    tag: 'NEW',
  },
  {
    id: 'gear-headphones',
    name: 'Studio Headphones',
    category: 'Gear',
    emoji: '🎧',
    colors: ['#694AB3', '#282741'],
    description: 'A sleek pair of headphones for your avatar’s daily playlist.',
    tag: 'POPULAR',
  },
  {
    id: 'gear-sling-pack',
    name: 'Crossbody Sling Pack',
    category: 'Gear',
    emoji: '🎒',
    colors: ['#C77A4D', '#34283A'],
    description: 'A compact crossbody bag for a practical streetwear look.',
    tag: 'TRENDING',
    previewMode: 'product',
  },
  {
    id: 'gear-skateboard',
    name: 'City Cruiser Board',
    category: 'Gear',
    emoji: '🛹',
    colors: ['#46A99A', '#243346'],
    description: 'A colorful cruiser board for an urban-inspired style.',
    tag: 'NEW',
    previewMode: 'product',
  },
  {
    id: 'hair-curls',
    name: 'Soft Curl Style',
    category: 'Hair',
    emoji: '🦱',
    colors: ['#B67839', '#382D40'],
    description: 'A bouncy, textured style with a warm natural finish.',
    tag: 'TRENDING',
  },
  {
    id: 'hair-pink',
    name: 'Pastel Pop Hair',
    category: 'Hair',
    emoji: '💇',
    colors: ['#A34B8F', '#342942'],
    description: 'A playful pastel look made for colorful outfits.',
    tag: 'NEW',
  },
  {
    id: 'hair-spiky-crop',
    name: 'Midnight Spiky Crop',
    category: 'Hair',
    emoji: '💇',
    colors: ['#3E3157', '#201B2C'],
    description: 'A sharp, textured cut for a bold character style.',
    tag: 'TRENDING',
    previewMode: 'avatar',
    avatarHairColor: '#3E3157',
    avatarHairStyle: 'spiky',
  },
  {
    id: 'hair-sunset-sweep',
    name: 'Sunset Side Sweep',
    category: 'Hair',
    emoji: '💇',
    colors: ['#D77B55', '#563544'],
    description: 'A warm gradient-inspired sweep with a relaxed finish.',
    tag: 'NEW',
    previewMode: 'avatar',
    avatarHairColor: '#D77B55',
    avatarHairStyle: 'swept',
  },
  {
    id: 'accessory-shades',
    name: 'Retro Shades',
    category: 'Accessories',
    emoji: '🕶️',
    colors: ['#337D7B', '#22333F'],
    description: 'Classic tinted shades to finish off a confident look.',
    tag: 'CLASSIC',
    previewMode: 'product',
  },
  {
    id: 'accessory-cap',
    name: 'Everyday Street Cap',
    category: 'Accessories',
    emoji: '🧢',
    colors: ['#4278BD', '#26334B'],
    description: 'A clean curved-brim cap for an easy casual finish.',
    tag: 'POPULAR',
    previewMode: 'product',
  },
  {
    id: 'accessory-watch',
    name: 'Digital Sport Watch',
    category: 'Accessories',
    emoji: '⌚',
    colors: ['#45A4A0', '#263A45'],
    description: 'A compact sport watch with a bright digital face.',
    tag: 'NEW',
    previewMode: 'product',
  },
  {
    id: 'accessory-star-earrings',
    name: 'Star Drop Earrings',
    category: 'Accessories',
    emoji: '⭐',
    colors: ['#D6A94D', '#5A3D55'],
    description: 'Small golden star drops that add a little shine.',
    tag: 'FAN FAVE',
    previewMode: 'product',
  },
];

type CatalogSeed = readonly [
  id: string,
  name: string,
  emoji: string,
  primary: string,
  shadow: string,
  tag: string,
  description: string,
];

const additionalCatalogSeeds: Record<CatalogCategory, readonly CatalogSeed[]> = {
  Shirts: [
    ['shirt-coastal-linen', 'Coastal Linen Button-Up', '👔', '#C9A96E', '#3B4652', 'NEW', 'An airy button-up with a relaxed coastal palette.'],
    ['shirt-midnight-zip', 'Midnight Metro Hoodie', '🧥', '#46516C', '#1C2436', 'POPULAR', 'A clean zip layer built for late-night city looks.'],
    ['shirt-orchid-varsity', 'Orchid Varsity Layer', '🥼', '#A65C9C', '#30243D', 'TRENDING', 'A crisp varsity silhouette with soft orchid contrast.'],
    ['shirt-citrus-jersey', 'Citrus Court Jersey', '🏀', '#E49A35', '#523A2D', 'FAN FAVE', 'A bright court-ready jersey with confident color blocking.'],
    ['shirt-sage-overshirt', 'Sage Utility Overshirt', '👕', '#789176', '#303D39', 'EDITOR PICK', 'A versatile overshirt with a calm outdoor-inspired finish.'],
    ['shirt-cloudline-knit', 'Cloudline Knit Pullover', '🧶', '#B8C6D9', '#546176', 'CLASSIC', 'A soft knit layer in a cool, easy-to-style colorway.'],
    ['shirt-retro-track', 'Retro Track Jacket', '🏁', '#D26047', '#34364D', 'TRENDING', 'A sporty retro jacket with bold warm-toned panels.'],
    ['shirt-monochrome-panel', 'Monochrome Panel Tee', '👕', '#D6D9E1', '#313746', 'NEW', 'A sharp two-tone tee with a polished minimal look.'],
    ['shirt-sunset-crew', 'Sunset Colorblock Crew', '🌅', '#D97C52', '#59384C', 'POPULAR', 'A cozy crewneck finished in a warm sunset palette.'],
    ['shirt-silver-puffer', 'Silver Frost Puffer', '🧥', '#9AAFC0', '#3A475A', 'EDITOR PICK', 'A padded cold-weather layer with a sleek silver-blue finish.'],
    ['shirt-studio-stripe', 'Studio Stripe Tee', '🎽', '#48A7A0', '#293B4B', 'CLASSIC', 'A clean striped tee made for effortless everyday outfits.'],
    ['shirt-rosewood-denim', 'Rosewood Denim Jacket', '🧥', '#A85D68', '#3F2B3C', 'FAN FAVE', 'A denim-inspired jacket with a muted rosewood wash.'],
    ['shirt-moss-flannel', 'Moss Trail Flannel', '👔', '#657E55', '#2D3C39', 'NEW', 'A laid-back flannel layer with trail-ready color.'],
    ['shirt-electric-windbreaker', 'Electric Windbreaker', '⚡', '#486DD8', '#282C57', 'TRENDING', 'A lightweight shell with vivid electric-blue energy.'],
    ['shirt-sand-long-sleeve', 'Sand Long-Sleeve Tee', '👕', '#D2B994', '#4E4650', 'CLASSIC', 'A soft neutral long sleeve that pairs with any fit.'],
    ['shirt-cherry-bomber', 'Cherry Pop Bomber', '🧥', '#C94D5C', '#3B2940', 'POPULAR', 'A punchy bomber jacket with a smooth cherry-red finish.'],
    ['shirt-lavender-sweatshirt', 'Lavender Lounge Sweatshirt', '☁️', '#A18BCB', '#38324C', 'EDITOR PICK', 'A relaxed sweatshirt with a soft lavender tone.'],
    ['shirt-graphite-zip', 'Graphite Zip Hoodie', '🧥', '#626B78', '#232A39', 'NEW', 'A versatile graphite hoodie with a streamlined shape.'],
    ['shirt-aurora-sport', 'Aurora Sport Top', '✨', '#4D9A98', '#303458', 'FAN FAVE', 'A bright performance-inspired top with cool aurora accents.'],
  ],
  Pants: [
    ['pants-canyon-cargo', 'Canyon Cargo Trousers', '👖', '#A66F4D', '#382D31', 'NEW', 'Roomy utility pockets meet a warm canyon-inspired colorway.'],
    ['pants-indigo-straight', 'Indigo Straight Jeans', '👖', '#405EAC', '#232A48', 'CLASSIC', 'A dependable straight-leg denim look in deep indigo.'],
    ['pants-slate-tech-joggers', 'Slate Tech Joggers', '👖', '#6E7D89', '#273441', 'POPULAR', 'A streamlined jogger with a cool technical finish.'],
    ['pants-cobalt-track', 'Cobalt Track Pants', '👖', '#386EC1', '#202C50', 'TRENDING', 'Sporty track pants with clean cobalt panels.'],
    ['pants-sandstone-chinos', 'Sandstone Chinos', '👖', '#C7A873', '#4A4033', 'EDITOR PICK', 'A polished neutral pair for smart-casual avatar looks.'],
    ['pants-plum-wideleg', 'Plum Wide-Leg Trousers', '👖', '#805A83', '#33283D', 'NEW', 'A relaxed wide-leg cut in a rich muted plum.'],
    ['pants-forest-trail', 'Forest Trail Cargos', '👖', '#567655', '#263A34', 'FAN FAVE', 'Trail-inspired cargos with practical pockets and deep green tones.'],
    ['pants-ruby-windowpane', 'Ruby Windowpane Trousers', '👖', '#A63E55', '#35293E', 'TRENDING', 'A bold checked trouser look with balanced ruby-red color.'],
    ['pants-silverline-joggers', 'Silverline Joggers', '👖', '#A7B3C0', '#3E4B5D', 'CLASSIC', 'A light athletic jogger with subtle silver-blue contrast.'],
    ['pants-midnight-utility', 'Midnight Utility Pants', '👖', '#39465B', '#171E2D', 'POPULAR', 'A dark utility silhouette with a clean everyday finish.'],
    ['pants-ocean-wash', 'Ocean Wash Denim', '👖', '#4E83A5', '#253D53', 'NEW', 'A relaxed denim wash inspired by deep coastal blues.'],
    ['pants-sunset-court-shorts', 'Sunset Court Shorts', '🩳', '#D47A4D', '#493140', 'TRENDING', 'Lightweight court shorts with warm sunset color blocking.'],
    ['pants-mint-sprint-shorts', 'Mint Sprint Shorts', '🩳', '#55A995', '#29434A', 'FAN FAVE', 'A fresh sport short made for bright, active looks.'],
    ['pants-cloud-fleece', 'Cloud Fleece Bottoms', '👖', '#C6CFD9', '#596779', 'COMFY', 'A soft lounge fit in a calm cloud-gray palette.'],
    ['pants-copper-stitch', 'Copper Stitch Jeans', '👖', '#79594D', '#322D36', 'EDITOR PICK', 'A classic denim silhouette with warm copper details.'],
    ['pants-violet-pace', 'Violet Pace Leggings', '👖', '#7958B2', '#302744', 'NEW', 'A flexible athletic look with rich violet color.'],
    ['pants-graphite-cargo', 'Graphite Cargo Joggers', '👖', '#505967', '#252B36', 'POPULAR', 'A practical cargo-jogger hybrid in versatile graphite.'],
    ['pants-winter-white', 'Winter White Track Pants', '👖', '#D9DEE5', '#747E91', 'CLASSIC', 'A crisp pale track style with cool winter contrast.'],
    ['pants-neon-grid', 'Neon Grid Trousers', '👖', '#69C44D', '#292A73', 'TRENDING', 'A vivid futuristic trouser look with neon-green energy.'],
  ],
  Gear: [
    ['gear-ridge-daypack', 'Ridge Daypack', '🎒', '#C77B4C', '#3A2D36', 'NEW', 'A compact trail pack with durable-looking layered details.'],
    ['gear-headphones-studio-beat', 'Studio Beat Headphones', '🎧', '#7959C7', '#292642', 'POPULAR', 'Padded studio headphones with a bold violet finish.'],
    ['gear-headphones-orbit', 'Orbit Wireless Headset', '🎧', '#4F9AA3', '#253C4B', 'TRENDING', 'A smooth over-ear headset with cool orbital accents.'],
    ['gear-headphones-neon-pulse', 'Neon Pulse Headphones', '🎧', '#D64D83', '#342341', 'FAN FAVE', 'Bright cushioned headphones with a high-energy colorway.'],
    ['gear-sling-summit', 'Summit Sling Bag', '🎒', '#637B5D', '#2B3837', 'EDITOR PICK', 'A compact crossbody pack with an outdoors-ready look.'],
    ['gear-sling-metro', 'Metro Crossbody Pack', '🎒', '#536E9C', '#273246', 'NEW', 'A tidy city sling designed to finish a streetwear fit.'],
    ['gear-sling-canyon', 'Canyon Camera Sling', '📷', '#B66E49', '#3B2C32', 'POPULAR', 'A padded camera-style sling in warm canyon colors.'],
    ['gear-skateboard-harbor', 'Harbor Cruiser Board', '🛹', '#3DA69B', '#24374A', 'TRENDING', 'A smooth cruiser deck with fresh harbor-blue accents.'],
    ['gear-skateboard-nightline', 'Nightline Skate Deck', '🛹', '#6F5C9B', '#25253E', 'FAN FAVE', 'A dark street deck with a sharp purple graphic finish.'],
    ['gear-skateboard-sunrise', 'Sunrise Street Board', '🛹', '#E28A47', '#493443', 'NEW', 'A bright street board with a warm sunrise palette.'],
    ['gear-trail-rolltop', 'Trail Rolltop Pack', '🎒', '#79906A', '#2A3B35', 'CLASSIC', 'A roomy rolltop pack for an adventurous avatar style.'],
    ['gear-moonlit-backpack', 'Moonlit Mini Backpack', '🎒', '#586D9F', '#252A44', 'POPULAR', 'A compact midnight-blue backpack with a polished finish.'],
    ['gear-copper-duffel', 'Copper Court Duffel', '👜', '#BA704A', '#43313A', 'EDITOR PICK', 'A sport duffel with a warm copper body and dark trim.'],
    ['gear-canvas-messenger', 'Canvas Messenger Bag', '🎒', '#B49A70', '#46413B', 'NEW', 'A structured messenger bag with a relaxed canvas look.'],
    ['gear-headphones-cloud', 'Cloudline Studio Headphones', '🎧', '#9EAFCA', '#3B465D', 'CLASSIC', 'Soft neutral headphones with a clean studio silhouette.'],
    ['gear-headphones-retro', 'Retro Wave Headphones', '🎧', '#D39A48', '#47354A', 'TRENDING', 'A throwback headset finished in warm golden tones.'],
    ['gear-skateboard-aurora', 'Aurora Skateboard', '🛹', '#5CA8A0', '#313458', 'FAN FAVE', 'A cool-toned board with a vivid teal-and-indigo look.'],
    ['gear-sling-sport', 'Sport Utility Sling', '🎒', '#C24D57', '#382A39', 'POPULAR', 'A streamlined sport sling with a bright red accent.'],
    ['gear-summit-hydration-pack', 'Summit Hydration Pack', '🎒', '#4C8A76', '#253A39', 'NEW', 'A lightweight trail pack with practical outdoor styling.'],
    ['gear-studio-gear-case', 'Studio Gear Case', '🧰', '#66748A', '#2B3345', 'EDITOR PICK', 'A sturdy carry case for a focused creator look.'],
    ['gear-commuter-pack', 'Commuter Daypack', '🎒', '#465870', '#202A38', 'CLASSIC', 'A versatile everyday pack with clean city-ready lines.'],
  ],
  Hair: [
    ['hair-sable-bob', 'Sable Gloss Bob', '💇', '#3B2D39', '#201C29', 'NEW', 'A neat rounded bob with a smooth, glossy finish.'],
    ['hair-midnight-long', 'Midnight Long Layers', '💇', '#292A3F', '#171925', 'POPULAR', 'Long layered hair with a rich midnight tone.'],
    ['hair-high-ponytail', 'High Sky Ponytail', '💇', '#5D83B5', '#29364B', 'TRENDING', 'A lifted ponytail with a cool sky-blue color pop.'],
    ['hair-coil-crown', 'Coil Crown Curls', '🦱', '#6D432F', '#30232A', 'FAN FAVE', 'A full curl shape with warm natural depth.'],
    ['hair-silver-sweep', 'Silver Side Sweep', '💇', '#A9B2C4', '#45485B', 'EDITOR PICK', 'A polished side sweep in a soft silver-gray shade.'],
    ['hair-copper-waves', 'Copper Wave Layers', '💇', '#B76542', '#422D2D', 'NEW', 'Flowing warm copper layers with gentle wave-like texture.'],
    ['hair-sky-crop', 'Sky Blue Textured Crop', '💇', '#5289C3', '#2A3651', 'TRENDING', 'A short textured crop with a bright blue finish.'],
    ['hair-lilac-bob', 'Lilac Frame Bob', '💇', '#A282C2', '#3C304A', 'POPULAR', 'A soft bob shape with a playful lilac colorway.'],
    ['hair-forest-ponytail', 'Forest Ribbon Ponytail', '💇', '#55775C', '#293A34', 'CLASSIC', 'A sleek ponytail in a deep forest-inspired shade.'],
    ['hair-rose-gold-long', 'Rose Gold Long Layers', '💇', '#C47779', '#4A3340', 'FAN FAVE', 'Long flowing layers with a warm rose-gold tone.'],
    ['hair-sunrise-curls', 'Sunrise Curl Halo', '🦱', '#D28B4D', '#543538', 'NEW', 'A bright halo of curls with golden sunrise highlights.'],
    ['hair-ink-bob', 'Ink Black Soft Bob', '💇', '#24242E', '#13151F', 'CLASSIC', 'A simple sculpted bob with rich ink-black depth.'],
    ['hair-cobalt-spike', 'Cobalt Spike Style', '💇', '#416BD0', '#25264D', 'TRENDING', 'A crisp spiked silhouette in electric cobalt blue.'],
    ['hair-honey-long', 'Honey Glow Lengths', '💇', '#C69348', '#503A33', 'EDITOR PICK', 'Long golden layers with soft honey-toned highlights.'],
    ['hair-mint-ponytail', 'Mint Motion Ponytail', '💇', '#62AF9D', '#2D4548', 'POPULAR', 'A clean high ponytail in a fresh mint color.'],
    ['hair-ember-curls', 'Ember Coil Texture', '🦱', '#A44C3E', '#402A31', 'FAN FAVE', 'Defined curls with a rich ember-red finish.'],
    ['hair-plum-sweep', 'Plum Satin Sweep', '💇', '#845A95', '#30263F', 'NEW', 'A smooth sweeping style in deep plum tones.'],
    ['hair-glacier-long', 'Glacier Flow Layers', '💇', '#90B8CF', '#37495C', 'CLASSIC', 'Cool-toned long layers with a light glacier-blue sheen.'],
    ['hair-peach-bob', 'Peach Blush Bob', '💇', '#D48675', '#513642', 'TRENDING', 'A rounded peach-blush bob with a warm soft finish.'],
    ['hair-olive-braid', 'Olive Crown Braid', '💇', '#7F8751', '#3B3D34', 'EDITOR PICK', 'A tidy braided look in a muted olive palette.'],
    ['hair-silver-curls', 'Silver Cloud Curls', '🦱', '#A5AFC0', '#43495A', 'POPULAR', 'Airy curls with a cool silver-gray colorway.'],
  ],
  Shoes: [
    ['shoes-ruby-high-tops', 'Ruby Court High-Tops', '👟', '#C74658', '#34263E', 'NEW', 'High-top court shoes with a vivid ruby finish.'],
    ['shoes-coast-low-tops', 'Coastline Low-Tops', '👟', '#4D91A8', '#263B4B', 'CLASSIC', 'Easy low-tops in a fresh coastal-blue colorway.'],
    ['shoes-summit-trail-runners', 'Summit Trail Runners', '🥾', '#76905E', '#2C3935', 'POPULAR', 'Grippy trail-inspired runners with earthy contrast.'],
    ['shoes-mint-court-kicks', 'Mint Court Kicks', '👟', '#55A998', '#2A4147', 'FAN FAVE', 'A clean court sneaker with a bright mint accent.'],
    ['shoes-noir-skate-shoes', 'Noir Skate Shoes', '👟', '#3A3D4D', '#1B202C', 'TRENDING', 'A sturdy skate silhouette in versatile dark tones.'],
    ['shoes-sunset-platforms', 'Sunset Platform Sneakers', '👟', '#D37D55', '#483044', 'EDITOR PICK', 'A lifted sneaker profile with warm sunset color.'],
    ['shoes-glacier-walkers', 'Glacier Walkers', '🥾', '#8AAFC0', '#394859', 'NEW', 'A supportive boot-inspired shape in cool glacier tones.'],
    ['shoes-lime-sprint-trainers', 'Lime Sprint Trainers', '👟', '#77BE42', '#303B3A', 'TRENDING', 'Fast-looking trainers with a bright lime pop.'],
    ['shoes-violet-high-tops', 'Violet Night High-Tops', '👟', '#7756B7', '#302844', 'POPULAR', 'A bold high-top with rich violet panels.'],
    ['shoes-sand-dune-boots', 'Sand Dune Boots', '🥾', '#B89465', '#4A3C34', 'CLASSIC', 'A rugged ankle boot with a warm sand finish.'],
    ['shoes-electric-court', 'Electric Court Sneakers', '👟', '#4B71D2', '#282A54', 'FAN FAVE', 'A vivid blue court sneaker made to stand out.'],
    ['shoes-pearl-slip-ons', 'Pearl Slip-On Sneakers', '👟', '#D7DCE4', '#727F92', 'EDITOR PICK', 'A clean slip-on silhouette in a crisp pearl-gray palette.'],
    ['shoes-copper-hikers', 'Copper Ridge Hikers', '🥾', '#AE6748', '#423238', 'NEW', 'A trail boot with warm copper panels and a sturdy sole.'],
    ['shoes-rose-runner', 'Rose Quartz Runner', '👟', '#CC8198', '#4D3749', 'POPULAR', 'A cushioned runner in a soft rose-toned colorway.'],
    ['shoes-storm-lace-ups', 'Stormline Lace-Ups', '👟', '#62728A', '#27313F', 'CLASSIC', 'A reliable lace-up sneaker with cool storm-gray shading.'],
    ['shoes-coral-sport-sandals', 'Coral Sport Sandals', '🩴', '#D56B62', '#49313C', 'TRENDING', 'An open sport sandal with a bold coral strap.'],
    ['shoes-midnight-ankle-boots', 'Midnight Ankle Boots', '🥾', '#3B4055', '#191F2B', 'EDITOR PICK', 'A sleek ankle boot with a dark polished finish.'],
    ['shoes-lilac-lounge-slides', 'Lilac Lounge Slides', '🩴', '#A58BC5', '#3E354C', 'COMFY', 'A relaxed slide in a soft lavender colorway.'],
    ['shoes-silver-track-spikes', 'Silver Track Spikes', '👟', '#A8B6C5', '#3C485B', 'NEW', 'A lightweight track shoe with bright silver details.'],
    ['shoes-amber-city-sneakers', 'Amber City Sneakers', '👟', '#D39A43', '#493746', 'POPULAR', 'A warm everyday sneaker with crisp amber accents.'],
    ['shoes-tidepool-high-tops', 'Tidepool High-Tops', '👟', '#3D9B9A', '#29364C', 'FAN FAVE', 'A high-top silhouette with deep teal color blocking.'],
  ],
  Accessories: [
    ['accessory-shades-arc', 'Arc Frame Shades', '🕶️', '#4C9B9B', '#263849', 'NEW', 'Rounded tinted frames with a cool sea-glass finish.'],
    ['accessory-shades-night', 'Night Shift Sunglasses', '🕶️', '#59627C', '#20263A', 'POPULAR', 'Dark lenses and clean frames for a sleek city look.'],
    ['accessory-shades-sunset', 'Sunset Lens Shades', '🕶️', '#D78250', '#4B3341', 'TRENDING', 'Warm tinted lenses bring a little sunset color to the fit.'],
    ['accessory-shades-lilac', 'Lilac Lens Frames', '🕶️', '#9A82BD', '#353046', 'FAN FAVE', 'A soft violet frame with a playful polished shape.'],
    ['accessory-shades-ice', 'Ice Blue Sport Goggles', '🕶️', '#73AFC7', '#334458', 'EDITOR PICK', 'A sporty wraparound look with crisp ice-blue lenses.'],
    ['accessory-shades-copper', 'Copper Rim Aviators', '🕶️', '#B9754A', '#42303A', 'CLASSIC', 'A warm metallic-inspired frame with shaded lenses.'],
    ['accessory-cap-forest', 'Forest Trail Cap', '🧢', '#637B57', '#2B3B36', 'NEW', 'A curved-brim cap in calm forest greens.'],
    ['accessory-cap-coral', 'Coral Club Cap', '🧢', '#D46863', '#49323D', 'POPULAR', 'A bright cap with a clean everyday silhouette.'],
    ['accessory-cap-midnight', 'Midnight Panel Cap', '🧢', '#444F70', '#20263A', 'CLASSIC', 'A dark panel cap that pairs with almost any outfit.'],
    ['accessory-cap-sunrise', 'Sunrise Stitch Cap', '🧢', '#D99A49', '#493744', 'TRENDING', 'Golden color and a tidy stitch detail finish this cap.'],
    ['accessory-cap-lilac', 'Lilac Street Cap', '🧢', '#A28AC2', '#383148', 'FAN FAVE', 'A soft lilac cap made for expressive streetwear.'],
    ['accessory-watch-cobalt', 'Cobalt Pulse Watch', '⌚', '#4F77D3', '#28304F', 'NEW', 'A sporty digital watch with a bright cobalt band.'],
    ['accessory-watch-rose', 'Rose Quartz Watch', '⌚', '#C77C91', '#4A3545', 'POPULAR', 'A refined watch face with gentle rose-toned details.'],
    ['accessory-watch-forest', 'Trail Timer Watch', '⌚', '#5E9A78', '#283B3A', 'EDITOR PICK', 'A rugged-looking timer watch in trail-ready green.'],
    ['accessory-watch-silver', 'Silverline Digital Watch', '⌚', '#AAB6C4', '#3D485A', 'CLASSIC', 'A clean digital face framed by cool silver-gray tones.'],
    ['accessory-watch-sunset', 'Sunset Sport Watch', '⌚', '#D57D50', '#4B3341', 'TRENDING', 'A colorful sport watch with warm sunset accents.'],
    ['accessory-earrings-moon', 'Moonbeam Stud Drops', '🌙', '#C7B6DC', '#51415A', 'NEW', 'A pair of luminous moon-inspired drops for a soft finish.'],
    ['accessory-earrings-coral', 'Coral Bloom Hoops', '🌺', '#D66B70', '#4B3342', 'FAN FAVE', 'Bright floral hoops add a playful pop of coral.'],
    ['accessory-earrings-star', 'Golden Orbit Earrings', '⭐', '#D2A443', '#514033', 'POPULAR', 'Small golden orbit shapes bring a subtle shine.'],
    ['accessory-earrings-teal', 'Teal Prism Earrings', '💎', '#56A8A4', '#2F3D4A', 'EDITOR PICK', 'Geometric teal drops with a polished jewel-like finish.'],
    ['accessory-earrings-lilac', 'Lilac Comet Earrings', '✨', '#A58BC6', '#41334A', 'TRENDING', 'A light comet-inspired pair in soft lilac tones.'],
  ],
};

const hairStyles: NonNullable<CatalogItem['avatarHairStyle']>[] = [
  'swept',
  'spiky',
  'curly',
  'bob',
  'long',
  'ponytail',
];
const topStyles: NonNullable<CatalogItem['avatarTopStyle']>[] = ['hoodie', 'jacket', 'tee'];
const avatarTopColors = ['#8055D9', '#3F7E9E', '#B65B42', '#527D68', '#C28E48', '#A45D86'];

function getHairStyle(id: string, fallback: NonNullable<CatalogItem['avatarHairStyle']>) {
  if (id.includes('bob')) return 'bob';
  if (id.includes('long') || id.includes('wave')) return 'long';
  if (id.includes('ponytail') || id.includes('braid')) return 'ponytail';
  if (id.includes('curl') || id.includes('coil')) return 'curly';
  if (id.includes('spike') || id.includes('crop')) return 'spiky';
  if (id.includes('sweep')) return 'swept';
  return fallback;
}

function getTopStyle(id: string, fallback: NonNullable<CatalogItem['avatarTopStyle']>) {
  if (id.includes('hoodie') || id.includes('pullover') || id.includes('sweatshirt') || id.includes('crew')) {
    return 'hoodie';
  }
  if (
    id.includes('jacket') ||
    id.includes('varsity') ||
    id.includes('windbreaker') ||
    id.includes('puffer') ||
    id.includes('bomber') ||
    id.includes('overshirt') ||
    id.includes('flannel') ||
    id.includes('zip')
  ) {
    return 'jacket';
  }
  return fallback;
}

function createAdditionalItem(
  category: CatalogCategory,
  [id, name, emoji, primary, shadow, tag, description]: CatalogSeed,
  index: number,
): CatalogItem {
  const fallbackHairStyle = hairStyles[index % hairStyles.length];
  const fallbackTopStyle = topStyles[index % topStyles.length];
  const hairStyle = category === 'Hair' ? getHairStyle(id, fallbackHairStyle) : fallbackHairStyle;
  const topStyle = category === 'Shirts' ? getTopStyle(id, fallbackTopStyle) : fallbackTopStyle;
  const avatarPreview =
    category === 'Hair' ||
    ((category === 'Shirts' || category === 'Pants') && index % 2 === 0);

  return {
    id,
    name,
    category,
    emoji,
    colors: [primary, shadow],
    description,
    tag,
    previewMode: avatarPreview ? 'avatar' : 'product',
    ...(category === 'Shirts'
      ? {
          avatarTopColor: primary,
          avatarHairColor: avatarTopColors[index % avatarTopColors.length],
          avatarHairStyle: hairStyle,
          avatarTopStyle: topStyle,
        }
      : {}),
    ...(category === 'Pants'
      ? {
          avatarTopColor: avatarTopColors[index % avatarTopColors.length],
          avatarHairColor: '#29223D',
          avatarHairStyle: hairStyle,
          avatarTopStyle: topStyle,
        }
      : {}),
    ...(category === 'Hair'
      ? {
          avatarHairColor: primary,
          avatarHairStyle: hairStyle,
          avatarTopColor: avatarTopColors[index % avatarTopColors.length],
          avatarTopStyle: topStyle,
        }
      : {}),
  };
}

export const catalogItems: CatalogItem[] = [
  ...featuredCatalogItems,
  ...categories.flatMap(({ name }) =>
    additionalCatalogSeeds[name].map((seed, index) => createAdditionalItem(name, seed, index)),
  ),
];

export const avatarEmojis = ['🧑🏽‍🎤', '🧑🏻‍🚀', '🧑🏾‍🎨', '🧑🏼‍🎤', '🧑🏿‍🚀'];
export const skinTones = ['#F3C6A5', '#DDA77D', '#B87954', '#8D583C', '#F6D6C1'];

export const startingAvatars = [
  { id: 'look-1', name: 'Weekend Explorer', emoji: '🧑🏽‍🚀', tone: '#DDA77D' },
  { id: 'look-2', name: 'Neon Daydream', emoji: '🧑🏻‍🎤', tone: '#F3C6A5' },
  { id: 'look-3', name: 'Cozy Creator', emoji: '🧑🏾‍🎨', tone: '#B87954' },
];

export const emotes = [
  { id: 'shrug', name: 'Shrug', emoji: '🤷', color: '#348BC2', subtitle: 'The classic “who knows?”' },
  { id: 'point', name: 'Point', emoji: '👉', color: '#1D9B88', subtitle: 'Show them the way' },
  { id: 'hello', name: 'Hello', emoji: '👋', color: '#D77845', subtitle: 'A friendly wave' },
  { id: 'dance', name: 'Dance', emoji: '💃', color: '#C74C91', subtitle: 'Bring the energy' },
  { id: 'laugh', name: 'Laugh', emoji: '😂', color: '#8055C8', subtitle: 'Share a little joy' },
  { id: 'pose', name: 'Power Pose', emoji: '🙋', color: '#367CAE', subtitle: 'Own the moment' },
  { id: 'celebrate', name: 'Celebrate', emoji: '🙌', color: '#269477', subtitle: 'A win worth sharing' },
  { id: 'wave', name: 'Big Wave', emoji: '🖐️', color: '#BA7444', subtitle: 'Say a proper hello' },
];
