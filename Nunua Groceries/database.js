const transparentPixel = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=';

// A hand-curated list of realistic products
const curatedProducts = [
    // Snacks
    { id: 1, title: "Pringles Original", description: "165g", price: 8500, category: "snacks" },
    { id: 2, title: "Azam Malt & Choco Biscuits", description: "250g", price: 2000, category: "snacks" },
    { id: 3, title: "Doritos Sweet Chili", description: "150g", price: 7500, category: "snacks" },
    { id: 4, title: "Feast Chocolate Bar", description: "50g", price: 1000, category: "snacks" },
    { id: 5, title: "Party Mix Nuts", description: "200g", price: 6000, category: "snacks" },
    
    // Beverages
    { id: 10, title: "Kilimanjaro Drinking Water", description: "1.5L", price: 1000, category: "beverages" },
    { id: 11, title: "Coca-Cola Soda", description: "500ml", price: 1000, category: "beverages" },
    { id: 12, title: "Azam Mango Juice", description: "1L", price: 2500, category: "beverages" },
    { id: 13, title: "Africafe Instant Coffee", description: "50g", price: 5500, category: "beverages" },
    { id: 14, title: "Chai Bora Tea Bags", description: "50 bags", price: 3000, category: "beverages" },
    { id: 15, title: "Savanna Dry Cider", description: "330ml", price: 4000, category: "beverages" },

    // Pantry
    { id: 20, title: "Azam Wheat Flour", description: "2kg", price: 4500, category: "pantry" },
    { id: 21, title: "Mbeya Supreme Rice", description: "5kg", price: 18000, category: "pantry" },
    { id: 22, title: "Korie Pure Vegetable Oil", description: "3L", price: 14000, category: "pantry" },
    { id: 23, title: "Bwana Sukari Sugar", description: "1kg", price: 3000, category: "pantry" },
    { id: 24, title: "Tropical Heat Royco Mchuzi Mix", description: "200g", price: 2500, category: "pantry" },
    { id: 25, title: "Blue Band Margarine", description: "500g", price: 6500, category: "pantry" },
    { id: 26, title: "Unga wa Sembe (Pembe)", description: "1kg", price: 2000, category: "pantry" },
    { id: 27, title: "Heinz Tomato Ketchup", description: "300ml", price: 5000, category: "pantry" },
    { id: 28, title: "Kiboko Salt", description: "1kg", price: 1000, category: "pantry" },
    { id: 29, title: "Barilla Spaghetti", description: "500g", price: 4500, category: "pantry" },

    // Dairy
    { id: 40, title: "NIDO FortiGrow Milk Powder", description: "400g", price: 16000, category: "dairy" },
    { id: 41, title: "Brookside Fresh Milk", description: "500ml", price: 1500, category: "dairy" },
    { id: 42, title: "Happy Cow Cheese Slices", description: "10 slices", price: 7000, category: "dairy" },
    { id: 43, title: "ASAS Plain Yoghurt", description: "250ml", price: 1200, category: "dairy" },

    // Personal Care
    { id: 50, title: "Geisha Bar Soap", description: "225g", price: 2000, category: "personal-care" },
    { id: 51, title: "Colgate Triple Action Toothpaste", description: "120g", price: 3500, category: "personal-care" },
    { id: 52, title: "Nivea Men Body Lotion", description: "250ml", price: 12000, category: "personal-care" },
    { id: 53, title: "Protex Herbal Soap", description: "150g", price: 2500, category: "personal-care" },
    { id: 54, title: "Head & Shoulders Shampoo", description: "200ml", price: 9000, category: "personal-care" },

    // Home
    { id: 60, title: "Sunlight Scouring Powder", description: "500g", price: 1500, category: "home" },
    { id: 61, title: "Foma Laundry Soap Bar", description: "800g", price: 2500, category: "home" },
    { id: 62, title: "Omo Hand Washing Powder", description: "1kg", price: 5500, category: "home" },
    { id: 63, title: "Doom Multi-Insect Killer", description: "300ml", price: 6000, category: "home" },
    { id: 64, title: "Vileda Scouring Sponge", description: "3 pack", price: 4000, category: "home" },
    { id: 65, title: "Sil All-Purpose Cleaner", description: "500ml", price: 3000, category: "home" },
];

// Add more curated items... up to 60 total
const extraCuratedItems = [
    { id: 66, title: "Cadbury Dairy Milk", description: "80g", price: 4500, category: "snacks" },
    { id: 67, title: "Stoney Tangawizi", description: "500ml", price: 1000, category: "beverages" },
    { id: 68, title: "Nutella Spread", description: "350g", price: 15000, category: "pantry" },
    { id: 69, title: "Dawaat Basmati Rice", description: "1kg", price: 8000, category: "pantry" },
    { id: 70, title: "Tanga Fresh Gouda Cheese", description: "200g", price: 9000, category: "dairy" },
    { id: 71, title: "Listerine Mouthwash", description: "250ml", price: 11000, category: "personal-care" },
    { id: 72, title: "Harpic Toilet Cleaner", description: "500ml", price: 4500, category: "home" },
    { id: 73, title: "Weetabix Cereal", description: "24 biscuits", price: 12000, category: "pantry" },
    { id: 74, title: "Red Bull Energy Drink", description: "250ml", price: 5000, category: "beverages" },
    { id: 75, title: "Oreo Cookies", description: "152g", price: 4000, category: "snacks" },
    { id: 76, title: "Sunstar Olive Oil", description: "250ml", price: 9500, category: "pantry" },
    { id: 77, title: "Dettol Antiseptic Liquid", description: "125ml", price: 5000, category: "personal-care" },
    { id: 78, title: "Baygon Mosquito Coil", description: "10 pack", price: 2000, category: "home" },
    { id: 79, title: "KCC Gold Crown Butter", description: "250g", price: 8500, category: "dairy" },
    { id: 80, title: "Splash Flavoured Water", description: "500ml", price: 1000, category: "beverages" },
];

