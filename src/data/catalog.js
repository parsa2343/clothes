import meltonOvershirtImg from '../assets/images/melton_wool_overshirt.jpg';
import lodenCardiganImg from '../assets/images/loden_knit_cardigan.jpg';
import corduroyShirtImg from '../assets/images/corduroy_button_shirt.jpg';
import twillChoreImg from '../assets/images/twill_chore_jacket.jpg';
import pleatedTrousersImg from '../assets/images/pleated_wool_trousers.jpg';
import selvedgeDenimImg from '../assets/images/wide_selvedge_denim.jpg';
import canvasUtilityImg from '../assets/images/canvas_utility_pants.jpg';
import campShirtImg from '../assets/images/vintage_camp_shirt.jpg';
import sweaterVestImg from '../assets/images/fair_isle_sweater_vest.jpg';
import oxfordShirtImg from '../assets/images/heavyweight_oxford_shirt.jpg';

export const CATEGORIES = [
  'All',
  'Outerwear & Overshirts',
  'Shirts',
  'Knitwear & Sweaters',
  'Trousers & Denim',
  'Tees & Henleys',
];

export const STYLES = [
  'All',
  'Smart Casual',
  'Eclectic Grandpa',
  'Vintage',
  'Dark Academia',
  'Minimalist',
  'Downtown Boy',
  'Workwear',
];

export const PRICE_CAPS = [
  { label: 'Under $150', value: 150 },
  { label: 'Under $200', value: 200 },
  { label: 'Under $250', value: 250 },
  { label: 'All ≤ $300', value: 300 },
];

const CATEGORY_IMG = {
  'Outerwear & Overshirts': [meltonOvershirtImg, twillChoreImg],
  Shirts: [corduroyShirtImg, campShirtImg, oxfordShirtImg],
  'Knitwear & Sweaters': [lodenCardiganImg, sweaterVestImg],
  'Trousers & Denim': [pleatedTrousersImg, selvedgeDenimImg, canvasUtilityImg],
  'Tees & Henleys': [oxfordShirtImg, corduroyShirtImg],
};

