// VK Furniture E-commerce JavaScript
// Main application functionality

// Global variables
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let products = [];

// Product database
const productDatabase = [
    {
        id: 1,
        name: "Teak Wooden Bed",
        category: "bed",
        price: 38600,
        originalPrice: 50000,
        image: "./Images/B6.jpeg",
        description: "Premium quality teak wooden bed with elegant design",
        rating: 5,
        inStock: true,
        quantity: 10
    },
    {
        id: 2,
        name: "Cushion Chair",
        category: "chair",
        price: 3100,
        originalPrice: 4000,
        image: "./Images/ch4.jpeg",
        description: "Comfortable cushion chair perfect for any room",
        rating: 5,
        inStock: true,
        quantity: 15
    },
    {
        id: 3,
        name: "Premium Mattress",
        category: "mattress",
        price: 25000,
        originalPrice: 31000,
        image: "./Images/M13.jpeg",
        description: "High-quality mattress for comfortable sleep",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 4,
        name: "Office Chair",
        category: "office-chair",
        price: 5500,
        originalPrice: 7000,
        image: "./Images/oc10.jpeg",
        description: "Ergonomic office chair for productivity",
        rating: 5,
        inStock: true,
        quantity: 12
    },
    {
        id: 5,
        name: "Modern Sofa",
        category: "sofa",
        price: 11700,
        originalPrice: 13000,
        image: "./Images/S12.jpeg",
        description: "Stylish and comfortable modern sofa",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 6,
        name: "Computer Table",
        category: "table",
        price: 4800,
        originalPrice: 6200,
        image: "./Images/t4.jpeg",
        description: "Spacious computer table for work and study",
        rating: 5,
        inStock: true,
        quantity: 20
    },
    {
        id: 7,
        name: "TV Case",
        category: "tv-case",
        price: 18000,
        originalPrice: 22800,
        image: "./Images/TC5.jpeg",
        description: "Modern TV case with storage compartments",
        rating: 5,
        inStock: true,
        quantity: 7
    },
    {
        id: 8,
        name: "Tea Pie Table",
        category: "tea-pie",
        price: 2600,
        originalPrice: 3500,
        image: "./Images/tp5.jpeg",
        description: "Elegant tea pie table for your living room",
        rating: 5,
        inStock: true,
        quantity: 25
    },
    // Additional Beds
    {
        id: 9,
        name: "Modern Double Bed",
        category: "bed",
        price: 42000,
        originalPrice: 52000,
        image: "./Images/B1.jpeg",
        description: "Contemporary double bed with storage",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 10,
        name: "Classic Wooden Bed",
        category: "bed",
        price: 35000,
        originalPrice: 45000,
        image: "./Images/B2.jpeg",
        description: "Traditional wooden bed with carved details",
        rating: 5,
        inStock: true,
        quantity: 12
    },
    {
        id: 11,
        name: "Queen Size Bed",
        category: "bed",
        price: 48000,
        originalPrice: 58000,
        image: "./Images/B3.jpeg",
        description: "Spacious queen size bed with headboard",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 12,
        name: "Single Bed Frame",
        category: "bed",
        price: 22000,
        originalPrice: 28000,
        image: "./Images/B4.jpeg",
        description: "Compact single bed perfect for small rooms",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    // Additional Chairs
    {
        id: 13,
        name: "Wooden Dining Chair",
        category: "chair",
        price: 2800,
        originalPrice: 3500,
        image: "./Images/ch1.jpeg",
        description: "Elegant wooden dining chair with back support",
        rating: 4,
        inStock: true,
        quantity: 20
    },
    {
        id: 14,
        name: "Executive Chair",
        category: "chair",
        price: 4500,
        originalPrice: 5500,
        image: "./Images/ch2.jpeg",
        description: "Professional executive chair for office use",
        rating: 5,
        inStock: true,
        quantity: 10
    },
    {
        id: 15,
        name: "Recliner Chair",
        category: "chair",
        price: 8500,
        originalPrice: 10000,
        image: "./Images/ch3.jpeg",
        description: "Comfortable recliner chair for relaxation",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 16,
        name: "Study Chair",
        category: "chair",
        price: 2200,
        originalPrice: 2800,
        image: "./Images/ch5.jpeg",
        description: "Ergonomic study chair for students",
        rating: 4,
        inStock: true,
        quantity: 25
    },
    // Additional Mattresses
    {
        id: 17,
        name: "Memory Foam Mattress",
        category: "mattress",
        price: 32000,
        originalPrice: 38000,
        image: "./Images/M1.jpeg",
        description: "Memory foam mattress with temperature control",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 18,
        name: "Spring Mattress",
        category: "mattress",
        price: 18000,
        originalPrice: 22000,
        image: "./Images/M2.jpeg",
        description: "Traditional spring mattress with firm support",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 19,
        name: "Orthopedic Mattress",
        category: "mattress",
        price: 28000,
        originalPrice: 35000,
        image: "./Images/M3.jpeg",
        description: "Orthopedic mattress for back support",
        rating: 5,
        inStock: true,
        quantity: 10
    },
    {
        id: 20,
        name: "Luxury Mattress",
        category: "mattress",
        price: 45000,
        originalPrice: 55000,
        image: "./Images/M4.jpeg",
        description: "Premium luxury mattress with cooling gel",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    // Additional Sofas
    {
        id: 21,
        name: "3-Seater Sofa",
        category: "sofa",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/S1.jpeg",
        description: "Spacious 3-seater sofa with premium fabric",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 22,
        name: "L-Shaped Sofa",
        category: "sofa",
        price: 52000,
        originalPrice: 62000,
        image: "./Images/S2.jpeg",
        description: "Modern L-shaped sofa for corner placement",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    {
        id: 23,
        name: "Recliner Sofa",
        category: "sofa",
        price: 48000,
        originalPrice: 58000,
        image: "./Images/S3.jpeg",
        description: "Recliner sofa with adjustable positions",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 24,
        name: "Luxury Sofa Set",
        category: "sofa",
        price: 65000,
        originalPrice: 75000,
        image: "./Images/S4.jpeg",
        description: "Premium luxury sofa set with ottoman",
        rating: 5,
        inStock: true,
        quantity: 3
    },
    // Cupboards
    {
        id: 25,
        name: "4 Door Cupboard",
        category: "cupboard",
        price: 32000,
        originalPrice: 40000,
        image: "./Images/CB10.jpeg",
        description: "Spacious 4-door cupboard with modern design",
        rating: 5,
        inStock: true,
        quantity: 12
    },
    {
        id: 26,
        name: "2 Door Wardrobe",
        category: "cupboard",
        price: 18000,
        originalPrice: 23000,
        image: "./Images/CB1.jpeg",
        description: "Compact 2-door wardrobe for small spaces",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    {
        id: 27,
        name: "3 Door Cupboard",
        category: "cupboard",
        price: 25000,
        originalPrice: 32000,
        image: "./Images/CB2.jpeg",
        description: "Medium-sized 3-door cupboard with shelves",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 28,
        name: "Sliding Door Wardrobe",
        category: "cupboard",
        price: 38000,
        originalPrice: 45000,
        image: "./Images/CB3.jpeg",
        description: "Modern sliding door wardrobe with mirror",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    // Dining Tables
    {
        id: 29,
        name: "6-Seater Dining Table",
        category: "dining-table",
        price: 28000,
        originalPrice: 35000,
        image: "./Images/dt5.jpeg",
        description: "Beautiful 6-seater dining table for family meals",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 30,
        name: "4-Seater Dining Set",
        category: "dining-table",
        price: 22000,
        originalPrice: 28000,
        image: "./Images/dt1.jpeg",
        description: "Compact 4-seater dining set with chairs",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 31,
        name: "Round Dining Table",
        category: "dining-table",
        price: 25000,
        originalPrice: 32000,
        image: "./Images/dt2.jpeg",
        description: "Elegant round dining table for 4 people",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 32,
        name: "Extendable Dining Table",
        category: "dining-table",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/dt3.jpeg",
        description: "Extendable dining table for large gatherings",
        rating: 5,
        inStock: true,
        quantity: 5
    },
    // Tables
    {
        id: 33,
        name: "Study Table",
        category: "table",
        price: 6500,
        originalPrice: 8000,
        image: "./Images/t1.jpeg",
        description: "Spacious study table with drawers",
        rating: 4,
        inStock: true,
        quantity: 18
    },
    {
        id: 34,
        name: "Office Desk",
        category: "table",
        price: 8500,
        originalPrice: 10500,
        image: "./Images/t2.jpeg",
        description: "Professional office desk with storage",
        rating: 5,
        inStock: true,
        quantity: 12
    },
    {
        id: 35,
        name: "Writing Table",
        category: "table",
        price: 5200,
        originalPrice: 6800,
        image: "./Images/t3.jpeg",
        description: "Simple writing table for home use",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    {
        id: 36,
        name: "Gaming Table",
        category: "table",
        price: 9500,
        originalPrice: 12000,
        image: "./Images/t5.jpeg",
        description: "Gaming table with cable management",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    // Dressing Tables
    {
        id: 37,
        name: "Modern Dressing Table",
        category: "dressing-table",
        price: 15000,
        originalPrice: 18000,
        image: "./Images/dt1.jpeg",
        description: "Modern dressing table with mirror and drawers",
        rating: 5,
        inStock: true,
        quantity: 10
    },
    {
        id: 38,
        name: "Classic Dressing Table",
        category: "dressing-table",
        price: 12000,
        originalPrice: 15000,
        image: "./Images/dt2.jpeg",
        description: "Classic wooden dressing table with storage",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 39,
        name: "Compact Dressing Unit",
        category: "dressing-table",
        price: 8500,
        originalPrice: 11000,
        image: "./Images/dt3.jpeg",
        description: "Space-saving dressing unit for small rooms",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    // TV Cases
    {
        id: 40,
        name: "Modern TV Unit",
        category: "tv-case",
        price: 22000,
        originalPrice: 28000,
        image: "./Images/TC1.jpeg",
        description: "Modern TV unit with storage compartments",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 41,
        name: "Wall Mount TV Stand",
        category: "tv-case",
        price: 15000,
        originalPrice: 19000,
        image: "./Images/TC2.jpeg",
        description: "Wall mountable TV stand with shelves",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 42,
        name: "Corner TV Unit",
        category: "tv-case",
        price: 18500,
        originalPrice: 23000,
        image: "./Images/TC3.jpeg",
        description: "Space-saving corner TV unit",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    // Tea Pie Tables
    {
        id: 43,
        name: "Round Tea Table",
        category: "tea-pie",
        price: 3200,
        originalPrice: 4000,
        image: "./Images/tp1.jpeg",
        description: "Round tea table for living room",
        rating: 4,
        inStock: true,
        quantity: 20
    },
    {
        id: 44,
        name: "Glass Top Tea Table",
        category: "tea-pie",
        price: 4500,
        originalPrice: 5500,
        image: "./Images/tp2.jpeg",
        description: "Elegant glass top tea table",
        rating: 5,
        inStock: true,
        quantity: 15
    },
    {
        id: 45,
        name: "Wooden Tea Table",
        category: "tea-pie",
        price: 2800,
        originalPrice: 3500,
        image: "./Images/tp3.jpeg",
        description: "Traditional wooden tea table",
        rating: 4,
        inStock: true,
        quantity: 25
    },
    // Additional Office Chairs
    {
        id: 46,
        name: "Ergonomic Office Chair",
        category: "office-chair",
        price: 6500,
        originalPrice: 8000,
        image: "./Images/oc1.jpeg",
        description: "Ergonomic office chair with lumbar support",
        rating: 5,
        inStock: true,
        quantity: 15
    },
    {
        id: 47,
        name: "Executive Office Chair",
        category: "office-chair",
        price: 8500,
        originalPrice: 10500,
        image: "./Images/oc2.jpeg",
        description: "Premium executive office chair",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 48,
        name: "Mesh Office Chair",
        category: "office-chair",
        price: 4500,
        originalPrice: 6000,
        image: "./Images/oc3.jpeg",
        description: "Breathable mesh office chair",
        rating: 4,
        inStock: true,
        quantity: 20
    },
    // Additional Beds (B5-B12)
    {
        id: 49,
        name: "Platform Bed",
        category: "bed",
        price: 32000,
        originalPrice: 40000,
        image: "./Images/B5.jpeg",
        description: "Modern platform bed with minimalist design",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 50,
        name: "Storage Bed",
        category: "bed",
        price: 45000,
        originalPrice: 55000,
        image: "./Images/B7.jpeg",
        description: "Bed with built-in storage compartments",
        rating: 5,
        inStock: true,
        quantity: 7
    },
    {
        id: 51,
        name: "Upholstered Bed",
        category: "bed",
        price: 52000,
        originalPrice: 62000,
        image: "./Images/B8.jpeg",
        description: "Luxurious upholstered bed with fabric headboard",
        rating: 5,
        inStock: true,
        quantity: 5
    },
    {
        id: 52,
        name: "Wooden Panel Bed",
        category: "bed",
        price: 38000,
        originalPrice: 48000,
        image: "./Images/B9.jpeg",
        description: "Traditional wooden panel bed with classic design",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 53,
        name: "Designer Bed",
        category: "bed",
        price: 65000,
        originalPrice: 75000,
        image: "./Images/B10.jpeg",
        description: "Premium designer bed with unique styling",
        rating: 5,
        inStock: true,
        quantity: 3
    },
    {
        id: 54,
        name: "Contemporary Bed",
        category: "bed",
        price: 42000,
        originalPrice: 52000,
        image: "./Images/B11.jpeg",
        description: "Contemporary bed with sleek lines",
        rating: 4,
        inStock: true,
        quantity: 6
    },
    {
        id: 55,
        name: "Luxury King Bed",
        category: "bed",
        price: 75000,
        originalPrice: 85000,
        image: "./Images/B12.jpeg",
        description: "King size luxury bed with premium finish",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    // Additional Chairs (ch6-ch10)
    {
        id: 56,
        name: "Accent Chair",
        category: "chair",
        price: 5500,
        originalPrice: 7000,
        image: "./Images/ch6.jpeg",
        description: "Stylish accent chair for living room",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 57,
        name: "Lounge Chair",
        category: "chair",
        price: 7500,
        originalPrice: 9500,
        image: "./Images/ch7.jpeg",
        description: "Comfortable lounge chair for relaxation",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 58,
        name: "Armchair",
        category: "chair",
        price: 6200,
        originalPrice: 8000,
        image: "./Images/ch8.jpeg",
        description: "Classic armchair with padded comfort",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 59,
        name: "Swivel Chair",
        category: "chair",
        price: 4800,
        originalPrice: 6200,
        image: "./Images/ch9.jpeg",
        description: "360-degree swivel chair for versatility",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    {
        id: 60,
        name: "Vintage Chair",
        category: "chair",
        price: 8500,
        originalPrice: 10500,
        image: "./Images/ch10.jpeg",
        description: "Vintage-style chair with retro appeal",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    // Additional Mattresses (M5-M15)
    {
        id: 61,
        name: "Pocket Spring Mattress",
        category: "mattress",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/M5.jpeg",
        description: "Individual pocket spring mattress for motion isolation",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 62,
        name: "Latex Mattress",
        category: "mattress",
        price: 42000,
        originalPrice: 50000,
        image: "./Images/M6.jpeg",
        description: "Natural latex mattress with hypoallergenic properties",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 63,
        name: "Hybrid Mattress",
        category: "mattress",
        price: 38000,
        originalPrice: 45000,
        image: "./Images/M7.jpeg",
        description: "Hybrid mattress combining springs and foam",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 64,
        name: "Cooling Gel Mattress",
        category: "mattress",
        price: 48000,
        originalPrice: 58000,
        image: "./Images/M8.jpeg",
        description: "Cooling gel-infused memory foam mattress",
        rating: 5,
        inStock: true,
        quantity: 5
    },
    {
        id: 65,
        name: "Firm Support Mattress",
        category: "mattress",
        price: 22000,
        originalPrice: 28000,
        image: "./Images/M9.jpeg",
        description: "Extra firm mattress for back support",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 66,
        name: "Plush Mattress",
        category: "mattress",
        price: 32000,
        originalPrice: 40000,
        image: "./Images/M10.jpeg",
        description: "Soft plush mattress for comfort lovers",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 67,
        name: "Euro Top Mattress",
        category: "mattress",
        price: 40000,
        originalPrice: 48000,
        image: "./Images/M11.jpg",
        description: "Euro top mattress with extra cushioning",
        rating: 5,
        inStock: true,
        quantity: 7
    },
    {
        id: 68,
        name: "Bamboo Mattress",
        category: "mattress",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/M12.jpeg",
        description: "Eco-friendly bamboo fiber mattress",
        rating: 4,
        inStock: true,
        quantity: 9
    },
    {
        id: 69,
        name: "Pillow Top Mattress",
        category: "mattress",
        price: 45000,
        originalPrice: 55000,
        image: "./Images/M14.jpeg",
        description: "Luxurious pillow top mattress for ultimate comfort",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 70,
        name: "Therapeutic Mattress",
        category: "mattress",
        price: 52000,
        originalPrice: 62000,
        image: "./Images/M15.jpeg",
        description: "Therapeutic mattress for health and wellness",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    // Additional Sofas (S6-S14)
    {
        id: 71,
        name: "Sectional Sofa",
        category: "sofa",
        price: 58000,
        originalPrice: 68000,
        image: "./Images/S6.jpeg",
        description: "Large sectional sofa for spacious living rooms",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    {
        id: 72,
        name: "Loveseat Sofa",
        category: "sofa",
        price: 28000,
        originalPrice: 35000,
        image: "./Images/S7.jpeg",
        description: "Compact 2-seater loveseat sofa",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 73,
        name: "Chesterfield Sofa",
        category: "sofa",
        price: 72000,
        originalPrice: 85000,
        image: "./Images/S8.jpeg",
        description: "Classic Chesterfield sofa with button tufting",
        rating: 5,
        inStock: true,
        quantity: 3
    },
    {
        id: 74,
        name: "Sleeper Sofa",
        category: "sofa",
        price: 42000,
        originalPrice: 52000,
        image: "./Images/S9.jpeg",
        description: "Convertible sleeper sofa with pull-out bed",
        rating: 4,
        inStock: true,
        quantity: 6
    },
    {
        id: 75,
        name: "Modular Sofa",
        category: "sofa",
        price: 55000,
        originalPrice: 65000,
        image: "./Images/S10.jpeg",
        description: "Modular sofa system with customizable configuration",
        rating: 5,
        inStock: true,
        quantity: 5
    },
    // Additional Sofas (S11-S14)
    {
        id: 76,
        name: "Fabric Sofa",
        category: "sofa",
        price: 38000,
        originalPrice: 45000,
        image: "./Images/S11.jpeg",
        description: "Premium fabric sofa with soft cushioning",
        rating: 4,
        inStock: true,
        quantity: 7
    },
    {
        id: 77,
        name: "Leather Sofa",
        category: "sofa",
        price: 85000,
        originalPrice: 95000,
        image: "./Images/S13.jpeg",
        description: "Genuine leather sofa with premium finish",
        rating: 5,
        inStock: true,
        quantity: 2
    },
    {
        id: 78,
        name: "Corner Sofa",
        category: "sofa",
        price: 62000,
        originalPrice: 72000,
        image: "./Images/S14.jpeg",
        description: "Space-saving corner sofa for modern homes",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    // Additional Cupboards (CB4-CB12)
    {
        id: 79,
        name: "Walk-in Wardrobe",
        category: "cupboard",
        price: 85000,
        originalPrice: 100000,
        image: "./Images/CB4.jpeg",
        description: "Spacious walk-in wardrobe with multiple compartments",
        rating: 5,
        inStock: true,
        quantity: 2
    },
    {
        id: 80,
        name: "Mirrored Wardrobe",
        category: "cupboard",
        price: 42000,
        originalPrice: 52000,
        image: "./Images/CB5.jpeg",
        description: "Wardrobe with full-length mirror doors",
        rating: 4,
        inStock: true,
        quantity: 6
    },
    {
        id: 81,
        name: "Corner Wardrobe",
        category: "cupboard",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/CB6.jpeg",
        description: "Space-efficient corner wardrobe design",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 82,
        name: "Modular Wardrobe",
        category: "cupboard",
        price: 55000,
        originalPrice: 65000,
        image: "./Images/CB7.jpeg",
        description: "Customizable modular wardrobe system",
        rating: 5,
        inStock: true,
        quantity: 5
    },
    {
        id: 83,
        name: "Vintage Cupboard",
        category: "cupboard",
        price: 48000,
        originalPrice: 58000,
        image: "./Images/CB8.jpeg",
        description: "Vintage-style cupboard with classic appeal",
        rating: 4,
        inStock: true,
        quantity: 4
    },
    {
        id: 84,
        name: "Modern Wardrobe",
        category: "cupboard",
        price: 38000,
        originalPrice: 45000,
        image: "./Images/CB9.jpeg",
        description: "Sleek modern wardrobe with contemporary design",
        rating: 4,
        inStock: true,
        quantity: 7
    },
    {
        id: 85,
        name: "Luxury Wardrobe",
        category: "cupboard",
        price: 75000,
        originalPrice: 85000,
        image: "./Images/CB11.jpeg",
        description: "Premium luxury wardrobe with high-end finishes",
        rating: 5,
        inStock: true,
        quantity: 3
    },
    {
        id: 86,
        name: "Compact Wardrobe",
        category: "cupboard",
        price: 22000,
        originalPrice: 28000,
        image: "./Images/CB12.jpeg",
        description: "Compact wardrobe perfect for small spaces",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    // Additional Tables (t6 and more)
    {
        id: 87,
        name: "Executive Desk",
        category: "table",
        price: 12000,
        originalPrice: 15000,
        image: "./Images/t6.jpeg",
        description: "Large executive desk with premium wood finish",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    // Additional Dining Tables (dt4, dt6-dt15)
    {
        id: 88,
        name: "Glass Dining Table",
        category: "dining-table",
        price: 32000,
        originalPrice: 40000,
        image: "./Images/dt4.jpeg",
        description: "Modern glass top dining table with metal base",
        rating: 4,
        inStock: true,
        quantity: 6
    },
    {
        id: 89,
        name: "Marble Dining Table",
        category: "dining-table",
        price: 55000,
        originalPrice: 65000,
        image: "./Images/dt6.jpeg",
        description: "Elegant marble top dining table for luxury dining",
        rating: 5,
        inStock: true,
        quantity: 3
    },
    {
        id: 90,
        name: "Rustic Dining Table",
        category: "dining-table",
        price: 38000,
        originalPrice: 45000,
        image: "./Images/dt7.jpeg",
        description: "Rustic wooden dining table with natural finish",
        rating: 4,
        inStock: true,
        quantity: 5
    },
    {
        id: 91,
        name: "Oval Dining Table",
        category: "dining-table",
        price: 42000,
        originalPrice: 50000,
        image: "./Images/dt8.jpeg",
        description: "Spacious oval dining table for family gatherings",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    {
        id: 92,
        name: "Farmhouse Dining Table",
        category: "dining-table",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/dt9.jpeg",
        description: "Farmhouse style dining table with vintage charm",
        rating: 4,
        inStock: true,
        quantity: 6
    },
    {
        id: 93,
        name: "Counter Height Table",
        category: "dining-table",
        price: 28000,
        originalPrice: 35000,
        image: "./Images/dt10.jpeg",
        description: "Counter height dining table for casual dining",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    // Additional Dressing Tables (dt11-dt15)
    {
        id: 94,
        name: "Hollywood Dressing Table",
        category: "dressing-table",
        price: 22000,
        originalPrice: 28000,
        image: "./Images/dt11.jpeg",
        description: "Hollywood style dressing table with LED lights",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 95,
        name: "Vintage Dressing Table",
        category: "dressing-table",
        price: 18000,
        originalPrice: 23000,
        image: "./Images/dt12.jpeg",
        description: "Vintage dressing table with antique finish",
        rating: 4,
        inStock: true,
        quantity: 8
    },
    {
        id: 96,
        name: "Minimalist Dressing Table",
        category: "dressing-table",
        price: 16000,
        originalPrice: 20000,
        image: "./Images/dt13.jpeg",
        description: "Minimalist dressing table with clean lines",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 97,
        name: "Corner Dressing Table",
        category: "dressing-table",
        price: 14000,
        originalPrice: 18000,
        image: "./Images/dt14.jpeg",
        description: "Space-saving corner dressing table",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 98,
        name: "Luxury Dressing Table",
        category: "dressing-table",
        price: 35000,
        originalPrice: 42000,
        image: "./Images/dt15.jpeg",
        description: "Luxury dressing table with premium materials",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    // Additional TV Cases (TC4, TC6-TC10)
    {
        id: 99,
        name: "Floating TV Unit",
        category: "tv-case",
        price: 25000,
        originalPrice: 32000,
        image: "./Images/TC4.jpeg",
        description: "Wall-mounted floating TV unit with storage",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 100,
        name: "Entertainment Center",
        category: "tv-case",
        price: 45000,
        originalPrice: 55000,
        image: "./Images/TC6.jpeg",
        description: "Complete entertainment center with multiple shelves",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    {
        id: 101,
        name: "Rustic TV Stand",
        category: "tv-case",
        price: 28000,
        originalPrice: 35000,
        image: "./Images/TC7.jpeg",
        description: "Rustic wooden TV stand with barn door design",
        rating: 4,
        inStock: true,
        quantity: 6
    },
    {
        id: 102,
        name: "Glass TV Stand",
        category: "tv-case",
        price: 20000,
        originalPrice: 25000,
        image: "./Images/TC8.jpeg",
        description: "Modern glass TV stand with metal frame",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 103,
        name: "Industrial TV Unit",
        category: "tv-case",
        price: 32000,
        originalPrice: 40000,
        image: "./Images/TC9.jpeg",
        description: "Industrial style TV unit with metal accents",
        rating: 4,
        inStock: true,
        quantity: 7
    },
    {
        id: 104,
        name: "Compact TV Stand",
        category: "tv-case",
        price: 15000,
        originalPrice: 19000,
        image: "./Images/TC10.jpeg",
        description: "Compact TV stand for small spaces",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    // Additional Tea Pie Tables (tp4, tp6-tp12)
    {
        id: 105,
        name: "Marble Tea Table",
        category: "tea-pie",
        price: 6500,
        originalPrice: 8000,
        image: "./Images/tp4.jpeg",
        description: "Elegant marble top tea table with gold legs",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 106,
        name: "Nesting Tea Tables",
        category: "tea-pie",
        price: 5200,
        originalPrice: 6500,
        image: "./Images/tp6.jpeg",
        description: "Set of nesting tea tables for versatile use",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 107,
        name: "Industrial Tea Table",
        category: "tea-pie",
        price: 4800,
        originalPrice: 6000,
        image: "./Images/tp7.jpeg",
        description: "Industrial style tea table with metal frame",
        rating: 4,
        inStock: true,
        quantity: 10
    },
    {
        id: 108,
        name: "Vintage Tea Table",
        category: "tea-pie",
        price: 3800,
        originalPrice: 4800,
        image: "./Images/tp8.jpeg",
        description: "Vintage tea table with distressed finish",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    {
        id: 109,
        name: "Modern Tea Table",
        category: "tea-pie",
        price: 4200,
        originalPrice: 5200,
        image: "./Images/tp9.jpeg",
        description: "Modern tea table with sleek design",
        rating: 4,
        inStock: true,
        quantity: 18
    },
    {
        id: 110,
        name: "Luxury Tea Table",
        category: "tea-pie",
        price: 7500,
        originalPrice: 9000,
        image: "./Images/tp10.jpeg",
        description: "Luxury tea table with premium wood and brass",
        rating: 5,
        inStock: true,
        quantity: 6
    },
    {
        id: 111,
        name: "Oval Tea Table",
        category: "tea-pie",
        price: 3500,
        originalPrice: 4500,
        image: "./Images/tp11.jpeg",
        description: "Compact oval tea table for small spaces",
        rating: 4,
        inStock: true,
        quantity: 20
    },
    {
        id: 112,
        name: "Designer Tea Table",
        category: "tea-pie",
        price: 8500,
        originalPrice: 10500,
        image: "./Images/tp12.jpeg",
        description: "Designer tea table with unique artistic design",
        rating: 5,
        inStock: true,
        quantity: 4
    },
    // Additional Office Chairs (oc4-oc16)
    {
        id: 113,
        name: "High-Back Office Chair",
        category: "office-chair",
        price: 7500,
        originalPrice: 9500,
        image: "./Images/oc4.jpeg",
        description: "High-back office chair with headrest support",
        rating: 5,
        inStock: true,
        quantity: 10
    },
    {
        id: 114,
        name: "Gaming Office Chair",
        category: "office-chair",
        price: 9500,
        originalPrice: 12000,
        image: "./Images/oc5.jpeg",
        description: "Gaming-style office chair with RGB lighting",
        rating: 5,
        inStock: true,
        quantity: 8
    },
    {
        id: 115,
        name: "Leather Executive Chair",
        category: "office-chair",
        price: 12000,
        originalPrice: 15000,
        image: "./Images/oc6.jpeg",
        description: "Premium leather executive chair with massage",
        rating: 5,
        inStock: true,
        quantity: 5
    },
    {
        id: 116,
        name: "Adjustable Office Chair",
        category: "office-chair",
        price: 5800,
        originalPrice: 7500,
        image: "./Images/oc7.jpeg",
        description: "Fully adjustable office chair with lumbar support",
        rating: 4,
        inStock: true,
        quantity: 15
    },
    {
        id: 117,
        name: "Swivel Office Chair",
        category: "office-chair",
        price: 4200,
        originalPrice: 5500,
        image: "./Images/oc8.jpeg",
        description: "Basic swivel office chair for everyday use",
        rating: 4,
        inStock: true,
        quantity: 20
    },
    {
        id: 118,
        name: "Conference Chair",
        category: "office-chair",
        price: 6500,
        originalPrice: 8000,
        image: "./Images/oc9.jpeg",
        description: "Professional conference room chair",
        rating: 4,
        inStock: true,
        quantity: 12
    },
    {
        id: 119,
        name: "Task Office Chair",
        category: "office-chair",
        price: 3800,
        originalPrice: 4800,
        image: "./Images/oc11.jpeg",
        description: "Compact task chair for small workspaces",
        rating: 4,
        inStock: true,
        quantity: 25
    },
    {
        id: 120,
        name: "Designer Office Chair",
        category: "office-chair",
        price: 15000,
        originalPrice: 18000,
        image: "./Images/oc12.jpeg",
        description: "Designer office chair with premium materials",
        rating: 5,
        inStock: true,
        quantity: 4
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    products = productDatabase;
    updateCartCount();

    // Initialize user from localStorage
    window.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    currentUser = window.currentUser;

    console.log('🔧 User initialization:', window.currentUser ? `User logged in: ${window.currentUser.username}` : 'No user logged in');

    updateUserInterface();
    initializeEventListeners();
});

// Event listeners
function initializeEventListeners() {
    // Cart icon click
    const cartIcon = document.querySelector('.fa-cart-shopping');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            window.location.href = 'cart.html';
        });
    }

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.fa-cart-shopping');
    addToCartButtons.forEach(button => {
        if (button.closest('.card-body')) {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const card = this.closest('.card');
                addToCartFromCard(card);
            });
        }
    });

    // Shop now buttons
    const shopNowButtons = document.querySelectorAll('#shopnow, button:contains("Order Now"), button:contains("SHOP NOW")');
    shopNowButtons.forEach(button => {
        button.addEventListener('click', function() {
            window.location.href = 'product.html';
        });
    });

    // Enhanced Search functionality with debugging
    console.log('🔍 Setting up search functionality...');

    const searchForm = document.querySelector('#search-form');
    const searchInput = document.querySelector('#search-input');
    const searchBtn = document.querySelector('#search-btn');

    console.log('🔍 Search elements found:', {
        form: !!searchForm,
        input: !!searchInput,
        button: !!searchBtn
    });

    if (searchForm && searchInput) {
        console.log('✅ Search form found, adding event listeners...');

        // Handle form submission
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('🔍 Search form submitted!');
            const searchTerm = searchInput.value.trim();
            console.log('🔍 Search term:', searchTerm);
            if (searchTerm) {
                searchProducts(searchTerm);
            } else {
                showSearchError('Please enter a search term');
            }
        });

        // Handle button click specifically
        if (searchBtn) {
            searchBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('🔍 Search button clicked!');
                const searchTerm = searchInput.value.trim();
                console.log('🔍 Search term:', searchTerm);
                if (searchTerm) {
                    searchProducts(searchTerm);
                } else {
                    showSearchError('Please enter a search term');
                }
            });
        }

        // Handle Enter key press
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                console.log('🔍 Enter key pressed in search!');
                const searchTerm = this.value.trim();
                console.log('🔍 Search term:', searchTerm);
                if (searchTerm) {
                    searchProducts(searchTerm);
                } else {
                    showSearchError('Please enter a search term');
                }
            }
        });

        // Add search suggestions on input
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.trim();
            if (searchTerm.length >= 2) {
                showSearchSuggestions(searchTerm);
            } else {
                hideSearchSuggestions();
            }
        });

        // Clear search suggestions when clicking outside
        document.addEventListener('click', function(e) {
            if (!searchForm.contains(e.target)) {
                hideSearchSuggestions();
            }
        });

        console.log('✅ Search event listeners added successfully!');
    } else {
        console.error('❌ Search form or input not found!');
    }

    // Fix dropdown functionality
    setupDropdownFunctionality();

    // Login/Signup forms
    const loginForm = document.querySelector('#side2');
    if (loginForm) {
        const loginButton = loginForm.querySelector('button');
        if (loginButton) {
            loginButton.addEventListener('click', function(e) {
                e.preventDefault();
                handleLogin();
            });
        }
    }

    // User icon click - Enhanced with multiple selectors
    const userIcons = document.querySelectorAll('.fa-user, .user-icon, [data-user-icon]');
    console.log('🔍 Found user icons:', userIcons.length);

    userIcons.forEach((userIcon, index) => {
        console.log(`🔧 Setting up user icon ${index + 1}`);

        userIcon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            console.log('👤 User icon clicked');

            // Check for current user in both places
            const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser')) || null;

            console.log('👤 Current user status:', currentUser ? 'Logged in' : 'Not logged in');
            console.log('👤 User details:', currentUser);

            if (currentUser) {
                console.log('🏠 Redirecting to dashboard...');
                window.location.href = 'dashboard.html';
            } else {
                console.log('🔐 Redirecting to login...');
                window.location.href = 'login.html';
            }
        });

        // Add visual feedback
        userIcon.style.cursor = 'pointer';
        userIcon.title = 'Click to access your profile';

        // Add data attribute for identification
        userIcon.setAttribute('data-user-icon', 'true');
    });

    // Also add click handler to parent elements that might contain user icon
    const navItems = document.querySelectorAll('nav a, .navbar a, .nav-link');
    navItems.forEach(navItem => {
        const userIcon = navItem.querySelector('.fa-user');
        if (userIcon && !userIcon.hasAttribute('data-user-icon')) {
            console.log('🔧 Setting up user icon in nav item');

            navItem.addEventListener('click', function(e) {
                e.preventDefault();

                console.log('👤 Nav user icon clicked');

                const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser')) || null;

                if (currentUser) {
                    console.log('🏠 Redirecting to dashboard...');
                    window.location.href = 'dashboard.html';
                } else {
                    console.log('🔐 Redirecting to login...');
                    window.location.href = 'login.html';
                }
            });

            userIcon.setAttribute('data-user-icon', 'true');
        }
    });

    // Login button event listener (backup for onclick)
    const loginButton = document.querySelector('#login button, button[onclick*="handleLogin"]');
    if (loginButton && !loginButton.hasAttribute('data-listener-added')) {
        loginButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔐 Login button clicked (event listener)');
            handleLogin();
        });
        loginButton.setAttribute('data-listener-added', 'true');
        console.log('✅ Login button event listener added');
    }

    // Login form submission handler
    const loginFormElement = document.querySelector('#login-form, form');
    if (loginFormElement && !loginFormElement.hasAttribute('data-listener-added')) {
        loginFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log('📋 Login form submitted');
            handleLogin();
        });
        loginFormElement.setAttribute('data-listener-added', 'true');
        console.log('✅ Login form submission handler added');
    }
}

// Cart functionality
function addToCartFromCard(card) {
    const productName = card.querySelector('h3').textContent;
    const priceText = card.querySelector('h5').textContent;
    const price = parseInt(priceText.replace(/[^\d]/g, ''));
    const image = card.querySelector('img').src;
    
    // Find product in database
    const product = products.find(p => p.name.includes(productName.split(' ')[0]));
    
    if (product) {
        addToCart(product);
    } else {
        // Fallback for products not in database
        const fallbackProduct = {
            id: Date.now(),
            name: productName,
            price: price,
            image: image,
            quantity: 1
        };
        addToCart(fallbackProduct);
    }
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    console.log('✅ Product added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = quantity;
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
        }
    }
    updateCartCount();
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartIcon = document.querySelector('.fa-cart-shopping');
    
    // Remove existing badge
    const existingBadge = document.querySelector('.cart-badge');
    if (existingBadge) {
        existingBadge.remove();
    }
    
    // Add new badge if cart has items
    if (cartCount > 0 && cartIcon) {
        const badge = document.createElement('span');
        badge.className = 'cart-badge';
        badge.textContent = cartCount;
        badge.style.cssText = `
            position: absolute;
            top: -8px;
            right: -8px;
            background: #ff4444;
            color: white;
            border-radius: 50%;
            width: 20px;
            height: 20px;
            font-size: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
        `;
        
        // Make cart icon container relative
        cartIcon.style.position = 'relative';
        cartIcon.appendChild(badge);
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// User authentication with protection
async function handleLogin() {
    const usernameInput = document.querySelector('input[placeholder="User Name"]');
    const passwordInput = document.querySelector('input[placeholder="Password"]');

    if (!usernameInput || !passwordInput) {
        console.error('❌ Login form not found');
        return;
    }

    const usernameOrEmail = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (usernameOrEmail && password) {
        // Use protected login system
        if (window.LoginProtection && window.LoginProtection.protectedLogin) {
            console.log('🔐 Using protected login system...');

            const loginResult = await window.LoginProtection.protectedLogin(usernameOrEmail, password);

            if (loginResult.success) {
                console.log('✅ Protected login successful!');
                currentUser = loginResult.user;
                window.currentUser = loginResult.user;
                updateUserInterface();

                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            } else {
                console.error('❌ Protected login failed:', loginResult.message);
                // Error message already shown by protection system
            }
        } else {
            // Fallback to basic login if protection system not available
            console.warn('⚠️ Protection system not available, using basic login');

            const user = {
                id: Date.now(),
                username: usernameOrEmail,
                email: usernameOrEmail.includes('@') ? usernameOrEmail : usernameOrEmail + '@gmail.com',
                loginTime: new Date().toISOString()
            };

            currentUser = user;
            window.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            console.log('✅ Basic login successful!');
            updateUserInterface();

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    } else {
        console.error('❌ Please enter username/email and password');
        if (window.LoginProtection && window.LoginProtection.showLoginError) {
            window.LoginProtection.showLoginError('Please enter username/email and password');
        }
    }
}

async function handleSignup() {
    const usernameInput = document.querySelector('input[placeholder="User Name"]');
    const emailInput = document.querySelector('input[placeholder="Email"]');
    const passwordInput = document.querySelector('input[placeholder="Password"]');

    if (!usernameInput || !emailInput || !passwordInput) {
        console.error('❌ Signup form not found');
        return;
    }

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        console.error('❌ Please enter a valid email address');
        return;
    }

    if (username && email && password) {
        const user = {
            id: Date.now(),
            username: username,
            email: email,
            signupTime: new Date().toISOString()
        };

        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        console.log('✅ Account created successfully!');

        // Send welcome email with comprehensive error handling
        try {
            console.log('📧 Attempting to send welcome email for user:', user);

            let emailSent = false;

            // Try direct email system first
            if (window.DirectEmailSystem && window.DirectEmailSystem.sendDirectWelcomeEmail) {
                console.log('📧 Using DirectEmailSystem');
                const result = await window.DirectEmailSystem.sendDirectWelcomeEmail(user);
                console.log('📧 Direct email result:', result);
                emailSent = result.success && result.emailSent;
            }
            // Fallback to working email system
            else if (window.WorkingEmailSystem && window.WorkingEmailSystem.sendRealWelcomeEmail) {
                console.log('📧 Using WorkingEmailSystem');
                const result = await window.WorkingEmailSystem.sendRealWelcomeEmail(user);
                console.log('📧 Working email result:', result);
                emailSent = result.success && result.emailSent;
            }
            // Final fallback to original email service
            else if (window.EmailService && window.EmailService.sendWelcomeEmail) {
                console.log('📧 Using EmailService');
                const result = await window.EmailService.sendWelcomeEmail(user);
                console.log('📧 Email service result:', result);
                emailSent = result.success;
            } else {
                console.warn('⚠️ No email service available');
            }

            if (emailSent) {
                console.log(`✅ Welcome email sent to ${email}! Check your inbox.`);
            } else {
                console.log('✅ Account created! Email notification will be sent shortly.');
            }

        } catch (error) {
            console.error('❌ Email service error:', error);
        }

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 3000);
    } else {
        console.error('❌ Please fill all fields');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUserInterface();
    console.log('✅ Logged out successfully!');
    window.location.href = 'index.html';
}

// Global user icon click handler
function handleUserIconClick() {
    console.log('👤 User icon clicked (global handler)');

    // Check for current user in both places
    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser')) || null;

    console.log('👤 Current user status:', currentUser ? 'Logged in' : 'Not logged in');

    if (currentUser) {
        console.log('🏠 Redirecting to dashboard...');
        console.log('👤 User details:', currentUser);
        window.location.href = 'dashboard.html';
    } else {
        console.log('🔐 Redirecting to login...');
        window.location.href = 'login.html';
    }
}

// Make function globally available
window.handleUserIconClick = handleUserIconClick;

// UI updates
function updateUserInterface() {
    const userIcon = document.querySelector('.fa-user');
    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser')) || null;

    if (userIcon) {
        if (currentUser) {
            userIcon.style.color = '#28a745';
            userIcon.title = `Logged in as ${currentUser.username} - Click to view profile`;
            userIcon.style.cursor = 'pointer';
        } else {
            userIcon.style.color = '';
            userIcon.title = 'Click to login';
            userIcon.style.cursor = 'pointer';
        }
    }
}

// Fixed Search functionality with better debugging
function searchProducts(searchTerm) {
    console.log(`🔍 SEARCH FUNCTION CALLED!`);
    console.log(`🔍 Searching for: "${searchTerm}"`);
    console.log(`📦 Product database exists: ${!!productDatabase}`);
    console.log(`📦 Total products available: ${productDatabase ? productDatabase.length : 'undefined'}`);

    // Show loading state
    showSearchLoading();

    // Use productDatabase - make sure it exists
    if (!productDatabase || productDatabase.length === 0) {
        console.error('❌ Product database is empty or undefined!');
        alert('Product database not loaded. Please refresh the page.');
        return;
    }

    const allProducts = productDatabase;
    console.log(`📦 Using ${allProducts.length} products for search`);

    // Simple search algorithm for testing
    const filteredProducts = allProducts.filter(product => {
        const searchLower = searchTerm.toLowerCase().trim();
        const productName = product.name.toLowerCase();
        const productCategory = product.category.toLowerCase();
        const productDescription = product.description.toLowerCase();

        // Check if search term matches category exactly
        if (productCategory === searchLower) {
            console.log(`✅ EXACT CATEGORY MATCH: ${product.name} (${product.category})`);
            return true;
        }

        // Check if category contains search term
        if (productCategory.includes(searchLower)) {
            console.log(`✅ CATEGORY CONTAINS: ${product.name} (${product.category})`);
            return true;
        }

        // Check if product name contains search term
        if (productName.includes(searchLower)) {
            console.log(`✅ NAME CONTAINS: ${product.name}`);
            return true;
        }

        // Check if description contains search term
        if (productDescription.includes(searchLower)) {
            console.log(`✅ DESCRIPTION CONTAINS: ${product.name}`);
            return true;
        }

        return false;
    });

    console.log(`✅ SEARCH COMPLETE! Found ${filteredProducts.length} products matching "${searchTerm}"`);

    if (filteredProducts.length > 0) {
        console.log('🎯 Search results:');
        filteredProducts.forEach((p, index) => {
            console.log(`${index + 1}. ${p.name} (${p.category}) - ₹${p.price}`);
        });
    } else {
        console.log('❌ No products found for search term:', searchTerm);
    }

    // Store search results and redirect to products page
    localStorage.setItem('searchResults', JSON.stringify(filteredProducts));
    localStorage.setItem('searchTerm', searchTerm);
    localStorage.setItem('searchTimestamp', Date.now().toString());

    console.log('💾 Search results stored in localStorage');
    console.log('🔄 Redirecting to product.html...');

    // Add search to history
    addToSearchHistory(searchTerm);

    // Redirect immediately for testing
    window.location.href = 'product.html';
}

// Sort search results by relevance
function sortSearchResults(products, searchTerm) {
    const searchLower = searchTerm.toLowerCase();

    return products.sort((a, b) => {
        let scoreA = 0;
        let scoreB = 0;

        // Exact name match gets highest score
        if (a.name.toLowerCase() === searchLower) scoreA += 100;
        if (b.name.toLowerCase() === searchLower) scoreB += 100;

        // Name starts with search term
        if (a.name.toLowerCase().startsWith(searchLower)) scoreA += 50;
        if (b.name.toLowerCase().startsWith(searchLower)) scoreB += 50;

        // Category match
        if (a.category.toLowerCase().includes(searchLower)) scoreA += 30;
        if (b.category.toLowerCase().includes(searchLower)) scoreB += 30;

        // Name contains search term
        if (a.name.toLowerCase().includes(searchLower)) scoreA += 20;
        if (b.name.toLowerCase().includes(searchLower)) scoreB += 20;

        // Description contains search term
        if (a.description.toLowerCase().includes(searchLower)) scoreA += 10;
        if (b.description.toLowerCase().includes(searchLower)) scoreB += 10;

        return scoreB - scoreA;
    });
}

// Extract price from search terms like "under 50000" or "above 30000"
function extractPriceFromSearch(searchTerm) {
    const priceMatch = searchTerm.match(/(\d+)/);
    return priceMatch ? parseInt(priceMatch[1]) : 0;
}

// Search helper functions
function showSearchSuggestions(searchTerm) {
    const suggestions = getSearchSuggestions(searchTerm);
    if (suggestions.length === 0) return;

    // Remove existing suggestions
    hideSearchSuggestions();

    // Create suggestions dropdown
    const suggestionsDiv = document.createElement('div');
    suggestionsDiv.id = 'search-suggestions';
    suggestionsDiv.className = 'search-suggestions';

    suggestions.forEach(suggestion => {
        const suggestionItem = document.createElement('div');
        suggestionItem.className = 'suggestion-item';
        suggestionItem.innerHTML = `
            <i class="fas fa-search"></i>
            <span>${suggestion}</span>
        `;
        suggestionItem.addEventListener('click', () => {
            document.querySelector('#search-input').value = suggestion;
            searchProducts(suggestion);
        });
        suggestionsDiv.appendChild(suggestionItem);
    });

    // Position and show suggestions
    const searchForm = document.querySelector('#search-form');
    if (searchForm) {
        searchForm.style.position = 'relative';
        searchForm.appendChild(suggestionsDiv);
    }
}

function hideSearchSuggestions() {
    const suggestions = document.querySelector('#search-suggestions');
    if (suggestions) {
        suggestions.remove();
    }
}

function getSearchSuggestions(searchTerm) {
    const searchLower = searchTerm.toLowerCase();
    const suggestions = new Set();

    // Use productDatabase instead of products
    const allProducts = productDatabase || products || [];

    // Add product names that match
    allProducts.forEach(product => {
        if (product.name.toLowerCase().includes(searchLower)) {
            suggestions.add(product.name);
        }
        if (product.category.toLowerCase().includes(searchLower)) {
            // Convert category to display format
            const categoryDisplay = getCategoryDisplayName(product.category);
            suggestions.add(categoryDisplay);
        }
    });

    // Add category suggestions
    const categories = ['Chair', 'Table', 'Sofa', 'Bed', 'Cupboard', 'Mattress', 'Dining Table', 'TV Case', 'Office Chair', 'Tea Pie', 'Dressing Table'];
    categories.forEach(category => {
        if (category.toLowerCase().includes(searchLower)) {
            suggestions.add(category);
        }
    });

    return Array.from(suggestions).slice(0, 5);
}

// Helper function to get proper category display names
function getCategoryDisplayName(category) {
    const categoryNames = {
        'chair': 'Chair',
        'table': 'Table',
        'sofa': 'Sofa',
        'cupboard': 'Cupboard',
        'dining-table': 'Dining Table',
        'bed': 'Bed',
        'dressing-table': 'Dressing Table',
        'mattress': 'Mattress',
        'tea-pie': 'Tea Pie Table',
        'office-chair': 'Office Chair',
        'tv-case': 'TV Case'
    };
    return categoryNames[category] || category.charAt(0).toUpperCase() + category.slice(1);
}

function showSearchLoading() {
    const searchBtn = document.querySelector('#search-btn');
    if (searchBtn) {
        searchBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Searching...';
        searchBtn.disabled = true;
    }
}

function showSearchError(message) {
    const searchInput = document.querySelector('#search-input');
    if (searchInput) {
        searchInput.style.borderColor = '#dc3545';
        searchInput.placeholder = message;
        setTimeout(() => {
            searchInput.style.borderColor = '';
            searchInput.placeholder = 'Search furniture...';
        }, 3000);
    }
}

function addToSearchHistory(searchTerm) {
    let searchHistory = JSON.parse(localStorage.getItem('searchHistory') || '[]');

    // Remove if already exists
    searchHistory = searchHistory.filter(term => term !== searchTerm);

    // Add to beginning
    searchHistory.unshift(searchTerm);

    // Keep only last 10 searches
    searchHistory = searchHistory.slice(0, 10);

    localStorage.setItem('searchHistory', JSON.stringify(searchHistory));
}

function getSearchHistory() {
    return JSON.parse(localStorage.getItem('searchHistory') || '[]');
}

// Debug function to test search
function testSearch() {
    console.log('🧪 Testing search functionality...');
    console.log(`📦 Product database exists: ${!!productDatabase}`);
    console.log(`📦 Product database length: ${productDatabase ? productDatabase.length : 'undefined'}`);

    if (!productDatabase) {
        console.error('❌ Product database not found!');
        return;
    }

    // Test sofa search
    const sofaProducts = productDatabase.filter(p => p.category === 'sofa');
    console.log(`🛋️ Sofa products found: ${sofaProducts.length}`);
    sofaProducts.forEach(p => console.log(`- ${p.name} (${p.category})`));

    // Test chair search
    const chairProducts = productDatabase.filter(p => p.category === 'chair');
    console.log(`🪑 Chair products found: ${chairProducts.length}`);
    chairProducts.forEach(p => console.log(`- ${p.name} (${p.category})`));

    // Test all categories
    const categories = [...new Set(productDatabase.map(p => p.category))];
    console.log(`📂 All categories: ${categories.join(', ')}`);
}

// Simple test search function
function testSearchSofa() {
    console.log('🧪 Testing sofa search...');
    searchProducts('sofa');
}

function testSearchChair() {
    console.log('🧪 Testing chair search...');
    searchProducts('chair');
}

// Make functions globally available
window.testSearch = testSearch;
window.testSearchSofa = testSearchSofa;
window.testSearchChair = testSearchChair;

// Utility functions

function formatPrice(price) {
    return '₹' + price.toLocaleString('en-IN');
}

// Smooth scrolling for arrow button
document.addEventListener('DOMContentLoaded', function() {
    const arrowButton = document.querySelector('.arrow');
    if (arrowButton) {
        arrowButton.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});

// Setup dropdown functionality
function setupDropdownFunctionality() {
    console.log('🔧 Setting up dropdown functionality...');

    // Get all dropdown elements
    const dropdowns = document.querySelectorAll('.dropdown');
    const dropdownMenus = document.querySelectorAll('.dropdown-menu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

    console.log(`Found ${dropdowns.length} dropdowns`);

    // Force high z-index on all dropdown menus
    dropdownMenus.forEach(menu => {
        menu.style.zIndex = '99999';
        menu.style.position = 'absolute';
    });

    // Handle dropdown toggle clicks
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('🔽 Dropdown toggle clicked');

            const dropdown = this.closest('.dropdown');
            const menu = dropdown.querySelector('.dropdown-menu');

            // Close all other dropdowns
            dropdownMenus.forEach(otherMenu => {
                if (otherMenu !== menu) {
                    otherMenu.classList.remove('show');
                    otherMenu.style.zIndex = '';
                }
            });

            // Toggle current dropdown
            menu.classList.toggle('show');

            // Force high z-index when showing
            if (menu.classList.contains('show')) {
                menu.style.zIndex = '99999';
                menu.style.position = 'absolute';

                // Position dropdown correctly
                const rect = toggle.getBoundingClientRect();
                menu.style.top = (rect.bottom + window.scrollY) + 'px';
                menu.style.left = rect.left + 'px';
            }

            console.log('Dropdown menu toggled:', menu.classList.contains('show'));
        });
    });

    // Handle dropdown item clicks
    const dropdownItems = document.querySelectorAll('.dropdown-item[data-category]');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            console.log(`📂 Category selected: ${category}`);

            // Close dropdown
            const menu = this.closest('.dropdown-menu');
            menu.classList.remove('show');

            // Navigate to product page with category
            if (window.location.pathname.includes('product.html')) {
                // Already on product page, just filter
                filterByCategory(category);
            } else {
                // Navigate to product page
                window.location.href = `product.html?category=${category}`;
            }
        });
    });

    // Handle clicks outside dropdown to close
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            dropdownMenus.forEach(menu => {
                menu.classList.remove('show');
            });
        }
    });

    // Handle hover for better UX
    dropdowns.forEach(dropdown => {
        const menu = dropdown.querySelector('.dropdown-menu');
        const toggle = dropdown.querySelector('.dropdown-toggle');

        dropdown.addEventListener('mouseenter', function() {
            // Close all other dropdowns first
            dropdownMenus.forEach(otherMenu => {
                if (otherMenu !== menu) {
                    otherMenu.classList.remove('show');
                }
            });

            menu.classList.add('show');
            menu.style.zIndex = '99999';
            menu.style.position = 'absolute';

            // Position dropdown correctly on hover
            if (toggle) {
                const rect = toggle.getBoundingClientRect();
                menu.style.top = (rect.bottom + window.scrollY) + 'px';
                menu.style.left = rect.left + 'px';
            }
        });

        dropdown.addEventListener('mouseleave', function() {
            setTimeout(() => {
                if (!dropdown.matches(':hover')) {
                    menu.classList.remove('show');
                }
            }, 100);
        });
    });

    console.log('✅ Dropdown functionality setup complete!');
}

console.log('✨ VK Furniture Website Loaded Successfully!');