curatedProducts.push(...extraCuratedItems);


// This function generates additional products to reach a large number
const generateExtraProducts = (startId, count) => {
    const products = [];
    const categories = {
        "pantry": { 
            brands: ["Sunstar", "Barilla", "Knorr", "National"],
            bases: ["Pasta Sauce", "Olive Oil", "Stock Cubes", "Pickle"],
            sizes: ["250g", "500g", "750ml", "1kg"]
        },
        "home": {
            brands: ["Harpic", "Vim", "Kiwi", "Glade"],
            bases: ["Floor Cleaner", "Glass Spray", "Shoe Polish", "Air Freshener"],
            sizes: ["500ml", "750ml", "50g", "300ml"]
        },
        "snacks": {
            brands: ["Lays", "Kurkure", "Cadbury", "Nestle"],
            bases: ["Potato Chips", "Spicy Puffs", "Chocolate", "Wafers"],
            sizes: ["50g", "100g", "150g", "200g"]
        },
        "beverages": {
            brands: ["Pepsi", "Fanta", "Sprite", "Del Monte"],
            bases: ["Cola", "Orange Soda", "Lemon Soda", "Canned Juice"],
            sizes: ["330ml", "500ml", "1L", "1.25L"]
        },
        "personal-care": {
            brands: ["Lux", "Dove", "Palmolive", "Vaseline"],
            bases: ["Body Wash", "Shampoo", "Hand Soap", "Petroleum Jelly"],
            sizes: ["100ml", "250ml", "500ml", "75g"]
        }
    };
    
    const categoryKeys = Object.keys(categories);

    for (let i = 0; i < count; i++) {
        const category = categoryKeys[i % categoryKeys.length];
        const catData = categories[category];
        const brand = catData.brands[i % catData.brands.length];
        const base = catData.bases[i % catData.bases.length];
        const size = catData.sizes[i % catData.sizes.length];
        const stock = i % 20 === 0 ? 0 : Math.floor(Math.random() * 50) + 1;
        
        products.push({
            id: startId + i,
            title: `${brand} ${base}`,
            price: (2000 + (i * 17) % 8000),
            description: size,
            category: category,
            stock: stock,
            img: transparentPixel,
            reviews: []
        });
    }
    return products;
};

// Combine curated list with generated list
const allProducts = [
    ...curatedProducts.map(p => ({
        ...p,
        img: transparentPixel,
        stock: p.stock !== undefined ? p.stock : Math.floor(Math.random() * 50) + 1,
        reviews: p.reviews || []
    })),
    ...generateExtraProducts(100, 2940) 
];


const wholesaleProducts = [
    {
        id: 2001,
        title: "Mbeya Supreme Rice (Sack)",
        category: "pantry",
        stock: 50,
        img: transparentPixel,
        description: "Full 25kg sack of premium Mbeya rice, ideal for hotels and restaurants.",
        bulkOptions: [
            { description: `1 Sack (25kg)`, price: 85000 },
            { description: `5 Sacks (125kg)`, price: 420000 },
            { description: `10 Sacks (250kg)`, price: 825000 },
        ]
    },
    {
        id: 2002,
        title: "Kilimanjaro Water (Carton)",
        category: "beverages",
        stock: 50,
        img: transparentPixel,
        description: "Carton of 12 x 1.5L bottles of Kilimanjaro drinking water.",
        bulkOptions: [
            { description: `1 Carton`, price: 10000 },
            { description: `10 Cartons`, price: 98000 },
            { description: `20 Cartons`, price: 190000 },
        ]
    },
    {
        id: 2003,
        title: "Korie Cooking Oil (Carton)",
        category: "pantry",
        stock: 50,
        img: transparentPixel,
        description: "Carton of 6 x 3L jerricans of Korie vegetable oil.",
        bulkOptions: [
            { description: `1 Carton (6x3L)`, price: 82000 },
            { description: `5 Cartons`, price: 405000 },
        ]
    },
    {
        id: 2004,
        title: "Azam Wheat Flour (Bundle)",
        category: "pantry",
        stock: 30,
        img: transparentPixel,
        description: "A bundle of 6 x 2kg bags of Azam all-purpose flour.",
        bulkOptions: [
            { description: `1 Bundle (6x2kg)`, price: 26000 },
            { description: `5 Bundles`, price: 128000 },
        ]
    }
];

// The final variable to be used in app.js
const masterProductList = allProducts;