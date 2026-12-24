export interface CropProfile {
  id: string;
  name: string;
  aliases: string[];
  work: string;
  digital: string;
  constraints: string;
  skills: string;
  color: string;
}

export interface AgricultureGroup {
  parentId: string;
  summary: string;
  crops: CropProfile[];
}

const crop = (id: string, name: string, aliases: string[], work: string, digital: string,
  constraints: string, skills: string, color: string): CropProfile =>
  ({ id, name, aliases, work, digital, constraints, skills, color });

export const AGRICULTURE_GROUPS: AgricultureGroup[] = [
  {
    parentId: 'staple-crop-cultivator-rice-wheat',
    summary: 'Food-grain cultivation spans crops with different water, soil and harvest needs. Field preparation, sowing and crop care remain locally managed.',
    crops: [
      crop('rice', 'Rice / paddy', ['paddy', 'dhan', 'chawal', 'धान', 'चावल'],
        'Prepare nursery or direct-seeded fields, manage water and check tillering before harvest.',
        'Weather alerts and field images can help flag water stress or pest symptoms for inspection.',
        'Monsoon timing, irrigation access and field conditions shape planting decisions.',
        'Paddy water management, nursery care and pest scouting', '#38bdf8'),
      crop('wheat', 'Wheat', ['gehun', 'gehu', 'गेहूं', 'गेहूँ'],
        'Sow into a prepared seedbed, schedule irrigation and monitor grain maturity.',
        'Weather forecasts can support irrigation and harvest planning.',
        'Late sowing and heat near grain filling can affect the crop.',
        'Seedbed preparation, irrigation scheduling and grain assessment', '#eab308'),
      crop('maize', 'Maize / corn', ['corn', 'makka', 'makki', 'मक्का'],
        'Manage plant spacing, scout for leaf damage and dry grain after harvest.',
        'Image-based scouting can flag damage for a farmer to inspect.',
        'Rainfall variability and storage moisture influence field and post-harvest work.',
        'Pest scouting, nutrient management and grain drying', '#f59e0b'),
      crop('millets', 'Millets', ['millet', 'bajra', 'ragi', 'finger millet', 'pearl millet', 'बाजरा', 'रागी'],
        'Establish crops suited to local rainfed conditions and time weeding and harvest.',
        'Local weather information can help choose sowing and field-work windows.',
        'Species, rainfall and local buyers differ considerably across regions.',
        'Rainfed crop planning, seed selection and threshing', '#a3a84b'),
      crop('pulses', 'Pulses', ['chana', 'gram', 'chickpea', 'tur', 'arhar', 'moong', 'masoor', 'lentil', 'mung bean'],
        'Manage sowing, drainage and pod maturity for crops such as chickpea and lentil.',
        'Digital advisories can support pest scouting and harvest timing.',
        'Flowering-stage weather and pod damage require field-level checks.',
        'Pulse disease scouting, drainage and pod assessment', '#2dd4bf'),
      crop('barley', 'Barley', ['jau'],
        'Sow in the cool season, monitor moisture and assess grain readiness.',
        'Weather and market information can inform harvest and sale planning.',
        'Local end use and grain quality requirements affect handling.',
        'Cool-season cultivation and grain grading', '#c4a46a'),
      crop('sorghum', 'Sorghum', ['jowar', 'ज्वार'],
        'Establish the crop, manage weeds and assess grain or fodder maturity.',
        'Rainfall records can guide sowing and field-work planning.',
        'End use determines whether to prioritize grain or fodder harvest.',
        'Dryland field management and grain assessment', '#d4a373'),
    ],
  },
  {
    parentId: 'cash-crop-farmer-cotton-sugarcane',
    summary: 'Commercial crop growers manage crop-specific inputs, harvest quality and buyer relationships. Returns depend on local prices and production costs.',
    crops: [
      crop('cotton', 'Cotton', ['kapas', 'कपास'],
        'Scout for boll damage, manage picking rounds and keep harvested lint clean.',
        'Pest alerts and image screening can guide closer field inspections.',
        'Pest pressure, rain during picking and quality discounts can affect returns.',
        'Integrated pest management, picking and fibre quality checks', '#818cf8'),
      crop('sugarcane', 'Sugarcane', ['cane', 'ganna', 'गन्ना'],
        'Manage planting material, irrigation and ratoon regrowth, then coordinate cutting and transport.',
        'Scheduling tools can help coordinate labour and mill deliveries.',
        'Water demand and mill delivery timing constrain decisions.',
        'Ratoon management, irrigation and harvest logistics', '#4ade80'),
      crop('mustard', 'Mustard', ['sarson', 'rapeseed'],
        'Manage a cool-season oilseed crop, scout for aphids and harvest before excessive shattering.',
        'Weather and pest advisories can help plan inspections.',
        'Pod shattering and local oilseed prices influence harvest decisions.',
        'Oilseed scouting and pod maturity assessment', '#facc15'),
      crop('soybean', 'Soybean', ['soya', 'soyabean'],
        'Establish the crop, manage weeds and monitor pods and moisture at harvest.',
        'Rain forecasts can help schedule field access and drying.',
        'Wet harvest conditions and volatile prices complicate marketing.',
        'Weed management, crop scouting and drying', '#a3e635'),
      crop('groundnut', 'Groundnut', ['peanut', 'moongfali'],
        'Check pod maturity below ground, lift plants and dry pods carefully.',
        'Weather forecasts can support lifting and drying plans.',
        'Soil conditions and post-harvest moisture affect quality.',
        'Pod maturity sampling and safe drying', '#fb923c'),
      crop('jute', 'Jute', ['pat'],
        'Cut mature stems and manage retting, fibre stripping and drying.',
        'Weather information can help plan cutting and fibre drying.',
        'Water availability and retting conditions affect fibre quality.',
        'Retting, fibre extraction and grading', '#22c55e'),
      crop('tobacco', 'Tobacco', ['tambaku'],
        'Transplant seedlings, manage leaf growth and coordinate harvesting and curing.',
        'Weather records can help plan leaf collection and curing schedules.',
        'Leaf quality depends on curing conditions and local marketing rules.',
        'Leaf maturity assessment and curing management', '#b8a05c'),
    ],
  },
  {
    parentId: 'horticulture-orchard-grower',
    summary: 'Vegetable and fruit growers manage crop-specific planting, pest control, grading and perishable produce. Orchard work also includes tree care across seasons.',
    crops: [
      crop('carrot', 'Carrot', ['gajar', 'carrots', 'गाजर'],
        'Prepare loose soil, sow shallowly, thin seedlings and lift roots when mature.',
        'Weather and irrigation tools can support watering decisions; images can flag visible leaf issues.',
        'Compacted or stony soil can deform roots, and handling affects sale quality.',
        'Root-crop bed preparation, thinning and careful lifting', '#fb923c'),
      crop('potato', 'Potato', ['aloo', 'alu', 'potatoes', 'आलू'],
        'Plant seed tubers, earth up rows and check tuber maturity before lifting.',
        'Disease advisories can prompt scouting for symptoms such as late blight.',
        'Seed quality, cool-season conditions and storage influence marketable yield.',
        'Tuber selection, earthing up and storage handling', '#eab308'),
      crop('onion', 'Onion', ['pyaz', 'pyaaz', 'onions', 'प्याज'],
        'Raise or transplant seedlings, manage bulb growth and cure bulbs after lifting.',
        'Price records and weather alerts can support sale and curing plans.',
        'Rain near harvest and storage losses can reduce returns.',
        'Bulb maturity assessment, curing and grading', '#c084fc'),
      crop('tomato', 'Tomato', ['tamatar', 'tomatoes', 'टमाटर'],
        'Transplant seedlings, support plants where needed and pick fruit in stages.',
        'Disease screening and market information can guide checks and dispatch.',
        'Perishability and fluctuating prices make timing important.',
        'Transplant care, disease scouting and grading', '#f87171'),
      crop('mango', 'Mango', ['aam', 'mangoes'],
        'Prune and maintain trees, monitor flowering and harvest fruit at suitable maturity.',
        'Weather and flowering records can support orchard planning.',
        'Flowering weather, pests and fruit handling affect market quality.',
        'Orchard pruning, flowering observation and fruit grading', '#fbbf24'),
      crop('grape', 'Grapes', ['angoor', 'grapevine'],
        'Prune vines, manage canopy and bunches, and assess fruit maturity.',
        'Weather monitoring can inform disease scouting and harvest planning.',
        'Rain and disease during sensitive stages can affect bunch quality.',
        'Vine pruning, canopy management and maturity testing', '#a78bfa'),
      crop('cauliflower', 'Cauliflower', ['phool gobhi'],
        'Transplant seedlings, manage nutrients and harvest compact heads at market maturity.',
        'Temperature records can help plan planting windows.',
        'Variety and temperature influence head formation.',
        'Seedling care and head maturity assessment', '#8bcdb1'),
      crop('brinjal', 'Brinjal', ['baingan', 'eggplant', 'aubergine'],
        'Transplant seedlings, scout shoots and fruit for damage, and pick repeatedly.',
        'Image screening can flag suspect damage for field inspection.',
        'Shoot and fruit borer pressure can affect repeated harvests.',
        'Pest scouting and fruit grading', '#a78bfa'),
      crop('okra', 'Okra', ['bhindi', 'ladyfinger'],
        'Sow into warm soil, monitor pod size and pick tender pods frequently.',
        'Weather advisories can support watering and scouting schedules.',
        'Delayed picking can reduce pod tenderness and sale quality.',
        'Pod maturity checks and repeated picking', '#65c466'),
      crop('banana', 'Banana', ['kela', 'kela farming'],
        'Maintain plants, support bunches and coordinate cutting and transport.',
        'Weather and irrigation records can support crop scheduling.',
        'Wind damage and careful bunch handling affect marketable output.',
        'Bunch support, irrigation and harvest handling', '#facc15'),
      crop('citrus', 'Citrus', ['orange', 'mosambi', 'santra', 'lemon', 'nimbu'],
        'Manage orchard nutrition, inspect fruit and leaves, and harvest to buyer grades.',
        'Orchard records can support irrigation and disease scouting.',
        'Tree health and fruit quality vary with local growing conditions.',
        'Citrus orchard care and fruit grading', '#fb923c'),
    ],
  },
];

export const getAgricultureGroup = (parentId: string) =>
  AGRICULTURE_GROUPS.find(group => group.parentId === parentId);

const normalize = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

export function findCropProfiles(query: string, parentId?: string) {
  const haystack = ' ' + normalize(query) + ' ';
  if (haystack.trim().length < 2) return [];
  return AGRICULTURE_GROUPS.filter(group => !parentId || group.parentId === parentId)
    .flatMap(group => group.crops.filter(profile =>
      [profile.name, profile.id, ...profile.aliases].some(alias => {
        const term = normalize(alias);
        return term.length >= 3 && (haystack.includes(' ' + term + ' ') ||
          (normalize(query).length >= 3 && term.startsWith(normalize(query))));
      })).map(profile => ({ parentId: group.parentId, profile })));
}
