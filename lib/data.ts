export const galleryImages = [
  "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1638799869566-b17fa794c4de?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560185009-dddeb820c7b7?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1641910532059-ad684fd3049c?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1621293954908-907159247fc8?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1604328702728-d26d2062c20b?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600435335786-d74d2bb6de37?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1635108198979-9806fdf275c6?q=60&w=640&auto=format&fit=crop",
];

export const agentImages = [
  "https://images.unsplash.com/photo-1691335053879-02096d6ee2ca?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544723495-432537d12f6c?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542507464418-09c375b86bbe?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534308143481-c55f00be8bd7?q=60&w=640&auto=format&fit=crop",
];

export const reviewImages = [
  "https://images.unsplash.com/photo-1517331671191-ddc2c6d3ebd1?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1474176857210-7287d38d27c6?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1511551203524-9a24350a5771?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=60&w=640&auto=format&fit=crop",
];

export const propertiesImages = [
  "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1605146768851-eda79da39897?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1561753757-d8880c5a3551?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551241090-67de81d3541c?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1697299262049-e9b5fa1e9761?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1719299225324-301bad5c333c?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1582063289852-62e3ba2747f8?q=60&w=640&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516095901529-0ef7be431a4f?q=60&w=640&auto=format&fit=crop",
];

export const propertyTypes = [
  "House",
  "Townhomes",
  "Condos",
  "Duplexes",
  "Studios",
  "Villa",
  "Apartments",
  "Others",
] as const;

export const facilityOptions = [
  "Laundry",
  "Car Parking",
  "Sports Center",
  "Cutlery",
  "Gym",
  "Swimming pool",
  "Wifi",
  "Pet Center",
] as const;

export interface SeedAgent {
  name: string;
  email: string;
  avatar: string;
  phone: string;
}

export interface SeedReview {
  name: string;
  avatar: string;
  review: string;
  rating: number;
}

export interface SeedProperty {
  name: string;
  type: (typeof propertyTypes)[number];
  description: string;
  address: string;
  city: string;
  state: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  rating: number;
  image: string;
  featured: boolean;
  facilities: string[];
  gallery: string[];
  agentEmail: string;
}

export const seedAgents: SeedAgent[] = [
  {
    name: "Ava Morgan",
    email: "ava.morgan@restate.com",
    avatar: agentImages[0],
    phone: "+1 555-101-2001",
  },
  {
    name: "Noah Carter",
    email: "noah.carter@restate.com",
    avatar: agentImages[1],
    phone: "+1 555-101-2002",
  },
  {
    name: "Mia Bennett",
    email: "mia.bennett@restate.com",
    avatar: agentImages[2],
    phone: "+1 555-101-2003",
  },
  {
    name: "Ethan Brooks",
    email: "ethan.brooks@restate.com",
    avatar: agentImages[3],
    phone: "+1 555-101-2004",
  },
  {
    name: "Luna Hayes",
    email: "luna.hayes@restate.com",
    avatar: agentImages[4],
    phone: "+1 555-101-2005",
  },
];

export const seedReviews: SeedReview[] = [
  {
    name: "Olivia Parker",
    avatar: reviewImages[0],
    review: "Smooth process, clear communication, and the property matched the photos.",
    rating: 5,
  },
  {
    name: "James Foster",
    avatar: reviewImages[1],
    review: "Great neighborhood and a very responsive agent throughout the booking.",
    rating: 4,
  },
  {
    name: "Sophia Reed",
    avatar: reviewImages[2],
    review: "The apartment layout was even better in person. Would recommend it.",
    rating: 5,
  },
  {
    name: "Benjamin Ward",
    avatar: reviewImages[3],
    review: "Clean property, fair price, and the check-in experience felt effortless.",
    rating: 4,
  },
  {
    name: "Charlotte Price",
    avatar: reviewImages[4],
    review: "Loved the light, the finishes, and how close it was to transit.",
    rating: 5,
  },
  {
    name: "Lucas Bennett",
    avatar: reviewImages[0],
    review: "Solid option for city living, especially if you want a move-in ready place.",
    rating: 4,
  },
  {
    name: "Amelia Cooper",
    avatar: reviewImages[1],
    review: "Helpful team and very polished property. The gallery was accurate too.",
    rating: 5,
  },
  {
    name: "Henry Adams",
    avatar: reviewImages[2],
    review: "Nice amenities and a comfortable layout for a small family.",
    rating: 4,
  },
];