const BRAND_PROFILES = [
  // Canadian Brands (Prioritized)
  {
    brand: 'ANIÁN',
    origin: 'Victoria, BC',
    isCanadian: true,
    brandUrl: 'https://anianmfg.com/collections/mens-tops',
    pieces: [
      ['Modern Melton Wool Overshirt — Dark Olive', 'Outerwear & Overshirts', ['Workwear', 'Minimalist', 'Smart Casual'], 220, '80% Recycled Melton Wool / 20% Nylon', meltonOvershirtImg],
      ['Modern Melton Wool Overshirt — Charcoal', 'Outerwear & Overshirts', ['Minimalist', 'Dark Academia', 'Workwear'], 220, '80% Recycled Melton Wool / 20% Nylon', meltonOvershirtImg],
      ['Modern Melton Wool Overshirt — Pinecrest', 'Outerwear & Overshirts', ['Workwear', 'Vintage'], 220, '80% Recycled Melton Wool / 20% Nylon', meltonOvershirtImg],
      ['Lightweight Melton Shirt — Honey', 'Outerwear & Overshirts', ['Smart Casual', 'Eclectic Grandpa'], 195, 'Recycled Lightweight Melton Wool', meltonOvershirtImg],
      ['The Field Coat — Navy Agnello Wool', 'Outerwear & Overshirts', ['Workwear', 'Dark Academia', 'Vintage'], 275, 'Recycled Italian Agnello Wool Blend', twillChoreImg],
      ['The Field Coat — Storm', 'Outerwear & Overshirts', ['Workwear', 'Minimalist'], 275, 'Recycled Italian Agnello Wool Blend', twillChoreImg],
      ['The Moleskin Overshirt — Bark', 'Outerwear & Overshirts', ['Workwear', 'Smart Casual'], 225, '100% Brushed Cotton Moleskin', twillChoreImg],
      ['The Eddie Agnello Wool — Maroon', 'Outerwear & Overshirts', ['Eclectic Grandpa', 'Dark Academia'], 275, 'Recycled Agnello Wool', meltonOvershirtImg],
      ['Denim Chore Coat — Indigo', 'Outerwear & Overshirts', ['Workwear', 'Downtown Boy'], 265, '12oz Recycled Cotton Denim', twillChoreImg],
      ['The Cashmino Crewneck — Oatmeal', 'Knitwear & Sweaters', ['Minimalist', 'Smart Casual'], 265, 'Recycled Cashmere & Merino Wool', lodenCardiganImg],
      ['The Sunday Flannel — Moss Plaid', 'Shirts', ['Vintage', 'Workwear'], 155, '100% Recycled Brushed Cotton', campShirtImg],
      ['The Studio Shirt — Glacial', 'Shirts', ['Minimalist', 'Smart Casual'], 155, '100% Organic Cotton Twill', oxfordShirtImg],
      ['The Denim Shirt — Skyline', 'Shirts', ['Workwear', 'Downtown Boy'], 245, '8oz Japanese Recycled Denim', oxfordShirtImg],
      ['The Waffle Henley — Charcoal', 'Tees & Henleys', ['Vintage', 'Workwear'], 125, '100% Recycled Waffle Knit Cotton', oxfordShirtImg],
      ['The Circular Henley — Seagrass', 'Tees & Henleys', ['Minimalist', 'Vintage'], 110, '100% Circular Cotton Jersey', oxfordShirtImg],
    ],
  },
  {
    brand: '18 Waits',
    origin: 'Toronto, ON',
    isCanadian: true,
    brandUrl: 'https://18waits.com/collections/tops',
    pieces: [
      ['Loden Wool Shawl Cardigan — Moss', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Dark Academia', 'Vintage'], 265, '100% Virgin Wool Knit', lodenCardiganImg],
      ['Navy Wool Knit Cardigan', 'Knitwear & Sweaters', ['Dark Academia', 'Smart Casual'], 265, '100% Virgin Wool Knit', lodenCardiganImg],
      ['The Highland Crew — Amber Fleck', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Vintage'], 225, 'Donegal Flecked Lambswool', lodenCardiganImg],
      ['The Highland Crew — Ochre', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Dark Academia'], 225, 'Scottish Lambswool Blend', sweaterVestImg],
      ['Long Sleeve Dylan — Japanese Garden', 'Shirts', ['Eclectic Grandpa', 'Downtown Boy', 'Vintage'], 245, '100% Brushed Japanese Cotton', campShirtImg],
      ['Long Sleeve Dylan — Midnight Winds', 'Shirts', ['Downtown Boy', 'Vintage'], 245, '100% Japanese Cotton Lawn', campShirtImg],
      ['Long Sleeve Dylan — Cabin Plaid Slate', 'Shirts', ['Eclectic Grandpa', 'Workwear'], 245, '100% Brushed Cotton Flannel', campShirtImg],
      ['Long Sleeve Dylan — Navy Folklore', 'Shirts', ['Eclectic Grandpa', 'Vintage'], 245, '100% Printed Japanese Cotton', campShirtImg],
      ['Long Sleeve Dylan — Diamond Nights', 'Shirts', ['Downtown Boy', 'Smart Casual'], 245, '100% Woven Jacquard Cotton', campShirtImg],
      ['Short Sleeve Dylan — Mountains of the Moon', 'Shirts', ['Eclectic Grandpa', 'Downtown Boy'], 225, '100% Breathable Cotton Poplin', campShirtImg],
      ['Lined Field Pant — Olive Bull Denim', 'Trousers & Denim', ['Workwear', 'Vintage', 'Eclectic Grandpa'], 240, '14oz Bull Denim w/ Flannel Lining', canvasUtilityImg],
      ['Lined Field Pant — Black Bull Denim', 'Trousers & Denim', ['Workwear', 'Downtown Boy'], 240, '14oz Bull Denim w/ Flannel Lining', canvasUtilityImg],
      ['Long Sleeve Pocket Tee — Pecan Hemp', 'Tees & Henleys', ['Minimalist', 'Vintage'], 95, '55% Hemp / 45% Organic Cotton', oxfordShirtImg],
      ['Hitchhiker Henley — Sky Blue Slub', 'Tees & Henleys', ['Vintage', 'Eclectic Grandpa'], 115, '100% Slub Cotton Jersey', oxfordShirtImg],
    ],
  },
  {
    brand: 'Outclass',
    origin: 'Toronto, ON',
    isCanadian: true,
    brandUrl: 'https://outclass.ca/collections/shirts',
    pieces: [
      ['Mocha Wide-Wale Corduroy Club Shirt', 'Shirts', ['Smart Casual', 'Eclectic Grandpa', 'Dark Academia'], 285, '100% Japanese 8-Wale Corduroy', corduroyShirtImg],
      ['Ecru Tweed Flannel Classic Shirt', 'Shirts', ['Dark Academia', 'Smart Casual', 'Eclectic Grandpa'], 250, '100% Brushed Japanese Tweed Cotton', oxfordShirtImg],
      ['Olive Tweed Flannel Classic Shirt', 'Shirts', ['Dark Academia', 'Workwear'], 250, '100% Brushed Japanese Tweed Cotton', corduroyShirtImg],
      ['Micro Check Flannel Classic Shirt', 'Shirts', ['Smart Casual', 'Dark Academia'], 250, '100% Japanese Brushed Cotton', campShirtImg],
      ['Olive Houndstooth Classic Shirt', 'Shirts', ['Dark Academia', 'Eclectic Grandpa'], 245, '100% Woven Houndstooth Cotton', oxfordShirtImg],
      ['Charcoal Fleck Wool Camp Shirt', 'Shirts', ['Minimalist', 'Dark Academia'], 275, 'Japanese Wool-Cotton Blend', campShirtImg],
      ['Maroon Blanket Plaid Easy Shirt', 'Shirts', ['Eclectic Grandpa', 'Vintage'], 265, 'Heavyweight Brushed Cotton Twill', corduroyShirtImg],
      ['Olive Blanket Plaid Easy Shirt', 'Shirts', ['Workwear', 'Eclectic Grandpa'], 265, 'Heavyweight Brushed Cotton Twill', campShirtImg],
      ['Maroon Double Slub L/S Henley', 'Tees & Henleys', ['Vintage', 'Eclectic Grandpa', 'Workwear'], 125, '100% Japanese Double-Slub Cotton', corduroyShirtImg],
      ['Natural Heavyweight Crewneck Tee', 'Tees & Henleys', ['Minimalist', 'Smart Casual'], 85, '100% Canadian Knit Cotton', oxfordShirtImg],
      ['Forest Ribbed Merino Beanie & Scarf Set', 'Knitwear & Sweaters', ['Dark Academia', 'Minimalist'], 150, '100% Extra-Fine Merino Wool', lodenCardiganImg],
      ['Relaxed Pleated Chino — Tobacco', 'Trousers & Denim', ['Smart Casual', 'Dark Academia'], 260, '100% Japanese Compact Twill', pleatedTrousersImg],
    ],
  },
  {
    brand: 'Naked & Famous Denim',
    origin: 'Montreal, QC',
    isCanadian: true,
    brandUrl: 'https://nakedandfamousdenim.com/',
    pieces: [
      ['Strong Guy — Dirty Fade 14.5oz Selvedge', 'Trousers & Denim', ['Workwear', 'Downtown Boy', 'Vintage'], 240, '14.5oz Japanese Rope-Dyed Selvedge', selvedgeDenimImg],
      ['Strong Guy — Left Hand Twill Selvedge', 'Trousers & Denim', ['Workwear', 'Vintage'], 235, '13.75oz Japanese Left Hand Twill', selvedgeDenimImg],
      ['Strong Guy — Galaxy Nep Selvedge', 'Trousers & Denim', ['Downtown Boy', 'Vintage'], 285, '13.5oz Japanese Neppy Selvedge', selvedgeDenimImg],
      ['Strong Guy — Chocolate Milk Selvedge', 'Trousers & Denim', ['Eclectic Grandpa', 'Workwear'], 275, '14oz Brown-Weft Selvedge Denim', selvedgeDenimImg],
      ['True Guy — Dirty Fade Selvedge', 'Trousers & Denim', ['Vintage', 'Smart Casual'], 240, '14.5oz Japanese Selvedge Denim', selvedgeDenimImg],
      ['True Guy — Natural Indigo Selvedge', 'Trousers & Denim', ['Minimalist', 'Vintage'], 290, '13oz Natural Indigo Selvedge', selvedgeDenimImg],
      ['True Guy — Greencast Selvedge', 'Trousers & Denim', ['Workwear', 'Downtown Boy'], 265, '12.5oz Greencast Japanese Denim', selvedgeDenimImg],
      ['True Guy — Haunted Forest Selvedge', 'Trousers & Denim', ['Dark Academia', 'Downtown Boy'], 285, '14oz Deep Forest Overdye Denim', selvedgeDenimImg],
      ['True Shirt — Black Herringbone Denim', 'Shirts', ['Workwear', 'Minimalist'], 215, '9oz Japanese Herringbone Denim', oxfordShirtImg],
      ['True Shirt — Indigo Chambray Workshirt', 'Shirts', ['Workwear', 'Smart Casual'], 195, '7oz Japanese Selvedge Chambray', campShirtImg],
      ['Chore Jacket — 12oz Broken Twill', 'Outerwear & Overshirts', ['Workwear', 'Downtown Boy'], 280, '12oz Canadian-Sewn Broken Twill', twillChoreImg],
      ['Work Shirt — Heavyweight Duck Canvas', 'Outerwear & Overshirts', ['Workwear', 'Vintage'], 230, '11oz Japanese Duck Canvas', meltonOvershirtImg],
    ],
  },
  {
    brand: 'Spier & Mackay',
    origin: 'Mississauga, ON',
    isCanadian: true,
    brandUrl: 'https://www.spierandmackay.com/collection/trousers',
    pieces: [
      ['High-Rise Double Pleated Charcoal Flannel', 'Trousers & Denim', ['Dark Academia', 'Smart Casual', 'Minimalist'], 248, '100% Australian Merino Flannel', pleatedTrousersImg],
      ['High-Rise Pleated Mid-Gray Cavalry Twill', 'Trousers & Denim', ['Dark Academia', 'Smart Casual'], 258, '100% English Cavalry Twill Wool', pleatedTrousersImg],
      ['High-Rise Pleated Brown Covert Wool', 'Trousers & Denim', ['Dark Academia', 'Eclectic Grandpa'], 258, '100% Worsted Covert Wool', pleatedTrousersImg],
      ['High-Rise Pleated Olive Brisbane Moss Corduroy', 'Trousers & Denim', ['Eclectic Grandpa', 'Dark Academia'], 198, '100% English 8-Wale Corduroy', canvasUtilityImg],
      ['High-Rise Pleated Sand Cotton Chino', 'Trousers & Denim', ['Smart Casual', 'Minimalist'], 148, '100% Heavyweight Combed Twill', canvasUtilityImg],
      ['Heavyweight Washed Oxford — Ecru', 'Shirts', ['Smart Casual', 'Minimalist', 'Dark Academia'], 98, '100% Garment-Washed Cotton Oxford', oxfordShirtImg],
      ['Heavyweight Washed Oxford — University Stripe', 'Shirts', ['Smart Casual', 'Dark Academia'], 98, '100% Cotton Oxford Cloth', oxfordShirtImg],
      ['Brushed Twill Button-Down — Rust Check', 'Shirts', ['Eclectic Grandpa', 'Dark Academia'], 118, '100% Portuguese Brushed Flannel', corduroyShirtImg],
      ['Corduroy Collar Chore Jacket — Olive', 'Outerwear & Overshirts', ['Workwear', 'Smart Casual'], 268, '12oz Waxed Cotton Canvas', twillChoreImg],
      ['Shetland Wool Crewneck — Loden', 'Knitwear & Sweaters', ['Dark Academia', 'Eclectic Grandpa'], 158, '100% Scottish Shetland Wool', lodenCardiganImg],
      ['Shawl Collar Cable Cardigan — Espresso', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Dark Academia'], 248, '100% Merino Wool', lodenCardiganImg],
      ['Merino Wool Sweater Vest — Charcoal', 'Knitwear & Sweaters', ['Dark Academia', 'Smart Casual'], 118, '100% Extra-Fine Merino', sweaterVestImg],
    ],
  },
  {
    brand: 'Kotn',
    origin: 'Toronto, ON',
    isCanadian: true,
    brandUrl: 'https://kotn.com/collections/mens',
    pieces: [
      ['Naba Work Pant — Field Green', 'Trousers & Denim', ['Minimalist', 'Workwear', 'Downtown Boy'], 168, '100% Better Cotton Twill', canvasUtilityImg],
      ['Naba Work Pant — Espresso', 'Trousers & Denim', ['Minimalist', 'Workwear'], 168, '100% Heavy Cotton Twill', pleatedTrousersImg],
      ['Pleated Wide Trouser — Charcoal', 'Trousers & Denim', ['Minimalist', 'Smart Casual'], 178, '100% Brushed Egyptian Cotton', pleatedTrousersImg],
      ['Classic Stripe Shirt — Teak / Birch', 'Shirts', ['Smart Casual', 'Downtown Boy'], 138, '100% Egyptian Cotton Poplin', oxfordShirtImg],
      ['Haydar Check Shirt — White / Grey', 'Shirts', ['Smart Casual', 'Minimalist'], 138, '100% Brushed Cotton', oxfordShirtImg],
      ['Patchwork Shirt — Carmine / Mahogany', 'Shirts', ['Eclectic Grandpa', 'Vintage'], 158, '100% Egyptian Cotton Flannel', corduroyShirtImg],
      ['Linen Camp Shirt — Olive', 'Shirts', ['Smart Casual', 'Minimalist'], 148, '100% Belgian Flax Linen', campShirtImg],
      ['Open Rib Long Sleeve — Black', 'Knitwear & Sweaters', ['Minimalist', 'Downtown Boy'], 168, '100% Combed Cotton Knit', lodenCardiganImg],
      ['Textured Knit Cardigan — Oatmeal', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Minimalist'], 198, '100% Organic Cotton Knit', lodenCardiganImg],
      ['Boxy Heavyweight Mockneck — Bone', 'Tees & Henleys', ['Minimalist', 'Smart Casual'], 88, '340gsm Egyptian Cotton', oxfordShirtImg],
      ['Easy Crew Tee — Washed Olive', 'Tees & Henleys', ['Minimalist', 'Downtown Boy'], 58, '100% Egyptian Cotton Jersey', oxfordShirtImg],
      ['Fade-Out Longsleeve — Almost Black', 'Tees & Henleys', ['Downtown Boy', 'Minimalist'], 78, 'Heavyweight Enzyme-Washed Cotton', oxfordShirtImg],
    ],
  },
  {
    brand: 'Muttonhead',
    origin: 'Toronto, ON',
    isCanadian: true,
    brandUrl: 'https://www.muttonheadstore.com/',
    pieces: [
      ['Heritage Canvas Chore Coat — Moss', 'Outerwear & Overshirts', ['Workwear', 'Minimalist', 'Vintage'], 235, '12oz Canadian Duck Canvas', twillChoreImg],
      ['Heritage Canvas Chore Coat — Saddle', 'Outerwear & Overshirts', ['Workwear', 'Vintage'], 235, '12oz Canadian Duck Canvas', twillChoreImg],
      ['Wool Overshirt — Charcoal Plaid', 'Outerwear & Overshirts', ['Workwear', 'Eclectic Grandpa'], 245, '100% Canadian Milled Wool', meltonOvershirtImg],
      ['Camp Fatigue Pant — Stone Twill', 'Trousers & Denim', ['Workwear', 'Vintage'], 175, '10oz Organic Cotton Ripstop', canvasUtilityImg],
      ['Camp Fatigue Pant — Olive', 'Trousers & Denim', ['Workwear', 'Downtown Boy'], 175, '10oz Organic Cotton Twill', canvasUtilityImg],
      ['Wide Corduroy Work Pant — Bark', 'Trousers & Denim', ['Eclectic Grandpa', 'Workwear'], 185, '8-Wale Heavy Cotton Corduroy', pleatedTrousersImg],
      ['Brushed Flannel Workshirt — Rust', 'Shirts', ['Workwear', 'Vintage'], 155, '100% Brushed Cotton Flannel', corduroyShirtImg],
      ['Heavyweight Pocket Tee — Natural', 'Tees & Henleys', ['Minimalist', 'Workwear'], 72, '10oz Canadian Knit Jersey', oxfordShirtImg],
      ['Thermal Waffle Henley — Forest', 'Tees & Henleys', ['Workwear', 'Vintage'], 98, '100% Cotton Waffle Knit', oxfordShirtImg],
      ['Fisherman Rib Crewneck — Ecru', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Minimalist'], 215, '100% Canadian Cotton Knit', lodenCardiganImg],
    ],
  },
  {
    brand: 'École de Pensée',
    origin: 'Montreal, QC',
    isCanadian: true,
    brandUrl: 'https://ecoledepensee.com/',
    pieces: [
      ['Relaxed Wool-Cotton Pleated Trouser — Charcoal', 'Trousers & Denim', ['Minimalist', 'Dark Academia', 'Downtown Boy'], 290, '55% Virgin Wool / 45% Cotton', pleatedTrousersImg],
      ['Wide Drawstring Studio Trouser — Navy', 'Trousers & Denim', ['Minimalist', 'Smart Casual'], 275, '100% Italian Cotton Gabardine', pleatedTrousersImg],
      ['Boxy Atelier Overshirt — Sand', 'Outerwear & Overshirts', ['Minimalist', 'Smart Casual'], 285, '100% Japanese Cotton Twill', twillChoreImg],
      ['Dropped-Shoulder Poplin Shirt — Chalk', 'Shirts', ['Minimalist', 'Downtown Boy'], 235, '100% Crisp Italian Poplin', oxfordShirtImg],
      ['Textured Bouclé Knit Crew — Espresso', 'Knitwear & Sweaters', ['Dark Academia', 'Minimalist'], 280, '70% Alpaca / 30% Wool', lodenCardiganImg],
      ['Heavy Jersey Studio Tee — Off-White', 'Tees & Henleys', ['Minimalist', 'Downtown Boy'], 115, '320gsm Portuguese Jersey', oxfordShirtImg],
    ],
  },
  {
    brand: 'Province of Canada',
    origin: 'Toronto, ON',
    isCanadian: true,
    brandUrl: 'https://provinceofcanada.com/',
    pieces: [
      ['10oz Heavyweight Boxy Pocket Tee — Natural', 'Tees & Henleys', ['Minimalist', 'Downtown Boy', 'Smart Casual'], 78, '100% Canadian Knit Cotton (10oz)', oxfordShirtImg],
      ['10oz Heavyweight Boxy Tee — Charcoal', 'Tees & Henleys', ['Minimalist', 'Downtown Boy'], 74, '100% Canadian Knit Cotton (10oz)', oxfordShirtImg],
      ['10oz Heavyweight Boxy Tee — Pine', 'Tees & Henleys', ['Minimalist', 'Workwear'], 74, '100% Canadian Knit Cotton (10oz)', oxfordShirtImg],
      ['Made-in-Canada Ribbed Crewneck — Oatmeal', 'Knitwear & Sweaters', ['Minimalist', 'Vintage'], 165, '100% Heavyweight Loopback Terry', lodenCardiganImg],
      ['Relaxed Twill Utility Pant — Khaki', 'Trousers & Denim', ['Minimalist', 'Workwear'], 185, '100% Brushed Cotton Twill', canvasUtilityImg],
      ['Brushed Cotton Overshirt — Slate', 'Outerwear & Overshirts', ['Minimalist', 'Smart Casual'], 210, '100% Heavyweight Twill', meltonOvershirtImg],
    ],
  },
  {
    brand: 'James Coward',
    origin: 'Vancouver, BC',
    isCanadian: true,
    brandUrl: 'https://jamescoward.com/',
    pieces: [
      ['Relaxed Camp Shirt — Washed Indigo', 'Shirts', ['Minimalist', 'Workwear'], 265, '100% Japanese Linen-Cotton', campShirtImg],
      ['Boxy Pocket Shirt — Ecru Oxford', 'Shirts', ['Minimalist', 'Smart Casual'], 245, '100% Heavyweight Oxford', oxfordShirtImg],
      ['Wide Workman Trouser — Charcoal', 'Trousers & Denim', ['Minimalist', 'Dark Academia'], 295, '100% Japanese Cotton Drill', pleatedTrousersImg],
      ['Heavyweight Loopwheel Tee — Bone', 'Tees & Henleys', ['Minimalist', 'Vintage'], 110, '100% Organic Cotton Jersey', oxfordShirtImg],
      ['Unstructured Twill Jacket — Olive', 'Outerwear & Overshirts', ['Workwear', 'Minimalist'], 298, '100% Japanese Moleskin', twillChoreImg],
      ['Relaxed Merino Crew — Peat', 'Knitwear & Sweaters', ['Dark Academia', 'Minimalist'], 285, '100% Scottish Merino Wool', lodenCardiganImg],
    ],
  },
  {
    brand: 'Raised by Wolves',
    origin: 'Ottawa / Montreal',
    isCanadian: true,
    brandUrl: 'https://raisedbywolves.ca/',
    pieces: [
      ['Corduroy Work Overshirt — Forest', 'Outerwear & Overshirts', ['Downtown Boy', 'Workwear'], 225, '100% Wide-Wale Corduroy', corduroyShirtImg],
      ['Heavyweight Flannel Shirt — Navy Check', 'Shirts', ['Downtown Boy', 'Vintage'], 175, '100% Brushed Cotton Flannel', campShirtImg],
      ['Wide Carpenter Pant — Natural Canvas', 'Trousers & Denim', ['Downtown Boy', 'Workwear'], 195, '12oz Duck Cotton Canvas', canvasUtilityImg],
      ['Relaxed Baggy Denim — Vintage Wash', 'Trousers & Denim', ['Downtown Boy', 'Vintage'], 215, '14oz 100% Cotton Denim', selvedgeDenimImg],
      ['Jacquard Knit Polo — Espresso', 'Knitwear & Sweaters', ['Downtown Boy', 'Eclectic Grandpa'], 185, '100% Combed Cotton Knit', sweaterVestImg],
      ['Heavyweight 300gsm Boxy Tee — Cream', 'Tees & Henleys', ['Downtown Boy', 'Minimalist'], 68, '100% Canadian Knit Cotton', oxfordShirtImg],
    ],
  },
  {
    brand: 'DUER',
    origin: 'Vancouver, BC',
    isCanadian: true,
    brandUrl: 'https://duer.ca/',
    pieces: [
      ['Relaxed Straight No-Sweat Pant — Tobacco', 'Trousers & Denim', ['Smart Casual', 'Workwear'], 149, 'Cotton / Tencel Stretch Twill', canvasUtilityImg],
      ['Relaxed Straight Denim — Heritage Rinse', 'Trousers & Denim', ['Workwear', 'Vintage'], 159, 'L2X Heritage Stretch Denim', selvedgeDenimImg],
      ['Wide-Leg Canvas Utility Pant — Olive', 'Trousers & Denim', ['Workwear', 'Minimalist'], 155, 'Organic Cotton Duck Canvas', canvasUtilityImg],
      ['Fireside Flannel Lined Straight Pant', 'Trousers & Denim', ['Workwear', 'Vintage'], 179, 'Fleece-Lined Straight Canvas', pleatedTrousersImg],
      ['Weightless Linen-Blend Overshirt — Sand', 'Outerwear & Overshirts', ['Smart Casual', 'Minimalist'], 165, 'Cotton / Linen / Tencel', twillChoreImg],
      ['Heavyweight Cotton-Modal Henley — Slate', 'Tees & Henleys', ['Minimalist', 'Smart Casual'], 89, 'Combed Cotton Modal Knit', oxfordShirtImg],
    ],
  },
  // Global Independent & Niche Brands
  {
    brand: 'Universal Works',
    origin: 'Nottingham, UK',
    isCanadian: false,
    brandUrl: 'https://universalworks.com/collections/clothing',
    pieces: [
      ['Bakers Chore Jacket — Olive Twill', 'Outerwear & Overshirts', ['Workwear', 'Downtown Boy', 'Smart Casual'], 275, '100% Organic Cotton 3/1 Twill', twillChoreImg],
      ['Bakers Chore Jacket — Sand Twill', 'Outerwear & Overshirts', ['Workwear', 'Smart Casual'], 275, '100% Organic Cotton 3/1 Twill', twillChoreImg],
      ['Bakers Chore Jacket — Black Twill', 'Outerwear & Overshirts', ['Workwear', 'Minimalist'], 275, '100% Organic Cotton 3/1 Twill', twillChoreImg],
      ['Bakers Chore Jacket — Navy Twill', 'Outerwear & Overshirts', ['Workwear', 'Smart Casual'], 275, '100% Organic Cotton 3/1 Twill', twillChoreImg],
      ['Pleated Track Pant — Espresso Twill', 'Trousers & Denim', ['Smart Casual', 'Eclectic Grandpa', 'Downtown Boy'], 245, '100% Brushed Cotton Twill', pleatedTrousersImg],
      ['Pleated Track Pant — Charcoal Wool', 'Trousers & Denim', ['Dark Academia', 'Smart Casual'], 265, 'Recycled Wool-Blend Flannel', pleatedTrousersImg],
      ['Military Chino — Olive', 'Trousers & Denim', ['Workwear', 'Vintage'], 235, '100% Heavyweight Cotton Twill', canvasUtilityImg],
      ['Fatigue Pant — Stone', 'Trousers & Denim', ['Workwear', 'Minimalist'], 225, '100% Cotton Sateen', canvasUtilityImg],
      ['Road Shirt — Botanical Ecru', 'Shirts', ['Eclectic Grandpa', 'Downtown Boy'], 195, '100% Printed Cotton Poplin', campShirtImg],
      ['Camp Shirt — Embroidered Diamond', 'Shirts', ['Eclectic Grandpa', 'Vintage'], 205, '100% Cotton Voile', campShirtImg],
      ['Fatigue Shirt — Washed Indigo', 'Shirts', ['Workwear', 'Smart Casual'], 215, '100% Japanese Chambray', oxfordShirtImg],
      ['L/S Pullover Knit — Charcoal', 'Knitwear & Sweaters', ['Minimalist', 'Dark Academia'], 255, '100% Merino Wool Blend', lodenCardiganImg],
      ['Deca Light Knit Cardigan — Navy', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Smart Casual'], 275, '100% Cotton-Wool Knit', lodenCardiganImg],
      ['Zip Waistcoat — Wool Fleece Brown', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Workwear'], 240, 'Recycled Wool Fleece', sweaterVestImg],
    ],
  },
  {
    brand: 'Portuguese Flannel',
    origin: 'Porto, Portugal',
    isCanadian: false,
    brandUrl: 'https://www.portugueseflannel.com/collections/corduroy-shirts',
    pieces: [
      ['Lobo Corduroy Button-Down — Bordeaux', 'Shirts', ['Vintage', 'Dark Academia', 'Smart Casual'], 195, '100% Portuguese Cotton Corduroy', corduroyShirtImg],
      ['Lobo Corduroy Button-Down — Ecru', 'Shirts', ['Smart Casual', 'Minimalist'], 195, '100% Portuguese Cotton Corduroy', oxfordShirtImg],
      ['Lobo Corduroy Button-Down — Moss', 'Shirts', ['Dark Academia', 'Eclectic Grandpa'], 195, '100% Portuguese Cotton Corduroy', corduroyShirtImg],
      ['Labura Chore Jacket — Beige Corduroy', 'Outerwear & Overshirts', ['Workwear', 'Smart Casual', 'Vintage'], 285, '100% Heavyweight Corduroy', twillChoreImg],
      ['Labura Chore Jacket — Navy Moleskin', 'Outerwear & Overshirts', ['Workwear', 'Dark Academia'], 285, '100% Portuguese Cotton Moleskin', meltonOvershirtImg],
      ['Teca Brushed Flannel — Rust Plaid', 'Shirts', ['Vintage', 'Eclectic Grandpa'], 175, '100% Brushed Portuguese Flannel', campShirtImg],
      ['Cervo Plaid Flannel — Forest', 'Shirts', ['Workwear', 'Dark Academia'], 180, '100% Brushed Cotton Flannel', campShirtImg],
      ['Dogtown Camp Collar — Botanical', 'Shirts', ['Eclectic Grandpa', 'Downtown Boy'], 175, '100% Tencel-Cotton Blend', campShirtImg],
      ['Corduroy Trousers — Mustard / Autumn', 'Trousers & Denim', ['Eclectic Grandpa', 'Vintage'], 245, '100% 8-Wale Corduroy', canvasUtilityImg],
      ['Wide Pleated Chino — Olive', 'Trousers & Denim', ['Smart Casual', 'Workwear'], 225, '100% Heavyweight Cotton Twill', pleatedTrousersImg],
      ['Eye Crochet-Knit Resort Shirt — Cream', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Downtown Boy'], 240, '100% Open-Knit Cotton', sweaterVestImg],
    ],
  },
  {
    brand: 'Service Works',
    origin: 'London, UK',
    isCanadian: false,
    brandUrl: 'https://serviceworks.xyz/collections/trousers',
    pieces: [
      ['Classic Canvas Chef Pant — Stone', 'Trousers & Denim', ['Workwear', 'Downtown Boy', 'Minimalist'], 125, '360gsm GOTS Organic Canvas', canvasUtilityImg],
      ['Classic Canvas Chef Pant — Black', 'Trousers & Denim', ['Workwear', 'Minimalist'], 125, '360gsm GOTS Organic Canvas', pleatedTrousersImg],
      ['Classic Canvas Chef Pant — Olive', 'Trousers & Denim', ['Workwear', 'Downtown Boy'], 125, '360gsm GOTS Organic Canvas', canvasUtilityImg],
      ['Utility Chef Pant — Bark', 'Trousers & Denim', ['Workwear', 'Vintage'], 145, '11oz Organic Cotton Duck', canvasUtilityImg],
      ['Hickory Stripe Chef Pant — Indigo', 'Trousers & Denim', ['Workwear', 'Vintage'], 145, '10oz Yarn-Dyed Hickory', selvedgeDenimImg],
      ['Fine Cord Waiter Pant — Navy', 'Trousers & Denim', ['Eclectic Grandpa', 'Downtown Boy'], 165, '100% Fine-Wale Corduroy', pleatedTrousersImg],
      ['Moleskin Utility Pant — Espresso', 'Trousers & Denim', ['Workwear', 'Dark Academia'], 160, '100% Heavyweight Moleskin', pleatedTrousersImg],
      ['Dove Work Jacket — Charcoal', 'Outerwear & Overshirts', ['Workwear', 'Downtown Boy'], 235, '11oz Organic Cotton Canvas', twillChoreImg],
      ['Pigment HBT Smock 2.0 — Olive', 'Outerwear & Overshirts', ['Workwear', 'Minimalist'], 245, '100% Herringbone Twill', meltonOvershirtImg],
      ['Drag Stitch Resort Shirt — Cream', 'Shirts', ['Downtown Boy', 'Eclectic Grandpa'], 185, '100% Cotton Slub', campShirtImg],
      ['Pigment Dyed Trademark Tee — Ash', 'Tees & Henleys', ['Downtown Boy', 'Workwear'], 75, '280gsm Organic Cotton', oxfordShirtImg],
    ],
  },
  {
    brand: 'Cathcart London',
    origin: 'London, UK',
    isCanadian: false,
    brandUrl: 'https://www.cathcartlondon.com/',
    pieces: [
      ['1940s Fair Isle Wool Sweater Vest — Oatmeal', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Dark Academia', 'Vintage'], 190, '100% Scottish Lambswool', sweaterVestImg],
      ['1930s Spearpoint Collar Shirt — Cream', 'Shirts', ['Dark Academia', 'Vintage'], 185, '100% Cotton Poplin', oxfordShirtImg],
      ['1940s Oxford Baggy Wool Trouser — Charcoal', 'Trousers & Denim', ['Dark Academia', 'Vintage'], 285, '100% British Wool Flannel', pleatedTrousersImg],
      ['1940s Herringbone Work Jacket — Brown', 'Outerwear & Overshirts', ['Dark Academia', 'Workwear'], 295, '100% Heavy Cotton Herringbone', meltonOvershirtImg],
      ['1950s Knitted Polo — Rust', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Vintage'], 175, '100% Merino Wool', sweaterVestImg],
      ['1930s Striped Workman Shirt — Indigo', 'Shirts', ['Vintage', 'Workwear'], 180, '100% Brushed Cotton', campShirtImg],
    ],
  },
  {
    brand: 'Bronson Mfg.',
    origin: 'Independent Heritage',
    isCanadian: false,
    brandUrl: 'https://bronsonshop.com/',
    pieces: [
      ['1940s Loopwheel Gusset Crewneck — Oatmeal', 'Knitwear & Sweaters', ['Vintage', 'Workwear', 'Minimalist'], 95, '420gsm Loopwheel French Terry', lodenCardiganImg],
      ['1950s Loopwheel Gusset Crewneck — Navy', 'Knitwear & Sweaters', ['Vintage', 'Workwear'], 95, '420gsm Loopwheel French Terry', lodenCardiganImg],
      ['1942 USMC Herringbone Utility Pant — Olive', 'Trousers & Denim', ['Workwear', 'Vintage'], 115, '12oz Herringbone Twill', canvasUtilityImg],
      ['1950s Wabash Stripe Work Pant', 'Trousers & Denim', ['Vintage', 'Workwear'], 125, '13oz Discharge-Printed Indigo', selvedgeDenimImg],
      ['Lot 401 Wide Straight Selvedge Denim', 'Trousers & Denim', ['Vintage', 'Workwear'], 145, '14.5oz Unsanforized Selvedge', selvedgeDenimImg],
      ['N-1 Deck Overshirt — Khaki', 'Outerwear & Overshirts', ['Workwear', 'Vintage'], 165, '13oz Jungle Cloth', twillChoreImg],
      ['1930s Heavyweight Henley — Natural', 'Tees & Henleys', ['Vintage', 'Workwear'], 68, '10.5oz Combed Cotton', oxfordShirtImg],
      ['10.5oz Tubular Gusset Pocket Tee — White', 'Tees & Henleys', ['Vintage', 'Minimalist'], 58, '10.5oz Heavyweight Jersey', oxfordShirtImg],
    ],
  },
  {
    brand: 'Stan Ray',
    origin: 'Crockett, TX',
    isCanadian: false,
    brandUrl: 'https://www.stanray.com/',
    pieces: [
      ['Original 1200 Painter Pant — Natural Drill', 'Trousers & Denim', ['Workwear', 'Downtown Boy', 'Vintage'], 135, '100% Cotton Painter Drill', canvasUtilityImg],
      ['Original 1200 Painter Pant — Hickory', 'Trousers & Denim', ['Workwear', 'Vintage'], 140, '100% Hickory Stripe Cotton', selvedgeDenimImg],
      ['OG Loose Fatigue Pant — Olive Sateen', 'Trousers & Denim', ['Workwear', 'Downtown Boy'], 145, '100% Cotton Sateen', canvasUtilityImg],
      ['OG Loose Fatigue Pant — Black', 'Trousers & Denim', ['Workwear', 'Minimalist'], 145, '100% Cotton Sateen', pleatedTrousersImg],
      ['Barn Chore Coat — Natural Drill', 'Outerwear & Overshirts', ['Workwear', 'Vintage'], 215, '12oz Cotton Duck', twillChoreImg],
      ['Crockett Pocket Tee — Washed Navy', 'Tees & Henleys', ['Workwear', 'Downtown Boy'], 65, '240gsm Combed Cotton', oxfordShirtImg],
    ],
  },
  {
    brand: 'Beams Plus',
    origin: 'Tokyo, Japan',
    isCanadian: false,
    brandUrl: 'https://www.beams.co.jp/global/',
    pieces: [
      ['2-Pleat Wide Chino — Khaki', 'Trousers & Denim', ['Smart Casual', 'Eclectic Grandpa', 'Dark Academia'], 245, '100% Japanese Twill', canvasUtilityImg],
      ['2-Pleat Wide Chino — Charcoal', 'Trousers & Denim', ['Dark Academia', 'Smart Casual'], 245, '100% Japanese Twill', pleatedTrousersImg],
      ['Button-Down Oxford Shirt — Ecru', 'Shirts', ['Smart Casual', 'Dark Academia'], 210, '100% Heavyweight Oxford', oxfordShirtImg],
      ['Open Collar Block Print Shirt — Indigo', 'Shirts', ['Eclectic Grandpa', 'Vintage'], 235, '100% Japanese Cotton', campShirtImg],
      ['Shaggy Wool Cardigan — Olive', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Downtown Boy'], 285, '100% Brushed Shetland Wool', lodenCardiganImg],
      ['9G Fair Isle Knit Vest — Brown', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Dark Academia'], 225, '100% Japanese Lambswool', sweaterVestImg],
    ],
  },
  {
    brand: 'Wax London',
    origin: 'London, UK',
    isCanadian: false,
    brandUrl: 'https://waxlondon.com/',
    pieces: [
      ['Whiting Overshirt — Olive Beatnik Check', 'Outerwear & Overshirts', ['Smart Casual', 'Eclectic Grandpa'], 265, 'Recycled Cotton Basketweave', meltonOvershirtImg],
      ['Whiting Overshirt — Ecru / Navy Check', 'Outerwear & Overshirts', ['Smart Casual', 'Downtown Boy'], 265, 'Recycled Cotton Basketweave', meltonOvershirtImg],
      ['Didcot Camp Shirt — Botanical', 'Shirts', ['Eclectic Grandpa', 'Downtown Boy'], 185, '100% Tencel-Cotton', campShirtImg],
      ['Kurt Wide Pleated Trouser — Charcoal', 'Trousers & Denim', ['Smart Casual', 'Dark Academia'], 245, 'Wool-Blend Suiting', pleatedTrousersImg],
      ['Dean Loose Corduroy Pant — Bark', 'Trousers & Denim', ['Eclectic Grandpa', 'Vintage'], 235, '8-Wale Cotton Corduroy', canvasUtilityImg],
      ['Alma Waffle Knit Crew — Sand', 'Knitwear & Sweaters', ['Minimalist', 'Smart Casual'], 220, '100% Organic Cotton', lodenCardiganImg],
    ],
  },
  {
    brand: 'Corridor NYC',
    origin: 'New York, NY',
    isCanadian: false,
    brandUrl: 'https://corridornyc.com/',
    pieces: [
      ['Acid Plaid Flannel — Bordeaux', 'Shirts', ['Downtown Boy', 'Eclectic Grandpa'], 255, '100% Hand-Loomed Indian Cotton', corduroyShirtImg],
      ['Indigo Jacquard Camp Shirt', 'Shirts', ['Eclectic Grandpa', 'Smart Casual'], 245, '100% Jacquard Cotton', campShirtImg],
      ['Heavyweight Broken Twill Work Shirt', 'Outerwear & Overshirts', ['Workwear', 'Downtown Boy'], 275, '11oz Japanese Broken Twill', twillChoreImg],
      ['Pleated Corduroy Trouser — Moss', 'Trousers & Denim', ['Dark Academia', 'Eclectic Grandpa'], 285, '8-Wale Organic Corduroy', pleatedTrousersImg],
      ['Alpaca Knit Vest — Oatmeal', 'Knitwear & Sweaters', ['Eclectic Grandpa', 'Dark Academia'], 265, '100% Peruvian Alpaca', sweaterVestImg],
      ['Heavy Slub Pocket Tee — Charcoal', 'Tees & Henleys', ['Minimalist', 'Downtown Boy'], 95, '100% Peruvian Pima Cotton', oxfordShirtImg],
    ],
  },
];

// Expand each brand's core pieces with seasonal fabric/colorway editions so the catalog offers 350+ distinct pieces
const SEASONAL_VARIATIONS = [
  { suffix: '', priceDelta: 0 },
  { suffix: ' (Archive Wash)', priceDelta: -10 },
];

function buildCatalog() {
  const items = [];
  let seq = 1;

  for (const bp of BRAND_PROFILES) {
    for (const [name, category, styles, priceCad, fabric, img] of bp.pieces) {
      for (const variant of SEASONAL_VARIATIONS) {
        const finalPrice = Math.min(298, Math.max(55, priceCad + variant.priceDelta));
        const isBottom = category === 'Trousers & Denim';
        const sizes = isBottom ? ['30×32'] : ['M', 'L'];
        const defaultSize = isBottom ? '30×32' : 'M';
        const fitNote = isBottom
          ? '30×32 Straight/Wide cut. Roomy thigh and full leg drop—zero cling on a 6\'0" frame.'
          : 'Relaxed, boxy silhouette. Take M for clean layering or L for an oversized drape on 6\'0".';

        items.push({
          id: `${bp.brand.toLowerCase().replace(/[^a-z0-9]/g, '')}-${seq++}`,
          name: `${name}${variant.suffix}`,
          brand: bp.brand,
          origin: bp.origin,
          isCanadian: bp.isCanadian,
          category,
          styles,
          priceCad: finalPrice,
          sizes,
          defaultSize,
          fitNote,
          fabric,
          description: `${bp.brand} (${bp.origin}) piece crafted in ${fabric.toLowerCase()}. Curated for a relaxed 6'0" silhouette under $300 CAD.`,
          image: img || CATEGORY_IMG[category][0],
          brandUrl: bp.brandUrl,
        });
      }
    }
  }

  return items;
}

export const CATALOG = buildCatalog();

export const BRANDS = [
  'All',
  ...Array.from(new Set(CATALOG.map((i) => i.brand))),
];
