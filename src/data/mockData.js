// Premium Second-Hand Bike Dealer Platform - Clean Data Initializer

export const DEALER_INFO = {
  name: "Apex Moto Showroom",
  logo: "🏍️",
  slogan: "Premium Pre-Owned Two-Wheelers",
  rating: 5.0,
  reviewsCount: 0,
  phone: "",
  whatsapp: "",
  email: "",
  address: "",
  workingHours: [
    { days: "Monday - Saturday", hours: "9:00 AM - 7:00 PM" },
    { days: "Sunday", hours: "10:00 AM - 4:00 PM" }
  ],
  socials: {
    instagram: "",
    facebook: "",
    youtube: "",
    twitter: ""
  },
  images: [],
  firebaseConfig: {
    apiKey: "AIzaSyDdPFX32yA_NWIIHPchjXdk0dfrOsVZKl4",
    authDomain: "bike-app-9d785.firebaseapp.com",
    projectId: "bike-app-9d785",
    storageBucket: "bike-app-9d785.firebasestorage.app",
    messagingSenderId: "931414878998",
    appId: "1:931414878998:web:1df1f5eaca79bff5c83e37",
    measurementId: "G-Q1XSCLSYVG",
    databaseURL: "https://bike-app-9d785-default-rtdb.asia-southeast1.firebasedatabase.app"
  }
};

export const REVIEWS = [];

export const FAQS = [
  {
    question: "Do you offer test rides?",
    answer: "Yes, absolutely! You can book a test ride online or walk directly into our showroom. A valid driver's license is required."
  },
  {
    question: "How long does the RC transfer take?",
    answer: "Normally, registration transfer takes 15 to 30 business days. Our team handles all the paperwork, so you can sit back and relax."
  },
  {
    question: "Is financing available for pre-owned two-wheelers?",
    answer: "Yes, we partner with top financial institutions to provide low-interest loans, up to 90% funding, and flexible EMI tenures."
  },
  {
    question: "Are your bikes certified, and do they include warranty?",
    answer: "Every bike undergoes a rigorous 150-point inspection check by certified mechanics. We provide an options-based warranty."
  }
];

export const MOCK_BIKES = [];

export const MOCK_CUSTOMERS = [];

export const MOCK_STATS = {
  totalBikes: 0,
  availableBikes: 0,
  soldBikes: 0,
  reservedBikes: 0,
  totalCustomers: 0,
  totalEnquiries: 0,
  totalRevenue: 0,
  monthlySales: [
    { month: "Jan", sales: 0, revenue: 0 },
    { month: "Feb", sales: 0, revenue: 0 },
    { month: "Mar", sales: 0, revenue: 0 },
    { month: "Apr", sales: 0, revenue: 0 },
    { month: "May", sales: 0, revenue: 0 },
    { month: "Jun", sales: 0, revenue: 0 },
    { month: "Jul", sales: 0, revenue: 0 }
  ]
};

export const BRANDS = ["Royal Enfield", "KTM", "Yamaha", "Honda", "Ather", "Suzuki", "BMW", "Kawasaki", "Harley Davidson", "Triumph"];
export const CATEGORIES = [
  { name: "Cruiser", icon: "🏍️", count: 0 },
  { name: "Sports", icon: "🏁", count: 0 },
  { name: "Commuter", icon: "🛵", count: 0 },
  { name: "Electric", icon: "⚡", count: 0 },
  { name: "Adventure", icon: "🏔️", count: 0 }
];
