// This file contains sample data to use in the demo application

// Sample Hotels Data
export const dummyHotels = [
  {
    id: 1,
    name: "Luxury Ocean Resort & Spa",
    location: "Maldives",
    price: 450,
    rating: 4.9,
    description: "Experience paradise in our exclusive beachfront villas with private pools and breathtaking ocean views. Enjoy world-class dining, spa services, and water activities.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    amenities: ["wifi", "pool", "breakfast", "restaurant", "parking"]
  },
  {
    id: 2,
    name: "Mountain View Lodge",
    location: "Swiss Alps",
    price: 320,
    rating: 4.7,
    description: "Nestled in the majestic Swiss Alps, our lodge offers cozy rooms with stunning mountain views, a roaring fireplace, and easy access to skiing, hiking, and other outdoor adventures.",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    amenities: ["wifi", "breakfast", "restaurant", "parking"]
  },
  {
    id: 3,
    name: "Urban Boutique Hotel",
    location: "New York City",
    price: 280,
    rating: 4.6,
    description: "Located in the heart of Manhattan, our stylish boutique hotel combines modern luxury with classic New York charm. Steps away from iconic attractions, shopping, and fine dining.",
    image: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
    amenities: ["wifi", "breakfast", "restaurant"]
  },
  {
    id: 4,
    name: "Desert Oasis Resort",
    location: "Dubai",
    price: 380,
    rating: 4.8,
    description: "An exclusive desert retreat featuring luxurious tents with private plunge pools, traditional Arabian decor, and mesmerizing desert views. Experience camel rides, stargazing, and desert safaris.",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1025&q=80",
    amenities: ["wifi", "pool", "restaurant", "parking"]
  },
  {
    id: 5,
    name: "Historical Palace Hotel",
    location: "Venice",
    price: 420,
    rating: 4.7,
    description: "Stay in a meticulously restored 16th-century palace on the Grand Canal. Experience the opulence of Venetian nobility with frescoed ceilings, antique furnishings, and world-class service.",
    image: "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1027&q=80",
    amenities: ["wifi", "breakfast", "restaurant"]
  },
  {
    id: 6,
    name: "Tropical Beach Bungalows",
    location: "Bali",
    price: 240,
    rating: 4.5,
    description: "Authentic Balinese bungalows set among lush tropical gardens, just steps from a pristine white sand beach. Enjoy yoga pavilions, traditional spa treatments, and farm-to-table dining.",
    image: "https://images.unsplash.com/photo-1552873547-b88e7b2760e2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    amenities: ["wifi", "pool", "breakfast", "restaurant"]
  }
];

// Sample Bookings Data
export const dummyBookings = [
  {
    id: 101,
    hotelId: 1,
    hotelName: "Luxury Ocean Resort & Spa",
    hotelImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    userId: 1,
    guest: {
      name: "John Doe",
      email: "john.doe@example.com"
    },
    checkIn: "2023-12-10",
    checkOut: "2023-12-15",
    guests: 2,
    rooms: 1,
    price: 2250,
    status: "approved",
    createdAt: "2023-09-20T14:32:45.000Z"
  },
  {
    id: 102,
    hotelId: 3,
    hotelName: "Urban Boutique Hotel",
    hotelImage: "https://images.unsplash.com/photo-1568084680786-a84f91d1153c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1074&q=80",
    userId: 1,
    guest: {
      name: "John Doe",
      email: "john.doe@example.com"
    },
    checkIn: "2023-11-05",
    checkOut: "2023-11-08",
    guests: 1,
    rooms: 1,
    price: 840,
    status: "cancelled",
    createdAt: "2023-09-15T09:17:22.000Z"
  },
  {
    id: 103,
    hotelId: 5,
    hotelName: "Historical Palace Hotel",
    hotelImage: "https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1027&q=80",
    userId: 1,
    guest: {
      name: "John Doe",
      email: "john.doe@example.com"
    },
    checkIn: "2024-01-15",
    checkOut: "2024-01-20",
    guests: 2,
    rooms: 1,
    price: 2100,
    status: "pending",
    createdAt: "2023-10-01T18:45:30.000Z"
  },
  {
    id: 104,
    hotelId: 2,
    hotelName: "Mountain View Lodge",
    hotelImage: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80",
    userId: 2,
    guest: {
      name: "Jane Smith",
      email: "jane.smith@example.com"
    },
    checkIn: "2023-12-22",
    checkOut: "2023-12-28",
    guests: 4,
    rooms: 2,
    price: 3840,
    status: "approved",
    createdAt: "2023-08-30T11:23:17.000Z"
  },
  {
    id: 105,
    hotelId: 4,
    hotelName: "Desert Oasis Resort",
    hotelImage: "https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1025&q=80",
    userId: 3,
    guest: {
      name: "Robert Johnson",
      email: "robert.j@example.com"
    },
    checkIn: "2024-02-10",
    checkOut: "2024-02-14",
    guests: 2,
    rooms: 1,
    price: 1520,
    status: "pending",
    createdAt: "2023-10-05T14:55:12.000Z"
  }
];