export const seedProperties: SeedProperty[] = [
  {
    name: "Modern Apartment",
    type: "Apartments",
    description: "A bright modern apartment with floor-to-ceiling windows and clean finishes.",
    address: "22 W 15th St",
    city: "New York",
    state: "NY",
    price: 2500,
    area: 920,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.4,
    image: propertiesImages[0],
    featured: true,
    facilities: ["Wifi", "Gym", "Laundry", "Car Parking"],
    gallery: galleryImages.slice(0, 4),
    agentEmail: "ava.morgan@restate.com",
  },
  {
    name: "Skyline Condo",
    type: "Condos",
    description: "City-view condo with a minimal interior and easy access to downtown.",
    address: "480 Mission St",
    city: "San Francisco",
    state: "CA",
    price: 3800,
    area: 1100,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.7,
    image: propertiesImages[1],
    featured: true,
    facilities: ["Wifi", "Gym", "Swimming pool"],
    gallery: galleryImages.slice(2, 6),
    agentEmail: "noah.carter@restate.com",
  },
  {
    name: "Lakeside Villa",
    type: "Villa",
    description: "A spacious villa with warm finishes, a private patio, and open living areas.",
    address: "18 Willow Creek Dr",
    city: "Austin",
    state: "TX",
    price: 5200,
    area: 2400,
    bedrooms: 4,
    bathrooms: 3,
    rating: 4.9,
    image: propertiesImages[2],
    featured: true,
    facilities: ["Swimming pool", "Car Parking", "Pet Center", "Wifi"],
    gallery: galleryImages.slice(4, 8),
    agentEmail: "mia.bennett@restate.com",
  },
  {
    name: "Urban Townhome",
    type: "Townhomes",
    description: "Three-story townhome with smart storage and a rooftop seating area.",
    address: "75 Pine Avenue",
    city: "Seattle",
    state: "WA",
    price: 3400,
    area: 1600,
    bedrooms: 3,
    bathrooms: 3,
    rating: 4.5,
    image: propertiesImages[3],
    featured: false,
    facilities: ["Wifi", "Laundry", "Car Parking"],
    gallery: galleryImages.slice(1, 5),
    agentEmail: "ethan.brooks@restate.com",
  },
  {
    name: "Studio Loft",
    type: "Studios",
    description: "Compact loft with industrial detail, natural light, and a flexible living area.",
    address: "310 Market Street",
    city: "Chicago",
    state: "IL",
    price: 1900,
    area: 650,
    bedrooms: 1,
    bathrooms: 1,
    rating: 4.2,
    image: propertiesImages[4],
    featured: false,
    facilities: ["Wifi", "Laundry"],
    gallery: galleryImages.slice(5, 8),
    agentEmail: "luna.hayes@restate.com",
  },
  {
    name: "Garden Duplex",
    type: "Duplexes",
    description: "A duplex with private outdoor space, airy rooms, and a calm residential feel.",
    address: "92 Greenview Rd",
    city: "Portland",
    state: "OR",
    price: 2800,
    area: 1400,
    bedrooms: 3,
    bathrooms: 2,
    rating: 4.6,
    image: propertiesImages[5],
    featured: false,
    facilities: ["Wifi", "Pet Center", "Laundry", "Cutlery"],
    gallery: galleryImages.slice(0, 3),
    agentEmail: "ava.morgan@restate.com",
  },
  {
    name: "Sunset House",
    type: "House",
    description: "Family-friendly home with a generous kitchen, open dining, and quiet street access.",
    address: "640 Sunset Blvd",
    city: "Los Angeles",
    state: "CA",
    price: 4300,
    area: 2100,
    bedrooms: 4,
    bathrooms: 3,
    rating: 4.8,
    image: propertiesImages[6],
    featured: false,
    facilities: ["Wifi", "Car Parking", "Gym"],
    gallery: galleryImages.slice(6, 10),
    agentEmail: "noah.carter@restate.com",
  },
  {
    name: "Riverside Apartment",
    type: "Apartments",
    description: "Updated apartment with balcony views and a short walk to local cafes.",
    address: "14 Harbor Lane",
    city: "Miami",
    state: "FL",
    price: 2700,
    area: 980,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.3,
    image: propertiesImages[7],
    featured: false,
    facilities: ["Swimming pool", "Wifi", "Gym"],
    gallery: galleryImages.slice(3, 7),
    agentEmail: "mia.bennett@restate.com",
  },
  {
    name: "Maple Residence",
    type: "Others",
    description: "Stylish residence with custom millwork, a quiet courtyard, and strong natural light.",
    address: "8 Maple Court",
    city: "Denver",
    state: "CO",
    price: 3100,
    area: 1250,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.5,
    image: propertiesImages[8],
    featured: false,
    facilities: ["Wifi", "Laundry", "Sports Center"],
    gallery: galleryImages.slice(2, 5),
    agentEmail: "ethan.brooks@restate.com",
  },
  {
    name: "Palm View Condo",
    type: "Condos",
    description: "Refined condo with coastal light, clean lines, and full amenity access.",
    address: "255 Ocean Drive",
    city: "San Diego",
    state: "CA",
    price: 3600,
    area: 1180,
    bedrooms: 2,
    bathrooms: 2,
    rating: 4.7,
    image: propertiesImages[9],
    featured: false,
    facilities: ["Swimming pool", "Wifi", "Gym", "Car Parking"],
    gallery: galleryImages.slice(5, 9),
    agentEmail: "luna.hayes@restate.com",
  },
];
