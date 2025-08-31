const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b",
    price: 1200,
    location: "Goa",
    country: "India"
  },
  {
    title: "Mountain View Cabin",
    description: "A serene retreat in the mountains, perfect for nature lovers and adventurers.",
    image: "https://images.unsplash.com/photo-1600607688924-26a05c0f7f88",
    price: 1500,
    location: "Manali",
    country: "India"
  },
  {
    title: "Luxury City Apartment",
    description: "Modern apartment located in the heart of the city with stunning skyline views.",
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    price: 2000,
    location: "Mumbai",
    country: "India"
  },
  {
    title: "Rustic Countryside Home",
    description: "Experience rural charm in this cozy countryside house surrounded by greenery.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    price: 900,
    location: "Rajasthan",
    country: "India"
  },
  {
    title: "Lakefront Villa",
    description: "Enjoy peaceful mornings and picturesque sunsets from this lakefront villa.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    price: 2500,
    location: "Nainital",
    country: "India"
  },
  {
    title: "Desert Safari Camp",
    description: "Stay under the stars in a luxury desert tent and enjoy camel rides and folk music.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    price: 1300,
    location: "Jaisalmer",
    country: "India"
  },
  {
    title: "Forest Treehouse",
    description: "Reconnect with nature in a private treehouse surrounded by dense forest.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    price: 1800,
    location: "Kerala",
    country: "India"
  },
  {
    title: "Snowy Mountain Chalet",
    description: "A perfect winter retreat with skiing facilities and a warm fireplace.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    price: 3000,
    location: "Shimla",
    country: "India"
  },
  {
    title: "Historic Haveli",
    description: "Step back in time with a stay in this beautifully restored heritage haveli.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    price: 2200,
    location: "Udaipur",
    country: "India"
  },
  {
    title: "Beachside Bungalow",
    description: "Wake up to the sound of waves and spend your days relaxing on the beach.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 1400,
    location: "Pondicherry",
    country: "India"
  },
  {
    title: "Hilltop Farmstay",
    description: "Breathe in fresh mountain air while enjoying organic farm produce.",
    image: "https://images.unsplash.com/photo-1519974719765-e6559eac2575",
    price: 1100,
    location: "Meghalaya",
    country: "India"
  },
  {
    title: "Luxury Houseboat",
    description: "Float through scenic backwaters in a luxury houseboat with modern amenities.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 2600,
    location: "Alleppey",
    country: "India"
  },
  {
    title: "Eco-friendly Cottage",
    description: "Stay in an environmentally conscious cottage made from sustainable materials.",
    image: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353",
    price: 1000,
    location: "Coorg",
    country: "India"
  },
  {
    title: "Island Resort",
    description: "Enjoy private beaches and crystal-clear waters at this exclusive island resort.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    price: 4000,
    location: "Andaman Islands",
    country: "India"
  },
  {
    title: "Skyline Penthouse",
    description: "Top-floor penthouse with breathtaking city skyline views.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    price: 3500,
    location: "Bangalore",
    country: "India"
  },
  {
    title: "Cultural Homestay",
    description: "Immerse yourself in local traditions with a family-run homestay.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 800,
    location: "Varanasi",
    country: "India"
  },
  {
    title: "Luxury Desert Villa",
    description: "A fusion of modern comfort and desert charm with private pool.",
    image: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
    price: 3200,
    location: "Pushkar",
    country: "India"
  },
  {
    title: "Secluded Jungle Lodge",
    description: "Stay deep in the jungle with wildlife spotting opportunities.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858",
    price: 1900,
    location: "Jim Corbett",
    country: "India"
  },
  {
    title: "Modern Studio Apartment",
    description: "Compact yet stylish studio apartment in the heart of the city.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 1600,
    location: "Delhi",
    country: "India"
  },
  {
    title: "Beach Hut Retreat",
    description: "Simple bamboo huts right on the beach for a laid-back holiday.",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    price: 700,
    location: "Gokarna",
    country: "India"
  },
  {
    title: "Vintage Palace Stay",
    description: "Live like royalty in a restored vintage palace with grandeur.",
    image: "https://images.unsplash.com/photo-1533577116850-9cc66cad8a9b",
    price: 5000,
    location: "Jaipur",
    country: "India"
  },
  {
    title: "Adventure Base Camp",
    description: "Perfect spot for trekkers and adventure seekers with guided tours.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    price: 950,
    location: "Leh",
    country: "India"
  },
  {
    title: "Floating Luxury Tent",
    description: "Unique floating tent experience on a calm river.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    price: 2100,
    location: "Assam",
    country: "India"
  },
  {
    title: "Minimalist Hillside Stay",
    description: "Enjoy peaceful vibes in a minimalist-designed hillside home.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 1300,
    location: "Ooty",
    country: "India"
  },
  {
    title: "Luxury Beach Villa",
    description: "Exclusive beach villa with private infinity pool.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 4200,
    location: "Kovalam",
    country: "India"
  },
  {
    title: "Cave-style Stay",
    description: "Stay in a cave-themed luxury suite for a unique experience.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
    price: 2700,
    location: "Badami",
    country: "India"
  },
  {
    title: "Nature Camping Pods",
    description: "Compact camping pods in scenic surroundings.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    price: 850,
    location: "Kasol",
    country: "India"
  },
  {
    title: "Luxury Cliffside Villa",
    description: "Villa on a cliff with panoramic ocean views.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
    price: 3800,
    location: "Varkala",
    country: "India"
  },
  {
    title: "Boutique City Hotel",
    description: "Stylish boutique hotel with rooftop cafe and city views.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
    price: 1750,
    location: "Chennai",
    country: "India"
  }
];


module.exports= {data:sampleListings};