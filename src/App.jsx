import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Car, Users, Store, Search, Heart, MessageCircle, Star, MapPin, Phone, Menu, X, Home, TrendingUp, Shield, ChevronRight, Clock, CheckCircle, Calendar, AlertTriangle, Fuel, Palette, Send, Hash, SlidersHorizontal, ChevronDown, ArrowUpDown, RotateCcw, User, Settings, Bell, Eye, LogOut, Plus, Pin, Filter, ThumbsUp, Bookmark, Pencil, Trash2, Camera, ImagePlus, Upload, ArrowLeftRight, DollarSign, CircleDot, ChevronLeft, Moon, Sun, Flag, CornerUpLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { useTheme } from './contexts/ThemeContext';

// Mock data
const mockCars = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Camry',
    year: 2015,
    price: 2850000,
    images: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1619682817481-e994891cd1f6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop'
    ],
    dealer: 'Ahmed Motors',
    dealerId: 1,
    location: 'Berger, Lagos',
    mileage: '78,000 km',
    transmission: 'Automatic',
    engineType: 'Petrol (2.5L 4-Cylinder)',
    color: 'Silver',
    condition: 'Foreign Used',
    bodyType: 'Sedan',
    fuelType: 'Petrol',
    engineSize: '2500',
    registered: true,
    vin: null,
    postedAt: '2026-01-15T10:30:00',
    faults: 'None',
    status: 'Still Available',
    views: 245,
    rating: 4.8,
    comments: 12
  },
  {
    id: 2,
    make: 'Honda',
    model: 'Accord',
    year: 2016,
    price: 3100000,
    images: [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606611013016-969c19ba27b5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0afe?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&h=600&fit=crop'
    ],
    dealer: 'Kunle Autos',
    dealerId: 2,
    location: 'Ikeja, Lagos',
    mileage: '65,000 km',
    transmission: 'Automatic',
    engineType: 'Petrol (2.4L 4-Cylinder)',
    color: 'Black',
    condition: 'Local Used',
    bodyType: 'Sedan',
    fuelType: 'Petrol',
    engineSize: '2400',
    registered: true,
    vin: null,
    postedAt: '2026-01-20T14:00:00',
    faults: 'Minor scratch on rear bumper, AC compressor needs servicing',
    status: 'Still Available',
    views: 189,
    rating: 4.7,
    comments: 8
  },
  {
    id: 3,
    make: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2017,
    price: 5200000,
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800&h=600&fit=crop'
    ],
    dealer: 'Best Cars Lagos',
    dealerId: 3,
    location: 'VI, Lagos',
    mileage: '45,000 km',
    transmission: 'Automatic',
    engineType: 'Petrol (2.0L Turbo 4-Cylinder)',
    color: 'White',
    condition: 'Foreign Used',
    bodyType: 'Sedan',
    fuelType: 'Petrol',
    engineSize: '2000',
    registered: false,
    vin: null,
    postedAt: '2026-02-01T09:15:00',
    faults: 'None',
    status: 'Sold',
    views: 312,
    rating: 4.9,
    comments: 15
  },
  {
    id: 4,
    make: 'Lexus',
    model: 'RX 350',
    year: 2018,
    price: 8500000,
    images: [
      'https://images.unsplash.com/photo-1551830820-330a71b99659?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1616455579100-2ceaa4eb2d37?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop'
    ],
    dealer: 'Ahmed Motors',
    dealerId: 1,
    location: 'Berger, Lagos',
    mileage: '32,000 km',
    transmission: 'Automatic',
    engineType: 'Petrol (3.5L V6)',
    color: 'Gray',
    condition: 'Foreign Used',
    bodyType: 'SUV',
    fuelType: 'Petrol',
    engineSize: '3500',
    registered: true,
    vin: null,
    postedAt: '2026-02-03T11:00:00',
    faults: 'None',
    status: 'Still Available',
    views: 410,
    rating: 4.9,
    comments: 22
  },
  {
    id: 5,
    make: 'Toyota',
    model: 'Corolla',
    year: 2020,
    price: 4200000,
    images: [
      'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&h=600&fit=crop'
    ],
    dealer: 'Kunle Autos',
    dealerId: 2,
    location: 'Ikeja, Lagos',
    mileage: '18,000 km',
    transmission: 'Automatic',
    engineType: 'Petrol (1.8L 4-Cylinder)',
    color: 'Blue',
    condition: 'Brand New',
    bodyType: 'Sedan',
    fuelType: 'Petrol',
    engineSize: '1800',
    registered: true,
    vin: null,
    postedAt: '2026-02-05T08:30:00',
    faults: 'None',
    status: 'Still Available',
    views: 156,
    rating: 4.6,
    comments: 5
  },
  {
    id: 6,
    make: 'BMW',
    model: 'X5',
    year: 2019,
    price: 12000000,
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1543796076-c57b3ba10060?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop'
    ],
    dealer: 'Best Cars Lagos',
    dealerId: 3,
    location: 'VI, Lagos',
    mileage: '28,000 km',
    transmission: 'Automatic',
    engineType: 'Diesel (3.0L Turbo 6-Cylinder)',
    color: 'Black',
    condition: 'Foreign Used',
    bodyType: 'SUV',
    fuelType: 'Diesel',
    engineSize: '3000',
    registered: false,
    vin: null,
    postedAt: '2026-01-28T16:45:00',
    faults: 'None',
    status: 'Still Available',
    views: 520,
    rating: 4.8,
    comments: 18
  },
  {
    id: 7,
    make: 'Honda',
    model: 'CR-V',
    year: 2014,
    price: 2400000,
    images: [
      'https://images.unsplash.com/photo-1568844293986-8d0400f4f0b4?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&h=600&fit=crop'
    ],
    dealer: 'Ahmed Motors',
    dealerId: 1,
    location: 'Berger, Lagos',
    mileage: '95,000 km',
    transmission: 'Manual',
    engineType: 'Petrol (2.0L 4-Cylinder)',
    color: 'Red',
    condition: 'Local Used',
    bodyType: 'SUV',
    fuelType: 'Petrol',
    engineSize: '2000',
    registered: true,
    vin: null,
    postedAt: '2026-01-10T12:00:00',
    faults: 'AC needs regas, minor dent on driver door',
    status: 'Still Available',
    views: 178,
    rating: 4.5,
    comments: 14
  }
];

const mockDealers = [
  {
    id: 1,
    name: 'Ahmed Motors',
    rating: 4.8,
    reviews: 47,
    location: 'Berger, Lagos',
    responseTime: '2 hours',
    carsCount: 23,
    verified: true
  },
  {
    id: 2,
    name: 'Kunle Autos',
    rating: 4.7,
    reviews: 32,
    location: 'Ikeja, Lagos',
    responseTime: '3 hours',
    carsCount: 18,
    verified: true
  },
  {
    id: 3,
    name: 'Best Cars Lagos',
    rating: 4.9,
    reviews: 56,
    location: 'VI, Lagos',
    responseTime: '1 hour',
    carsCount: 31,
    verified: true
  }
];

const mockForumTopics = [
  // ── Pinned: Scam Alerts ────────────────────────────────────────────────────
  {
    id: 16,
    title: 'How to spot fake customs papers — complete guide',
    category: 'Scam Alerts',
    author: 'Admin_CarConnect',
    avatar: 'AC',
    content: "PINNED BY MODERATOR. This is the definitive community guide for detecting forged customs clearance documents. Key checks: (1) Holographic sticker on the windscreen — tilt it; the pattern should shift. (2) Cross-reference the duty reference number on customs.gov.ng — takes 2 minutes and is free. (3) Confirm the VIN on the papers matches the VIN plate inside the driver's door jamb AND the number stamped on the firewall. (4) The Form M number can be verified at any CBN-approved bank. (5) Check that the clearing agent's NAFDAC number is valid. If a seller refuses any of these checks — walk away immediately.",
    views: 8921,
    likes: 312,
    createdAt: '3 weeks ago',
    isHot: true,
    isPinned: true,
    tags: ['customs', 'fraud', 'verification', 'official-guide'],
    replies: [
      { id: 1601, author: 'LegalAdvice_NG', avatar: 'LA', content: "Great guide. I'd add: take photos of all documents before handing them to any agent. Paper trails have saved buyers in court.", timeAgo: '2 weeks ago', helpful: 89, isTrusted: true, children: [] },
      { id: 1602, author: 'CustomsOfficer_Ret', avatar: 'CO', content: "Retired customs officer here. The hologram check is the fastest way. Fakes almost always fail the tilt test.", timeAgo: '2 weeks ago', helpful: 134, isTrusted: true, children: [
        { id: 1603, author: 'NewBuyer_Abuja', avatar: 'NA', content: "What if the hologram is present but looks slightly off?", timeAgo: '10 days ago', helpful: 4, isTrusted: false, children: [
          { id: 1604, author: 'CustomsOfficer_Ret', avatar: 'CO', content: "Reject it. Genuine holograms have a very specific iridescent rainbow shift. If you are unsure, go to the nearest customs command office — they'll verify on the spot for free.", timeAgo: '10 days ago', helpful: 28, isTrusted: true, children: [] }
        ] }
      ] },
      { id: 1605, author: 'CarDetective', avatar: 'CD', content: "Pro tip: run the plate number through FRSC portal as well. Mismatched names between customs doc and FRSC records is a red flag.", timeAgo: '1 week ago', helpful: 67, isTrusted: true, children: [] }
    ]
  },
  // ── Pinned: Maintenance Help ───────────────────────────────────────────────
  {
    id: 17,
    title: 'Verified mechanic shops by city — community-curated list',
    category: 'Maintenance Help',
    author: 'Admin_CarConnect',
    avatar: 'AC',
    content: "PINNED BY MODERATOR. Community-verified workshops across Nigeria. Add your own trusted mechanic in the replies — include city, specialty, and a brief review.\n\n🏙️ LAGOS\n• AutoMedics, Admiralty Way Lekki — European cars (Benz, BMW). Pricey but thorough.\n• Dayo's Auto, Lekki-Epe Expressway — European & Japanese. Fair pricing, genuine parts.\n• Alhaji Musa Workshop, Ladipo Mushin — Budget-friendly, great for Toyota/Honda parts & labour.\n• ProLink Garage, Victoria Island — Diagnostic specialists, computerised fault readers.\n\n🏙️ ABUJA\n• Capital Auto Care, Wuse 2 — All makes, AC specialists.\n• Gwarinpa Motors, Gwarinpa — Toyota & Lexus focus, honest pricing.\n\n🏙️ PORT HARCOURT\n• Eastern Auto, Trans-Amadi — Japanese cars, good turnaround time.\n• Delta Mechanics, Rumuola — Suspension & transmission specialists.\n\n🏙️ IBADAN\n• Dugbe Auto Centre, Dugbe Market — General repairs, very affordable.\n\nReply with your city + recommendation!",
    views: 12450,
    likes: 489,
    createdAt: '1 month ago',
    isHot: true,
    isPinned: true,
    tags: ['mechanics', 'verified', 'city-guide', 'trusted'],
    replies: [
      { id: 1701, author: 'BenzOwner_VI', avatar: 'BV', content: "Can confirm AutoMedics Lekki. Brought my C300 in for a gearbox service. They itemised every part cost upfront. No surprises on the final bill.", timeAgo: '3 weeks ago', helpful: 45, isTrusted: false, children: [] },
      { id: 1702, author: 'AbujaDrives', avatar: 'AD', content: "Adding for Abuja: Berger Garage on Kubwa Expressway — specialise in Toyota Land Cruiser and Prado. Staff are very knowledgeable.", timeAgo: '2 weeks ago', helpful: 32, isTrusted: false, children: [
        { id: 1703, author: 'Admin_CarConnect', avatar: 'AC', content: "Added to the list, thanks! Keep the recommendations coming — we verify and update the pinned post monthly.", timeAgo: '2 weeks ago', helpful: 18, isTrusted: true, children: [] }
      ] },
      { id: 1704, author: 'IbadanMechanic', avatar: 'IM', content: "For Ibadan I'd also recommend Felele Auto on Lagos road — suspension and alignment specialists. Been there 15 years.", timeAgo: '1 week ago', helpful: 27, isTrusted: false, children: [] },
      { id: 1705, author: 'PHCarOwner', avatar: 'PC', content: "Eastern Auto in Trans-Amadi is legit. Fixed my RAV4 AC in 3 hours. Fair pricing.", timeAgo: '5 days ago', helpful: 14, isTrusted: false, children: [] }
    ]
  },
  // ── Regular posts ──────────────────────────────────────────────────────────
  {
    id: 1,
    title: 'How to verify customs papers before buying?',
    category: 'Buy/Sell Talk',
    author: 'NewBuyer_Lagos',
    avatar: 'NL',
    content: "I'm about to buy a 2016 Accord from a dealer. He showed me customs papers but I don't know if they're genuine. What should I check? Can I verify them anywhere official? Please help!",
    views: 456,
    likes: 12,
    createdAt: '2 hours ago',
    isHot: true,
    isPinned: true,
    tags: ['customs', 'verification', 'tips'],
    replies: [
      { id: 101, author: 'ExperiencedBuyer', avatar: 'EB', content: "Good question! Here's what to check: 1. Customs sticker on windscreen - should have hologram that changes when you tilt it. 2. Duty receipt - check the VIN matches car's actual VIN. 3. Visit customs.gov.ng to verify the duty reference number.", timeAgo: '1 hour ago', helpful: 45, isTrusted: true, children: [
        { id: 104, author: 'NewBuyer_Lagos', avatar: 'NL', content: "Thank you so much! The customs.gov.ng site - is it free to verify? And how long does it take?", timeAgo: '50 mins ago', helpful: 3, isTrusted: false, children: [
          { id: 105, author: 'ExperiencedBuyer', avatar: 'EB', content: "Yes it's free! Just enter the duty reference number. Takes about 2 minutes. If the number doesn't exist in their system, the papers are fake.", timeAgo: '40 mins ago', helpful: 12, isTrusted: true, children: [] },
          { id: 106, author: 'CarDealer_Mike', avatar: 'CM', content: "The site can be slow sometimes. If it's not loading, try early morning or use the mobile app.", timeAgo: '35 mins ago', helpful: 5, isTrusted: true, children: [] }
        ] },
        { id: 107, author: 'Chidi_Lagos', avatar: 'CL', content: "This is solid advice. I always verify at customs.gov.ng before any purchase. Saved me twice already.", timeAgo: '30 mins ago', helpful: 7, isTrusted: false, children: [] },
        { id: 110, author: 'IbadanDriver', avatar: 'ID', content: "I've been buying cars for 10 years and this is the best summary I've seen. Pinning this for my friends.", timeAgo: '28 mins ago', helpful: 5, isTrusted: false, children: [] },
        { id: 111, author: 'AutoVerify_NG', avatar: 'AV', content: "We offer a professional customs document verification service. DM us for affordable rates.", timeAgo: '25 mins ago', helpful: 1, isTrusted: false, children: [] },
        { id: 112, author: 'PortHarcourt_Buyer', avatar: 'PB', content: "Does this work the same way for cars cleared through Tin Can Island port? I've heard the process is different.", timeAgo: '22 mins ago', helpful: 4, isTrusted: false, children: [
          { id: 116, author: 'ExperiencedBuyer', avatar: 'EB', content: "Same process! Tin Can or Apapa, the verification is through the same customs.gov.ng portal.", timeAgo: '18 mins ago', helpful: 6, isTrusted: true, children: [] }
        ] },
        { id: 113, author: 'FirstTimeCar', avatar: 'FC', content: "What about cars brought in through Cotonou? My dealer says the papers are from Benin Republic customs.", timeAgo: '20 mins ago', helpful: 3, isTrusted: false, children: [] },
        { id: 114, author: 'LagosLaw', avatar: 'LL', content: "Also check that the chassis number on the papers matches the one physically stamped on the car body. Scammers sometimes swap papers between cars.", timeAgo: '15 mins ago', helpful: 9, isTrusted: true, children: [] },
        { id: 115, author: 'BudgetCarNg', avatar: 'BC', content: "Adding to this: you can also visit the nearest customs area command physically with the papers. They'll verify on the spot for free.", timeAgo: '10 mins ago', helpful: 6, isTrusted: false, children: [] }
      ] },
      { id: 102, author: 'CarDealer_Mike', avatar: 'CM', content: "Also check the Form M number on the papers. You can verify at any CBN-approved bank. If the dealer refuses to let you verify, walk away immediately.", timeAgo: '1 hour ago', helpful: 23, isTrusted: true, children: [] },
      { id: 103, author: 'Tunde_Abuja', avatar: 'TA', content: "I almost got caught with fake papers last year. The hologram was missing on the customs sticker. Always verify in person at the nearest customs office.", timeAgo: '45 mins ago', helpful: 8, isTrusted: false, children: [
        { id: 108, author: 'SafeBuyer', avatar: 'SB', content: "What happened when you found out? Did the dealer refund you?", timeAgo: '30 mins ago', helpful: 2, isTrusted: false, children: [
          { id: 109, author: 'Tunde_Abuja', avatar: 'TA', content: "Luckily I caught it before paying. The dealer claimed it was a 'printing error' lol. I walked away immediately.", timeAgo: '20 mins ago', helpful: 14, isTrusted: false, children: [] }
        ] }
      ] }
    ]
  },
  {
    id: 2,
    title: 'Just got scammed on Jiji - learn from my mistake',
    category: 'Scam Alerts',
    author: 'Victim_123',
    avatar: 'V1',
    content: "Brothers and sisters, I paid ₦1.2M deposit for a car I saw on Jiji. The 'dealer' had great reviews (which turned out to be fake). He asked me to transfer money before inspection. After payment, he blocked my number. I've reported to the police but chances are slim. Please NEVER pay before physically seeing the car!",
    views: 1234,
    likes: 67,
    createdAt: '5 hours ago',
    isHot: true,
    isPinned: true,
    tags: ['scam', 'jiji', 'warning'],
    replies: [
      { id: 201, author: 'Admin_CarConnect', avatar: 'AC', content: "Sorry to hear this. We've flagged this dealer in our system. Everyone please report suspicious listings. Golden rule: NEVER pay before inspection!", timeAgo: '4 hours ago', helpful: 89, isTrusted: true, children: [
        { id: 204, author: 'Victim_123', avatar: 'V1', content: "Thank you admin. I've sent you all the details via DM including the account number he used.", timeAgo: '3 hours 30 mins ago', helpful: 12, isTrusted: false, children: [
          { id: 205, author: 'Admin_CarConnect', avatar: 'AC', content: "Received. We've shared with our network. This account has been reported to the bank as well.", timeAgo: '3 hours ago', helpful: 34, isTrusted: true, children: [] }
        ] }
      ] },
      { id: 202, author: 'LegalAdvice_NG', avatar: 'LA', content: "File a report at the nearest EFCC office too, not just police. Also report to Jiji directly with all evidence - screenshots, account details, chat history.", timeAgo: '3 hours ago', helpful: 56, isTrusted: true, children: [
        { id: 206, author: 'PoliceInsider', avatar: 'PI', content: "EFCC is your best bet. Regular police cybercrime unit is overwhelmed. EFCC has been recovering funds lately.", timeAgo: '2 hours 30 mins ago', helpful: 18, isTrusted: false, children: [] }
      ] },
      { id: 203, author: 'Chidi_Lagos', avatar: 'CL', content: "This is why I only buy from verified dealers on CarConnect. The verification system here actually works.", timeAgo: '2 hours ago', helpful: 34, isTrusted: false, children: [] }
    ]
  },
  {
    id: 3,
    title: 'Is ₦2.8M a good price for 2015 Camry?',
    category: 'Buy/Sell Talk',
    author: 'Chidi_Abuja',
    avatar: 'CA',
    content: "Found a 2015 Toyota Camry SE, foreign used, 78,000km. Dealer is asking ₦2.8M. Is this a fair price? The car looks clean but I want to make sure I'm not overpaying. Located in Abuja.",
    views: 678,
    likes: 8,
    createdAt: '1 day ago',
    isHot: false,
    isPinned: false,
    tags: ['pricing', 'toyota', 'camry'],
    replies: [
      { id: 301, author: 'MarketExpert', avatar: 'ME', content: "For Abuja, that's actually a decent price. In Lagos you might find it for ₦2.5-2.7M but Abuja prices are typically 10-15% higher. Check the engine and AC thoroughly.", timeAgo: '20 hours ago', helpful: 15, isTrusted: true, children: [] },
      { id: 302, author: 'ToyotaFan_NG', avatar: 'TF', content: "2015 Camry SE is solid. At 78k km the engine still has a lot of life. Make sure to do a compression test. ₦2.8M is fair if everything checks out.", timeAgo: '18 hours ago', helpful: 12, isTrusted: false, children: [] }
    ]
  },
  {
    id: 4,
    title: 'Best mechanic workshops in Lekki area?',
    category: 'Maintenance Help',
    author: 'LekiDriver',
    avatar: 'LD',
    content: "Just moved to Lekki and need a reliable mechanic for my 2017 Benz C300. Preferably someone who specializes in European cars. Any recommendations?",
    views: 342,
    likes: 5,
    createdAt: '3 hours ago',
    isHot: false,
    isPinned: false,
    tags: ['mechanic', 'lekki', 'mercedes'],
    replies: [
      { id: 401, author: 'BenzOwner_VI', avatar: 'BV', content: "Try AutoMedics on Admiralty Way. They specialize in Benz and BMW. A bit pricey but they know what they're doing.", timeAgo: '2 hours ago', helpful: 7, isTrusted: false, children: [] },
      { id: 402, author: 'GarageKing', avatar: 'GK', content: "Dayo's Auto on Lekki-Epe Expressway is solid for European cars. Fair prices and they use genuine parts.", timeAgo: '1 hour ago', helpful: 11, isTrusted: true, children: [] }
    ]
  },
  {
    id: 5,
    title: 'Warning: Fake odometer readings at XYZ Motors',
    category: 'Scam Alerts',
    author: 'WhistleBlower',
    avatar: 'WB',
    content: "I recently discovered that the 2016 Accord I bought from a dealer on the mainland had its odometer rolled back from 180,000km to 65,000km. Took it to Honda for service and they showed me the real records. Please be careful and always verify mileage independently!",
    views: 892,
    likes: 43,
    createdAt: '8 hours ago',
    isHot: true,
    isPinned: false,
    tags: ['odometer', 'fraud', 'honda'],
    replies: [
      { id: 501, author: 'MechanicPro', avatar: 'MP', content: "This is very common in Nigeria unfortunately. Always request a VIN check before buying. The real mileage is stored in the car's ECU and can be verified.", timeAgo: '7 hours ago', helpful: 28, isTrusted: true, children: [] },
      { id: 502, author: 'CarDetective', avatar: 'CD', content: "Check the pedals, steering wheel, and driver's seat for wear. A car with 65k km should have minimal wear. If these look worn out, the mileage has likely been tampered with.", timeAgo: '6 hours ago', helpful: 19, isTrusted: true, children: [] }
    ]
  },
  {
    id: 6,
    title: 'Ahmed Motors Review - Bought my first car!',
    category: 'Car Reviews',
    author: 'HappyBuyer_2024',
    avatar: 'HB',
    content: "Just bought a 2018 Toyota Corolla from Ahmed Motors in Berger. The whole process was smooth - they let me bring my mechanic for inspection, papers were clean, and they even helped with registration. Highly recommend!",
    views: 567,
    likes: 32,
    createdAt: '12 hours ago',
    isHot: false,
    isPinned: false,
    tags: ['ahmed-motors', 'review', 'positive'],
    replies: [
      { id: 601, author: 'Ahmed Motors', avatar: 'AM', content: "Thank you for the kind review! We're glad you had a great experience. Enjoy your new Corolla and don't hesitate to reach out if you need anything.", timeAgo: '11 hours ago', helpful: 15, isTrusted: true, children: [] },
      { id: 602, author: 'BuyerKunle', avatar: 'BK', content: "I also bought from them 6 months ago. Can confirm they're legit. Good after-sale support too.", timeAgo: '10 hours ago', helpful: 8, isTrusted: false, children: [] }
    ]
  },
  {
    id: 7,
    title: 'DIY: How to change your car AC filter (save ₦15k)',
    category: 'Maintenance Help',
    author: 'DIY_Mechanic',
    avatar: 'DM',
    content: "Most mechanics charge ₦15-20k for AC filter replacement including the filter. You can buy the filter for ₦3-5k and do it yourself in 10 minutes. Here's how: 1. Open your glove box fully. 2. Remove the stopper arm. 3. Squeeze the sides to release the glove box. 4. You'll see the filter housing. 5. Slide out the old filter and put in the new one. Works for most Toyota, Honda, and Hyundai models.",
    views: 1567,
    likes: 89,
    createdAt: '2 days ago',
    isHot: true,
    isPinned: false,
    tags: ['diy', 'ac-filter', 'maintenance', 'savings'],
    replies: [
      { id: 701, author: 'NaijaDriver', avatar: 'ND', content: "This saved me money! Did it on my 2014 Camry in literally 5 minutes. Thanks for the guide!", timeAgo: '1 day ago', helpful: 23, isTrusted: false, children: [] },
      { id: 702, author: 'MechanicPro', avatar: 'MP', content: "Great guide! Just want to add - make sure you get the right filter size for your model. Wrong size means poor filtration.", timeAgo: '1 day ago', helpful: 15, isTrusted: true, children: [] },
      { id: 703, author: 'CheapFixes', avatar: 'CF', content: "Where can I buy the filters? Any recommended shops in Lagos?", timeAgo: '12 hours ago', helpful: 2, isTrusted: false, children: [
        { id: 704, author: 'DIY_Mechanic', avatar: 'DM', content: "Ladipo Market in Mushin has everything. Ask for 'cabin filter' and specify your car model. Should be ₦3-5k depending on the brand.", timeAgo: '10 hours ago', helpful: 8, isTrusted: false, children: [
          { id: 705, author: 'CheapFixes', avatar: 'CF', content: "Thanks! Going there this weekend. Any specific stall to look for?", timeAgo: '8 hours ago', helpful: 1, isTrusted: false, children: [
            { id: 706, author: 'DIY_Mechanic', avatar: 'DM', content: "Look for 'Alhaji Parts' in Section B. Tell them I sent you, they'll give you good price.", timeAgo: '6 hours ago', helpful: 4, isTrusted: false, children: [] }
          ] }
        ] },
        { id: 707, author: 'OnlineShopper', avatar: 'OS', content: "You can also find them on Jumia. Slightly more expensive but delivered to your door.", timeAgo: '9 hours ago', helpful: 3, isTrusted: false, children: [] }
      ] }
    ]
  },
  {
    id: 8,
    title: 'Honest review of Kunle Autos - mixed experience',
    category: 'Car Reviews',
    author: 'RealistBuyer',
    avatar: 'RB',
    content: "Bought a 2016 Honda Accord from Kunle Autos. The car itself was as described, but the process took longer than expected. They promised 3 days for papers but it took 2 weeks. Also had to push for the spare key they promised. Car is good though, so 3/5 stars overall.",
    views: 423,
    likes: 14,
    createdAt: '1 day ago',
    isHot: false,
    isPinned: false,
    tags: ['kunle-autos', 'review', 'mixed'],
    replies: [
      { id: 801, author: 'SameBro', avatar: 'SB', content: "Similar experience. Good cars but the admin/paperwork side is slow. You need to keep following up.", timeAgo: '20 hours ago', helpful: 9, isTrusted: false, children: [] }
    ]
  },
  {
    id: 9,
    title: 'When to change timing belt? Danger signs to watch',
    category: 'Maintenance Help',
    author: 'MechanicPro',
    avatar: 'MP',
    content: "A lot of people neglect their timing belt until it snaps - and that can destroy your engine (especially on interference engines). Here are danger signs: 1. High-pitched whining from the engine. 2. Engine misfires. 3. Oil leaking from front of engine. 4. Car won't start. Change every 100,000km or 5 years, whichever comes first!",
    views: 2134,
    likes: 112,
    createdAt: '3 days ago',
    isHot: true,
    isPinned: false,
    tags: ['timing-belt', 'engine', 'critical'],
    replies: [
      { id: 901, author: 'SurvivorStory', avatar: 'SS', content: "My timing belt snapped on Third Mainland Bridge. Engine was completely destroyed. ₦800k repair. Please take this seriously people!", timeAgo: '2 days ago', helpful: 67, isTrusted: false, children: [] },
      { id: 902, author: 'ToyotaFan_NG', avatar: 'TF', content: "Good info. Note that most modern Toyotas use timing chains instead of belts, which last much longer. But Hondas still commonly use belts.", timeAgo: '2 days ago', helpful: 34, isTrusted: false, children: [] }
    ]
  },
  {
    id: 10,
    title: 'Scam alert: Fake bank draft for car payment',
    category: 'Scam Alerts',
    author: 'DealerAlert',
    avatar: 'DA',
    content: "Fellow dealers beware! Someone has been going around with fake bank drafts to buy cars. The drafts look 100% genuine but bounce after 2-3 days. They target high-value cars (₦5M+). Always wait for draft to clear before releasing the car!",
    views: 756,
    likes: 38,
    createdAt: '6 hours ago',
    isHot: true,
    isPinned: false,
    tags: ['bank-draft', 'dealers', 'fraud'],
    replies: [
      { id: 1001, author: 'DealerBros', avatar: 'DB', content: "This happened to a colleague in Ikeja last week. Lost a Lexus RX. We now insist on direct bank transfer only.", timeAgo: '5 hours ago', helpful: 22, isTrusted: false, children: [] }
    ]
  },
  {
    id: 11,
    title: 'Best budget cars under ₦2M in 2026?',
    category: 'Buy/Sell Talk',
    author: 'BudgetBuyer',
    avatar: 'BB',
    content: "Looking for recommendations for reliable cars under ₦2M. I need something for daily commute in Lagos traffic. Fuel economy is important. What are the best options right now?",
    views: 1890,
    likes: 45,
    createdAt: '4 hours ago',
    isHot: true,
    isPinned: false,
    tags: ['budget', 'recommendations', '2026'],
    replies: [
      { id: 1101, author: 'MarketExpert', avatar: 'ME', content: "For under ₦2M, your best bets: 1. 2010-2012 Toyota Corolla (₦1.5-1.8M). 2. 2008-2010 Honda Civic (₦1.2-1.5M). 3. 2012-2014 Hyundai Elantra (₦1.3-1.6M). All reliable with good fuel economy.", timeAgo: '3 hours ago', helpful: 56, isTrusted: true, children: [
        { id: 1104, author: 'BudgetBuyer', avatar: 'BB', content: "Thanks! Between the Corolla and Civic, which has cheaper maintenance in the long run?", timeAgo: '2 hours 30 mins ago', helpful: 4, isTrusted: false, children: [
          { id: 1105, author: 'MarketExpert', avatar: 'ME', content: "Corolla hands down. Toyota parts are more available and cheaper in Nigeria. The Civic is a great car but Honda parts cost a bit more.", timeAgo: '2 hours ago', helpful: 19, isTrusted: true, children: [] }
        ] }
      ] },
      { id: 1102, author: 'FuelSaver', avatar: 'FS', content: "Don't sleep on the Kia Rio and Hyundai Accent. Very fuel efficient and parts are cheap in Nigeria.", timeAgo: '2 hours ago', helpful: 18, isTrusted: false, children: [] },
      { id: 1103, author: 'CorrollaGang', avatar: 'CG', content: "2010 Corolla all day. You can't go wrong with Toyota reliability in Lagos traffic.", timeAgo: '1 hour ago', helpful: 12, isTrusted: false, children: [] }
    ]
  },
  {
    id: 12,
    title: 'How to negotiate car price like a pro',
    category: 'Buy/Sell Talk',
    author: 'NegotiationKing',
    avatar: 'NK',
    content: "After buying 5 cars over 10 years, here are my negotiation tips: 1. Never show excitement. 2. Always point out faults (even minor ones). 3. Research market price BEFORE visiting dealer. 4. Be ready to walk away - this is your strongest weapon. 5. Visit on weekdays when dealers are less busy. 6. Bring cash if possible - dealers give discounts for immediate payment.",
    views: 3456,
    likes: 156,
    createdAt: '5 days ago',
    isHot: false,
    isPinned: true,
    tags: ['negotiation', 'tips', 'buying-guide'],
    replies: [
      { id: 1201, author: 'DealerInsider', avatar: 'DI', content: "As a dealer, I can confirm #4 is the most effective. When a buyer walks away, we almost always call back with a better offer.", timeAgo: '4 days ago', helpful: 89, isTrusted: true, children: [] },
      { id: 1202, author: 'FirstTimeBuyer', avatar: 'FB', content: "Used these tips yesterday and saved ₦200k on a Camry. The walking away technique really works!", timeAgo: '3 days ago', helpful: 45, isTrusted: false, children: [] },
      { id: 1203, author: 'SavvyShopper', avatar: 'SV', content: "I'd add: always check the car's history and condition first. A good deal on a problematic car is still a bad deal.", timeAgo: '2 days ago', helpful: 23, isTrusted: false, children: [] }
    ]
  },
  {
    id: 13,
    title: 'Rainy season car maintenance checklist',
    category: 'Maintenance Help',
    author: 'RainReady',
    avatar: 'RR',
    content: "Rainy season is here! Make sure your car is ready: 1. Check wiper blades (replace if streaking). 2. Test all lights. 3. Check tire tread depth. 4. Inspect brake pads. 5. Clean and treat rubber seals. 6. Check battery terminals for corrosion. 7. Apply rain repellent to windscreen. 8. Keep an emergency kit in the trunk.",
    views: 987,
    likes: 67,
    createdAt: '1 day ago',
    isHot: false,
    isPinned: false,
    tags: ['rainy-season', 'checklist', 'maintenance'],
    replies: [
      { id: 1301, author: 'FloodSurvivor', avatar: 'FV', content: "Also avoid driving through flooded roads! My car got hydrolocked last year - ₦400k to fix the engine.", timeAgo: '18 hours ago', helpful: 34, isTrusted: false, children: [] },
      { id: 1302, author: 'MechanicPro', avatar: 'MP', content: "Great list! I'd add: check your AC drain tube. Blocked drain causes water to pool inside the car, leading to bad smell and rust.", timeAgo: '12 hours ago', helpful: 21, isTrusted: true, children: [] }
    ]
  },
  {
    id: 14,
    title: 'Best Cars Lagos - Excellent experience!',
    category: 'Car Reviews',
    author: 'SatisfiedCustomer',
    avatar: 'SC',
    content: "Just bought a 2019 Lexus ES from Best Cars Lagos on VI. From test drive to final paperwork, everything was professional. They gave me full service history, let me do independent inspection, and even offered a 30-day warranty. This is how car dealerships should operate in Nigeria!",
    views: 645,
    likes: 28,
    createdAt: '2 days ago',
    isHot: false,
    isPinned: false,
    tags: ['best-cars-lagos', 'positive', 'lexus'],
    replies: [
      { id: 1401, author: 'LexusFan', avatar: 'LF', content: "How much did you pay if you don't mind sharing? I'm looking at a similar model.", timeAgo: '1 day ago', helpful: 5, isTrusted: false, children: [] },
      { id: 1402, author: 'SatisfiedCustomer', avatar: 'SC', content: "Got it for ₦12.5M. Market price was around ₦13-14M so I think it was fair.", timeAgo: '1 day ago', helpful: 8, isTrusted: false, children: [] }
    ]
  },
  {
    id: 15,
    title: 'Warning signs your car battery is dying',
    category: 'Maintenance Help',
    author: 'BatteryExpert',
    avatar: 'BE',
    content: "Don't get stranded! Watch for these signs: 1. Slow engine crank when starting. 2. Dashboard lights dimming. 3. Swollen battery case. 4. Battery is more than 3 years old. 5. Electrical issues (windows slow, radio cutting out). 6. Rotten egg smell from battery. If you notice 2+ of these, replace your battery ASAP. A good battery costs ₦25-45k - much cheaper than getting stranded!",
    views: 1234,
    likes: 72,
    createdAt: '4 days ago',
    isHot: false,
    isPinned: false,
    tags: ['battery', 'warning-signs', 'maintenance'],
    replies: [
      { id: 1501, author: 'StrandedOnce', avatar: 'SO', content: "My battery died at 11pm on the highway. Worst experience ever. Now I replace every 2.5 years just to be safe.", timeAgo: '3 days ago', helpful: 18, isTrusted: false, children: [] },
      { id: 1502, author: 'BatteryExpert', avatar: 'BE', content: "Pro tip: Buy from authorized dealers (Sollatek, Mercury) and keep the receipt. Most come with 12-18 month warranty.", timeAgo: '3 days ago', helpful: 25, isTrusted: true, children: [] }
    ]
  }
];

// Seed comments per car — each car gets its own unique discussion
const initialCarCommentsMap = {
  1: [ // Toyota Camry - Ahmed Motors
    { id: 101, author: 'Chidi_Lagos', avatar: 'CL', content: 'Boss, has this car been in any accident? The front bumper looks slightly misaligned in photo 3.', timeAgo: '2 days ago', helpful: 3, children: [
      { id: 102, author: 'Ahmed Motors', avatar: 'AM', isDealer: true, content: 'Good observation! No accident. That\'s just the angle of the photo. You\'re welcome to come inspect physically.', timeAgo: '2 days ago', helpful: 12, children: [] }
    ]},
    { id: 103, author: 'Tunde_Abuja', avatar: 'TA', content: 'Anyone bought from Ahmed Motors before? Are they legit?', timeAgo: '3 days ago', helpful: 8, children: [
      { id: 104, author: 'Kunle_VI', avatar: 'KV', content: 'Yes bro, bought my Accord from them last month. Smooth transaction, car exactly as described.', timeAgo: '3 days ago', helpful: 15, children: [] }
    ]}
  ],
  2: [ // Honda Accord - Kunle Autos
    { id: 201, author: 'Bola_Ikeja', avatar: 'BI', content: 'What\'s the last service date for this Accord? And has the timing belt been changed?', timeAgo: '1 day ago', helpful: 5, children: [
      { id: 202, author: 'Kunle Autos', avatar: 'KA', isDealer: true, content: 'Last serviced December 2025. Timing belt was changed at 60,000 km. Full service history available on request.', timeAgo: '1 day ago', helpful: 9, children: [] }
    ]},
    { id: 203, author: 'Sola_PH', avatar: 'SP', content: 'The minor scratch on rear bumper — is it deep or just surface level? Can it be buffed out?', timeAgo: '3 days ago', helpful: 4, children: [] }
  ],
  3: [ // Mercedes C-Class - Best Cars Lagos
    { id: 301, author: 'Emeka_VI', avatar: 'EV', content: 'Beautiful car! Too bad it\'s already sold. Do you have any other C-Class in stock?', timeAgo: '5 days ago', helpful: 7, children: [
      { id: 302, author: 'Best Cars Lagos', avatar: 'BC', isDealer: true, content: 'Thank you! We have a 2018 C200 coming in next week. Follow our page for updates.', timeAgo: '4 days ago', helpful: 11, children: [] }
    ]}
  ],
  4: [ // Lexus RX 350 - Ahmed Motors
    { id: 401, author: 'Ada_Lekki', avatar: 'AL', content: 'Is this the 2018 facelift model or pre-facelift? The grille looks like the updated version.', timeAgo: '1 day ago', helpful: 6, children: [
      { id: 402, author: 'Ahmed Motors', avatar: 'AM', isDealer: true, content: 'Yes ma, this is the 2018 facelift (F-Sport package). Full LED headlamps, updated infotainment. Come and see for yourself!', timeAgo: '1 day ago', helpful: 14, children: [] }
    ]},
    { id: 403, author: 'Dayo_Abuja', avatar: 'DA', content: 'At 32k km this is really low mileage for the price. Very tempting!', timeAgo: '2 days ago', helpful: 10, children: [] }
  ],
  5: [ // Toyota Corolla - Kunle Autos
    { id: 501, author: 'Ngozi_Berger', avatar: 'NB', content: 'Brand new at this price? Is this the base model or XLE trim?', timeAgo: '12 hours ago', helpful: 3, children: [
      { id: 502, author: 'Kunle Autos', avatar: 'KA', isDealer: true, content: 'This is the LE trim with alloy wheels, touchscreen, and Apple CarPlay. Great value for money!', timeAgo: '10 hours ago', helpful: 5, children: [] }
    ]}
  ],
  6: [ // BMW X5 - Best Cars Lagos
    { id: 601, author: 'Femi_Mainland', avatar: 'FM', content: 'Diesel X5 in Lagos? How easy is it to find diesel mechanics and parts here?', timeAgo: '4 days ago', helpful: 12, children: [
      { id: 602, author: 'Kola_Lekki', avatar: 'KL', content: 'Bro the N57 diesel engine is actually very reliable. Parts are available at Trade Fair. I run one daily no issues.', timeAgo: '3 days ago', helpful: 8, children: [] }
    ]},
    { id: 603, author: 'Yemi_VI', avatar: 'YV', content: 'This car is gorgeous but ₦12M is steep. Any room for negotiation?', timeAgo: '2 days ago', helpful: 6, children: [] }
  ],
  7: [ // Honda CR-V - Ahmed Motors
    { id: 701, author: 'Ibrahim_Berger', avatar: 'IB', content: 'Manual CR-V is hard to find these days. Is the clutch still strong?', timeAgo: '5 days ago', helpful: 4, children: [
      { id: 702, author: 'Ahmed Motors', avatar: 'AM', isDealer: true, content: 'Clutch was replaced at 80,000 km so it\'s still fresh. Very smooth gear engagement.', timeAgo: '5 days ago', helpful: 7, children: [] }
    ]},
    { id: 703, author: 'Grace_PH', avatar: 'GP', content: 'The AC needing regas — how much does that typically cost to fix?', timeAgo: '3 days ago', helpful: 9, children: [
      { id: 704, author: 'MechanicJoe', avatar: 'MJ', content: 'AC regas is about ₦15-25k depending on the gas type. Very minor fix.', timeAgo: '2 days ago', helpful: 18, children: [] }
    ]}
  ]
};

// Fallback for any car without seed comments
const initialCarComments = [];

// Numeric input with local state for smooth typing (syncs on blur or Enter)
const NumericInput = ({ value, onChange, placeholder, className }) => {
  const [local, setLocal] = useState(value);
  const focusedRef = useRef(false);
  const timerRef = useRef(null);
  useEffect(() => { if (!focusedRef.current) setLocal(value); }, [value]);
  useEffect(() => { return () => { if (timerRef.current) clearTimeout(timerRef.current); }; }, []);
  const handleChange = (e) => {
    const v = e.target.value.replace(/[^0-9]/g, '');
    setLocal(v);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => onChange(v), 600);
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      placeholder={placeholder}
      value={local}
      onChange={handleChange}
      onFocus={() => { focusedRef.current = true; }}
      onBlur={() => { focusedRef.current = false; if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; } onChange(local); }}
      onKeyDown={e => { if (e.key === 'Enter') { if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null; } onChange(local); e.target.blur(); } }}
      className={className}
    />
  );
};

// ── ShareMenu: popover with WhatsApp / Facebook / Twitter / Copy ──────────
const ShareMenu = ({ text, url, onClose }) => {
  const [copied, setCopied] = useState(false);

  const platforms = [
    { key: 'whatsapp', label: 'WhatsApp',   bg: 'bg-green-500 hover:bg-green-600', icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    )},
    { key: 'facebook', label: 'Facebook',   bg: 'bg-blue-600 hover:bg-blue-700',   icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>
    )},
    { key: 'twitter',  label: 'X (Twitter)', bg: 'bg-black hover:bg-neutral-800',  icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
    )},
    { key: 'copy', label: copied ? 'Copied!' : 'Copy', bg: copied ? 'bg-green-600' : 'bg-gray-500 hover:bg-gray-600', icon: copied
      ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
    },
  ];

  const encoded = encodeURIComponent(text);
  const pageUrl = encodeURIComponent(window.location.href);
  const getUrl = (key) => {
    if (key === 'whatsapp') return `https://wa.me/?text=${encoded}`;
    if (key === 'facebook') return `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}&quote=${encoded}`;
    if (key === 'twitter')  return `https://twitter.com/intent/tweet?text=${encoded}`;
    return null;
  };

  const copyToClipboard = (str) => {
    // Modern API (desktop + most mobile)
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(str);
    }
    // Fallback for older/mobile browsers
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = str;
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy') ? resolve() : reject();
      } catch {
        reject();
      } finally {
        document.body.removeChild(ta);
      }
    });
  };

  const handleClick = (key) => {
    if (key === 'copy') {
      copyToClipboard(url || text).then(() => {
        setCopied(true);
        setTimeout(() => { setCopied(false); onClose(); }, 1500);
      }).catch(() => {
        // If both methods fail, still show copied feedback optimistically
        setCopied(true);
        setTimeout(() => { setCopied(false); onClose(); }, 1500);
      });
    } else {
      window.open(getUrl(key), '_blank', 'noopener,noreferrer');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center" onClick={onClose}>
      <div
        className="w-full max-w-md bg-white dark:bg-[#0b0b0b] rounded-t-2xl p-5 shadow-xl border-t border-gray-200 dark:border-[#473d1e] animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-10 h-1 bg-gray-200 dark:bg-[#473d1e] rounded-full mx-auto mb-4" />
        <p className="text-sm font-semibold text-gray-500 dark:text-[#9d8743] uppercase tracking-wide mb-4">Share listing via</p>
        <div className="grid grid-cols-4 gap-3">
          {platforms.map(p => (
            <button
              key={p.key}
              onClick={() => handleClick(p.key)}
              className={`${p.bg} text-white rounded-2xl py-4 flex flex-col items-center gap-2 transition-all duration-200`}
            >
              {p.icon}
              <span className="text-[11px] font-semibold leading-tight text-center">{p.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// Standalone Range Filter Bottom Sheet (uses local state for smooth typing)
const RangeFilterSheet = ({ title, minLabel, maxLabel, minPlaceholder, maxPlaceholder, range, setRange, presets, onClose }) => {
  const [localMin, setLocalMin] = useState(range.min);
  const [localMax, setLocalMax] = useState(range.max);
  const inputClass = "w-full border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none";

  return (
    <div className="fixed inset-0 bg-black/50 z-[60]" onClick={onClose} onTouchMove={e => e.stopPropagation()}>
      <div
        className="absolute bottom-0 left-0 right-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl max-h-[80vh] flex flex-col animate-slide-up"
        style={{ marginBottom: '60px' }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 pb-2 shrink-0">
          <h3 className="text-lg font-bold dark:text-[#efe9d8]">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
            <X size={20} className="text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0" />
          </button>
        </div>
        <div className="px-5 pb-5 overflow-y-auto flex-1 overscroll-contain">
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-xs text-gray-500 dark:text-[#c2ae70] mb-1 block">{minLabel}</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder={minPlaceholder}
                  value={localMin}
                  onChange={e => setLocalMin(e.target.value.replace(/[^0-9]/g, ''))}
                  className={inputClass}
                />
              </div>
              <div className="flex items-end pb-3 text-gray-400 dark:text-[#efe9d8]0">—</div>
              <div className="flex-1">
                <label className="text-xs text-gray-500 dark:text-[#c2ae70] mb-1 block">{maxLabel}</label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder={maxPlaceholder}
                  value={localMax}
                  onChange={e => setLocalMax(e.target.value.replace(/[^0-9]/g, ''))}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-[#c2ae70] mb-2">Quick select:</p>
              <div className="grid grid-cols-2 gap-2">
                {presets.map(preset => (
                  <button
                    key={preset.label}
                    onClick={() => { setLocalMin(preset.min); setLocalMax(preset.max); }}
                    className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                      localMin === preset.min && localMax === preset.max
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { setRange({ min: '', max: '' }); onClose(); }}
                className="flex-1 py-2.5 rounded-lg border border-gray-300 text-gray-600 dark:text-[#c2ae70] font-medium text-sm"
              >
                Clear
              </button>
              <button
                onClick={() => { setRange({ min: localMin, max: localMax }); onClose(); }}
                className="flex-1 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Wrapper components for each range filter
const PriceFilterSheet = ({ onClose, priceRange, setPriceRange }) => (
  <RangeFilterSheet
    title="Price Range"
    minLabel="Min Price (₦)"
    maxLabel="Max Price (₦)"
    minPlaceholder="e.g. 1000000"
    maxPlaceholder="e.g. 5000000"
    range={priceRange}
    setRange={setPriceRange}
    presets={[
      { label: 'Under ₦3M', min: '', max: '3000000' },
      { label: '₦3M - ₦5M', min: '3000000', max: '5000000' },
      { label: '₦5M - ₦10M', min: '5000000', max: '10000000' },
      { label: 'Above ₦10M', min: '10000000', max: '' },
    ]}
    onClose={onClose}
  />
);

const YearFilterSheet = ({ onClose, yearRange, setYearRange }) => (
  <RangeFilterSheet
    title="Year of Manufacture"
    minLabel="From Year"
    maxLabel="To Year"
    minPlaceholder="e.g. 2010"
    maxPlaceholder="e.g. 2026"
    range={yearRange}
    setRange={setYearRange}
    presets={[
      { label: '2020 - 2026', min: '2020', max: '2026' },
      { label: '2015 - 2019', min: '2015', max: '2019' },
      { label: '2010 - 2014', min: '2010', max: '2014' },
      { label: '2005 - 2009', min: '2005', max: '2009' },
    ]}
    onClose={onClose}
  />
);

const MileageFilterSheet = ({ onClose, mileageRange, setMileageRange }) => (
  <RangeFilterSheet
    title="Mileage (km)"
    minLabel="Min (km)"
    maxLabel="Max (km)"
    minPlaceholder="e.g. 0"
    maxPlaceholder="e.g. 100000"
    range={mileageRange}
    setRange={setMileageRange}
    presets={[
      { label: 'Under 50,000 km', min: '', max: '50000' },
      { label: '50k - 100k km', min: '50000', max: '100000' },
      { label: '100k - 150k km', min: '100000', max: '150000' },
      { label: 'Above 150k km', min: '150000', max: '' },
    ]}
    onClose={onClose}
  />
);

// currentUser is now provided by AuthContext (see useAuth() in App component)

// Pure helper functions (no state dependencies)
const getCategoryColor = (cat) => {
  const map = {
    'Buy/Sell Talk': 'bg-blue-100 text-blue-600',
    'Scam Alerts': 'bg-red-100 text-red-600',
    'Car Reviews': 'bg-yellow-100 text-yellow-700',
    'Maintenance Help': 'bg-green-100 text-green-600',
    'Dealer Corner': 'bg-purple-100 text-purple-600',
  };
  return map[cat] || 'bg-gray-100 dark:bg-[#262222] text-gray-600';
};

const TAG_OPTIONS = ['Toyota', 'Honda', 'Lexus', 'Mercedes-Benz', 'BMW', 'Hyundai', 'Kia', 'Ford', 'Nissan', 'Camry', 'Corolla', 'Accord', 'Civic', 'CR-V', 'RAV4', 'Highlander', 'GLE', 'C-Class', 'RX'];

const NewTopicModal = React.memo(({ onClose, onSubmit, currentUser }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Buy/Sell Talk');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState([]);
  const [customTagInput, setCustomTagInput] = useState('');

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) return;
    onSubmit({ title: title.trim(), category, content: content.trim(), tags: [...tags] });
    setTitle('');
    setCategory('Car Discussions');
    setContent('');
    setTags([]);
    setCustomTagInput('');
  };

  const addCustomTag = () => {
    const tag = customTagInput.trim().toLowerCase();
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags(prev => [...prev, tag]);
      setCustomTagInput('');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" onClick={onClose}>
      <div className="w-full bg-white dark:bg-[#0b0b0b] rounded-t-2xl animate-slide-up max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b flex items-center justify-between sticky top-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl z-10">
          <h2 className="font-bold text-lg dark:text-[#efe9d8]">New Topic</h2>
          <button onClick={onClose} className="text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 pb-24 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Title</label>
            <input
              type="text"
              placeholder="What's your question or topic?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-[#262222] dark:border-[#6b5c2e] dark:text-[#efe9d8]"
            >
              <option>Buy/Sell Talk</option>
              <option>Car Reviews</option>
              <option>Maintenance Help</option>
              <option>Scam Alerts</option>
              <option>Dealer Corner</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Tags <span className="text-gray-400 font-normal">(optional, max 5)</span></label>
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {tags.map(tag => (
                  <span key={tag} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full flex items-center gap-1 font-medium">
                    #{tag}
                    <button onClick={() => setTags(prev => prev.filter(t => t !== tag))} className="hover:text-red-500 ml-0.5">
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-1.5 mb-2">
              {TAG_OPTIONS.filter(t => !tags.includes(t.toLowerCase())).map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    if (tags.length < 5) {
                      setTags(prev => [...prev, tag.toLowerCase()]);
                    }
                  }}
                  disabled={tags.length >= 5}
                  className="text-xs px-2 py-1 rounded-full border border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add custom tag..."
                value={customTagInput}
                onChange={(e) => setCustomTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addCustomTag();
                  }
                }}
                className="flex-1 border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={addCustomTag}
                disabled={!customTagInput.trim() || tags.length >= 5}
                className="bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Add
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Content</label>
            <textarea
              placeholder="Describe your question or share your experience..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="3"
              className="w-full border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
            <User size={14} />
            <span>Posting as {currentUser?.name}</span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!title.trim() || !content.trim()}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            Post Topic
          </button>
        </div>
      </div>
    </div>
  );
});

const MyListingsPanel = React.memo(({ listings, onClose, onMarkSold, onRelist, onDelete, onEdit, formatPrice }) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [soldConfirmId, setSoldConfirmId] = useState(null);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" onClick={onClose}>
      <div className="w-full bg-white dark:bg-[#0b0b0b] rounded-t-2xl animate-slide-up max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b dark:border-[#473d1e] flex items-center justify-between sticky top-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl z-10">
          <div>
            <h2 className="font-bold text-lg dark:text-[#efe9d8]">My Listings</h2>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{listings.length} {listings.length === 1 ? 'listing' : 'listings'}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 pb-24 space-y-3">
          {listings.length === 0 ? (
            <div className="text-center py-8">
              <Car size={40} className="mx-auto text-gray-300 dark:text-[#9d8743] mb-3" />
              <p className="text-gray-500 dark:text-[#c2ae70] font-medium">No listings yet</p>
              <p className="text-gray-400 dark:text-[#efe9d8]0 text-sm mt-1">Cars you list will appear here</p>
            </div>
          ) : (
            listings.map(car => (
              <div key={car.id} className="bg-gray-50 dark:bg-[#262222]/60 rounded-xl border border-gray-200 dark:border-[#473d1e] overflow-hidden">
                <div className="flex gap-3 p-3">
                  <img
                    src={(car.images || [])[0]}
                    alt={`${car.year} ${car.make} ${car.model}`}
                    className="w-20 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm truncate dark:text-[#efe9d8] dark:text-[#efe9d8]">{car.year} {car.make} {car.model}</h3>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                        car.status === 'Sold' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {car.status === 'Sold' ? 'Sold' : 'Active'}
                      </span>
                    </div>
                    <p className="text-blue-600 font-bold text-sm">{formatPrice(car.price)}</p>
                    <p className="text-[10px] text-gray-400 dark:text-[#efe9d8]0 mt-0.5">{car.location} · {car.mileage}</p>
                  </div>
                </div>

                {/* Delete confirmation */}
                {deleteConfirmId === car.id ? (
                  <div className="px-3 pb-3">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2.5">
                      <p className="text-xs text-red-700 font-medium mb-2">Delete this listing permanently?</p>
                      <div className="flex gap-2">
                        <button onClick={() => { onDelete(car.id); setDeleteConfirmId(null); }} className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700">Delete</button>
                        <button onClick={() => setDeleteConfirmId(null)} className="text-gray-500 dark:text-[#c2ae70] text-xs px-2 py-1.5">Cancel</button>
                      </div>
                    </div>
                  </div>
                ) : soldConfirmId === car.id ? (
                  <div className="px-3 pb-3">
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2.5">
                      <p className="text-xs text-yellow-700 font-medium mb-2">Mark as sold? It will be hidden from the marketplace.</p>
                      <div className="flex gap-2">
                        <button onClick={() => { onMarkSold(car.id); setSoldConfirmId(null); }} className="bg-yellow-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-yellow-700">Mark Sold</button>
                        <button onClick={() => setSoldConfirmId(null)} className="text-gray-500 dark:text-[#c2ae70] text-xs px-2 py-1.5">Cancel</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex border-t border-gray-200 dark:border-[#473d1e] divide-x divide-gray-200 dark:divide-[#473d1e] dark:divide-[#473d1e]">
                    <button onClick={() => onEdit(car)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-blue-600 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                      <Pencil size={12} /> Edit
                    </button>
                    {car.status !== 'Sold' ? (
                      <button onClick={() => setSoldConfirmId(car.id)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-yellow-600 font-medium hover:bg-yellow-50 dark:hover:bg-yellow-900/30 transition-colors">
                        <CheckCircle size={12} /> Mark Sold
                      </button>
                    ) : (
                      <button onClick={() => onRelist(car.id)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-green-600 font-medium hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors">
                        <RotateCcw size={12} /> Relist
                      </button>
                    )}
                    <button onClick={() => setDeleteConfirmId(car.id)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors">
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
});

const EditListingModal = React.memo(({ car, onClose, onSave }) => {
  const [price, setPrice] = useState(String(car.price));
  const [mileage, setMileage] = useState(car.mileage.replace(/[^0-9]/g, ''));
  const [faults, setFaults] = useState(car.faults || '');
  const [condition, setCondition] = useState(car.condition);
  const [color, setColor] = useState(car.color);

  const handleSave = () => {
    onSave(car.id, {
      price: Number(price),
      mileage: mileage + ' km',
      faults: faults.trim() || 'None',
      condition,
      color,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" onClick={onClose}>
      <div className="w-full bg-white dark:bg-[#0b0b0b] rounded-t-2xl animate-slide-up max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b dark:border-[#473d1e] flex items-center justify-between sticky top-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl z-10">
          <div>
            <h2 className="font-bold text-lg dark:text-[#efe9d8]">Edit Listing</h2>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{car.year} {car.make} {car.model}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 pb-24 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Price (₦)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Mileage (km)</label>
            <input
              type="number"
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-[#262222] dark:text-[#efe9d8]"
            >
              <option>Brand New</option>
              <option>Foreign Used</option>
              <option>Local Used</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Color</label>
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-[#262222] dark:text-[#efe9d8]"
            >
              {['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red', 'Green', 'Brown', 'Gold', 'Other'].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Faults</label>
            <textarea
              value={faults}
              onChange={(e) => setFaults(e.target.value)}
              placeholder="Describe any faults or type 'None'"
              rows="2"
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
            />
          </div>
          <button
            onClick={handleSave}
            disabled={!price || !mileage}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-[#473d1e] disabled:cursor-not-allowed"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
});

const MySwapsPanel = React.memo(({ swaps, onClose, onMarkSwapped, onRelist, onDelete, onEdit, formatPrice }) => {
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [swappedConfirmId, setSwappedConfirmId] = useState(null);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" onClick={onClose}>
      <div className="w-full bg-white dark:bg-[#0b0b0b] rounded-t-2xl animate-slide-up max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b dark:border-[#473d1e] flex items-center justify-between sticky top-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl z-10">
          <div>
            <h2 className="font-bold text-lg dark:text-[#efe9d8]">My Swaps</h2>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{swaps.length} {swaps.length === 1 ? 'swap' : 'swaps'}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 pb-24 space-y-3">
          {swaps.length === 0 ? (
            <div className="text-center py-8">
              <ArrowLeftRight size={40} className="mx-auto text-gray-300 dark:text-[#9d8743] mb-3" />
              <p className="text-gray-500 dark:text-[#c2ae70] font-medium">No swaps yet</p>
              <p className="text-gray-400 dark:text-[#efe9d8]0 text-sm mt-1">Cars you list for swap will appear here</p>
            </div>
          ) : (
            swaps.map(swap => (
              <div key={swap.id} className="bg-gray-50 dark:bg-[#262222]/60 rounded-xl border border-gray-200 dark:border-[#473d1e] overflow-hidden">
                <div className="flex gap-3 p-3">
                  <img
                    src={(swap.myCar.images || [])[0]}
                    alt={`${swap.myCar.year} ${swap.myCar.make} ${swap.myCar.model}`}
                    className="w-20 h-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm truncate dark:text-[#efe9d8] dark:text-[#efe9d8]">{swap.myCar.year} {swap.myCar.make} {swap.myCar.model}</h3>
                      <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${
                        swap.status === 'Swapped' ? 'bg-purple-100 text-purple-600' : 'bg-green-100 text-green-600'
                      }`}>
                        {swap.status === 'Swapped' ? 'Swapped' : 'Active'}
                      </span>
                    </div>
                    <p className="text-purple-600 font-bold text-xs mt-0.5">
                      {swap.iWant.type === 'exact'
                        ? `Wants: ${swap.iWant.year ? swap.iWant.year + ' ' : ''}${swap.iWant.make} ${swap.iWant.model}`
                        : 'Wants: Open to offers'}
                    </p>
                    <p className="text-[10px] text-gray-400 dark:text-[#efe9d8]0 mt-0.5">
                      {swap.terms.type === 'straight' ? 'Straight swap' :
                       swap.terms.type === 'i_add_cash' ? `+ ₦${Number(swap.terms.cashAmount).toLocaleString()} cash` :
                       `Expects ₦${Number(swap.terms.cashAmount).toLocaleString()}`}
                    </p>
                  </div>
                </div>

                {/* Delete confirmation */}
                {deleteConfirmId === swap.id ? (
                  <div className="px-3 pb-3">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-2.5">
                      <p className="text-xs text-red-700 font-medium mb-2">Delete this swap listing permanently?</p>
                      <div className="flex gap-2">
                        <button onClick={() => { onDelete(swap.id); setDeleteConfirmId(null); }} className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700">Delete</button>
                        <button onClick={() => setDeleteConfirmId(null)} className="text-gray-500 dark:text-[#c2ae70] text-xs px-2 py-1.5">Cancel</button>
                      </div>
                    </div>
                  </div>
                ) : swappedConfirmId === swap.id ? (
                  <div className="px-3 pb-3">
                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5">
                      <p className="text-xs text-purple-700 font-medium mb-2">Mark as swapped? It will be hidden from the swap marketplace.</p>
                      <div className="flex gap-2">
                        <button onClick={() => { onMarkSwapped(swap.id); setSwappedConfirmId(null); }} className="bg-purple-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-purple-700">Mark Swapped</button>
                        <button onClick={() => setSwappedConfirmId(null)} className="text-gray-500 dark:text-[#c2ae70] text-xs px-2 py-1.5">Cancel</button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex border-t border-gray-200 dark:border-[#473d1e] divide-x divide-gray-200 dark:divide-[#473d1e] dark:divide-[#473d1e]">
                    <button onClick={() => onEdit(swap)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-blue-600 font-medium hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors">
                      <Pencil size={12} /> Edit
                    </button>
                    {swap.status !== 'Swapped' ? (
                      <button onClick={() => setSwappedConfirmId(swap.id)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-purple-600 font-medium hover:bg-purple-50 dark:hover:bg-purple-900/30 transition-colors">
                        <CheckCircle size={12} /> Mark Swapped
                      </button>
                    ) : (
                      <button onClick={() => onRelist(swap.id)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-green-600 font-medium hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors">
                        <RotateCcw size={12} /> Relist
                      </button>
                    )}
                    <button onClick={() => setDeleteConfirmId(swap.id)} className="flex-1 flex items-center justify-center gap-1 py-2.5 text-xs text-red-500 font-medium hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors">
                      <Trash2 size={12} /> Delete
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
});

const EditSwapModal = React.memo(({ swap, onClose, onSave }) => {
  const [mileage, setMileage] = useState(swap.myCar.mileage.replace(/[^0-9]/g, ''));
  const [faults, setFaults] = useState(swap.myCar.faults || '');
  const [condition, setCondition] = useState(swap.myCar.condition);
  const [color, setColor] = useState(swap.myCar.color);
  const [termsType, setTermsType] = useState(swap.terms.type);
  const [cashAmount, setCashAmount] = useState(swap.terms.cashAmount || '');

  const handleSave = () => {
    onSave(swap.id, {
      myCar: {
        ...swap.myCar,
        mileage: mileage + ' km',
        faults: faults.trim() || 'None',
        condition,
        color,
      },
      terms: {
        type: termsType,
        cashAmount: termsType === 'straight' ? '' : cashAmount,
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end" onClick={onClose}>
      <div className="w-full bg-white dark:bg-[#0b0b0b] rounded-t-2xl animate-slide-up max-h-[85vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-4 border-b dark:border-[#473d1e] flex items-center justify-between sticky top-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl z-10">
          <div>
            <h2 className="font-bold text-lg dark:text-[#efe9d8]">Edit Swap</h2>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{swap.myCar.year} {swap.myCar.make} {swap.myCar.model}</p>
          </div>
          <button onClick={onClose} className="text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 pb-24 space-y-4">
          <h3 className="text-sm font-semibold text-gray-800 dark:text-[#efe9d8]">My Car Details</h3>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Mileage (km)</label>
            <input
              type="number"
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Condition</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-[#262222] dark:text-[#efe9d8]"
            >
              <option>Brand New</option>
              <option>Foreign Used</option>
              <option>Local Used</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Color</label>
            <select
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 bg-white dark:bg-[#262222] dark:text-[#efe9d8]"
            >
              {['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red', 'Green', 'Brown', 'Gold', 'Other'].map(c => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Faults</label>
            <textarea
              value={faults}
              onChange={(e) => setFaults(e.target.value)}
              placeholder="Describe any faults or type 'None'"
              rows="2"
              className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
            />
          </div>

          <h3 className="text-sm font-semibold text-gray-800 dark:text-[#efe9d8] pt-2">Swap Terms</h3>
          <div className="flex gap-2">
            {[
              { value: 'straight', label: 'Straight Swap' },
              { value: 'i_add_cash', label: 'I Add Cash' },
              { value: 'i_expect_cash', label: 'I Expect Cash' },
            ].map(opt => (
              <button
                key={opt.value}
                onClick={() => setTermsType(opt.value)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium border transition-colors ${
                  termsType === opt.value
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-white dark:bg-[#262222] text-gray-600 dark:text-[#c2ae70] border-gray-300 dark:border-[#6b5c2e] hover:border-purple-400'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {termsType !== 'straight' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Cash Amount (₦)</label>
              <input
                type="number"
                value={cashAmount}
                onChange={(e) => setCashAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
              />
            </div>
          )}

          <button
            onClick={handleSave}
            disabled={!mileage || (termsType !== 'straight' && !cashAmount)}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium text-sm hover:bg-purple-700 transition-colors disabled:bg-gray-300 dark:disabled:bg-[#473d1e] disabled:cursor-not-allowed"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
});

const updateReplyInTree = (replies, replyId, updater) => {
  return replies.map(r => {
    if (r.id === replyId) return updater(r);
    if (r.children && r.children.length > 0) {
      return { ...r, children: updateReplyInTree(r.children, replyId, updater) };
    }
    return r;
  });
};

const addReplyToTree = (replies, parentId, newReply) => {
  return replies.map(r => {
    if (r.id === parentId) {
      return { ...r, children: [...(r.children || []), newReply] };
    }
    if (r.children && r.children.length > 0) {
      return { ...r, children: addReplyToTree(r.children, parentId, newReply) };
    }
    return r;
  });
};

const countAllReplies = (replies) => {
  if (!replies) return 0;
  return replies.reduce((sum, r) => sum + 1 + countAllReplies(r.children), 0);
};

// Convert a relative-time string (e.g. "2 hours ago", "3 days ago", "1 month ago")
// into minutes elapsed. Returns Infinity for unrecognised strings so they sort last.
const parseRelativeTime = (str) => {
  if (!str) return Infinity;
  const s = str.toLowerCase().trim();
  // Handle "just now" / "just posted"
  if (s === 'just now' || s === 'just posted') return 0;
  // Match patterns like "50 mins ago", "2 hours ago", "1 day ago", "3 weeks ago", "1 month ago"
  const match = s.match(/^(\d+(?:\.\d+)?)\s*(min|mins|minute|minutes|hour|hours|hr|hrs|day|days|week|weeks|month|months|year|years)/);
  if (!match) return Infinity;
  const n = parseFloat(match[1]);
  const unit = match[2];
  if (unit.startsWith('min'))   return n;
  if (unit.startsWith('hour') || unit.startsWith('hr')) return n * 60;
  if (unit.startsWith('day'))   return n * 60 * 24;
  if (unit.startsWith('week'))  return n * 60 * 24 * 7;
  if (unit.startsWith('month')) return n * 60 * 24 * 30;
  if (unit.startsWith('year'))  return n * 60 * 24 * 365;
  return Infinity;
};

// Walk the full nested reply tree and return the most-recent timeAgo value
// (smallest minutes-ago). Falls back to the topic's own createdAt.
const getLatestActivityTime = (topic) => {
  const walkReplies = (replies) => {
    if (!replies || replies.length === 0) return Infinity;
    return replies.reduce((best, r) => {
      const self = parseRelativeTime(r.timeAgo);
      const child = walkReplies(r.children);
      return Math.min(best, self, child);
    }, Infinity);
  };
  const replyTime = walkReplies(topic.replies);
  // If no replies, fall back to the topic's own creation time
  return replyTime === Infinity ? parseRelativeTime(topic.createdAt) : replyTime;
};

// Return the human-readable timeAgo string of the most recent reply in the tree,
// or null if there are no replies.
const getLatestReplyLabel = (topic) => {
  let bestMinutes = Infinity;
  let bestLabel = null;
  const walk = (replies) => {
    if (!replies) return;
    for (const r of replies) {
      const mins = parseRelativeTime(r.timeAgo);
      if (mins < bestMinutes) { bestMinutes = mins; bestLabel = r.timeAgo; }
      walk(r.children);
    }
  };
  walk(topic.replies);
  return bestLabel;
};

// ── Badge system ────────────────────────────────────────────────────────────

// Manually-assigned role overrides for known community members.
// Keyed by the exact author name string used in topic/reply data.
const KNOWN_ROLES = {
  'Admin_CarConnect':    'admin',
  'CarDealer_Mike':      'dealer',
  'Ahmed Motors':        'dealer',
  'DealerInsider':       'dealer',
  'DealerAlert':         'dealer',
  'DealerBros':          'dealer',
  'MechanicPro':         'mechanic',
  'GarageKing':          'mechanic',
  'DIY_Mechanic':        'mechanic',
  'BenzOwner_VI':        'mechanic',
  'AutoMedics':          'mechanic',
  'CustomsOfficer_Ret':  'mechanic',   // using mechanic as closest "expert" role
  'LegalAdvice_NG':      'verified_buyer',
  'MarketExpert':        'verified_buyer',
  'ExperiencedBuyer':    'verified_buyer',
  'CarDetective':        'verified_buyer',
  'ToyotaFan_NG':        'verified_buyer',
};

// Badge metadata — colour classes and display label for each badge type.
const BADGE_META = {
  admin:          { label: 'Admin',           bg: 'bg-slate-700',    text: 'text-white',           avatarBg: 'bg-slate-700'   },
  dealer:         { label: 'Verified Dealer', bg: 'bg-indigo-100 dark:bg-indigo-900/40',  text: 'text-indigo-700 dark:text-indigo-300', avatarBg: 'bg-indigo-600'  },
  mechanic:       { label: 'Mechanic',        bg: 'bg-sky-100 dark:bg-sky-900/40',        text: 'text-sky-700 dark:text-sky-300',       avatarBg: 'bg-sky-600'     },
  verified_buyer: { label: 'Verified Buyer',  bg: 'bg-emerald-100 dark:bg-emerald-900/40',text: 'text-emerald-700 dark:text-emerald-300',avatarBg: 'bg-emerald-600' },
  top_contributor:{ label: 'Top Contributor', bg: 'bg-orange-100 dark:bg-orange-900/40',  text: 'text-orange-700 dark:text-orange-300', avatarBg: 'bg-orange-500'  },
  active_member:  { label: 'Active Member',   bg: 'bg-blue-100 dark:bg-blue-900/40',      text: 'text-blue-700 dark:text-blue-300',     avatarBg: 'bg-blue-500'    },
  // new_member is intentionally omitted — not shown on posts
};

/**
 * Returns the badge key for a given author name and the full topics list.
 * Role badges take priority over participation badges.
 * Returns null for new members (0-5 posts) — no badge rendered.
 */
const getUserBadge = (authorName, allTopics) => {
  // 1. Role override takes priority
  const role = KNOWN_ROLES[authorName];
  if (role && BADGE_META[role]) return role;

  // 2. Participation badge derived from topic-authoring count
  const postCount = allTopics.filter(t => t.author === authorName).length;
  if (postCount >= 21) return 'top_contributor';
  if (postCount >= 6)  return 'active_member';
  return null; // 0-5 posts — new member, badge suppressed
};

/**
 * Renders a compact badge pill given a badge key.
 * Returns null when badgeKey is null.
 */
const BadgePill = ({ badgeKey }) => {
  if (!badgeKey) return null;
  const m = BADGE_META[badgeKey];
  if (!m) return null;
  return (
    <span className={`inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none ${m.bg} ${m.text} shrink-0`}>
      {badgeKey === 'admin'          && <Shield size={8} />}
      {badgeKey === 'dealer'         && <Store size={8} />}
      {badgeKey === 'mechanic'       && <span className="text-[8px]">🔧</span>}
      {badgeKey === 'verified_buyer' && <CheckCircle size={8} />}
      {badgeKey === 'top_contributor'&& <Star size={8} />}
      {badgeKey === 'active_member'  && <TrendingUp size={8} />}
      {m.label}
    </span>
  );
};

// ────────────────────────────────────────────────────────────────────────────

const sortComments = (replies, mode) => {
  if (!replies || replies.length === 0) return replies;
  const sorted = [...replies].sort((a, b) => {
    if (mode === 'best') return b.helpful - a.helpful;
    if (mode === 'newest') return b.id - a.id;
    if (mode === 'oldest') return a.id - b.id;
    if (mode === 'controversial') return countAllReplies(b.children) - countAllReplies(a.children);
    return 0;
  });
  return sorted.map(r => ({ ...r, children: sortComments(r.children, mode) }));
};

const findReplyById = (replies, id) => {
  for (const r of replies) {
    if (r.id === id) return r;
    if (r.children && r.children.length > 0) {
      const found = findReplyById(r.children, id);
      if (found) return found;
    }
  }
  return null;
};

const removeReplyFromTree = (replies, replyId) => {
  return replies.reduce((acc, r) => {
    if (r.id === replyId) {
      if (r.children && r.children.length > 0) {
        acc.push({ ...r, content: '[deleted]', author: '[deleted]', avatar: '?', isDeleted: true, isTrusted: false });
      }
      return acc;
    }
    if (r.children && r.children.length > 0) {
      acc.push({ ...r, children: removeReplyFromTree(r.children, replyId) });
    } else {
      acc.push(r);
    }
    return acc;
  }, []);
};

// Forum Topic Detail View — defined outside App so React keeps a stable component identity
const ForumTopicView = ({ topic, forumTopics, setForumTopics, likedTopics, handleToggleTopicLike, currentUser, setSelectedTopic, requireAuth, onTagClick, scrollToReplyId, onScrollComplete, handleOpenReport, getReportCount }) => {
  const liveTopic = forumTopics.find(t => t.id === topic.id) || topic;
  const isLiked = likedTopics.includes(liveTopic.id);
  const totalReplies = countAllReplies(liveTopic.replies);

  // All comment-interaction state lives here (not in App) so typing / clicking doesn't remount this component
  const [replyText, setReplyText] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);
  const [threadRootStack, setThreadRootStack] = useState([]);
  const [commentSort, setCommentSort] = useState('best');
  const [likedReplies, setLikedReplies] = useState([]);
  const [collapsedComments, setCollapsedComments] = useState([]);
  const [expandedChildren, setExpandedChildren] = useState([]);
  const [editingReplyId, setEditingReplyId] = useState(null);
  const [editText, setEditText] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [highlightedReplyId, setHighlightedReplyId] = useState(null);

  // Scroll to and briefly highlight the target reply when opened from search
  useEffect(() => {
    if (!scrollToReplyId) return;
    // Small delay to let the DOM render first
    const timer = setTimeout(() => {
      const el = document.querySelector(`[data-reply-id="${scrollToReplyId}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setHighlightedReplyId(scrollToReplyId);
        // Clear highlight after 2.5 s
        setTimeout(() => {
          setHighlightedReplyId(null);
          if (onScrollComplete) onScrollComplete();
        }, 2500);
      }
    }, 150);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollToReplyId]);

  const toggleCollapse = (replyId) => {
    setCollapsedComments(prev => prev.includes(replyId) ? prev.filter(id => id !== replyId) : [...prev, replyId]);
  };
  const toggleExpandChildren = (replyId) => {
    setExpandedChildren(prev => prev.includes(replyId) ? prev.filter(id => id !== replyId) : [...prev, replyId]);
  };
  const INITIAL_CHILDREN_SHOWN = 3;

  const isInSubThread = threadRootStack.length > 0;
  let threadRootReply = null;
  let commentsToRender = liveTopic.replies;
  if (isInSubThread) {
    const lastId = threadRootStack[threadRootStack.length - 1];
    threadRootReply = findReplyById(liveTopic.replies, lastId);
    commentsToRender = threadRootReply ? threadRootReply.children || [] : liveTopic.replies;
  }

  const maxIndentDepth = 4;

  // Handlers
  const handleToggleReplyLike = (topicId, replyId) => {
    if (requireAuth && !requireAuth()) return;
    const key = `${topicId}-${replyId}`;
    if (likedReplies.includes(key)) {
      setLikedReplies(likedReplies.filter(k => k !== key));
      setForumTopics(prev => prev.map(t => t.id === topicId ? { ...t, replies: updateReplyInTree(t.replies, replyId, r => ({ ...r, helpful: r.helpful - 1 })) } : t));
    } else {
      setLikedReplies([...likedReplies, key]);
      setForumTopics(prev => prev.map(t => t.id === topicId ? { ...t, replies: updateReplyInTree(t.replies, replyId, r => ({ ...r, helpful: r.helpful + 1 })) } : t));
    }
  };

  const handlePostReply = (topicId, parentReplyId) => {
    if (requireAuth && !requireAuth()) return;
    if (!replyText.trim()) return;
    const newReply = {
      id: Date.now(),
      author: currentUser.name,
      avatar: currentUser.avatar,
      content: replyText.trim(),
      timeAgo: 'Just now',
      helpful: 0,
      isTrusted: false,
      children: []
    };
    if (parentReplyId) {
      setForumTopics(prev => prev.map(t => t.id === topicId ? { ...t, replies: addReplyToTree(t.replies, parentReplyId, newReply) } : t));
    } else {
      setForumTopics(prev => prev.map(t => t.id === topicId ? { ...t, replies: [...t.replies, newReply] } : t));
    }
    setReplyText('');
    setReplyingTo(null);
  };

  const handleEditReply = (topicId, replyId, newContent) => {
    if (requireAuth && !requireAuth()) return;
    if (!newContent.trim()) return;
    setForumTopics(prev => prev.map(t =>
      t.id === topicId
        ? { ...t, replies: updateReplyInTree(t.replies, replyId, r => ({ ...r, content: newContent.trim(), isEdited: true })) }
        : t
    ));
  };

  const handleDeleteReply = (topicId, replyId) => {
    if (requireAuth && !requireAuth()) return;
    setForumTopics(prev => prev.map(t =>
      t.id === topicId
        ? { ...t, replies: removeReplyFromTree(t.replies, replyId) }
        : t
    ));
  };

  const renderComment = (reply, depth = 0) => {
    const replyLiked = likedReplies.includes(`${liveTopic.id}-${reply.id}`);
    const isReplyTarget = replyingTo && replyingTo.replyId === reply.id;
    const isCollapsed = collapsedComments.includes(reply.id);
    const childCount = countAllReplies(reply.children);
    const hasChildren = reply.children && reply.children.length > 0;
    const atMaxDepth = depth >= maxIndentDepth;

    const isChildrenExpanded = expandedChildren.includes(reply.id);
    const directChildren = reply.children || [];
    const visibleChildren = isChildrenExpanded ? directChildren : directChildren.slice(0, INITIAL_CHILDREN_SHOWN);
    const hiddenCount = directChildren.length - visibleChildren.length;

    const isOwnComment = currentUser && reply.author === currentUser.name;
    const isEditing = editingReplyId === reply.id;
    const isDeleting = deleteConfirmId === reply.id;

    const isHighlighted = highlightedReplyId === reply.id;

    return (
      <div key={reply.id} data-reply-id={reply.id} className={`${depth > 0 ? 'mt-0' : 'mt-1'} rounded-lg transition-colors duration-300 ${isHighlighted ? 'bg-yellow-50 dark:bg-yellow-900/20 outline outline-2 outline-yellow-300 dark:outline-yellow-600' : ''}`}>
        <div className="flex items-start gap-2 pt-2">
          <div
            className={`w-7 h-7 text-white rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 cursor-pointer
              ${reply.isDeleted ? 'bg-gray-300' : (BADGE_META[getUserBadge(reply.author, forumTopics)] || {}).avatarBg || 'bg-gray-500'}`}
            onClick={() => hasChildren && toggleCollapse(reply.id)}
          >
            {isCollapsed ? (
              <span className="text-[10px] font-bold text-white">+</span>
            ) : (
              reply.avatar
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className={`font-semibold text-xs ${reply.isDeleted ? 'text-gray-400 italic' : 'text-gray-900 dark:text-[#efe9d8]'}`}>{reply.author}</span>
              {!reply.isDeleted && reply.author === liveTopic.author && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-blue-600 text-white leading-none shrink-0">OP</span>
              )}
              {!reply.isDeleted && <BadgePill badgeKey={getUserBadge(reply.author, forumTopics)} />}
              <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">· {reply.timeAgo}</span>
              {reply.isEdited && !reply.isDeleted && (
                <span className="text-[10px] text-gray-400 italic">(edited)</span>
              )}
              {isCollapsed && (
                <button onClick={() => toggleCollapse(reply.id)} className="text-[10px] text-blue-500 hover:text-blue-700 font-medium">
                  [{childCount + 1} collapsed]
                </button>
              )}
            </div>

            {!isCollapsed && (
              <>
                {reply.isDeleted ? (
                  <p className="text-sm text-gray-400 italic mt-1">[deleted]</p>
                ) : isEditing ? (
                  <div className="mt-1.5">
                    <textarea
                      ref={el => { if (el && el !== document.activeElement) { el.focus(); const len = el.value.length; el.setSelectionRange(len, len); } }}
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="w-full border border-blue-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-blue-50"
                      rows="3"
                    />
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => {
                          handleEditReply(liveTopic.id, reply.id, editText);
                          setEditingReplyId(null);
                          setEditText('');
                        }}
                        disabled={!editText.trim() || editText.trim() === reply.content}
                        className="bg-blue-600 text-white px-3 py-1 rounded-md text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1"
                      >
                        <CheckCircle size={10} /> Save
                      </button>
                      <button
                        onClick={() => { setEditingReplyId(null); setEditText(''); }}
                        className="text-gray-400 hover:text-gray-600 text-[11px] px-2 py-1"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-800 dark:text-[#efe9d8] leading-relaxed mt-1">{reply.content}</p>
                )}

                {isDeleting && (
                  <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2.5 flex items-center justify-between">
                    <span className="text-xs text-red-700">Delete this comment?</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => { handleDeleteReply(liveTopic.id, reply.id); setDeleteConfirmId(null); }}
                        className="bg-red-600 text-white px-2.5 py-1 rounded-md text-[11px] font-medium hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => setDeleteConfirmId(null)}
                        className="text-gray-500 hover:text-gray-700 text-[11px] px-2 py-1"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {!reply.isDeleted && !isEditing && (
                  <div className="flex items-center gap-3 mt-1.5">
                    <button
                      onClick={() => handleToggleReplyLike(liveTopic.id, reply.id)}
                      className={`text-[11px] flex items-center gap-1 transition-colors ${replyLiked ? 'text-blue-600 font-semibold' : 'text-gray-400 hover:text-blue-600'}`}
                    >
                      <ThumbsUp size={11} className={replyLiked ? 'fill-blue-600' : ''} />
                      {reply.helpful}
                    </button>
                    <button
                      onClick={() => {
                        if (requireAuth && !requireAuth()) return;
                        if (isReplyTarget) { setReplyingTo(null); setReplyText(''); }
                        else { setReplyingTo({ topicId: liveTopic.id, replyId: reply.id, author: reply.author }); setReplyText(''); }
                      }}
                      className={`text-[11px] flex items-center gap-1 transition-colors ${isReplyTarget ? 'text-blue-600 font-semibold' : 'text-gray-400 hover:text-blue-600'}`}
                    >
                      <MessageCircle size={11} /> Reply
                    </button>

                    {isOwnComment && (
                      <>
                        <button
                          onClick={() => {
                            setEditingReplyId(reply.id);
                            setEditText(reply.content);
                          }}
                          className="text-[11px] flex items-center gap-1 text-gray-400 hover:text-blue-600 transition-colors"
                        >
                          <Pencil size={11} /> Edit
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(reply.id)}
                          className="text-[11px] flex items-center gap-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={11} /> Delete
                        </button>
                      </>
                    )}
                    {!isOwnComment && (
                      <button
                        onClick={() => handleOpenReport && handleOpenReport({ type: 'reply', id: reply.id, topicId: liveTopic.id, author: reply.author, content: reply.content })}
                        className="text-[11px] flex items-center gap-1 text-gray-300 dark:text-[#473d1e] hover:text-red-400 transition-colors"
                        title="Report this comment"
                      >
                        <Flag size={11} /> Report
                      </button>
                    )}
                  </div>
                )}

                {isReplyTarget && !reply.isDeleted && (
                  <div className="mt-2 flex items-start gap-2">
                    <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-1">
                      {currentUser.avatar}
                    </div>
                    <div className="flex-1">
                      <textarea autoFocus placeholder={`Replying to ${reply.author}...`} value={replyText} onChange={(e) => setReplyText(e.target.value)}
                        className="w-full border border-blue-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-blue-50" rows="2" />
                      <div className="flex items-center gap-2 mt-1">
                        <button onClick={() => handlePostReply(liveTopic.id, reply.id)} disabled={!replyText.trim()}
                          className="bg-blue-600 text-white px-3 py-1 rounded-md text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1">
                          <Send size={10} /> Reply
                        </button>
                        <button onClick={() => { setReplyingTo(null); setReplyText(''); }} className="text-gray-400 hover:text-gray-600 text-[11px] px-2 py-1">Cancel</button>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {!isCollapsed && hasChildren && (
          atMaxDepth ? (
            <div className="relative" style={{ paddingLeft: '28px' }}>
              <div className="absolute left-0 top-0 bottom-0" style={{ width: '28px' }}>
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gray-300 rounded-full" />
              </div>
              <div className="ml-1 py-2">
                <button
                  onClick={() => { setThreadRootStack(prev => [...prev, reply.id]); setReplyingTo(null); setReplyText(''); }}
                  className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                >
                  Continue this thread ({childCount} {childCount === 1 ? 'reply' : 'replies'}) <ChevronRight size={12} />
                </button>
              </div>
            </div>
          ) : (
            <div className="relative" style={{ paddingLeft: '28px' }}>
              <div
                className="absolute left-0 top-0 bottom-0 cursor-pointer group"
                style={{ width: '28px' }}
                onClick={() => toggleCollapse(reply.id)}
              >
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-300 group-hover:bg-blue-500 rounded-full transition-colors" />
              </div>
              <div className="ml-1">
                {visibleChildren.map(child => renderComment(child, depth + 1))}
                {hiddenCount > 0 && (
                  <button
                    onClick={() => toggleExpandChildren(reply.id)}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium py-2 flex items-center gap-1"
                  >
                    <ChevronDown size={12} />
                    {hiddenCount} more {hiddenCount === 1 ? 'reply' : 'replies'}
                  </button>
                )}
                {isChildrenExpanded && directChildren.length > INITIAL_CHILDREN_SHOWN && (
                  <button
                    onClick={() => toggleExpandChildren(reply.id)}
                    className="text-xs text-gray-400 hover:text-gray-600 font-medium py-1 flex items-center gap-1"
                  >
                    <ChevronDown size={12} className="rotate-180" />
                    Show less
                  </button>
                )}
              </div>
            </div>
          )
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <button
        onClick={() => setSelectedTopic(null)}
        className="flex items-center gap-2 text-blue-600 font-medium text-sm"
      >
        <ChevronRight size={16} className="rotate-180" />
        Back to Forums
      </button>

      {!isInSubThread ? (
        <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
          <div className="flex items-start gap-3 mb-3">
            <div className={`w-11 h-11 text-white rounded-full flex items-center justify-center font-medium text-sm shrink-0 ${(BADGE_META[getUserBadge(liveTopic.author, forumTopics)] || {}).avatarBg || 'bg-blue-600'}`}>
              {liveTopic.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-sm">{liveTopic.author}</span>
                <BadgePill badgeKey={getUserBadge(liveTopic.author, forumTopics)} />
                <span className={`text-xs px-2 py-0.5 rounded ${getCategoryColor(liveTopic.category)}`}>{liveTopic.category}</span>
                {liveTopic.isPinned && <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded flex items-center gap-1"><Pin size={10} /> Pinned</span>}
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{liveTopic.createdAt}</p>
            </div>
          </div>
          <h1 className="text-lg font-bold mb-3">{liveTopic.title}</h1>
          <p className="text-sm text-gray-700 dark:text-[#c2ae70] leading-relaxed mb-4 whitespace-pre-line">{liveTopic.content}</p>
          {liveTopic.tags && liveTopic.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {liveTopic.tags.map(tag => (
                <button
                  key={tag}
                  onClick={() => onTagClick && onTagClick(tag)}
                  className="text-xs bg-gray-100 dark:bg-[#262222] text-gray-500 px-2 py-0.5 rounded hover:bg-blue-100 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
          {/* Flagged indicator — visible when topic has 3+ reports */}
          {getReportCount && getReportCount(liveTopic.id) >= 3 && (
            <div className="flex items-center gap-1.5 mt-3 px-3 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <Flag size={13} className="text-red-500 fill-red-400 shrink-0" />
              <span className="text-xs font-semibold text-red-600 dark:text-red-400">
                Under Review — {getReportCount(liveTopic.id)} reports pending moderation
              </span>
            </div>
          )}
          <div className="flex items-center gap-4 pt-3 border-t text-sm mt-3">
            <button onClick={() => handleToggleTopicLike(liveTopic.id)}
              className={`flex items-center gap-1.5 transition-colors ${isLiked ? 'text-blue-600 font-medium' : 'text-gray-500 hover:text-blue-600'}`}>
              <ThumbsUp size={16} className={isLiked ? 'fill-blue-600' : ''} />
              {liveTopic.likes} Helpful
            </button>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500 flex items-center gap-1"><MessageCircle size={14} /> {totalReplies} Replies</span>
            <span className="text-gray-300">|</span>
            <span className="text-gray-500 flex items-center gap-1"><Eye size={14} /> {liveTopic.views} Views</span>
            <span className="text-gray-300">|</span>
            <button
              onClick={() => handleOpenReport && handleOpenReport({ type: 'topic', id: liveTopic.id, topicId: liveTopic.id, author: liveTopic.author, content: liveTopic.title })}
              className="flex items-center gap-1 text-gray-400 hover:text-red-500 transition-colors text-xs"
              title="Report this post"
            >
              <Flag size={13} /> Report
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <button
            onClick={() => { setThreadRootStack(prev => prev.slice(0, -1)); setReplyingTo(null); setReplyText(''); }}
            className="flex items-center gap-1.5 text-blue-600 font-medium text-xs"
          >
            <ChevronRight size={14} className="rotate-180" />
            {threadRootStack.length === 1 ? 'Back to all comments' : 'Back to parent thread'}
          </button>
          {threadRootReply && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <div className={`w-6 h-6 text-white rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 ${(BADGE_META[getUserBadge(threadRootReply.author, forumTopics)] || {}).avatarBg || 'bg-gray-500'}`}>
                  {threadRootReply.avatar}
                </div>
                <span className="font-semibold text-xs text-gray-700 dark:text-[#c2ae70]">{threadRootReply.author}</span>
                <BadgePill badgeKey={getUserBadge(threadRootReply.author, forumTopics)} />
                <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">· {threadRootReply.timeAgo}</span>
              </div>
              <p className="text-xs text-gray-600 dark:text-[#c2ae70] line-clamp-2">{threadRootReply.content}</p>
            </div>
          )}
        </div>
      )}

      <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="font-bold text-sm">
            {isInSubThread
              ? `${countAllReplies(commentsToRender)} ${countAllReplies(commentsToRender) === 1 ? 'Reply' : 'Replies'} in thread`
              : `${totalReplies} Comments`}
          </h3>
          {(isInSubThread ? countAllReplies(commentsToRender) : totalReplies) > 1 && (
            <div className="flex items-center gap-1.5">
              <ArrowUpDown size={13} className="text-gray-400 dark:text-[#efe9d8]0" />
              <select value={commentSort} onChange={(e) => setCommentSort(e.target.value)}
                className="text-xs text-gray-600 dark:text-[#c2ae70] bg-gray-100 dark:bg-[#262222] border-none rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                <option value="best">Best</option>
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="controversial">Most Discussed</option>
              </select>
            </div>
          )}
        </div>

        {commentsToRender.length === 0 ? (
          <div className="p-6 text-center text-gray-400 text-sm">
            No comments yet. Be the first to respond!
          </div>
        ) : (
          <div className="px-3 py-2">
            {sortComments(commentsToRender, commentSort).map(reply =>
              renderComment(reply, 0)
            )}
          </div>
        )}

        <div className="p-4 border-t bg-gray-50 rounded-b-lg">
          {!currentUser ? (
            <button onClick={() => requireAuth && requireAuth()} className="w-full text-center py-3 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
              Sign in to join the conversation
            </button>
          ) : (<>
          {replyingTo && (
            <div className="mb-2 flex items-center gap-2 text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
              <MessageCircle size={12} />
              <span>Replying to <strong>{replyingTo.author}</strong></span>
              <button onClick={() => { setReplyingTo(null); setReplyText(''); }} className="ml-auto text-gray-400 hover:text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0"><X size={14} /></button>
            </div>
          )}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
              {currentUser.avatar}
            </div>
            <div className="flex-1">
              <textarea placeholder={replyingTo ? `Replying to ${replyingTo.author}...` : 'Add a comment...'} value={replyText} onChange={(e) => setReplyText(e.target.value)}
                className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" rows="2" />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-gray-400 dark:text-[#efe9d8]0">{currentUser.name}</span>
                <button onClick={() => handlePostReply(liveTopic.id, replyingTo?.replyId || (isInSubThread && threadRootReply ? threadRootReply.id : null))}
                  disabled={!replyText.trim()}
                  className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1.5">
                  <Send size={12} /> Comment
                </button>
              </div>
            </div>
          </div>
          </>)}
        </div>
      </div>
    </div>
  );
};

// ── Report Modal ─────────────────────────────────────────────────────────────
const REPORT_REASONS = [
  'Scam or Fraud',
  'Spam',
  'Misinformation',
  'Inappropriate Content',
  'Other',
];

const ReportModal = ({ target, onClose, onSubmit }) => {
  const [selectedReason, setSelectedReason] = useState('');
  const [otherText, setOtherText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!selectedReason) return;
    const reason = selectedReason === 'Other' ? (otherText.trim() || 'Other') : selectedReason;
    onSubmit({ target, reason, details: selectedReason === 'Other' ? otherText.trim() : '' });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full bg-white dark:bg-[#0b0b0b] rounded-t-2xl sm:rounded-2xl max-h-[85vh] overflow-y-auto animate-slide-up sm:max-w-md"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl z-10 px-4 pt-4 pb-3 border-b dark:border-[#262222]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Flag size={18} className="text-red-500" />
              <h2 className="font-bold text-base dark:text-[#efe9d8]">Report {target.type === 'reply' ? 'Comment' : 'Post'}</h2>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
              <X size={20} />
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70] mt-1">Help us keep the community safe and respectful.</p>
        </div>

        <div className="p-4">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle size={28} className="text-green-600" />
              </div>
              <h3 className="font-bold text-base mb-1 dark:text-[#efe9d8]">Report Submitted</h3>
              <p className="text-sm text-gray-500 dark:text-[#c2ae70]">Thanks for keeping CarConnect safe. Our moderation team will review this report.</p>
              <button
                onClick={onClose}
                className="mt-5 bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              {/* Target preview */}
              <div className="bg-gray-50 dark:bg-[#151515] rounded-lg p-3 mb-4 border dark:border-[#262222]">
                <p className="text-[10px] text-gray-400 dark:text-[#c2ae70] uppercase tracking-wide mb-1">
                  {target.type === 'reply' ? 'Comment' : 'Post'} by {target.author}
                </p>
                <p className="text-xs text-gray-700 dark:text-[#efe9d8] line-clamp-2">{target.content}</p>
              </div>

              {/* Reason selection */}
              <p className="text-sm font-semibold text-gray-800 dark:text-[#efe9d8] mb-3">Why are you reporting this?</p>
              <div className="space-y-2 mb-4">
                {REPORT_REASONS.map(reason => (
                  <button
                    key={reason}
                    onClick={() => setSelectedReason(reason)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                      selectedReason === reason
                        ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                        : 'border-gray-200 dark:border-[#262222] text-gray-700 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#473d1e]'
                    }`}
                  >
                    <span>{reason}</span>
                    {selectedReason === reason && <CheckCircle size={16} className="text-red-500 shrink-0" />}
                  </button>
                ))}
              </div>

              {/* "Other" text field */}
              {selectedReason === 'Other' && (
                <div className="mb-4">
                  <label className="text-xs font-semibold text-gray-700 dark:text-[#efe9d8] block mb-1.5">Please describe the issue</label>
                  <textarea
                    autoFocus
                    value={otherText}
                    onChange={e => setOtherText(e.target.value)}
                    placeholder="Describe what's wrong with this post..."
                    rows={3}
                    className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 resize-none bg-white dark:bg-[#151515] dark:text-[#efe9d8]"
                  />
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={!selectedReason || (selectedReason === 'Other' && !otherText.trim())}
                className="w-full bg-red-600 text-white py-3 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Flag size={15} />
                Submit Report
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
// ─────────────────────────────────────────────────────────────────────────────

const App = () => {
  const { user: currentUser, logout, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);

  // Auth gate: returns true if user is logged in, shows login prompt if not
  const requireAuth = () => {
    if (currentUser) return true;
    setShowAuthPrompt(true);
    return false;
  };

  const [showInstallPrompt, setShowInstallPrompt] = useState(true);
  const [savedCars, setSavedCars] = useState([]);
  const [vinRequests, setVinRequests] = useState([]);
  const [shareMenu, setShareMenu] = useState(null); // { text: string }
  const [selectedMake, setSelectedMake] = useState('All');
  const [selectedDealerMake, setSelectedDealerMake] = useState('All');

  // Filter states
  const [activeFilter, setActiveFilter] = useState(null); // which bottom sheet is open
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [yearRange, setYearRange] = useState({ min: '', max: '' });
  const [mileageRange, setMileageRange] = useState({ min: '', max: '' });
  const [selectedTransmission, setSelectedTransmission] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [selectedBodyType, setSelectedBodyType] = useState('All');
  const [selectedColor, setSelectedColor] = useState('All');
  const [selectedFuelType, setSelectedFuelType] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  // Community states
  const [forumTopics, setForumTopics] = useState(mockForumTopics);
  const [communityTab, setCommunityTab] = useState('discussions');
  const [sectionSort, setSectionSort] = useState('latest-activity');
  const [sectionSearch, setSectionSearch] = useState('');
  // Uncontrolled refs for search inputs — no React re-render while typing.
  // Only the debounced commit values (globalSearch / sectionSearch) trigger re-renders.
  const globalSearchRef = useRef(null);
  const sectionSearchRef = useRef(null);
  const [globalSearch, setGlobalSearch] = useState('');
  const [hasGlobalInput, setHasGlobalInput] = useState(false); // for clear button visibility only
  const [scrollToReplyId, setScrollToReplyId] = useState(null);
  const [showNewTopicModal, setShowNewTopicModal] = useState(false);
  const [likedTopics, setLikedTopics] = useState([]);

  // ── Reporting / Moderation ──────────────────────────────────────────────
  // reports: array of { id, target: { type, id, topicId, author, content }, reason, details, reportedBy, reportedAt }
  const [reports, setReports] = useState(() => {
    try { return JSON.parse(localStorage.getItem('carconnect_reports') || '[]'); } catch { return []; }
  });
  const [reportModal, setReportModal] = useState(null); // null | { type, id, topicId, author, content }

  useEffect(() => {
    localStorage.setItem('carconnect_reports', JSON.stringify(reports));
  }, [reports]);

  const handleOpenReport = (target) => {
    if (!currentUser) { setShowAuthPrompt(true); return; }
    setReportModal(target);
  };

  const handleSubmitReport = ({ target, reason, details }) => {
    const newReport = {
      id: Date.now(),
      target,
      reason,
      details,
      reportedBy: currentUser?.name || 'Anonymous',
      reportedAt: new Date().toISOString(),
      status: 'pending', // 'pending' | 'reviewed' | 'dismissed'
    };
    setReports(prev => [newReport, ...prev]);
  };

  // Count how many distinct reports exist for a given content id (topic or reply)
  const getReportCount = (contentId) =>
    reports.filter(r => r.target.id === contentId && r.status === 'pending').length;

  const isMod = currentUser?.role === 'admin';
  // ───────────────────────────────────────────────────────────────────────────

  // ── Messaging ─────────────────────────────────────────────────────────────
  // A conversation: { id, participantNames: [string,string], participantAvatars: [string,string],
  //   context: { type:'car'|'swap'|'general', id, label }, messages: [{id,from,text,ts,read}] }
  const MOCK_CONVERSATIONS = [
    {
      id: 'conv-1',
      participantNames: ['Ahmed Motors', 'Emeka Okafor'],
      participantAvatars: ['AM', 'EO'],
      context: { type: 'car', id: 1, label: '2015 Toyota Camry – ₦2,850,000' },
      messages: [
        { id: 'm1', from: 'Emeka Okafor', text: 'Hi Ahmed, is this car still available?', ts: '2026-02-18T10:05:00', read: true },
        { id: 'm2', from: 'Ahmed Motors',  text: 'Yes it is! Come inspect anytime. The car is in excellent condition.', ts: '2026-02-18T10:22:00', read: true },
        { id: 'm3', from: 'Emeka Okafor', text: 'Great. Can you share the VIN so I can run a check first?', ts: '2026-02-18T11:00:00', read: true },
        { id: 'm4', from: 'Ahmed Motors',  text: 'Sure, VIN is 4T1BF3EK8AU123456. Let me know what you find.', ts: '2026-02-18T11:15:00', read: false },
      ],
    },
    {
      id: 'conv-2',
      participantNames: ['Kunle Autos', 'Emeka Okafor'],
      participantAvatars: ['KA', 'EO'],
      context: { type: 'car', id: 2, label: '2016 Honda Accord – ₦3,100,000' },
      messages: [
        { id: 'm5', from: 'Emeka Okafor', text: 'Good day, what is your best price on the Accord?', ts: '2026-02-17T09:30:00', read: true },
        { id: 'm6', from: 'Kunle Autos',   text: 'We can do ₦2,950,000 for a serious buyer. Come and see the car.', ts: '2026-02-17T10:00:00', read: true },
      ],
    },
  ];

  const [conversations, setConversations] = useState(() => {
    try { return JSON.parse(localStorage.getItem('carconnect_messages') || 'null') || MOCK_CONVERSATIONS; }
    catch { return MOCK_CONVERSATIONS; }
  });
  const [activeConvId, setActiveConvId] = useState(null); // which thread is open
  const [showMessagesView, setShowMessagesView] = useState(false);
  const [threadDrafts, setThreadDrafts] = useState({}); // { [convId]: draftString }
  const threadDraftsRef = useRef({});                   // always-current mirror for effect closures
  const [replyingTo, setReplyingTo] = useState(null);   // { id, from, text } | null
  const [tappedMsgId, setTappedMsgId] = useState(null); // for mobile tap-to-reveal reply btn
  const threadBottomRef = useRef(null);
  const threadInputRef = useRef(null);
  const [threadInputEmpty, setThreadInputEmpty] = useState(true);
  // Keep ref in sync so the activeConvId effect can always read the latest drafts
  threadDraftsRef.current = threadDrafts;

  useEffect(() => {
    localStorage.setItem('carconnect_messages', JSON.stringify(conversations));
  }, [conversations]);

  // Open (or create) a conversation with a seller/dealer about a specific listing
  const openOrCreateConversation = ({ sellerName, sellerAvatar, context }) => {
    if (!currentUser) { setShowAuthPrompt(true); return; }
    const existing = conversations.find(c =>
      c.participantNames.includes(sellerName) &&
      c.participantNames.includes(currentUser.name) &&
      c.context.id === context.id && c.context.type === context.type
    );
    if (existing) {
      setActiveConvId(existing.id);
      setShowMessagesView(true);
    } else {
      const newConv = {
        id: `conv-${Date.now()}`,
        participantNames: [sellerName, currentUser.name],
        participantAvatars: [sellerAvatar || sellerName.slice(0, 2).toUpperCase(), currentUser.avatar],
        context,
        messages: [],
      };
      setConversations(prev => [newConv, ...prev]);
      setActiveConvId(newConv.id);
      setShowMessagesView(true);
    }
  };

  const sendMessage = (convId, text, replyTo = null) => {
    if (!text.trim() || !currentUser) return;
    const msg = {
      id: `m-${Date.now()}`,
      from: currentUser.name,
      text: text.trim(),
      ts: new Date().toISOString(),
      read: true,
      ...(replyTo ? { replyTo: { id: replyTo.id, from: replyTo.from, text: replyTo.text } } : {})
    };
    setConversations(prev => prev.map(c =>
      c.id === convId ? { ...c, messages: [...c.messages, msg] } : c
    ));
  };

  const markConvRead = (convId) => {
    setConversations(prev => prev.map(c =>
      c.id === convId
        ? { ...c, messages: c.messages.map(m => ({ ...m, read: true })) }
        : c
    ));
  };

  const unreadCount = conversations.reduce((sum, c) => {
    if (!currentUser) return sum;
    return sum + c.messages.filter(m => m.from !== currentUser.name && !m.read).length;
  }, 0);

  // Save the current textarea draft to state before closing/switching
  const saveDraft = () => {
    if (activeConvId && threadInputRef.current) {
      const draft = threadInputRef.current.value;
      threadDraftsRef.current = { ...threadDraftsRef.current, [activeConvId]: draft };
      setThreadDrafts(prev => ({ ...prev, [activeConvId]: draft }));
    }
  };

  // Close the thread, saving the draft first (while textarea is still mounted)
  const closeThread = () => {
    saveDraft();
    setActiveConvId(null);
    setReplyingTo(null);
    setTappedMsgId(null);
  };

  // Open a thread, saving the current draft first, then restoring the new one
  const openThread = (convId) => {
    saveDraft();
    setActiveConvId(convId);
    setReplyingTo(null);
    setTappedMsgId(null);
    markConvRead(convId);
    // Restore draft after React has mounted the new textarea
    setTimeout(() => {
      if (threadInputRef.current) {
        const saved = threadDraftsRef.current[convId] || '';
        threadInputRef.current.value = saved;
        setThreadInputEmpty(saved.trim() === '');
      }
    }, 0);
  };

  // Mark thread read when opened
  useEffect(() => {
    if (activeConvId) markConvRead(activeConvId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeConvId]);

  // Scroll thread to latest message
  const activeThreadConv = conversations.find(c => c.id === activeConvId);
  useEffect(() => {
    if (activeThreadConv) {
      setTimeout(() => threadBottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeThreadConv?.messages?.length]);
  // ─────────────────────────────────────────────────────────────────────────────

  // User-created car listings (persisted in localStorage)
  const [userListings, setUserListings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('carconnect_listings') || '[]');
    } catch { return []; }
  });
  const [showListingForm, setShowListingForm] = useState(false);
  const [showMyListings, setShowMyListings] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [listingDeleteConfirmId, setListingDeleteConfirmId] = useState(null);
  const [listingSoldConfirmId, setListingSoldConfirmId] = useState(null);
  const [swapDeleteConfirmId, setSwapDeleteConfirmId] = useState(null);
  const [swapSwappedConfirmId, setSwapSwappedConfirmId] = useState(null);

  // Marketplace sub-tab: 'buy' or 'swap' — derived from URL below

  // Swap listings (persisted in localStorage)
  const [swapListings, setSwapListings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('carconnect_swaps') || '[]');
    } catch { return []; }
  });
  const [showSwapForm, setShowSwapForm] = useState(false);
  const [showMySwaps, setShowMySwaps] = useState(false);
  const [editingSwap, setEditingSwap] = useState(null);

  // Persist swap listings to localStorage
  useEffect(() => {
    localStorage.setItem('carconnect_swaps', JSON.stringify(swapListings));
  }, [swapListings]);

  // Per-swap comments — keyed by swap id
  const [allSwapComments, setAllSwapComments] = useState({});

  const getSwapComments = (swapId) => allSwapComments[swapId] || [];
  const setSwapCommentsForSwap = (swapId, updater) => {
    setAllSwapComments(prev => {
      const current = prev[swapId] || [];
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [swapId]: next };
    });
  };

  // Per-car comments — keyed by car id so each car has its own discussion
  const [allCarComments, setAllCarComments] = useState({});

  const getCarComments = (carId) => {
    if (allCarComments[carId]) return allCarComments[carId];
    // Mock cars get their own unique seed comments; user listings start empty
    return initialCarCommentsMap[carId] || [];
  };

  const setCarCommentsForCar = (carId, updater) => {
    setAllCarComments(prev => {
      const current = prev[carId] ?? (initialCarCommentsMap[carId] || []);
      const next = typeof updater === 'function' ? updater(current) : updater;
      return { ...prev, [carId]: next };
    });
  };

  // Persist user listings to localStorage
  useEffect(() => {
    localStorage.setItem('carconnect_listings', JSON.stringify(userListings));
  }, [userListings]);

  // Derive ALL navigation state from the URL so every view survives refresh
  const pathParts = location.pathname.split('/').filter(Boolean);
  // e.g. "/" => [], "/community" => ["community"], "/community/5" => ["community","5"],
  //      "/car/1" => ["car","1"], "/dealers/2" => ["dealers","2"], "/dealers/2/car/3" => ["dealers","2","car","3"]

  // Combine mock cars with user-created listings
  const allCars = [...mockCars, ...userListings];

  const VALID_TABS = ['marketplace', 'community', 'dealers', 'profile', 'messages'];
  let currentTab = 'marketplace';
  let selectedCar = null;
  let selectedDealer = null;
  let selectedTopic = null;
  let selectedSwapId = null;
  let selectedSection = null;
  let marketplaceMode = 'buy';

  if (pathParts[0] === 'swaps') {
    currentTab = 'marketplace';
    marketplaceMode = 'swap';
  } else if (pathParts[0] === 'swap' && pathParts[1]) {
    currentTab = 'marketplace';
    marketplaceMode = 'swap';
    selectedSwapId = pathParts[1];
  } else if (pathParts[0] === 'car' && pathParts[1]) {
    currentTab = 'marketplace';
    selectedCar = allCars.find(c => String(c.id) === pathParts[1]) || null;
  } else if (pathParts[0] === 'community') {
    currentTab = 'community';
    if (pathParts[1] === 'section' && pathParts[2]) {
      // /community/section/:sectionSlug — decode slug back to display name
      const decoded = decodeURIComponent(pathParts[2]).replace(/-/g, ' ');
      // Match case-insensitively against known section names
      const SECTION_NAMES = ['Buy/Sell Talk', 'Car Reviews', 'Maintenance Help', 'Scam Alerts', 'Dealer Corner'];
      selectedSection = SECTION_NAMES.find(s => s.toLowerCase() === decoded.toLowerCase()) || null;
    } else if (pathParts[1]) {
      selectedTopic = forumTopics.find(t => String(t.id) === pathParts[1]) || null;
    }
  } else if (pathParts[0] === 'dealers') {
    currentTab = 'dealers';
    if (pathParts[1]) {
      selectedDealer = mockDealers.find(d => String(d.id) === pathParts[1]) || null;
      if (pathParts[2] === 'car' && pathParts[3]) {
        selectedCar = allCars.find(c => String(c.id) === pathParts[3]) || null;
      }
    }
  } else if (pathParts[0] === 'profile') {
    currentTab = 'profile';
  } else if (VALID_TABS.includes(pathParts[0])) {
    currentTab = pathParts[0];
  }

  const setCurrentTab = (tab) => {
    navigate(`/${tab === 'marketplace' ? '' : tab}`);
  };
  const setSelectedCar = (car) => {
    if (!car) {
      // Going back — return to the parent view
      if (currentTab === 'dealers' && selectedDealer) {
        navigate(`/dealers/${selectedDealer.id}`);
      } else {
        navigate('/');
      }
    } else {
      // Navigating into a car detail
      if (currentTab === 'dealers' && selectedDealer) {
        navigate(`/dealers/${selectedDealer.id}/car/${car.id}`);
      } else {
        navigate(`/car/${car.id}`);
      }
    }
  };
  const setSelectedDealer = (dealer) => {
    if (!dealer) {
      navigate('/dealers');
    } else {
      navigate(`/dealers/${dealer.id}`);
    }
  };
  const setSelectedTopic = (topic) => {
    if (!topic) {
      // Go back to the section if we came from one
      if (selectedSection) {
        navigate(`/community/section/${encodeURIComponent(selectedSection.toLowerCase().replace(/ /g, '-'))}`);
      } else {
        navigate('/community');
      }
    } else {
      navigate(`/community/${topic.id}`);
    }
  };
  const setSelectedSection = (sectionName) => {
    if (!sectionName) {
      navigate('/community');
    } else {
      if (sectionSearchRef.current) sectionSearchRef.current.value = '';
      setSectionSearch('');
      setSectionSort('newest');
      setGlobalSearch('');
      if (globalSearchRef.current) globalSearchRef.current.value = '';
      setHasGlobalInput(false);
      navigate(`/community/section/${encodeURIComponent(sectionName.toLowerCase().replace(/ /g, '-'))}`);
    }
  };
  const setMarketplaceMode = (mode) => {
    navigate(mode === 'swap' ? '/swaps' : '/');
  };
  const setSelectedSwapId = (swapId) => {
    if (!swapId) {
      navigate('/swaps');
    } else {
      navigate(`/swap/${swapId}`);
    }
  };

  const carMakes = [
    { name: 'All', icon: '🚗' },
    { name: 'Toyota', icon: '🇯🇵' },
    { name: 'Honda', icon: '🇯🇵' },
    { name: 'Mercedes-Benz', icon: '🇩🇪' },
    { name: 'Lexus', icon: '🇯🇵' },
    { name: 'BMW', icon: '🇩🇪' },
    { name: 'Hyundai', icon: '🇰🇷' },
    { name: 'Kia', icon: '🇰🇷' },
    { name: 'Ford', icon: '🇺🇸' },
    { name: 'Nissan', icon: '🇯🇵' },
  ];

  // Parse mileage string to number for comparison
  const parseMileage = (mileageStr) => {
    return parseInt(mileageStr.replace(/[^0-9]/g, ''));
  };

  // Check if any filters are active
  const hasActiveFilters = priceRange.min || priceRange.max || yearRange.min || yearRange.max ||
    mileageRange.min || mileageRange.max || selectedTransmission !== 'All' || selectedMake !== 'All' ||
    selectedCondition !== 'All' || selectedBodyType !== 'All' || selectedColor !== 'All' || selectedFuelType !== 'All';

  const activeFilterCount = [
    priceRange.min || priceRange.max,
    yearRange.min || yearRange.max,
    mileageRange.min || mileageRange.max,
    selectedTransmission !== 'All',
    selectedMake !== 'All',
    selectedCondition !== 'All',
    selectedBodyType !== 'All',
    selectedColor !== 'All',
    selectedFuelType !== 'All',
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setPriceRange({ min: '', max: '' });
    setYearRange({ min: '', max: '' });
    setMileageRange({ min: '', max: '' });
    setSelectedTransmission('All');
    setSelectedCondition('All');
    setSelectedBodyType('All');
    setSelectedColor('All');
    setSelectedFuelType('All');
    setSelectedMake('All');
    setSortBy('newest');
  };

  // Combined filter + sort logic
  const filteredCars = allCars
    .filter(car => {
      // Hide sold cars from public marketplace
      if (car.status === 'Sold') return false;
      // Make filter
      if (selectedMake !== 'All' && car.make !== selectedMake) return false;
      // Price filter
      if (priceRange.min && car.price < Number(priceRange.min)) return false;
      if (priceRange.max && car.price > Number(priceRange.max)) return false;
      // Year filter
      if (yearRange.min && car.year < Number(yearRange.min)) return false;
      if (yearRange.max && car.year > Number(yearRange.max)) return false;
      // Mileage filter
      const carMileage = parseMileage(car.mileage);
      if (mileageRange.min && carMileage < Number(mileageRange.min)) return false;
      if (mileageRange.max && carMileage > Number(mileageRange.max)) return false;
      // Transmission filter
      if (selectedTransmission !== 'All' && car.transmission !== selectedTransmission) return false;
      // Condition filter
      if (selectedCondition !== 'All' && car.condition !== selectedCondition) return false;
      // Body type filter
      if (selectedBodyType !== 'All' && car.bodyType !== selectedBodyType) return false;
      // Color filter
      if (selectedColor !== 'All' && car.color !== selectedColor) return false;
      // Fuel type filter
      if (selectedFuelType !== 'All' && car.fuelType !== selectedFuelType) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'price_low': return a.price - b.price;
        case 'price_high': return b.price - a.price;
        case 'year_new': return b.year - a.year;
        case 'year_old': return a.year - b.year;
        case 'mileage_low': return parseMileage(a.mileage) - parseMileage(b.mileage);
        case 'newest': default: return new Date(b.postedAt) - new Date(a.postedAt);
      }
    });

  const handleRequestVin = (car) => {
    if (!requireAuth()) return;
    const vinMessage = `Hi ${car.dealer}, can I get the VIN for this car? (${car.year} ${car.make} ${car.model} – ${formatPrice(car.price)}, listed in ${car.location})`;
    // Open / create the conversation and send the VIN request as the opening message
    const context = { type: 'car', id: car.id, label: `${car.year} ${car.make} ${car.model} – ${formatPrice(car.price)}` };
    const existing = conversations.find(c =>
      c.participantNames.includes(car.dealer) &&
      c.participantNames.includes(currentUser?.name) &&
      c.context.id === car.id && c.context.type === 'car'
    );
    let convId;
    if (existing) {
      convId = existing.id;
      // append message to existing conv
      const msg = { id: `m-${Date.now()}`, from: currentUser.name, text: vinMessage, ts: new Date().toISOString(), read: true };
      setConversations(prev => prev.map(c => c.id === convId ? { ...c, messages: [...c.messages, msg] } : c));
    } else {
      convId = `conv-${Date.now()}`;
      const msg = { id: `m-${Date.now() + 1}`, from: currentUser.name, text: vinMessage, ts: new Date().toISOString(), read: true };
      const newConv = {
        id: convId,
        participantNames: [car.dealer, currentUser.name],
        participantAvatars: [car.dealer.slice(0, 2).toUpperCase(), currentUser.avatar],
        context,
        messages: [msg],
      };
      setConversations(prev => [newConv, ...prev]);
    }
    setVinRequests(prev => [...prev, car.id]);
    setActiveConvId(convId);
    setCurrentTab('messages');
  };

  const formatPrice = (price) => {
    return '₦' + price.toLocaleString();
  };

  // ── Share helpers ──────────────────────────────────────────────────────────
  const buildCarShareText = (car) => {
    const url = `${window.location.origin}/car/${car.id}`;
    return {
      text: `🚗 ${car.year} ${car.make} ${car.model} — ${formatPrice(car.price)}\n📍 ${car.location} · ${car.mileage} · ${car.transmission}\nCondition: ${car.condition}\n${url}`,
      url,
    };
  };

  const buildSwapShareText = (swap) => {
    const url = `${window.location.origin}/swap/${swap.id}`;
    return {
      text: `🔄 Car Swap on CarConnect!\nHave: ${swap.myCar.year} ${swap.myCar.make} ${swap.myCar.model} (${swap.myCar.mileage})\nWant: ${swap.iWant.type === 'exact' ? `${swap.iWant.year || ''} ${swap.iWant.make} ${swap.iWant.model}` : swap.iWant.description}\n📍 ${swap.userLocation}\n${url}`,
      url,
    };
  };


  const toggleSaveCar = (carId) => {
    if (!requireAuth()) return;
    setSavedCars(prev =>
      prev.includes(carId)
        ? prev.filter(id => id !== carId)
        : [...prev, carId]
    );
  };

  // Compress an image file to a data URL using canvas
  const compressImage = (file, maxWidth = 800, quality = 0.7) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let w = img.width;
          let h = img.height;
          if (w > maxWidth) {
            h = (h * maxWidth) / w;
            w = maxWidth;
          }
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  // Create a new car listing
  const handleCreateListing = (listingData) => {
    const newCar = {
      id: `user-${Date.now()}`,
      make: listingData.make,
      model: listingData.model,
      year: Number(listingData.year),
      price: Number(listingData.price),
      images: listingData.images.filter(Boolean),
      dealer: currentUser.name,
      dealerId: null,
      sellerId: currentUser.id,
      sellerType: 'private',
      location: currentUser.location,
      mileage: listingData.mileage + ' km',
      transmission: listingData.transmission,
      engineType: listingData.engineType || 'Not specified',
      color: listingData.color,
      condition: listingData.condition,
      bodyType: listingData.bodyType,
      fuelType: listingData.fuelType,
      engineSize: listingData.engineSize || '',
      registered: listingData.registered === 'yes',
      vin: null,
      postedAt: new Date().toISOString(),
      faults: listingData.faults || 'None',
      status: 'Still Available',
      views: 0,
      rating: 0,
      comments: 0
    };
    setUserListings(prev => [...prev, newCar]);
    setShowListingForm(false);
  };

  // Edit an existing user listing
  const handleEditListing = (carId, updatedData) => {
    setUserListings(prev => prev.map(car =>
      car.id === carId ? { ...car, ...updatedData } : car
    ));
    setEditingListing(null);
  };

  // Delete a user listing permanently
  const handleDeleteListing = (carId) => {
    setUserListings(prev => prev.filter(car => car.id !== carId));
    setListingDeleteConfirmId(null);
    // If viewing the deleted car, navigate back
    if (selectedCar && String(selectedCar.id) === String(carId)) {
      setSelectedCar(null);
    }
  };

  // Mark a listing as sold (stays in localStorage, hidden from marketplace)
  const handleMarkAsSold = (carId) => {
    setUserListings(prev => prev.map(car =>
      car.id === carId ? { ...car, status: 'Sold' } : car
    ));
    setListingSoldConfirmId(null);
  };

  // Relist a sold car (make it available again)
  const handleRelistCar = (carId) => {
    setUserListings(prev => prev.map(car =>
      car.id === carId ? { ...car, status: 'Still Available' } : car
    ));
  };

  // Create a new swap listing
  const handleCreateSwap = (swapData) => {
    const newSwap = {
      id: `swap-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userLocation: currentUser.location,
      postedAt: new Date().toISOString(),
      views: 0,
      // "My Car" details
      myCar: {
        make: swapData.myCar.make,
        model: swapData.myCar.model,
        year: Number(swapData.myCar.year),
        mileage: swapData.myCar.mileage + ' km',
        condition: swapData.myCar.condition,
        transmission: swapData.myCar.transmission,
        fuelType: swapData.myCar.fuelType,
        bodyType: swapData.myCar.bodyType,
        color: swapData.myCar.color,
        faults: swapData.myCar.faults || 'None',
        images: swapData.myCar.images.filter(Boolean),
      },
      // "I Want" details — can be exact or broad
      iWant: {
        type: swapData.iWant.type, // 'exact' or 'broad'
        // exact fields
        make: swapData.iWant.make || '',
        model: swapData.iWant.model || '',
        year: swapData.iWant.year || '',
        condition: swapData.iWant.condition || '',
        // broad criteria
        description: swapData.iWant.description || '',
      },
      // Swap terms
      terms: {
        type: swapData.terms.type, // 'straight', 'i_add_cash', 'i_expect_cash'
        cashAmount: swapData.terms.cashAmount || '',
      },
    };
    setSwapListings(prev => [...prev, newSwap]);
    setShowSwapForm(false);
  };

  // Edit an existing swap listing
  const handleEditSwap = (swapId, updatedData) => {
    setSwapListings(prev => prev.map(s =>
      s.id === swapId ? { ...s, ...updatedData } : s
    ));
    setEditingSwap(null);
  };

  // Delete a swap listing permanently
  const handleDeleteSwap = (swapId) => {
    setSwapListings(prev => prev.filter(s => s.id !== swapId));
    if (selectedSwapId === swapId) {
      setSelectedSwapId(null);
    }
  };

  // Mark a swap as completed (swapped)
  const handleMarkAsSwapped = (swapId) => {
    setSwapListings(prev => prev.map(s =>
      s.id === swapId ? { ...s, status: 'Swapped' } : s
    ));
  };

  // Relist a swapped listing
  const handleRelistSwap = (swapId) => {
    setSwapListings(prev => prev.map(s =>
      s.id === swapId ? { ...s, status: 'Available' } : s
    ));
  };

  // Swap Form Modal
  const SwapFormModal = () => {
    const [swapStep, setSwapStep] = useState(1); // 1: My Car, 2: I Want, 3: Terms & Photos
    const [swapError, setSwapError] = useState('');
    const [isCompressingSwap, setIsCompressingSwap] = useState(false);
    const swapFileInputRef = useRef(null);

    const [myCar, setMyCar] = useState({
      make: '', model: '', year: '', mileage: '', condition: 'Foreign Used',
      transmission: 'Automatic', fuelType: 'Petrol', bodyType: 'Sedan',
      color: '', faults: '', images: []
    });

    const [iWant, setIWant] = useState({
      type: 'exact', // 'exact' or 'broad'
      make: '', model: '', year: '', condition: '',
      description: ''
    });

    const [terms, setTerms] = useState({
      type: 'straight', // 'straight', 'i_add_cash', 'i_expect_cash'
      cashAmount: ''
    });

    const updateMyCar = (field, value) => setMyCar(prev => ({ ...prev, [field]: value }));
    const updateIWant = (field, value) => setIWant(prev => ({ ...prev, [field]: value }));
    const updateTerms = (field, value) => setTerms(prev => ({ ...prev, [field]: value }));

    const handleSwapFileSelect = async (e) => {
      const files = Array.from(e.target.files);
      if (!files.length) return;
      const totalAfter = myCar.images.length + files.length;
      if (totalAfter > 10) {
        setSwapError(`Maximum 10 photos. You can add ${10 - myCar.images.length} more.`);
        return;
      }
      setSwapError('');
      setIsCompressingSwap(true);
      try {
        const compressed = await Promise.all(files.map(f => compressImage(f)));
        setMyCar(prev => ({ ...prev, images: [...prev.images, ...compressed] }));
      } catch {
        setSwapError('Failed to process some images. Please try again.');
      }
      setIsCompressingSwap(false);
      if (swapFileInputRef.current) swapFileInputRef.current.value = '';
    };

    const removeSwapImage = (index) => {
      setMyCar(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
    };

    const validateStep1 = () => {
      if (!myCar.make.trim()) return 'Car make is required';
      if (!myCar.model.trim()) return 'Car model is required';
      if (!myCar.year) return 'Please select a year';
      if (!myCar.mileage.trim()) return 'Mileage is required';
      if (!myCar.color.trim()) return 'Color is required';
      return null;
    };

    const validateStep2 = () => {
      if (iWant.type === 'exact') {
        if (!iWant.make.trim()) return 'Specify the make you want';
        if (!iWant.model.trim()) return 'Specify the model you want';
      } else {
        if (!iWant.description.trim()) return 'Describe what kind of car you want';
      }
      return null;
    };

    const validateStep3 = () => {
      if (terms.type !== 'straight' && (!terms.cashAmount.trim() || Number(terms.cashAmount) <= 0)) {
        return 'Enter the cash amount';
      }
      if (myCar.images.length < 3) return 'Add at least 3 photos of your car';
      return null;
    };

    const handleNext = () => {
      let error = null;
      if (swapStep === 1) error = validateStep1();
      else if (swapStep === 2) error = validateStep2();
      if (error) { setSwapError(error); return; }
      setSwapError('');
      setSwapStep(prev => prev + 1);
    };

    const handleSubmitSwap = () => {
      const error = validateStep3();
      if (error) { setSwapError(error); return; }
      handleCreateSwap({ myCar, iWant, terms });
    };

    const years = [];
    for (let y = 2026; y >= 1990; y--) years.push(y);

    return (
      <div className="fixed inset-0 bg-black/50 z-[60] flex items-end sm:items-center justify-center">
        <div className="bg-white dark:bg-[#0b0b0b] w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[90vh] flex flex-col animate-slide-up">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-[#473d1e] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              {swapStep > 1 && (
                <button onClick={() => { setSwapStep(prev => prev - 1); setSwapError(''); }} className="text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]">
                  <ChevronLeft size={20} />
                </button>
              )}
              <div>
                <h2 className="font-bold text-lg dark:text-[#efe9d8]">List a Swap</h2>
                <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Step {swapStep} of 3</p>
              </div>
            </div>
            <button onClick={() => setShowSwapForm(false)} className="text-gray-400 dark:text-[#efe9d8]0 hover:text-gray-600 dark:hover:text-[#efe9d8]"><X size={20} /></button>
          </div>

          {/* Step indicators */}
          <div className="flex gap-1 px-4 pt-3">
            {[1, 2, 3].map(s => (
              <div key={s} className={`h-1 flex-1 rounded-full ${s <= swapStep ? 'bg-blue-600' : 'bg-gray-200 dark:bg-[#473d1e]'}`} />
            ))}
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {swapError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm p-3 rounded-lg flex items-center gap-2">
                <AlertTriangle size={16} /> {swapError}
              </div>
            )}

            {/* STEP 1: My Car */}
            {swapStep === 1 && (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h3 className="font-semibold text-blue-800 text-sm flex items-center gap-2"><Car size={16} /> Your Car Details</h3>
                  <p className="text-xs text-blue-600 mt-1">Tell us about the car you're offering for swap</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Make *</label>
                    <select value={myCar.make} onChange={e => updateMyCar('make', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                      <option value="">Select make</option>
                      {['Toyota', 'Honda', 'Mercedes-Benz', 'Lexus', 'BMW', 'Hyundai', 'Kia', 'Ford', 'Nissan', 'Volkswagen', 'Audi', 'Peugeot', 'Other'].map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Model *</label>
                    <input type="text" value={myCar.model} onChange={e => updateMyCar('model', e.target.value)} placeholder="e.g. Camry, Accord, C-Class" className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Year *</label>
                      <select value={myCar.year} onChange={e => updateMyCar('year', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                        <option value="">Year</option>
                        {years.map(y => <option key={y} value={y}>{y}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Mileage (km) *</label>
                      <input type="text" value={myCar.mileage} onChange={e => updateMyCar('mileage', e.target.value.replace(/[^0-9,]/g, ''))} placeholder="e.g. 78,000" className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Condition</label>
                      <select value={myCar.condition} onChange={e => updateMyCar('condition', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                        {['Brand New', 'Foreign Used', 'Local Used'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Color *</label>
                      <select value={myCar.color} onChange={e => updateMyCar('color', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                        <option value="">Select</option>
                        {['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red', 'Brown', 'Gold', 'Green', 'Beige', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Transmission</label>
                      <select value={myCar.transmission} onChange={e => updateMyCar('transmission', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                        <option value="Automatic">Automatic</option>
                        <option value="Manual">Manual</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Body Type</label>
                      <select value={myCar.bodyType} onChange={e => updateMyCar('bodyType', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                        {['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Pickup', 'Minivan', 'Crossover'].map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Known Faults</label>
                    <textarea value={myCar.faults} onChange={e => updateMyCar('faults', e.target.value)} placeholder="Describe any known issues, or leave blank if none" rows={2} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] resize-none" />
                  </div>
                </div>
              </>
            )}

            {/* STEP 2: I Want */}
            {swapStep === 2 && (
              <>
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <h3 className="font-semibold text-green-800 text-sm flex items-center gap-2"><Search size={16} /> What You Want</h3>
                  <p className="text-xs text-green-600 mt-1">Specify exactly what you're looking for, or describe broadly</p>
                </div>

                {/* Toggle: Exact vs Broad */}
                <div className="flex bg-gray-100 dark:bg-[#262222] rounded-lg p-1">
                  <button
                    onClick={() => updateIWant('type', 'exact')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${iWant.type === 'exact' ? 'bg-white dark:bg-[#473d1e] text-blue-700 shadow-sm' : 'text-gray-600 dark:text-[#c2ae70]'}`}
                  >
                    Specific Car
                  </button>
                  <button
                    onClick={() => updateIWant('type', 'broad')}
                    className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${iWant.type === 'broad' ? 'bg-white dark:bg-[#473d1e] text-blue-700 shadow-sm' : 'text-gray-600 dark:text-[#c2ae70]'}`}
                  >
                    Open Criteria
                  </button>
                </div>

                {iWant.type === 'exact' ? (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Make *</label>
                      <select value={iWant.make} onChange={e => updateIWant('make', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                        <option value="">Select make</option>
                        {['Toyota', 'Honda', 'Mercedes-Benz', 'Lexus', 'BMW', 'Hyundai', 'Kia', 'Ford', 'Nissan', 'Volkswagen', 'Audi', 'Peugeot', 'Any Make'].map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Model *</label>
                      <input type="text" value={iWant.model} onChange={e => updateIWant('model', e.target.value)} placeholder="e.g. Accord Sport, any Corolla" className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Year (optional)</label>
                        <select value={iWant.year} onChange={e => updateIWant('year', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                          <option value="">Any year</option>
                          {years.map(y => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Condition (optional)</label>
                        <select value={iWant.condition} onChange={e => updateIWant('condition', e.target.value)} className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8]">
                          <option value="">Any condition</option>
                          {['Brand New', 'Foreign Used', 'Local Used'].map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Describe what you're looking for *</label>
                    <textarea
                      value={iWant.description}
                      onChange={e => updateIWant('description', e.target.value)}
                      placeholder="e.g. Any reliable sedan under 80k km, preferably Japanese. Budget-friendly maintenance is a plus."
                      rows={4}
                      className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] resize-none"
                    />
                    <p className="text-xs text-gray-400 dark:text-[#efe9d8]0 mt-1">Be as specific or broad as you like</p>
                  </div>
                )}
              </>
            )}

            {/* STEP 3: Terms & Photos */}
            {swapStep === 3 && (
              <>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                  <h3 className="font-semibold text-purple-800 text-sm flex items-center gap-2"><ArrowLeftRight size={16} /> Swap Terms & Photos</h3>
                  <p className="text-xs text-purple-600 mt-1">Set your swap terms and add photos of your car</p>
                </div>

                {/* Swap Terms */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70]">Swap Type</label>
                  <div className="space-y-2">
                    <button
                      onClick={() => updateTerms('type', 'straight')}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center gap-3 ${
                        terms.type === 'straight' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700' : 'border-gray-200 dark:border-[#473d1e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <ArrowLeftRight size={18} />
                      <div>
                        <span className="block">Straight Swap</span>
                        <span className="text-xs font-normal text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Car for car, no cash involved</span>
                      </div>
                      {terms.type === 'straight' && <CheckCircle size={18} className="ml-auto text-blue-600" />}
                    </button>
                    <button
                      onClick={() => updateTerms('type', 'i_add_cash')}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center gap-3 ${
                        terms.type === 'i_add_cash' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700' : 'border-gray-200 dark:border-[#473d1e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <Plus size={18} />
                      <div>
                        <span className="block">Swap + I'll Add Cash</span>
                        <span className="text-xs font-normal text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">My car + cash for your car</span>
                      </div>
                      {terms.type === 'i_add_cash' && <CheckCircle size={18} className="ml-auto text-blue-600" />}
                    </button>
                    <button
                      onClick={() => updateTerms('type', 'i_expect_cash')}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center gap-3 ${
                        terms.type === 'i_expect_cash' ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-700' : 'border-gray-200 dark:border-[#473d1e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <DollarSign size={18} />
                      <div>
                        <span className="block">Swap + I Expect Cash</span>
                        <span className="text-xs font-normal text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">My car for your car + cash top-up</span>
                      </div>
                      {terms.type === 'i_expect_cash' && <CheckCircle size={18} className="ml-auto text-blue-600" />}
                    </button>
                  </div>
                </div>

                {terms.type !== 'straight' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">
                      {terms.type === 'i_add_cash' ? 'How much cash will you add? (₦)' : 'How much cash do you expect? (₦)'}
                    </label>
                    <input
                      type="text"
                      value={terms.cashAmount}
                      onChange={e => updateTerms('cashAmount', e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="e.g. 500000"
                      className="w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743]"
                    />
                    {terms.cashAmount && (
                      <p className="text-xs text-gray-500 dark:text-[#c2ae70] mt-1">₦{Number(terms.cashAmount).toLocaleString()}</p>
                    )}
                  </div>
                )}

                {/* Photos */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-2">Photos of Your Car * (min 3, max 10)</label>
                  <div className="grid grid-cols-4 gap-2">
                    {myCar.images.map((img, i) => (
                      <div key={i} className="relative aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-[#473d1e]">
                        <img src={img} alt={`Photo ${i + 1}`} className="w-full h-full object-cover" />
                        <button onClick={() => removeSwapImage(i)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center">
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                    {myCar.images.length < 10 && (
                      <button onClick={() => swapFileInputRef.current?.click()} className="aspect-square rounded-lg border-2 border-dashed border-gray-300 dark:border-[#6b5c2e] flex flex-col items-center justify-center text-gray-400 dark:text-[#efe9d8]0 hover:border-blue-400 hover:text-blue-500 transition-colors">
                        {isCompressingSwap ? (
                          <div className="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin" />
                        ) : (
                          <>
                            <ImagePlus size={20} />
                            <span className="text-[10px] mt-1">Add</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <input ref={swapFileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleSwapFileSelect} />
                </div>
              </>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 shrink-0">
            {swapStep < 3 ? (
              <button onClick={handleNext} className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Continue
              </button>
            ) : (
              <button onClick={handleSubmitSwap} className="w-full bg-green-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                <ArrowLeftRight size={18} />
                Post Swap Listing
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Listing Form Modal
  const ListingFormModal = () => {
    const [formStep, setFormStep] = useState(1);
    const [formData, setFormData] = useState({
      make: '', model: '', year: '', price: '', mileage: '',
      transmission: 'Automatic', color: '', condition: 'Foreign Used',
      bodyType: 'Sedan', fuelType: 'Petrol', engineType: '', engineSize: '',
      registered: 'yes', faults: '',
      images: []
    });
    const [formError, setFormError] = useState('');
    const [isCompressing, setIsCompressing] = useState(false);
    const fileInputRef = useRef(null);

    const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

    const handleFileSelect = async (e) => {
      const files = Array.from(e.target.files);
      if (!files.length) return;

      const totalAfter = formData.images.length + files.length;
      if (totalAfter > 10) {
        setFormError(`Maximum 10 photos allowed. You can add ${10 - formData.images.length} more.`);
        return;
      }

      setFormError('');
      setIsCompressing(true);
      try {
        const compressed = await Promise.all(files.map(f => compressImage(f)));
        setFormData(prev => ({ ...prev, images: [...prev.images, ...compressed] }));
      } catch {
        setFormError('Failed to process some images. Please try again.');
      }
      setIsCompressing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const removeImage = (index) => {
      setFormData(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
    };

    const reorderImage = (fromIdx, toIdx) => {
      setFormData(prev => {
        const imgs = [...prev.images];
        const [moved] = imgs.splice(fromIdx, 1);
        imgs.splice(toIdx, 0, moved);
        return { ...prev, images: imgs };
      });
    };

    const validateFormStep1 = () => {
      if (!formData.make.trim()) return 'Car make is required';
      if (!formData.model.trim()) return 'Car model is required';
      if (!formData.year) return 'Please select a year';
      if (!formData.price.trim() || Number(formData.price) <= 0) return 'Enter a valid price';
      return null;
    };

    const validateFormStep2 = () => {
      if (!formData.mileage.trim()) return 'Mileage is required';
      if (!formData.color.trim()) return 'Color is required';
      return null;
    };

    const validateFormStep3 = () => {
      if (formData.images.length < 5) return `At least 5 photos are required (${formData.images.length}/5 uploaded)`;
      return null;
    };

    const handleFormNext = () => {
      setFormError('');
      if (formStep === 1) {
        const err = validateFormStep1();
        if (err) { setFormError(err); return; }
        setFormStep(2);
      } else if (formStep === 2) {
        const err = validateFormStep2();
        if (err) { setFormError(err); return; }
        setFormStep(3);
      } else {
        const err = validateFormStep3();
        if (err) { setFormError(err); return; }
        handleCreateListing(formData);
      }
    };

    const makes = ['Toyota', 'Honda', 'Mercedes-Benz', 'Lexus', 'BMW', 'Hyundai', 'Kia', 'Ford', 'Nissan', 'Volkswagen', 'Audi', 'Peugeot', 'Other'];
    const bodyTypes = ['Sedan', 'SUV', 'Hatchback', 'Coupe', 'Pickup', 'Van', 'Wagon', 'Convertible'];
    const conditions = ['Brand New', 'Foreign Used', 'Local Used'];
    const fuelTypes = ['Petrol', 'Diesel', 'Hybrid', 'Electric'];
    const colors = ['Black', 'White', 'Silver', 'Gray', 'Blue', 'Red', 'Green', 'Brown', 'Gold', 'Other'];

    const imageLabels = ['Front view', 'Rear view', 'Interior', 'Engine bay', 'Side view'];

    const inputClass = "w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] dark:placeholder-[#9d8743] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";
    const selectClass = "w-full px-3 py-2.5 border border-gray-300 dark:border-[#6b5c2e] dark:bg-[#262222] dark:text-[#efe9d8] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-[#262222]";

    return (
      <div className="fixed inset-0 bg-black/50 z-[70] flex items-end sm:items-center justify-center" onClick={() => setShowListingForm(false)}>
        <div className="bg-white dark:bg-[#0b0b0b] w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between p-4 border-b shrink-0">
            <h2 className="text-lg font-bold dark:text-[#efe9d8]">List Your Car</h2>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Step {formStep}/3</span>
              <button onClick={() => setShowListingForm(false)} className="p-1 hover:bg-gray-100 rounded-full">
                <X size={20} className="text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0" />
              </button>
            </div>
          </div>

          {/* Step indicators */}
          <div className="flex items-center justify-center gap-0 px-4 pt-3 pb-1">
            {['Car Info', 'Details', 'Photos'].map((label, i) => {
              const sNum = i + 1;
              return (
                <div key={label} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                      formStep > sNum ? 'bg-green-500 text-white' : formStep === sNum ? 'bg-green-600 text-white' : 'bg-gray-200 dark:bg-[#473d1e] text-gray-500 dark:text-[#c2ae70]'
                    }`}>
                      {formStep > sNum ? <CheckCircle size={14} /> : sNum}
                    </div>
                    <span className={`text-[10px] mt-0.5 ${formStep === sNum ? 'text-green-600 font-medium' : 'text-gray-400 dark:text-[#efe9d8]0'}`}>{label}</span>
                  </div>
                  {i < 2 && <div className={`w-10 sm:w-14 h-0.5 mx-1 mb-4 ${formStep > sNum ? 'bg-green-500' : 'bg-gray-200'}`} />}
                </div>
              );
            })}
          </div>

          <div className="overflow-y-auto flex-1 p-4">
            {formError && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4">{formError}</div>
            )}

            {formStep === 1 && (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Make *</label>
                  <select value={formData.make} onChange={e => updateField('make', e.target.value)} className={selectClass}>
                    <option value="">Select make</option>
                    {makes.map(m => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Model *</label>
                  <input type="text" value={formData.model} onChange={e => updateField('model', e.target.value)} placeholder="e.g. Camry, Accord, C-Class" className={inputClass} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Year *</label>
                    <select value={formData.year} onChange={e => updateField('year', e.target.value)} className={selectClass}>
                      <option value="">Select year</option>
                      {Array.from({ length: 2026 - 1990 + 1 }, (_, i) => 2026 - i).map(y => (
                        <option key={y} value={String(y)}>{y}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Price (₦) *</label>
                    <input type="text" inputMode="numeric" value={formData.price} onChange={e => updateField('price', e.target.value.replace(/[^0-9]/g, ''))} placeholder="e.g. 5000000" className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Body Type</label>
                  <select value={formData.bodyType} onChange={e => updateField('bodyType', e.target.value)} className={selectClass}>
                    {bodyTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Condition</label>
                  <select value={formData.condition} onChange={e => updateField('condition', e.target.value)} className={selectClass}>
                    {conditions.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            )}

            {formStep === 2 && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Mileage (km) *</label>
                    <input type="text" inputMode="numeric" value={formData.mileage} onChange={e => updateField('mileage', e.target.value.replace(/[^0-9,]/g, ''))} placeholder="e.g. 45,000" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Color *</label>
                    <select value={formData.color} onChange={e => updateField('color', e.target.value)} className={selectClass}>
                      <option value="">Select color</option>
                      {colors.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Transmission</label>
                    <select value={formData.transmission} onChange={e => updateField('transmission', e.target.value)} className={selectClass}>
                      <option value="Automatic">Automatic</option>
                      <option value="Manual">Manual</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Fuel Type</label>
                    <select value={formData.fuelType} onChange={e => updateField('fuelType', e.target.value)} className={selectClass}>
                      {fuelTypes.map(f => <option key={f} value={f}>{f}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Engine (optional)</label>
                  <input type="text" value={formData.engineType} onChange={e => updateField('engineType', e.target.value)} placeholder="e.g. Petrol (2.5L 4-Cylinder)" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Registered?</label>
                  <select value={formData.registered} onChange={e => updateField('registered', e.target.value)} className={selectClass}>
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-[#c2ae70] mb-1">Known Faults (optional)</label>
                  <textarea value={formData.faults} onChange={e => updateField('faults', e.target.value)} placeholder="Describe any known faults or type 'None'" rows={2} className={inputClass + ' resize-none'} />
                </div>
              </div>
            )}

            {formStep === 3 && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2">
                  <Camera size={16} className="text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-blue-700 font-medium">Upload at least 5 photos</p>
                    <p className="text-xs text-blue-600 mt-0.5">Listings with clear photos get 3x more views. Include front, rear, interior, engine, and side views.</p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-[#c2ae70]">Car Photos</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${formData.images.length >= 5 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {formData.images.length}/5 minimum
                  </span>
                </div>

                {/* Upload area */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {formData.images.length === 0 ? (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isCompressing}
                    className="w-full py-10 border-2 border-dashed border-gray-300 rounded-xl text-center hover:border-green-400 hover:bg-green-50 transition-all group"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 bg-gray-100 group-hover:bg-green-100 rounded-full flex items-center justify-center transition-colors">
                        <Upload size={24} className="text-gray-400 group-hover:text-green-600 transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-700 dark:text-[#c2ae70]">Tap to upload photos</p>
                        <p className="text-xs text-gray-400 mt-0.5">JPG, PNG — select multiple files at once</p>
                      </div>
                    </div>
                  </button>
                ) : (
                  <>
                    {/* Image grid */}
                    <div className="grid grid-cols-3 gap-2">
                      {formData.images.map((dataUrl, idx) => (
                        <div key={idx} className="relative group/img aspect-[4/3] rounded-lg overflow-hidden border-2 border-gray-200 dark:border-[#473d1e]">
                          <img src={dataUrl} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />

                          {/* Label badge */}
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-1.5">
                            <span className="text-[9px] text-white font-medium">
                              {imageLabels[idx] || `Photo ${idx + 1}`}
                            </span>
                          </div>

                          {/* Cover photo badge */}
                          {idx === 0 && (
                            <div className="absolute top-1.5 left-1.5 bg-green-600 text-white text-[9px] px-1.5 py-0.5 rounded font-medium">
                              Cover
                            </div>
                          )}

                          {/* Action buttons overlay */}
                          <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover/img:opacity-100 transition-opacity">
                            {idx > 0 && (
                              <button
                                onClick={() => reorderImage(idx, 0)}
                                className="w-6 h-6 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center"
                                title="Set as cover"
                              >
                                <Star size={12} />
                              </button>
                            )}
                            <button
                              onClick={() => removeImage(idx)}
                              className="w-6 h-6 bg-red-500/80 hover:bg-red-600 text-white rounded-full flex items-center justify-center"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        </div>
                      ))}

                      {/* Add more button inside grid */}
                      {formData.images.length < 10 && (
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          disabled={isCompressing}
                          className="aspect-[4/3] border-2 border-dashed border-gray-300 dark:border-[#6b5c2e] rounded-lg flex flex-col items-center justify-center gap-1 hover:border-green-400 hover:bg-green-50 transition-all"
                        >
                          <ImagePlus size={20} className="text-gray-400 dark:text-[#efe9d8]0" />
                          <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">Add more</span>
                        </button>
                      )}
                    </div>

                    {/* Reorder hint */}
                    <p className="text-[10px] text-gray-400 text-center">
                      Hover a photo and tap the star to make it your cover image
                    </p>
                  </>
                )}

                {isCompressing && (
                  <div className="flex items-center justify-center gap-2 py-3">
                    <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Processing photos...</span>
                  </div>
                )}

                {/* Suggested angles checklist */}
                {formData.images.length > 0 && formData.images.length < 5 && (
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                    <p className="text-xs text-orange-700 font-medium mb-2">Suggested photos to add:</p>
                    <div className="space-y-1">
                      {imageLabels.slice(formData.images.length).map((label, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-orange-600">
                          <div className="w-4 h-4 border border-orange-300 rounded flex items-center justify-center">
                            <Camera size={10} className="text-orange-400" />
                          </div>
                          {label}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-4 border-t shrink-0 flex gap-3">
            {formStep > 1 && (
              <button onClick={() => { setFormStep(formStep - 1); setFormError(''); }} className="px-4 py-2.5 border border-gray-300 dark:border-[#6b5c2e] rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 dark:hover:bg-[#262222] transition-colors">
                Back
              </button>
            )}
            <button
              onClick={handleFormNext}
              disabled={isCompressing}
              className="flex-1 bg-green-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              {isCompressing ? 'Processing...' : formStep === 3 ? 'Publish Listing' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Filter Bottom Sheet Component
  const FilterBottomSheet = ({ title, isOpen, onClose, children }) => {
    if (!isOpen) return null;
    return (
      <div className="fixed inset-0 bg-black/50 z-[60]" onClick={onClose} onTouchMove={e => e.stopPropagation()}>
        <div
          className="absolute bottom-0 left-0 right-0 bg-white dark:bg-[#0b0b0b] rounded-t-2xl max-h-[80vh] flex flex-col animate-slide-up"
          style={{ marginBottom: '60px' }}
          onClick={e => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-5 pb-2 shrink-0">
            <h3 className="text-lg font-bold dark:text-[#efe9d8]">{title}</h3>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
              <X size={20} className="text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0" />
            </button>
          </div>
          <div className="px-5 pb-5 overflow-y-auto flex-1 overscroll-contain">
            {children}
          </div>
        </div>
      </div>
    );
  };

  // Desktop Sidebar Filter Section Component
  const SidebarFilterSection = ({ title, children }) => (
    <div className="border-b border-gray-200 pb-4">
      <h4 className="text-sm font-bold text-gray-800 mb-3">{title}</h4>
      {children}
    </div>
  );

  // desktopSidebarJSX - rendered inline to preserve scroll position on re-renders
  const desktopSidebarJSX = (
    <div className="hidden lg:block w-72 shrink-0">
      <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow border border-gray-200 p-4 sticky top-4 space-y-4 max-h-[calc(100vh-5rem)] overflow-y-auto sidebar-scroll">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base flex items-center gap-2">
            <SlidersHorizontal size={18} />
            Filters
          </h3>
          {hasActiveFilters && (
            <button onClick={clearAllFilters} className="flex items-center gap-1 text-xs text-red-500 font-medium hover:text-red-600">
              <RotateCcw size={12} />
              Clear all
            </button>
          )}
        </div>

        {/* Price */}
        <SidebarFilterSection title="Price (₦)">
          <div className="flex gap-2 mb-2">
            <NumericInput placeholder="Min" value={priceRange.min} onChange={v => setPriceRange(prev => ({ ...prev, min: v }))} className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-2 py-1.5 text-xs focus:border-blue-500 outline-none" />
            <span className="text-gray-400 self-center">—</span>
            <NumericInput placeholder="Max" value={priceRange.max} onChange={v => setPriceRange(prev => ({ ...prev, max: v }))} className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-2 py-1.5 text-xs focus:border-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: 'Under ₦3M', min: '', max: '3000000' },
              { label: '₦3M - ₦5M', min: '3000000', max: '5000000' },
              { label: '₦5M - ₦10M', min: '5000000', max: '10000000' },
              { label: 'Above ₦10M', min: '10000000', max: '' },
            ].map(p => (
              <button key={p.label} onClick={() => setPriceRange({ min: p.min, max: p.max })} className={`px-2 py-1.5 rounded border text-xs font-medium transition-all ${priceRange.min === p.min && priceRange.max === p.max ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>{p.label}</button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Make */}
        <SidebarFilterSection title="Make">
          <div className="grid grid-cols-2 gap-1.5">
            {carMakes.map(make => (
              <button key={make.name} onClick={() => setSelectedMake(make.name)} className={`flex items-center gap-1.5 px-2 py-1.5 rounded border text-xs font-medium transition-all ${selectedMake === make.name ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>
                <span>{make.icon}</span>
                <span className="truncate">{make.name === 'Mercedes-Benz' ? 'Benz' : make.name}</span>
              </button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Year */}
        <SidebarFilterSection title="Year of Manufacture">
          <div className="flex gap-2 mb-2">
            <NumericInput placeholder="From" value={yearRange.min} onChange={v => setYearRange(prev => ({ ...prev, min: v }))} className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-2 py-1.5 text-xs focus:border-blue-500 outline-none" />
            <span className="text-gray-400 self-center">—</span>
            <NumericInput placeholder="To" value={yearRange.max} onChange={v => setYearRange(prev => ({ ...prev, max: v }))} className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-2 py-1.5 text-xs focus:border-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: '2020-2026', min: '2020', max: '2026' },
              { label: '2015-2019', min: '2015', max: '2019' },
              { label: '2010-2014', min: '2010', max: '2014' },
              { label: '2005-2009', min: '2005', max: '2009' },
            ].map(p => (
              <button key={p.label} onClick={() => setYearRange({ min: p.min, max: p.max })} className={`px-2 py-1.5 rounded border text-xs font-medium transition-all ${yearRange.min === p.min && yearRange.max === p.max ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>{p.label}</button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Condition */}
        <SidebarFilterSection title="Condition">
          <div className="space-y-1.5">
            {['All', 'Brand New', 'Foreign Used', 'Local Used'].map(type => (
              <button key={type} onClick={() => setSelectedCondition(type)} className={`w-full text-left px-3 py-1.5 rounded border text-xs font-medium transition-all flex items-center justify-between ${selectedCondition === type ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>
                <span>{type === 'All' ? 'All Conditions' : type}</span>
                {selectedCondition === type && <CheckCircle size={14} className="text-blue-600" />}
              </button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Transmission */}
        <SidebarFilterSection title="Transmission">
          <div className="space-y-1.5">
            {['All', 'Automatic', 'Manual'].map(type => (
              <button key={type} onClick={() => setSelectedTransmission(type)} className={`w-full text-left px-3 py-1.5 rounded border text-xs font-medium transition-all flex items-center justify-between ${selectedTransmission === type ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>
                <span>{type === 'All' ? 'All Transmissions' : type}</span>
                {selectedTransmission === type && <CheckCircle size={14} className="text-blue-600" />}
              </button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Mileage */}
        <SidebarFilterSection title="Mileage (km)">
          <div className="flex gap-2 mb-2">
            <NumericInput placeholder="Min" value={mileageRange.min} onChange={v => setMileageRange(prev => ({ ...prev, min: v }))} className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-2 py-1.5 text-xs focus:border-blue-500 outline-none" />
            <span className="text-gray-400 self-center">—</span>
            <NumericInput placeholder="Max" value={mileageRange.max} onChange={v => setMileageRange(prev => ({ ...prev, max: v }))} className="w-full border border-gray-300 dark:border-[#6b5c2e] rounded-lg px-2 py-1.5 text-xs focus:border-blue-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: '<50k km', min: '', max: '50000' },
              { label: '50-100k', min: '50000', max: '100000' },
              { label: '100-150k', min: '100000', max: '150000' },
              { label: '>150k km', min: '150000', max: '' },
            ].map(p => (
              <button key={p.label} onClick={() => setMileageRange({ min: p.min, max: p.max })} className={`px-2 py-1.5 rounded border text-xs font-medium transition-all ${mileageRange.min === p.min && mileageRange.max === p.max ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>{p.label}</button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Body Type */}
        <SidebarFilterSection title="Body Type">
          <div className="grid grid-cols-2 gap-1.5">
            {['All', 'Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'Pickup', 'Minivan', 'Crossover', 'Wagon'].map(type => (
              <button key={type} onClick={() => setSelectedBodyType(type === 'Wagon' ? 'Station Wagon' : type)} className={`px-2 py-1.5 rounded border text-xs font-medium transition-all ${(selectedBodyType === type || (type === 'Wagon' && selectedBodyType === 'Station Wagon')) ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>{type === 'All' ? 'All Types' : type}</button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Fuel Type */}
        <SidebarFilterSection title="Fuel Type">
          <div className="space-y-1.5">
            {['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG'].map(type => (
              <button key={type} onClick={() => setSelectedFuelType(type)} className={`w-full text-left px-3 py-1.5 rounded border text-xs font-medium transition-all flex items-center justify-between ${selectedFuelType === type ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>
                <span>{type === 'All' ? 'All Fuel Types' : type}</span>
                {selectedFuelType === type && <CheckCircle size={14} className="text-blue-600" />}
              </button>
            ))}
          </div>
        </SidebarFilterSection>

        {/* Color */}
        <SidebarFilterSection title="Color">
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { name: 'All', swatch: 'bg-gradient-to-r from-red-400 via-blue-400 to-green-400' },
              { name: 'Black', swatch: 'bg-gray-900' },
              { name: 'White', swatch: 'bg-white border border-gray-300' },
              { name: 'Silver', swatch: 'bg-gray-400' },
              { name: 'Gray', swatch: 'bg-gray-500' },
              { name: 'Blue', swatch: 'bg-blue-600' },
              { name: 'Red', swatch: 'bg-red-600' },
              { name: 'Brown', swatch: 'bg-amber-800' },
              { name: 'Gold', swatch: 'bg-yellow-600' },
              { name: 'Green', swatch: 'bg-green-700' },
            ].map(color => (
              <button key={color.name} onClick={() => setSelectedColor(color.name)} className={`flex items-center gap-1.5 px-2 py-1.5 rounded border text-xs font-medium transition-all ${selectedColor === color.name ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 dark:text-[#c2ae70] hover:border-gray-300 dark:hover:border-[#816f37]'}`}>
                <span className={`w-3 h-3 rounded-full shrink-0 ${color.swatch}`}></span>
                <span>{color.name === 'All' ? 'All Colors' : color.name}</span>
              </button>
            ))}
          </div>
        </SidebarFilterSection>
      </div>
    </div>
  );

  // Buy/Swap Toggle
  const marketplaceToggleJSX = (
    <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
      <button
        onClick={() => setMarketplaceMode('buy')}
        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
          marketplaceMode === 'buy'
            ? 'bg-white dark:bg-[#262222] text-blue-700 dark:text-blue-400 shadow-sm'
            : 'text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]'
        }`}
      >
        <Car size={16} />
        Buy Cars
      </button>
      <button
        onClick={() => setMarketplaceMode('swap')}
        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${
          marketplaceMode === 'swap'
            ? 'bg-white dark:bg-[#262222] text-purple-700 dark:text-purple-400 shadow-sm'
            : 'text-gray-500 dark:text-[#c2ae70] hover:text-gray-700 dark:hover:text-[#efe9d8]'
        }`}
      >
        <ArrowLeftRight size={16} />
        Swap Cars
      </button>
    </div>
  );

  // Marketplace View
  const marketplaceViewJSX = (
    <div className="space-y-6">
      {/* Hero Search */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold mb-2 dark:text-[#efe9d8]">Find Your Perfect Car</h1>
        <p className="text-blue-100 mb-4">From verified dealers in Lagos & Abuja</p>
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400 dark:text-[#efe9d8]0" size={20} />
          <input
            type="text"
            placeholder="Search by car model, price, or dealer..."
            className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 dark:text-[#efe9d8]"
          />
        </div>
      </div>

      {/* Trust Signals */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-blue-600">150+</div>
          <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Verified Cars</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-blue-600">10</div>
          <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Trusted Dealers</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-blue-600">4.8⭐</div>
          <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Average Rating</div>
        </div>
      </div>

      {/* Filter Chips Bar - Mobile only */}
      <div className="lg:hidden">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {/* Price Filter Chip */}
          <button
            onClick={() => setActiveFilter('price')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              priceRange.min || priceRange.max
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <span>₦</span>
            <span>Price</span>
            {(priceRange.min || priceRange.max) ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Year Filter Chip */}
          <button
            onClick={() => setActiveFilter('year')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              yearRange.min || yearRange.max
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <Calendar size={14} />
            <span>Year</span>
            {(yearRange.min || yearRange.max) ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Mileage Filter Chip */}
          <button
            onClick={() => setActiveFilter('mileage')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              mileageRange.min || mileageRange.max
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <TrendingUp size={14} />
            <span>Mileage</span>
            {(mileageRange.min || mileageRange.max) ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Transmission Filter Chip */}
          <button
            onClick={() => setActiveFilter('transmission')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              selectedTransmission !== 'All'
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <SlidersHorizontal size={14} />
            <span>{selectedTransmission !== 'All' ? selectedTransmission : 'Transmission'}</span>
            {selectedTransmission !== 'All' ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Condition Filter Chip */}
          <button
            onClick={() => setActiveFilter('condition')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              selectedCondition !== 'All'
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <CheckCircle size={14} />
            <span>{selectedCondition !== 'All' ? selectedCondition : 'Condition'}</span>
            {selectedCondition !== 'All' ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Body Type Filter Chip */}
          <button
            onClick={() => setActiveFilter('body')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              selectedBodyType !== 'All'
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <Car size={14} />
            <span>{selectedBodyType !== 'All' ? selectedBodyType : 'Body Type'}</span>
            {selectedBodyType !== 'All' ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Color Filter Chip */}
          <button
            onClick={() => setActiveFilter('color')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              selectedColor !== 'All'
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <Palette size={14} />
            <span>{selectedColor !== 'All' ? selectedColor : 'Color'}</span>
            {selectedColor !== 'All' ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Fuel Type Filter Chip */}
          <button
            onClick={() => setActiveFilter('fuel')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              selectedFuelType !== 'All'
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <Fuel size={14} />
            <span>{selectedFuelType !== 'All' ? selectedFuelType : 'Fuel Type'}</span>
            {selectedFuelType !== 'All' ? (
              <span className="bg-blue-600 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">1</span>
            ) : (
              <ChevronDown size={14} />
            )}
          </button>

          {/* Sort Chip */}
          <button
            onClick={() => setActiveFilter('sort')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${
              sortBy !== 'newest'
                ? 'bg-blue-50 border-blue-600 text-blue-700'
                : 'bg-white dark:bg-[#262222] border-gray-300 dark:border-[#6b5c2e] text-gray-700 dark:text-[#c2ae70] hover:border-gray-400'
            }`}
          >
            <ArrowUpDown size={14} />
            <span>Sort</span>
            <ChevronDown size={14} />
          </button>
        </div>

        {/* Active filters summary + clear */}
        {hasActiveFilters && (
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} active</span>
            <button
              onClick={clearAllFilters}
              className="flex items-center gap-1 text-xs text-red-500 font-medium hover:text-red-600"
            >
              <RotateCcw size={12} />
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Car Make Filter - Mobile only */}
      <div className="lg:hidden">
        <h2 className="text-lg font-bold mb-3">Browse by Make</h2>
        <div className="grid grid-cols-5 gap-2">
          {carMakes.map(make => (
            <button
              key={make.name}
              onClick={() => setSelectedMake(make.name)}
              className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 transition-all ${
                selectedMake === make.name
                  ? 'border-blue-600 bg-blue-50 shadow-md'
                  : 'border-gray-200 dark:border-[#6b5c2e] bg-white dark:bg-[#0b0b0b] hover:border-blue-300 hover:bg-gray-50 dark:hover:bg-[#262222]'
              }`}
            >
              <span className="text-lg">{make.icon}</span>
              <span className={`text-[10px] font-semibold ${
                selectedMake === make.name ? 'text-blue-600' : 'text-gray-700'
              }`}>
                {make.name === 'Mercedes-Benz' ? 'Benz' : make.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Car Listings */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold dark:text-[#efe9d8]">
            {selectedMake === 'All' ? 'Available Cars' : `${selectedMake} Cars`}
          </h2>
          <span className="text-sm text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{filteredCars.length} found</span>
        </div>
        {filteredCars.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-8 text-center">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-gray-600 font-medium">No cars match your filters</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or clear them</p>
            <button
              onClick={clearAllFilters}
              className="mt-3 text-blue-600 font-medium text-sm hover:underline flex items-center gap-1 mx-auto"
            >
              <RotateCcw size={14} />
              Clear all filters
            </button>
          </div>
        ) : (
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredCars.map(car => (
            <div
              key={car.id}
              className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow border border-gray-200 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedCar(car)}
            >
              <div className="relative">
                <img src={(car.images || [])[0] || car.image} alt={`${car.make} ${car.model}`} className="w-full h-32 object-cover" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveCar(car.id);
                  }}
                  className="absolute top-2 right-2 bg-white/80 rounded-full p-1"
                >
                  <Heart
                    size={16}
                    className={savedCars.includes(car.id) ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-[#efe9d8]0'}
                  />
                </button>
              </div>
              <div className="p-2.5">
                <h3 className="font-bold text-sm leading-tight mb-1">{car.year} {car.make} {car.model}</h3>
                <p className="text-base font-bold text-blue-600 mb-1.5">{formatPrice(car.price)}</p>

                <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                  {car.sellerType === 'private' ? (
                    <>
                      <User size={12} />
                      <span className="font-medium truncate">{car.dealer}</span>
                      <span className="text-[9px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium shrink-0">Seller</span>
                    </>
                  ) : (
                    <>
                      <Store size={12} />
                      <span className="font-medium truncate">{car.dealer}</span>
                      <CheckCircle size={10} className="text-blue-600 shrink-0" />
                    </>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs text-gray-600 mb-1.5">
                  <MapPin size={12} />
                  <span className="truncate">{car.location}</span>
                </div>

                <div className="flex justify-between text-xs text-gray-600 mb-2">
                  <span>{car.mileage}</span>
                  <span>{car.transmission}</span>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-[#473d1e]">
                  <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
                    <span>👁 {car.views}</span>
                    <span className="flex items-center gap-0.5">
                      <MessageCircle size={12} />
                      {car.comments}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 text-xs">
                      <Star size={12} className="fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{car.rating}</span>
                    </div>
                    <button
                      onClick={e => { e.stopPropagation(); setShareMenu(buildCarShareText(car)); }}
                      className="text-gray-400 dark:text-[#c2ae70] hover:text-blue-500 transition-colors"
                      title="Share listing"
                    >
                      <Send size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      {/* === FILTER BOTTOM SHEETS === */}

      {/* Price Filter Sheet */}
      {activeFilter === 'price' && <PriceFilterSheet onClose={() => setActiveFilter(null)} priceRange={priceRange} setPriceRange={setPriceRange} />}

      {/* Year Filter Sheet */}
      {activeFilter === 'year' && <YearFilterSheet onClose={() => setActiveFilter(null)} yearRange={yearRange} setYearRange={setYearRange} />}

      {/* Mileage Filter Sheet */}
      {activeFilter === 'mileage' && <MileageFilterSheet onClose={() => setActiveFilter(null)} mileageRange={mileageRange} setMileageRange={setMileageRange} />}

      {/* Transmission Filter Sheet */}
      <FilterBottomSheet title="Transmission" isOpen={activeFilter === 'transmission'} onClose={() => setActiveFilter(null)}>
        <div className="space-y-3">
          {['All', 'Automatic', 'Manual'].map(type => (
            <button
              key={type}
              onClick={() => { setSelectedTransmission(type); setActiveFilter(null); }}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                selectedTransmission === type
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{type === 'All' ? 'All Transmissions' : type}</span>
              {selectedTransmission === type && <CheckCircle size={18} className="text-blue-600" />}
            </button>
          ))}
        </div>
      </FilterBottomSheet>

      {/* Condition Filter Sheet */}
      <FilterBottomSheet title="Condition" isOpen={activeFilter === 'condition'} onClose={() => setActiveFilter(null)}>
        <div className="space-y-3">
          {['All', 'Brand New', 'Foreign Used', 'Local Used'].map(type => (
            <button
              key={type}
              onClick={() => { setSelectedCondition(type); setActiveFilter(null); }}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                selectedCondition === type
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{type === 'All' ? 'All Conditions' : type}</span>
              {selectedCondition === type && <CheckCircle size={18} className="text-blue-600" />}
            </button>
          ))}
        </div>
      </FilterBottomSheet>

      {/* Body Type Filter Sheet */}
      <FilterBottomSheet title="Body Type" isOpen={activeFilter === 'body'} onClose={() => setActiveFilter(null)}>
        <div className="grid grid-cols-2 gap-2">
          {['All', 'Sedan', 'SUV', 'Hatchback', 'Coupe', 'Convertible', 'Pickup', 'Minivan', 'Crossover', 'Station Wagon'].map(type => (
            <button
              key={type}
              onClick={() => { setSelectedBodyType(type); setActiveFilter(null); }}
              className={`px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                selectedBodyType === type
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{type === 'All' ? 'All Types' : type}</span>
              {selectedBodyType === type && <CheckCircle size={16} className="text-blue-600" />}
            </button>
          ))}
        </div>
      </FilterBottomSheet>

      {/* Color Filter Sheet */}
      <FilterBottomSheet title="Color" isOpen={activeFilter === 'color'} onClose={() => setActiveFilter(null)}>
        <div className="grid grid-cols-3 gap-2">
          {[
            { name: 'All', swatch: 'bg-gradient-to-r from-red-400 via-blue-400 to-green-400' },
            { name: 'Black', swatch: 'bg-gray-900' },
            { name: 'White', swatch: 'bg-white border border-gray-300' },
            { name: 'Silver', swatch: 'bg-gray-400' },
            { name: 'Gray', swatch: 'bg-gray-500' },
            { name: 'Blue', swatch: 'bg-blue-600' },
            { name: 'Red', swatch: 'bg-red-600' },
            { name: 'Brown', swatch: 'bg-amber-800' },
            { name: 'Gold', swatch: 'bg-yellow-600' },
            { name: 'Green', swatch: 'bg-green-700' },
            { name: 'Beige', swatch: 'bg-amber-200' },
            { name: 'Other', swatch: 'bg-gradient-to-r from-purple-400 to-pink-400' },
          ].map(color => (
            <button
              key={color.name}
              onClick={() => { setSelectedColor(color.name); setActiveFilter(null); }}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                selectedColor === color.name
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span className={`w-4 h-4 rounded-full shrink-0 ${color.swatch}`}></span>
              <span className="truncate">{color.name === 'All' ? 'All' : color.name}</span>
            </button>
          ))}
        </div>
      </FilterBottomSheet>

      {/* Fuel Type Filter Sheet */}
      <FilterBottomSheet title="Fuel Type" isOpen={activeFilter === 'fuel'} onClose={() => setActiveFilter(null)}>
        <div className="space-y-3">
          {['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric', 'CNG'].map(type => (
            <button
              key={type}
              onClick={() => { setSelectedFuelType(type); setActiveFilter(null); }}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                selectedFuelType === type
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{type === 'All' ? 'All Fuel Types' : type}</span>
              {selectedFuelType === type && <CheckCircle size={18} className="text-blue-600" />}
            </button>
          ))}
        </div>
      </FilterBottomSheet>

      {/* Sort Sheet */}
      <FilterBottomSheet title="Sort By" isOpen={activeFilter === 'sort'} onClose={() => setActiveFilter(null)}>
        <div className="space-y-2">
          {[
            { value: 'newest', label: 'Newest First' },
            { value: 'price_low', label: 'Price: Low to High' },
            { value: 'price_high', label: 'Price: High to Low' },
            { value: 'year_new', label: 'Year: Newest First' },
            { value: 'year_old', label: 'Year: Oldest First' },
            { value: 'mileage_low', label: 'Mileage: Lowest First' },
          ].map(option => (
            <button
              key={option.value}
              onClick={() => { setSortBy(option.value); setActiveFilter(null); }}
              className={`w-full text-left px-4 py-3 rounded-lg border text-sm font-medium transition-all flex items-center justify-between ${
                sortBy === option.value
                  ? 'border-blue-600 bg-blue-50 text-blue-700'
                  : 'border-gray-200 text-gray-700 hover:border-gray-300'
              }`}
            >
              <span>{option.label}</span>
              {sortBy === option.value && <CheckCircle size={18} className="text-blue-600" />}
            </button>
          ))}
        </div>
      </FilterBottomSheet>
    </div>
  );

  // Mock swap listings for demo
  const mockSwapListings = [
    {
      id: 'swap-demo-1',
      userId: 'demo-1',
      userName: 'Tunde Bakare',
      userLocation: 'Lekki, Lagos',
      postedAt: '2026-02-10T08:00:00',
      views: 34,
      myCar: {
        make: 'Toyota', model: 'Corolla', year: 2014, mileage: '92,000 km',
        condition: 'Local Used', transmission: 'Automatic', fuelType: 'Petrol',
        bodyType: 'Sedan', color: 'Silver', faults: 'AC needs regas',
        images: ['https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800&h=600&fit=crop'],
      },
      iWant: { type: 'exact', make: 'Honda', model: 'Accord', year: '2016', condition: 'Foreign Used', description: '' },
      terms: { type: 'i_add_cash', cashAmount: '500000' },
    },
    {
      id: 'swap-demo-2',
      userId: 'demo-2',
      userName: 'Amara Obi',
      userLocation: 'Ikeja, Lagos',
      postedAt: '2026-02-12T15:00:00',
      views: 21,
      myCar: {
        make: 'Honda', model: 'CR-V', year: 2015, mileage: '68,000 km',
        condition: 'Foreign Used', transmission: 'Automatic', fuelType: 'Petrol',
        bodyType: 'SUV', color: 'Black', faults: 'None',
        images: ['https://images.unsplash.com/photo-1568844293986-8d0400f3a7b6?w=800&h=600&fit=crop'],
      },
      iWant: { type: 'broad', make: '', model: '', year: '', condition: '', description: 'Any reliable sedan under 80k km. Preferably Japanese make. Good fuel economy is important.' },
      terms: { type: 'straight', cashAmount: '' },
    },
  ];

  const allSwaps = [...mockSwapListings, ...swapListings];
  const activeSwaps = allSwaps.filter(s => s.status !== 'Swapped');

  // Swap Listings View
  const swapViewJSX = (
    <div className="space-y-6">
      {/* Swap Hero */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-700 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold mb-2 flex items-center gap-2"><ArrowLeftRight size={24} /> Car Swap</h1>
        <p className="text-purple-100 mb-1">Trade your car for the one you really want</p>
        <p className="text-purple-200 text-xs">List your car, say what you want, and find your match</p>
      </div>

      {/* Swap Stats */}
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-purple-600">{activeSwaps.length}</div>
          <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Active Swaps</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-purple-600">{activeSwaps.filter(s => s.terms.type === 'straight').length}</div>
          <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Straight Swaps</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-purple-600">{activeSwaps.filter(s => s.terms.type !== 'straight').length}</div>
          <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Swap + Cash</div>
        </div>
      </div>

      {/* Swap Listings */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-bold dark:text-[#efe9d8]">Swap Listings</h2>
          <span className="text-sm text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{activeSwaps.length} available</span>
        </div>

        {activeSwaps.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-8 text-center">
            <div className="text-4xl mb-3">🔄</div>
            <p className="text-gray-600 font-medium">No swap listings yet</p>
            <p className="text-gray-400 text-sm mt-1">Be the first to list a swap!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeSwaps.map(swap => (
              <div key={swap.id} className="bg-white dark:bg-[#0b0b0b] rounded-xl shadow border border-gray-200 overflow-hidden">
                {/* Swap Card Header */}
                <div className="flex items-center gap-2 p-3 border-b border-gray-100 dark:border-[#473d1e] bg-gray-50 dark:bg-[#262222]/60">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <User size={16} className="text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{swap.userName}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1"><MapPin size={10} />{swap.userLocation}</p>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-[#efe9d8]0">{new Date(swap.postedAt).toLocaleDateString()}</span>
                </div>

                {/* Two-sided layout */}
                <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-[#473d1e]">
                  {/* MY CAR side — clickable */}
                  <div
                    className="p-3 cursor-pointer hover:bg-blue-50/50 transition-colors group"
                    onClick={() => setSelectedSwapId(swap.id)}
                  >
                    <div className="text-[10px] font-bold text-blue-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                      <Car size={12} /> I Have
                      <ChevronRight size={10} className="ml-auto text-gray-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                    {swap.myCar.images[0] && (
                      <img src={swap.myCar.images[0]} alt={`${swap.myCar.make} ${swap.myCar.model}`} className="w-full h-24 object-cover rounded-lg mb-2" />
                    )}
                    <p className="font-bold text-sm leading-tight">{swap.myCar.year} {swap.myCar.make} {swap.myCar.model}</p>
                    <div className="mt-1.5 space-y-0.5">
                      <p className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{swap.myCar.mileage} &bull; {swap.myCar.transmission}</p>
                      <p className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{swap.myCar.condition} &bull; {swap.myCar.color}</p>
                      {swap.myCar.faults && swap.myCar.faults !== 'None' && (
                        <p className="text-xs text-orange-600 flex items-center gap-1"><AlertTriangle size={10} />{swap.myCar.faults}</p>
                      )}
                    </div>
                    <p className="text-[10px] text-blue-500 font-medium mt-2 group-hover:underline">View details →</p>
                  </div>

                  {/* I WANT side */}
                  <div className="p-3">
                    <div className="text-[10px] font-bold text-green-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                      <Search size={12} /> I Want
                    </div>
                    {swap.iWant.type === 'exact' ? (
                      <div>
                        <p className="font-bold text-sm leading-tight">
                          {swap.iWant.year && `${swap.iWant.year} `}{swap.iWant.make} {swap.iWant.model}
                        </p>
                        {swap.iWant.condition && (
                          <p className="text-xs text-gray-600 mt-1">{swap.iWant.condition}</p>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-700 leading-snug">{swap.iWant.description}</p>
                    )}
                  </div>
                </div>

                {/* Swap Terms Footer */}
                <div className={`px-3 py-2.5 border-t flex items-center justify-between ${
                  swap.terms.type === 'straight' ? 'bg-blue-50 border-blue-100' :
                  swap.terms.type === 'i_add_cash' ? 'bg-green-50 border-green-100' :
                  'bg-orange-50 border-orange-100'
                }`}>
                  <div className="flex items-center gap-2">
                    {swap.terms.type === 'straight' && (
                      <>
                        <ArrowLeftRight size={14} className="text-blue-600" />
                        <span className="text-xs font-semibold text-blue-700">Straight Swap</span>
                      </>
                    )}
                    {swap.terms.type === 'i_add_cash' && (
                      <>
                        <Plus size={14} className="text-green-600" />
                        <span className="text-xs font-semibold text-green-700">Swap + ₦{Number(swap.terms.cashAmount).toLocaleString()} cash</span>
                      </>
                    )}
                    {swap.terms.type === 'i_expect_cash' && (
                      <>
                        <DollarSign size={14} className="text-orange-600" />
                        <span className="text-xs font-semibold text-orange-700">Swap + expects ₦{Number(swap.terms.cashAmount).toLocaleString()}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400 flex items-center gap-1">👁 {swap.views}</span>
                    <button
                      onClick={e => { e.stopPropagation(); setShareMenu(buildSwapShareText(swap)); }}
                      className="text-gray-400 dark:text-[#c2ae70] hover:text-blue-500 transition-colors"
                      title="Share swap listing"
                    >
                      <Send size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  // Swap Detail View — similar to CarDetailView but for swap listings
  const SwapDetailView = ({ swap }) => {
    const myCar = swap.myCar;
    const carImages = myCar.images || [];
    const [galleryIndex, setGalleryIndex] = useState(0);
    const galleryRef = useRef(null);
    const touchStartX = useRef(null);

    const handleGalleryPrev = () => setGalleryIndex(prev => (prev > 0 ? prev - 1 : carImages.length - 1));
    const handleGalleryNext = () => setGalleryIndex(prev => (prev < carImages.length - 1 ? prev + 1 : 0));

    const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
    const handleTouchEnd = (e) => {
      if (touchStartX.current === null) return;
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) handleGalleryNext();
        else handleGalleryPrev();
      }
      touchStartX.current = null;
    };

    // Comment state
    const swapComments = getSwapComments(swap.id);
    const setSwapComments = (updater) => setSwapCommentsForSwap(swap.id, updater);
    const [commentSort, setCommentSort] = useState('best');
    const [commentText, setCommentText] = useState('');
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyText, setReplyText] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');
    const [deleteConfirmId, setDeleteConfirmId] = useState(null);
    const [likedComments, setLikedComments] = useState([]);
    const [collapsed, setCollapsed] = useState([]);
    const [expandedChildren, setExpandedChildren] = useState([]);
    const [threadStack, setThreadStack] = useState([]);

    const MAX_INDENT = 3;
    const INITIAL_CHILDREN = 3;

    const totalComments = swapComments.reduce((sum, c) => sum + 1 + countAllReplies(c.children), 0);

    const isInThread = threadStack.length > 0;
    let threadRoot = null;
    let commentsToRender = swapComments;
    if (isInThread) {
      const lastId = threadStack[threadStack.length - 1];
      threadRoot = findReplyById(swapComments, lastId);
      commentsToRender = threadRoot ? threadRoot.children || [] : swapComments;
    }

    const sortedComments = sortComments(commentsToRender, commentSort);

    const toggleCollapse = (id) => {
      setCollapsed(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };
    const toggleExpandChildren = (id) => {
      setExpandedChildren(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const handlePostComment = (parentId) => {
      if (!requireAuth()) return;
      const text = parentId ? replyText : commentText;
      if (!text.trim()) return;
      const newComment = {
        id: Date.now(),
        author: currentUser.name,
        avatar: currentUser.avatar,
        content: text.trim(),
        timeAgo: 'Just now',
        helpful: 0,
        children: []
      };
      if (parentId) {
        const addToTree = (list) => list.map(c => {
          if (c.id === parentId) return { ...c, children: [...(c.children || []), newComment] };
          if (c.children && c.children.length > 0) return { ...c, children: addToTree(c.children) };
          return c;
        });
        setSwapComments(prev => addToTree(prev));
        setReplyText('');
        setReplyingTo(null);
      } else {
        setSwapComments(prev => [newComment, ...prev]);
        setCommentText('');
      }
    };

    const handleEditComment = (commentId, newContent) => {
      if (!requireAuth()) return;
      if (!newContent.trim()) return;
      const updateInList = (list) => list.map(c => {
        if (c.id === commentId) return { ...c, content: newContent.trim(), isEdited: true };
        if (c.children && c.children.length > 0) return { ...c, children: updateInList(c.children) };
        return c;
      });
      setSwapComments(prev => updateInList(prev));
    };

    const handleDeleteComment = (commentId) => {
      if (!requireAuth()) return;
      const removeFromList = (list) => list.reduce((acc, c) => {
        if (c.id === commentId) {
          if (c.children && c.children.length > 0) {
            acc.push({ ...c, content: '[deleted]', author: '[deleted]', avatar: '?', isDeleted: true });
          }
          return acc;
        }
        if (c.children && c.children.length > 0) {
          acc.push({ ...c, children: removeFromList(c.children) });
        } else {
          acc.push(c);
        }
        return acc;
      }, []);
      setSwapComments(prev => removeFromList(prev));
    };

    const handleToggleLike = (commentId) => {
      if (!requireAuth()) return;
      if (likedComments.includes(commentId)) {
        setLikedComments(prev => prev.filter(id => id !== commentId));
        const updateInList = (list) => list.map(c => {
          if (c.id === commentId) return { ...c, helpful: c.helpful - 1 };
          if (c.children && c.children.length > 0) return { ...c, children: updateInList(c.children) };
          return c;
        });
        setSwapComments(prev => updateInList(prev));
      } else {
        setLikedComments(prev => [...prev, commentId]);
        const updateInList = (list) => list.map(c => {
          if (c.id === commentId) return { ...c, helpful: c.helpful + 1 };
          if (c.children && c.children.length > 0) return { ...c, children: updateInList(c.children) };
          return c;
        });
        setSwapComments(prev => updateInList(prev));
      }
    };

    const renderComment = (comment, depth = 0) => {
      const isOwn = currentUser && comment.author === currentUser.name;
      const isEditing = editingId === comment.id;
      const isDeleting = deleteConfirmId === comment.id;
      const isReplyTarget = replyingTo === comment.id;
      const isCollapsed = collapsed.includes(comment.id);
      const childCount = countAllReplies(comment.children);
      const hasChildren = comment.children && comment.children.length > 0;
      const atMaxDepth = depth >= MAX_INDENT;
      const isExpanded = expandedChildren.includes(comment.id);
      const directChildren = comment.children || [];
      const visibleChildren = isExpanded ? directChildren : directChildren.slice(0, INITIAL_CHILDREN);
      const hiddenCount = directChildren.length - visibleChildren.length;

      return (
        <div key={comment.id} className={`${depth > 0 ? 'mt-0' : 'mt-1'}`}>
          <div className="flex items-start gap-2 pt-2">
            <div
              className={`w-7 h-7 ${comment.isDeleted ? 'bg-gray-300' : 'bg-gray-500'} text-white rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 cursor-pointer`}
              onClick={() => hasChildren && toggleCollapse(comment.id)}
            >
              {isCollapsed ? <span className="text-[10px] font-bold text-white">+</span> : comment.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`font-semibold text-xs ${comment.isDeleted ? 'text-gray-400 italic' : 'text-gray-900 dark:text-[#efe9d8]'}`}>{comment.author}</span>
                <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">· {comment.timeAgo}</span>
                {comment.isEdited && !comment.isDeleted && <span className="text-[10px] text-gray-400 italic">(edited)</span>}
                {isCollapsed && (
                  <button onClick={() => toggleCollapse(comment.id)} className="text-[10px] text-blue-500 hover:text-blue-700 font-medium">
                    [{childCount + 1} collapsed]
                  </button>
                )}
              </div>

              {!isCollapsed && (
                <>
                  {comment.isDeleted ? (
                    <p className="text-xs text-gray-400 italic mt-1">[deleted]</p>
                  ) : isEditing ? (
                    <div className="mt-1">
                      <textarea
                        ref={el => { if (el && el !== document.activeElement) { el.focus(); const len = el.value.length; el.setSelectionRange(len, len); } }}
                        value={editText} onChange={(e) => setEditText(e.target.value)}
                        className="w-full border border-blue-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-blue-50" rows="2"
                      />
                      <div className="flex items-center gap-2 mt-1">
                        <button onClick={() => { handleEditComment(comment.id, editText); setEditingId(null); setEditText(''); }}
                          disabled={!editText.trim() || editText.trim() === comment.content}
                          className="bg-blue-600 text-white px-3 py-1 rounded-md text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1">
                          <CheckCircle size={10} /> Save
                        </button>
                        <button onClick={() => { setEditingId(null); setEditText(''); }} className="text-gray-400 hover:text-gray-600 text-[11px] px-2 py-1">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-800 leading-relaxed mt-1">{comment.content}</p>
                  )}

                  {isDeleting && (
                    <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2 flex items-center justify-between">
                      <span className="text-[11px] text-red-700">Delete this comment?</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => { handleDeleteComment(comment.id); setDeleteConfirmId(null); }} className="bg-red-600 text-white px-2 py-1 rounded-md text-[11px] font-medium hover:bg-red-700 transition-colors">Delete</button>
                        <button onClick={() => setDeleteConfirmId(null)} className="text-gray-500 hover:text-gray-700 text-[11px] px-2 py-1">Cancel</button>
                      </div>
                    </div>
                  )}

                  {!comment.isDeleted && !isEditing && (
                    <div className="flex items-center gap-3 mt-1">
                      <button onClick={() => handleToggleLike(comment.id)} className={`text-[11px] flex items-center gap-1 transition-colors ${likedComments.includes(comment.id) ? 'text-blue-600 font-semibold' : 'text-gray-400 hover:text-blue-600'}`}>
                        <ThumbsUp size={11} className={likedComments.includes(comment.id) ? 'fill-blue-600' : ''} /> {comment.helpful}
                      </button>
                      <button
                        onClick={() => {
                          if (!requireAuth()) return;
                          if (isReplyTarget) { setReplyingTo(null); setReplyText(''); }
                          else { setReplyingTo(comment.id); setReplyText(''); }
                        }}
                        className={`text-[11px] flex items-center gap-1 transition-colors ${isReplyTarget ? 'text-blue-600 font-semibold' : 'text-gray-400 hover:text-blue-600'}`}
                      >
                        <MessageCircle size={11} /> Reply
                      </button>
                      {isOwn && (
                        <>
                          <button onClick={() => { setEditingId(comment.id); setEditText(comment.content); }} className="text-[11px] flex items-center gap-1 text-gray-400 hover:text-blue-600 transition-colors">
                            <Pencil size={11} /> Edit
                          </button>
                          <button onClick={() => setDeleteConfirmId(comment.id)} className="text-[11px] flex items-center gap-1 text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={11} /> Delete
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {isReplyTarget && !comment.isDeleted && (
                    <div className="mt-2 flex items-start gap-2">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-1">
                        {currentUser.avatar}
                      </div>
                      <div className="flex-1">
                        <textarea autoFocus placeholder={`Replying to ${comment.author}...`} value={replyText} onChange={(e) => setReplyText(e.target.value)}
                          className="w-full border border-blue-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-blue-50" rows="2" />
                        <div className="flex items-center gap-2 mt-1">
                          <button onClick={() => handlePostComment(comment.id)} disabled={!replyText.trim()}
                            className="bg-blue-600 text-white px-3 py-1 rounded-md text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1">
                            <Send size={10} /> Reply
                          </button>
                          <button onClick={() => { setReplyingTo(null); setReplyText(''); }} className="text-gray-400 hover:text-gray-600 text-[11px] px-2 py-1">Cancel</button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {!isCollapsed && hasChildren && (
            atMaxDepth ? (
              <div className="relative" style={{ paddingLeft: '24px' }}>
                <div className="absolute left-0 top-0 bottom-0" style={{ width: '24px' }}>
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gray-300 rounded-full" />
                </div>
                <div className="ml-1 py-2">
                  <button
                    onClick={() => { setThreadStack(prev => [...prev, comment.id]); setReplyingTo(null); setReplyText(''); }}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                  >
                    Continue this thread ({childCount} {childCount === 1 ? 'reply' : 'replies'}) <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative" style={{ paddingLeft: '24px' }}>
                <div className="absolute left-0 top-0 bottom-0 cursor-pointer group" style={{ width: '24px' }} onClick={() => toggleCollapse(comment.id)}>
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-300 group-hover:bg-blue-500 rounded-full transition-colors" />
                </div>
                <div className="ml-1">
                  {visibleChildren.map(child => renderComment(child, depth + 1))}
                  {hiddenCount > 0 && (
                    <button onClick={() => toggleExpandChildren(comment.id)} className="text-xs text-blue-600 hover:text-blue-800 font-medium py-2 flex items-center gap-1">
                      <ChevronDown size={12} /> {hiddenCount} more {hiddenCount === 1 ? 'reply' : 'replies'}
                    </button>
                  )}
                  {isExpanded && directChildren.length > INITIAL_CHILDREN && (
                    <button onClick={() => toggleExpandChildren(comment.id)} className="text-xs text-gray-400 hover:text-gray-600 font-medium py-1 flex items-center gap-1">
                      <ChevronDown size={12} className="rotate-180" /> Show less
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      );
    };

    const isSwapOwner = currentUser && swap.userId === currentUser.id;

    return (
      <div className="space-y-4">
        <button onClick={() => setSelectedSwapId(null)} className="text-blue-600 font-medium mb-2">
          ← Back to Swap Listings
        </button>

        {/* Two-column layout: Swap details left, Chat right on desktop */}
        <div className="flex flex-col lg:flex-row lg:gap-4 lg:items-start">
          {/* Left Column — Swap Details */}
          <div className="flex-1 lg:min-w-0 space-y-4">
            {/* Image Gallery */}
            {carImages.length > 0 && (
              <div className="relative rounded-lg overflow-hidden group" ref={galleryRef} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
                <div className="relative w-full h-64 sm:h-80">
                  {carImages.map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${myCar.make} ${myCar.model} - Photo ${idx + 1}`}
                      className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${idx === galleryIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                    />
                  ))}
                </div>

                {carImages.length > 1 && (
                  <>
                    <button onClick={handleGalleryPrev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChevronRight size={18} className="rotate-180" />
                    </button>
                    <button onClick={handleGalleryNext} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}

                {carImages.length > 1 && (
                  <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                    {galleryIndex + 1} / {carImages.length}
                  </div>
                )}

                {carImages.length > 1 && (
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                    {carImages.map((_, idx) => (
                      <button key={idx} onClick={() => setGalleryIndex(idx)}
                        className={`rounded-full transition-all ${idx === galleryIndex ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/70'}`}
                      />
                    ))}
                  </div>
                )}

                {/* Swap badge overlay */}
                <div className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                  <ArrowLeftRight size={12} /> Swap Listing
                </div>
              </div>
            )}

            {/* Thumbnail Strip */}
            {carImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 -mt-2">
                {carImages.map((img, idx) => (
                  <button key={idx} onClick={() => setGalleryIndex(idx)}
                    className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${idx === galleryIndex ? 'border-blue-600 ring-1 ring-blue-600' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Car Details Card */}
            <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl font-bold dark:text-[#efe9d8]">{myCar.year} {myCar.make} {myCar.model}</h1>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-purple-100 text-purple-600 flex items-center gap-1">
                  <ArrowLeftRight size={12} /> For Swap
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Year</span>
                  <span className="font-medium sm:ml-2">{myCar.year}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Mileage</span>
                  <span className="font-medium sm:ml-2">{myCar.mileage}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Transmission</span>
                  <span className="font-medium sm:ml-2">{myCar.transmission}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Condition</span>
                  <span className="font-medium sm:ml-2">{myCar.condition}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="flex items-center gap-1 text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0"><Fuel size={14} className="text-gray-400 dark:text-[#efe9d8]0" /> Fuel Type</span>
                  <span className="font-medium sm:ml-2">{myCar.fuelType}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="flex items-center gap-1 text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0"><Palette size={14} className="text-gray-400 dark:text-[#efe9d8]0" /> Color</span>
                  <span className="font-medium sm:ml-2">{myCar.color}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Body Type</span>
                  <span className="font-medium sm:ml-2">{myCar.bodyType}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Calendar size={14} />
                <span>Posted: {new Date(swap.postedAt).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              </div>

              {/* Faults */}
              <div className={`p-3 rounded-lg mb-4 ${!myCar.faults || myCar.faults === 'None' ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle size={16} className={!myCar.faults || myCar.faults === 'None' ? 'text-green-600' : 'text-yellow-600'} />
                  <span className={`text-sm font-medium ${!myCar.faults || myCar.faults === 'None' ? 'text-green-700' : 'text-yellow-700'}`}>
                    Known Faults
                  </span>
                </div>
                <p className={`text-sm ${!myCar.faults || myCar.faults === 'None' ? 'text-green-600' : 'text-yellow-700'}`}>
                  {myCar.faults || 'None'}
                </p>
              </div>

              {/* What They Want - Prominent Section */}
              <div className="border-2 border-green-200 bg-green-50 rounded-lg p-4 mb-4">
                <h3 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                  <Search size={16} /> What They Want in Return
                </h3>
                {swap.iWant.type === 'exact' ? (
                  <div className="space-y-1">
                    <p className="text-base font-semibold text-gray-900 dark:text-[#efe9d8]">
                      {swap.iWant.year && `${swap.iWant.year} `}{swap.iWant.make} {swap.iWant.model}
                    </p>
                    {swap.iWant.condition && (
                      <p className="text-sm text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Condition: {swap.iWant.condition}</p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-700 dark:text-[#c2ae70] leading-relaxed">{swap.iWant.description}</p>
                )}
              </div>

              {/* Swap Terms */}
              <div className={`rounded-lg p-4 mb-4 border-2 ${
                swap.terms.type === 'straight' ? 'border-blue-200 bg-blue-50' :
                swap.terms.type === 'i_add_cash' ? 'border-green-200 bg-green-50' :
                'border-orange-200 bg-orange-50'
              }`}>
                <h3 className={`font-bold mb-2 flex items-center gap-2 ${
                  swap.terms.type === 'straight' ? 'text-blue-800' :
                  swap.terms.type === 'i_add_cash' ? 'text-green-800' :
                  'text-orange-800'
                }`}>
                  <ArrowLeftRight size={16} /> Swap Terms
                </h3>
                {swap.terms.type === 'straight' && (
                  <p className="text-sm text-blue-700 font-medium">Straight Swap — No cash involved, car for car only.</p>
                )}
                {swap.terms.type === 'i_add_cash' && (
                  <p className="text-sm text-green-700 font-medium">
                    Swap + Cash — Owner will add <span className="text-base font-bold">₦{Number(swap.terms.cashAmount).toLocaleString()}</span> on top of their car.
                  </p>
                )}
                {swap.terms.type === 'i_expect_cash' && (
                  <p className="text-sm text-orange-700 font-medium">
                    Swap + Cash — Owner expects <span className="text-base font-bold">₦{Number(swap.terms.cashAmount).toLocaleString()}</span> on top of your car.
                  </p>
                )}
              </div>

              {/* Seller Info */}
              <div className="border-t pt-4">
                <h3 className="font-bold mb-2 dark:text-[#efe9d8]">Owner Information</h3>
                <div className="p-3 bg-gray-50 dark:bg-[#262222]/60 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {swap.userName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{swap.userName}</span>
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-medium">Swap Owner</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <MapPin size={14} />
                        <span>{swap.userLocation}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Owner Controls */}
              {isSwapOwner && (
                <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <p className="text-xs font-medium text-purple-700 mb-2">Your Swap Listing</p>
                  {swapSwappedConfirmId === swap.id ? (
                    <div className="bg-purple-100 border border-purple-300 rounded-lg p-3 mb-2">
                      <p className="text-sm text-purple-800 font-medium mb-2">Mark this car as swapped?</p>
                      <p className="text-xs text-purple-600 mb-3">It will be hidden from the swap marketplace but saved in your swaps.</p>
                      <div className="flex gap-2">
                        <button onClick={() => { handleMarkAsSwapped(swap.id); setSwapSwappedConfirmId(null); }} className="bg-purple-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-purple-700">Yes, Mark as Swapped</button>
                        <button onClick={() => setSwapSwappedConfirmId(null)} className="text-gray-500 text-xs px-3 py-1.5">Cancel</button>
                      </div>
                    </div>
                  ) : swapDeleteConfirmId === swap.id ? (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-2">
                      <p className="text-sm text-red-800 font-medium mb-2">Delete this swap listing permanently?</p>
                      <p className="text-xs text-red-600 mb-3">This action cannot be undone.</p>
                      <div className="flex gap-2">
                        <button onClick={() => handleDeleteSwap(swap.id)} className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700">Yes, Delete</button>
                        <button onClick={() => setSwapDeleteConfirmId(null)} className="text-gray-500 text-xs px-3 py-1.5">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => setEditingSwap(swap)} className="flex-1 bg-purple-600 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-purple-700 transition-colors">
                        <Pencil size={14} /> Edit
                      </button>
                      {swap.status !== 'Swapped' ? (
                        <button onClick={() => setSwapSwappedConfirmId(swap.id)} className="flex-1 bg-purple-500 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-purple-600 transition-colors">
                          <CheckCircle size={14} /> Mark Swapped
                        </button>
                      ) : (
                        <button onClick={() => handleRelistSwap(swap.id)} className="flex-1 bg-green-500 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-green-600 transition-colors">
                          <RotateCcw size={14} /> Relist
                        </button>
                      )}
                      <button onClick={() => setSwapDeleteConfirmId(swap.id)} className="flex-1 bg-red-500 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-red-600 transition-colors">
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Contact Buttons (hidden for owner or swapped listings) */}
              {!isSwapOwner && swap.status !== 'Swapped' && (
              <div className="grid grid-cols-3 gap-3 mt-4">
                <button
                  onClick={() => {
                    openOrCreateConversation({
                      sellerName: swap.userName,
                      sellerAvatar: swap.userName.slice(0, 2).toUpperCase(),
                      context: { type: 'swap', id: swap.id, label: `${swap.myCar.year} ${swap.myCar.make} ${swap.myCar.model} (Swap)` },
                    });
                    setCurrentTab('messages');
                  }}
                  className="bg-purple-600 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors"
                >
                  <MessageCircle size={18} />
                  Message Owner
                </button>
                <button onClick={() => requireAuth()} className="bg-green-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp
                </button>
                <button onClick={() => requireAuth()} className="border-2 border-purple-600 text-purple-600 py-3 rounded-lg font-medium hover:bg-purple-50 transition-colors">
                  Propose Swap
                </button>
              </div>
              )}

              {/* Swapped banner for non-owner visitors */}
              {!isSwapOwner && swap.status === 'Swapped' && (
                <div className="mt-4 bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
                  <p className="text-purple-600 font-bold text-lg dark:text-[#efe9d8]">This car has been swapped</p>
                  <p className="text-purple-500 text-sm mt-1">This swap listing is no longer available</p>
                </div>
              )}

              {/* Share button — always visible */}
              <button
                onClick={() => setShareMenu(buildSwapShareText(swap))}
                className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-200 dark:border-[#473d1e] text-gray-600 dark:text-[#c2ae70] text-sm font-medium hover:bg-gray-50 dark:hover:bg-[#262222] transition-colors"
              >
                <Send size={15} />
                Share this swap
              </button>
            </div>
          </div>

          {/* Right Column — Community Discussion */}
          <div className="mt-4 lg:mt-0 lg:w-80 xl:w-96 lg:sticky lg:top-4 flex-shrink-0">
            <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow flex flex-col h-[28rem] sm:h-[32rem] lg:h-[calc(100vh-6rem)]">
              {/* Chat Header */}
              <div className="flex items-center gap-2 px-4 py-3 lg:p-3 border-b bg-purple-600 rounded-t-lg">
                <MessageCircle size={20} className="text-white lg:w-[18px] lg:h-[18px]" />
                <h3 className="font-bold text-white text-base lg:text-sm">Community Discussion</h3>
                <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">{totalComments}</span>
              </div>

              {/* Thread navigation */}
              {isInThread && (
                <div className="px-3 py-2 border-b bg-gray-50">
                  <button onClick={() => { setThreadStack(prev => prev.slice(0, -1)); setReplyingTo(null); setReplyText(''); }}
                    className="flex items-center gap-1.5 text-blue-600 font-medium text-xs">
                    <ChevronRight size={14} className="rotate-180" />
                    {threadStack.length === 1 ? 'Back to all comments' : 'Back to parent thread'}
                  </button>
                  {threadRoot && (
                    <div className="mt-1.5 bg-white dark:bg-[#0b0b0b] border border-gray-200 dark:border-[#473d1e] rounded-lg p-2">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <div className="w-5 h-5 bg-gray-500 dark:bg-[#473d1e] text-white rounded-full flex items-center justify-center font-bold text-[8px] shrink-0">
                          {threadRoot.avatar}
                        </div>
                        <span className="font-semibold text-[11px] text-gray-700">{threadRoot.author}</span>
                        <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">· {threadRoot.timeAgo}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 line-clamp-2">{threadRoot.content}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Sort Bar */}
              <div className="flex items-center justify-between px-4 lg:px-3 py-2 border-b bg-gray-50">
                <span className="text-xs text-gray-500 font-medium">
                  {isInThread
                    ? `${countAllReplies(commentsToRender)} ${countAllReplies(commentsToRender) === 1 ? 'Reply' : 'Replies'} in thread`
                    : `${totalComments} Comments`}
                </span>
                {(isInThread ? countAllReplies(commentsToRender) : totalComments) > 1 && (
                  <div className="flex items-center gap-1.5">
                    <ArrowUpDown size={12} className="text-gray-400 dark:text-[#efe9d8]0" />
                    <select value={commentSort} onChange={(e) => setCommentSort(e.target.value)}
                      className="text-xs text-gray-600 bg-white dark:bg-[#262222] border border-gray-200 dark:border-[#6b5c2e] rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                      <option value="best">Best</option>
                      <option value="newest">Newest</option>
                      <option value="oldest">Oldest</option>
                      <option value="controversial">Most Discussed</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Scrollable Messages */}
              <div className="flex-1 overflow-y-auto px-3 py-2 min-h-0">
                {sortedComments.length === 0 ? (
                  <div className="p-4 text-center text-gray-400 text-xs">
                    No comments yet. Be the first to discuss this swap!
                  </div>
                ) : (
                  sortedComments.map(comment => renderComment(comment, 0))
                )}
              </div>

              {/* Chat Input */}
              <div className="p-3 border-t bg-gray-50 rounded-b-lg">
                {!currentUser ? (
                  <button onClick={() => setShowAuthPrompt(true)} className="w-full text-center py-3 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
                    Sign in to join the conversation
                  </button>
                ) : (<>
                  {replyingTo && (
                    <div className="mb-2 flex items-center gap-2 text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                      <MessageCircle size={12} />
                      <span>Replying to <strong>{(() => { const found = findReplyById(swapComments, replyingTo); return found ? found.author : 'comment'; })()}</strong></span>
                      <button onClick={() => { setReplyingTo(null); setReplyText(''); }} className="ml-auto text-gray-400 hover:text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0"><X size={14} /></button>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">
                      {currentUser.avatar}
                    </div>
                    <div className="flex-1">
                      <textarea
                        value={commentText} onChange={(e) => setCommentText(e.target.value)}
                        placeholder={replyingTo ? 'Write a reply...' : 'Add a comment about this swap...'}
                        className="w-full border rounded-lg p-2 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        rows="2"
                      />
                      <div className="flex items-center justify-between mt-1.5">
                        <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">{currentUser.name}</span>
                        <button
                          onClick={() => handlePostComment(isInThread && threadRoot ? threadRoot.id : null)}
                          disabled={!commentText.trim()}
                          className="bg-purple-600 text-white px-3 py-1 rounded-lg text-[11px] font-medium hover:bg-purple-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1"
                        >
                          <Send size={10} /> Comment
                        </button>
                      </div>
                    </div>
                  </div>
                </>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Car Detail View
  const CarDetailView = ({ car }) => {
    const dealer = car.dealerId ? mockDealers.find(d => d.id === car.dealerId) : null;
    const isPrivateSeller = car.sellerType === 'private';
    const isOwner = currentUser && car.sellerId && car.sellerId === currentUser.id;

    // Image gallery state
    const carImages = car.images || (car.image ? [car.image] : []);
    const [galleryIndex, setGalleryIndex] = useState(0);
    const galleryRef = useRef(null);
    const touchStartX = useRef(null);

    const handleGalleryPrev = () => setGalleryIndex(prev => (prev > 0 ? prev - 1 : carImages.length - 1));
    const handleGalleryNext = () => setGalleryIndex(prev => (prev < carImages.length - 1 ? prev + 1 : 0));

    const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
    const handleTouchEnd = (e) => {
      if (touchStartX.current === null) return;
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) handleGalleryNext();
        else handleGalleryPrev();
      }
      touchStartX.current = null;
    };

    // Comment state — lifted to App level so each car keeps its own discussion
    const carComments = getCarComments(car.id);
    const setCarComments = (updater) => setCarCommentsForCar(car.id, updater);
    const [carCommentSort, setCarCommentSort] = useState('best');
    const [carCommentText, setCarCommentText] = useState('');
    const [carReplyingTo, setCarReplyingTo] = useState(null);
    const [carReplyText, setCarReplyText] = useState('');
    const [carEditingId, setCarEditingId] = useState(null);
    const [carEditText, setCarEditText] = useState('');
    const [carDeleteConfirmId, setCarDeleteConfirmId] = useState(null);
    const [carLikedComments, setCarLikedComments] = useState([]);
    const [carCollapsed, setCarCollapsed] = useState([]);
    const [carExpandedChildren, setCarExpandedChildren] = useState([]);
    const [carThreadStack, setCarThreadStack] = useState([]);

    const CAR_MAX_INDENT = 3;
    const CAR_INITIAL_CHILDREN = 3;

    const totalCarComments = carComments.reduce((sum, c) => sum + 1 + countAllReplies(c.children), 0);

    const isInCarThread = carThreadStack.length > 0;
    let carThreadRoot = null;
    let carCommentsToRender = carComments;
    if (isInCarThread) {
      const lastId = carThreadStack[carThreadStack.length - 1];
      carThreadRoot = findReplyById(carComments, lastId);
      carCommentsToRender = carThreadRoot ? carThreadRoot.children || [] : carComments;
    }

    const sortedCarComments = sortComments(carCommentsToRender, carCommentSort);

    const toggleCarCollapse = (id) => {
      setCarCollapsed(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };
    const toggleCarExpandChildren = (id) => {
      setCarExpandedChildren(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const handlePostCarComment = (parentId) => {
      if (!requireAuth()) return;
      const text = parentId ? carReplyText : carCommentText;
      if (!text.trim()) return;
      const newComment = {
        id: Date.now(),
        author: currentUser.name,
        avatar: currentUser.avatar,
        content: text.trim(),
        timeAgo: 'Just now',
        helpful: 0,
        children: []
      };
      if (parentId) {
        const addToTree = (list) => list.map(c => {
          if (c.id === parentId) return { ...c, children: [...(c.children || []), newComment] };
          if (c.children && c.children.length > 0) return { ...c, children: addToTree(c.children) };
          return c;
        });
        setCarComments(prev => addToTree(prev));
        setCarReplyText('');
        setCarReplyingTo(null);
      } else {
        setCarComments(prev => [newComment, ...prev]);
        setCarCommentText('');
      }
    };

    const handleEditCarComment = (commentId, newContent) => {
      if (!requireAuth()) return;
      if (!newContent.trim()) return;
      const updateInList = (list) => list.map(c => {
        if (c.id === commentId) return { ...c, content: newContent.trim(), isEdited: true };
        if (c.children && c.children.length > 0) return { ...c, children: updateInList(c.children) };
        return c;
      });
      setCarComments(prev => updateInList(prev));
    };

    const handleDeleteCarComment = (commentId) => {
      if (!requireAuth()) return;
      const removeFromList = (list) => list.reduce((acc, c) => {
        if (c.id === commentId) {
          if (c.children && c.children.length > 0) {
            acc.push({ ...c, content: '[deleted]', author: '[deleted]', avatar: '?', isDeleted: true });
          }
          return acc;
        }
        if (c.children && c.children.length > 0) {
          acc.push({ ...c, children: removeFromList(c.children) });
        } else {
          acc.push(c);
        }
        return acc;
      }, []);
      setCarComments(prev => removeFromList(prev));
    };

    const handleToggleCarCommentLike = (commentId) => {
      if (!requireAuth()) return;
      if (carLikedComments.includes(commentId)) {
        setCarLikedComments(prev => prev.filter(id => id !== commentId));
        const updateInList = (list) => list.map(c => {
          if (c.id === commentId) return { ...c, helpful: c.helpful - 1 };
          if (c.children && c.children.length > 0) return { ...c, children: updateInList(c.children) };
          return c;
        });
        setCarComments(prev => updateInList(prev));
      } else {
        setCarLikedComments(prev => [...prev, commentId]);
        const updateInList = (list) => list.map(c => {
          if (c.id === commentId) return { ...c, helpful: c.helpful + 1 };
          if (c.children && c.children.length > 0) return { ...c, children: updateInList(c.children) };
          return c;
        });
        setCarComments(prev => updateInList(prev));
      }
    };

    const renderCarComment = (comment, depth = 0) => {
      const isOwn = currentUser && comment.author === currentUser.name;
      const isEditing = carEditingId === comment.id;
      const isDeleting = carDeleteConfirmId === comment.id;
      const isReplyTarget = carReplyingTo === comment.id;
      const isCollapsed = carCollapsed.includes(comment.id);
      const childCount = countAllReplies(comment.children);
      const hasChildren = comment.children && comment.children.length > 0;
      const atMaxDepth = depth >= CAR_MAX_INDENT;
      const isExpanded = carExpandedChildren.includes(comment.id);
      const directChildren = comment.children || [];
      const visibleChildren = isExpanded ? directChildren : directChildren.slice(0, CAR_INITIAL_CHILDREN);
      const hiddenCount = directChildren.length - visibleChildren.length;

      return (
        <div key={comment.id} className={`${depth > 0 ? 'mt-0' : 'mt-1'}`}>
          <div className="flex items-start gap-2 pt-2">
            <div
              className={`w-7 h-7 ${comment.isDeleted ? 'bg-gray-300' : comment.isDealer ? 'bg-blue-600' : 'bg-gray-500'} text-white rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 cursor-pointer`}
              onClick={() => hasChildren && toggleCarCollapse(comment.id)}
            >
              {isCollapsed ? (
                <span className="text-[10px] font-bold text-white">+</span>
              ) : (
                comment.avatar
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`font-semibold text-xs ${comment.isDeleted ? 'text-gray-400 italic' : 'text-gray-900 dark:text-[#efe9d8]'}`}>{comment.author}</span>
                {comment.isDealer && !comment.isDeleted && (
                  <span className="text-[10px] bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded font-medium">Dealer</span>
                )}
                <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">· {comment.timeAgo}</span>
                {comment.isEdited && !comment.isDeleted && (
                  <span className="text-[10px] text-gray-400 italic">(edited)</span>
                )}
                {isCollapsed && (
                  <button onClick={() => toggleCarCollapse(comment.id)} className="text-[10px] text-blue-500 hover:text-blue-700 font-medium">
                    [{childCount + 1} collapsed]
                  </button>
                )}
              </div>

              {!isCollapsed && (
                <>
                  {comment.isDeleted ? (
                    <p className="text-xs text-gray-400 italic mt-1">[deleted]</p>
                  ) : isEditing ? (
                    <div className="mt-1">
                      <textarea
                        ref={el => { if (el && el !== document.activeElement) { el.focus(); const len = el.value.length; el.setSelectionRange(len, len); } }}
                        value={carEditText}
                        onChange={(e) => setCarEditText(e.target.value)}
                        className="w-full border border-blue-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-blue-50"
                        rows="2"
                      />
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => { handleEditCarComment(comment.id, carEditText); setCarEditingId(null); setCarEditText(''); }}
                          disabled={!carEditText.trim() || carEditText.trim() === comment.content}
                          className="bg-blue-600 text-white px-3 py-1 rounded-md text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1"
                        >
                          <CheckCircle size={10} /> Save
                        </button>
                        <button onClick={() => { setCarEditingId(null); setCarEditText(''); }} className="text-gray-400 hover:text-gray-600 text-[11px] px-2 py-1">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-gray-800 leading-relaxed mt-1">{comment.content}</p>
                  )}

                  {isDeleting && (
                    <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2 flex items-center justify-between">
                      <span className="text-[11px] text-red-700">Delete this comment?</span>
                      <div className="flex items-center gap-2">
                        <button onClick={() => { handleDeleteCarComment(comment.id); setCarDeleteConfirmId(null); }} className="bg-red-600 text-white px-2 py-1 rounded-md text-[11px] font-medium hover:bg-red-700 transition-colors">Delete</button>
                        <button onClick={() => setCarDeleteConfirmId(null)} className="text-gray-500 hover:text-gray-700 text-[11px] px-2 py-1">Cancel</button>
                      </div>
                    </div>
                  )}

                  {!comment.isDeleted && !isEditing && (
                    <div className="flex items-center gap-3 mt-1">
                      <button onClick={() => handleToggleCarCommentLike(comment.id)} className={`text-[11px] flex items-center gap-1 transition-colors ${carLikedComments.includes(comment.id) ? 'text-blue-600 font-semibold' : 'text-gray-400 hover:text-blue-600'}`}>
                        <ThumbsUp size={11} className={carLikedComments.includes(comment.id) ? 'fill-blue-600' : ''} />
                        {comment.helpful}
                      </button>
                      <button
                        onClick={() => {
                          if (!requireAuth()) return;
                          if (isReplyTarget) { setCarReplyingTo(null); setCarReplyText(''); }
                          else { setCarReplyingTo(comment.id); setCarReplyText(''); }
                        }}
                        className={`text-[11px] flex items-center gap-1 transition-colors ${isReplyTarget ? 'text-blue-600 font-semibold' : 'text-gray-400 hover:text-blue-600'}`}
                      >
                        <MessageCircle size={11} /> Reply
                      </button>
                      {isOwn && (
                        <>
                          <button onClick={() => { setCarEditingId(comment.id); setCarEditText(comment.content); }} className="text-[11px] flex items-center gap-1 text-gray-400 hover:text-blue-600 transition-colors">
                            <Pencil size={11} /> Edit
                          </button>
                          <button onClick={() => setCarDeleteConfirmId(comment.id)} className="text-[11px] flex items-center gap-1 text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={11} /> Delete
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {isReplyTarget && !comment.isDeleted && (
                    <div className="mt-2 flex items-start gap-2">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-1">
                        {currentUser.avatar}
                      </div>
                      <div className="flex-1">
                        <textarea autoFocus placeholder={`Replying to ${comment.author}...`} value={carReplyText} onChange={(e) => setCarReplyText(e.target.value)}
                          className="w-full border border-blue-300 rounded-lg p-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-blue-50" rows="2" />
                        <div className="flex items-center gap-2 mt-1">
                          <button onClick={() => handlePostCarComment(comment.id)} disabled={!carReplyText.trim()}
                            className="bg-blue-600 text-white px-3 py-1 rounded-md text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1">
                            <Send size={10} /> Reply
                          </button>
                          <button onClick={() => { setCarReplyingTo(null); setCarReplyText(''); }} className="text-gray-400 hover:text-gray-600 text-[11px] px-2 py-1">Cancel</button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {!isCollapsed && hasChildren && (
            atMaxDepth ? (
              <div className="relative" style={{ paddingLeft: '24px' }}>
                <div className="absolute left-0 top-0 bottom-0" style={{ width: '24px' }}>
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gray-300 rounded-full" />
                </div>
                <div className="ml-1 py-2">
                  <button
                    onClick={() => { setCarThreadStack(prev => [...prev, comment.id]); setCarReplyingTo(null); setCarReplyText(''); }}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
                  >
                    Continue this thread ({childCount} {childCount === 1 ? 'reply' : 'replies'}) <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative" style={{ paddingLeft: '24px' }}>
                <div
                  className="absolute left-0 top-0 bottom-0 cursor-pointer group"
                  style={{ width: '24px' }}
                  onClick={() => toggleCarCollapse(comment.id)}
                >
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-300 group-hover:bg-blue-500 rounded-full transition-colors" />
                </div>
                <div className="ml-1">
                  {visibleChildren.map(child => renderCarComment(child, depth + 1))}
                  {hiddenCount > 0 && (
                    <button
                      onClick={() => toggleCarExpandChildren(comment.id)}
                      className="text-xs text-blue-600 hover:text-blue-800 font-medium py-2 flex items-center gap-1"
                    >
                      <ChevronDown size={12} />
                      {hiddenCount} more {hiddenCount === 1 ? 'reply' : 'replies'}
                    </button>
                  )}
                  {isExpanded && directChildren.length > CAR_INITIAL_CHILDREN && (
                    <button
                      onClick={() => toggleCarExpandChildren(comment.id)}
                      className="text-xs text-gray-400 hover:text-gray-600 font-medium py-1 flex items-center gap-1"
                    >
                      <ChevronDown size={12} className="rotate-180" />
                      Show less
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      );
    };


    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedCar(null)}
          className="text-blue-600 font-medium mb-2"
        >
          ← Back to Listings
        </button>

        {/* Two-column layout: Car details left, Chat right on desktop */}
        <div className="flex flex-col lg:flex-row lg:gap-4 lg:items-start">
          {/* Left Column - Car Details */}
          <div className="flex-1 lg:min-w-0 space-y-4">
            {/* Image Gallery */}
            <div className="relative rounded-lg overflow-hidden group" ref={galleryRef} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
              <div className="relative w-full h-64 sm:h-80">
                {carImages.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${car.make} ${car.model} - Photo ${idx + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${idx === galleryIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              {carImages.length > 1 && (
                <>
                  <button
                    onClick={handleGalleryPrev}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight size={18} className="rotate-180" />
                  </button>
                  <button
                    onClick={handleGalleryNext}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/40 hover:bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Image Counter */}
              {carImages.length > 1 && (
                <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2.5 py-1 rounded-full font-medium">
                  {galleryIndex + 1} / {carImages.length}
                </div>
              )}

              {/* Dot Indicators */}
              {carImages.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
                  {carImages.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setGalleryIndex(idx)}
                      className={`rounded-full transition-all ${idx === galleryIndex ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/50 hover:bg-white/70'}`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {carImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 -mt-2">
                {carImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setGalleryIndex(idx)}
                    className={`shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all ${idx === galleryIndex ? 'border-blue-600 ring-1 ring-blue-600' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-2xl font-bold dark:text-[#efe9d8]">{car.year} {car.make} {car.model}</h1>
                <span className={`text-xs font-medium px-3 py-1 rounded-full ${car.status === 'Sold' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                  {car.status}
                </span>
              </div>
              <p className="text-3xl font-bold text-blue-600 mb-4">{formatPrice(car.price)}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Year</span>
                  <span className="font-medium sm:ml-2">{car.year}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Mileage</span>
                  <span className="font-medium sm:ml-2">{car.mileage}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Transmission</span>
                  <span className="font-medium sm:ml-2">{car.transmission}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Condition</span>
                  <span className="font-medium sm:ml-2">{car.condition}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="flex items-center gap-1 text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
                    <Fuel size={14} className="text-gray-400 dark:text-[#efe9d8]0" />
                    Engine
                  </span>
                  <span className="font-medium sm:ml-2">{car.engineType}</span>
                </div>
                <div className="flex justify-between sm:block">
                  <span className="flex items-center gap-1 text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
                    <Palette size={14} className="text-gray-400 dark:text-[#efe9d8]0" />
                    Color
                  </span>
                  <span className="font-medium sm:ml-2">{car.color}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1 sm:col-span-2">
                  <Hash size={14} className="text-gray-400 dark:text-[#efe9d8]0" />
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">VIN:</span>
                  {car.vin ? (
                    <span className="font-medium ml-1">{car.vin}</span>
                  ) : vinRequests.includes(car.id) ? (
                    <span className="ml-1 text-green-600 font-medium flex items-center gap-1">
                      <CheckCircle size={14} />
                      VIN Request Sent to {isPrivateSeller ? 'Seller' : 'Dealer'}
                    </span>
                  ) : (
                    <button
                      onClick={() => handleRequestVin(car)}
                      className="ml-1 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 hover:bg-blue-700 transition-colors"
                    >
                      <Send size={12} />
                      Request VIN
                    </button>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
                <Calendar size={14} />
                <span>Posted: {new Date(car.postedAt).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              </div>

              <div className={`p-3 rounded-lg mb-4 ${car.faults === 'None' ? 'bg-green-50 border border-green-200' : 'bg-yellow-50 border border-yellow-200'}`}>
                <div className="flex items-center gap-2 mb-1">
                  <AlertTriangle size={16} className={car.faults === 'None' ? 'text-green-600' : 'text-yellow-600'} />
                  <span className={`text-sm font-medium ${car.faults === 'None' ? 'text-green-700' : 'text-yellow-700'}`}>
                    Car Faults
                  </span>
                </div>
                <p className={`text-sm ${car.faults === 'None' ? 'text-green-600' : 'text-yellow-700'}`}>
                  {car.faults}
                </p>
              </div>

              <div className="border-t pt-4">
                <h3 className="font-bold mb-2 dark:text-[#efe9d8]">{isPrivateSeller ? 'Seller Information' : 'Dealer Information'}</h3>
                {isPrivateSeller ? (
                  <div className="p-3 bg-gray-50 dark:bg-[#262222]/60 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                        {car.dealer.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{car.dealer}</span>
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Private Seller</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                          <MapPin size={14} />
                          <span>{car.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                    onClick={() => setSelectedDealer(dealer)}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{car.dealer}</span>
                        <CheckCircle size={16} className="text-blue-600" />
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                        <Star size={14} className="fill-yellow-400 text-yellow-400" />
                        <span>{dealer?.rating} ({dealer?.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                        <MapPin size={14} />
                        <span>{car.location}</span>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-400 dark:text-[#efe9d8]0" />
                  </div>
                )}
              </div>

              {/* Owner Controls */}
              {isOwner && (
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs font-medium text-blue-700 mb-2">Your Listing</p>
                  {listingSoldConfirmId === car.id ? (
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-2">
                      <p className="text-sm text-yellow-800 font-medium mb-2">Mark this car as sold?</p>
                      <p className="text-xs text-yellow-600 mb-3">It will be hidden from the marketplace but saved in your listings.</p>
                      <div className="flex gap-2">
                        <button onClick={() => handleMarkAsSold(car.id)} className="bg-yellow-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-yellow-700">Yes, Mark as Sold</button>
                        <button onClick={() => setListingSoldConfirmId(null)} className="text-gray-500 text-xs px-3 py-1.5">Cancel</button>
                      </div>
                    </div>
                  ) : listingDeleteConfirmId === car.id ? (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-2">
                      <p className="text-sm text-red-800 font-medium mb-2">Delete this listing permanently?</p>
                      <p className="text-xs text-red-600 mb-3">This action cannot be undone.</p>
                      <div className="flex gap-2">
                        <button onClick={() => handleDeleteListing(car.id)} className="bg-red-600 text-white px-4 py-1.5 rounded-lg text-xs font-medium hover:bg-red-700">Yes, Delete</button>
                        <button onClick={() => setListingDeleteConfirmId(null)} className="text-gray-500 text-xs px-3 py-1.5">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button onClick={() => setEditingListing(car)} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-blue-700 transition-colors">
                        <Pencil size={14} /> Edit
                      </button>
                      {car.status !== 'Sold' ? (
                        <button onClick={() => setListingSoldConfirmId(car.id)} className="flex-1 bg-yellow-500 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-yellow-600 transition-colors">
                          <CheckCircle size={14} /> Mark Sold
                        </button>
                      ) : (
                        <button onClick={() => handleRelistCar(car.id)} className="flex-1 bg-green-500 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-green-600 transition-colors">
                          <RotateCcw size={14} /> Relist
                        </button>
                      )}
                      <button onClick={() => setListingDeleteConfirmId(car.id)} className="flex-1 bg-red-500 text-white py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1 hover:bg-red-600 transition-colors">
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Contact Buttons (hidden for owner or sold cars) */}
              {!isOwner && car.status !== 'Sold' && (
              <div className="grid grid-cols-3 gap-3 mt-4">
                <button
                  onClick={() => {
                    openOrCreateConversation({
                      sellerName: car.dealer,
                      sellerAvatar: car.dealer.slice(0, 2).toUpperCase(),
                      context: { type: 'car', id: car.id, label: `${car.year} ${car.make} ${car.model} – ${formatPrice(car.price)}` },
                    });
                    setCurrentTab('messages');
                  }}
                  className="bg-blue-600 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors"
                >
                  <MessageCircle size={18} />
                  {isPrivateSeller ? 'Message Seller' : 'Message Dealer'}
                </button>
                <button onClick={() => requireAuth()} className="bg-green-500 text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-green-600 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  WhatsApp
                </button>
                <button onClick={() => requireAuth()} className="border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-medium">
                  Schedule Visit
                </button>
              </div>
              )}

              {/* Share button — always visible */}
              <button
                onClick={() => setShareMenu(buildCarShareText(car))}
                className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 rounded-lg border border-gray-200 dark:border-[#473d1e] text-gray-600 dark:text-[#c2ae70] text-sm font-medium hover:bg-gray-50 dark:hover:bg-[#262222] transition-colors"
              >
                <Send size={15} />
                Share this listing
              </button>

              {/* Sold banner for non-owner visitors */}
              {!isOwner && car.status === 'Sold' && (
                <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                  <p className="text-red-600 font-bold text-lg dark:text-[#efe9d8]">This car has been sold</p>
                  <p className="text-red-500 text-sm mt-1">This listing is no longer available</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Community Discussion (Chatroom style) */}
          <div className="mt-4 lg:mt-0 lg:w-80 xl:w-96 lg:sticky lg:top-4 flex-shrink-0">
            <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow flex flex-col h-[28rem] sm:h-[32rem] lg:h-[calc(100vh-6rem)]">
              {/* Chat Header */}
              <div className="flex items-center gap-2 px-4 py-3 lg:p-3 border-b bg-blue-600 rounded-t-lg">
                <MessageCircle size={20} className="text-white lg:w-[18px] lg:h-[18px]" />
                <h3 className="font-bold text-white text-base lg:text-sm">Community Discussion</h3>
                <span className="ml-auto text-xs bg-white/20 text-white px-2 py-0.5 rounded-full">{totalCarComments}</span>
              </div>

              {/* Thread navigation back button */}
              {isInCarThread && (
                <div className="px-3 py-2 border-b bg-gray-50">
                  <button
                    onClick={() => { setCarThreadStack(prev => prev.slice(0, -1)); setCarReplyingTo(null); setCarReplyText(''); }}
                    className="flex items-center gap-1.5 text-blue-600 font-medium text-xs"
                  >
                    <ChevronRight size={14} className="rotate-180" />
                    {carThreadStack.length === 1 ? 'Back to all comments' : 'Back to parent thread'}
                  </button>
                  {carThreadRoot && (
                    <div className="mt-1.5 bg-white dark:bg-[#0b0b0b] border border-gray-200 dark:border-[#473d1e] rounded-lg p-2">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <div className={`w-5 h-5 ${carThreadRoot.isDealer ? 'bg-blue-600' : 'bg-gray-500'} text-white rounded-full flex items-center justify-center font-bold text-[8px] shrink-0`}>
                          {carThreadRoot.avatar}
                        </div>
                        <span className="font-semibold text-[11px] text-gray-700">{carThreadRoot.author}</span>
                        <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">· {carThreadRoot.timeAgo}</span>
                      </div>
                      <p className="text-[11px] text-gray-600 line-clamp-2">{carThreadRoot.content}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Sort Bar */}
              <div className="flex items-center justify-between px-4 lg:px-3 py-2 border-b bg-gray-50">
                <span className="text-xs text-gray-500 font-medium">
                  {isInCarThread
                    ? `${countAllReplies(carCommentsToRender)} ${countAllReplies(carCommentsToRender) === 1 ? 'Reply' : 'Replies'} in thread`
                    : `${totalCarComments} Comments`}
                </span>
                {(isInCarThread ? countAllReplies(carCommentsToRender) : totalCarComments) > 1 && (
                  <div className="flex items-center gap-1.5">
                    <ArrowUpDown size={12} className="text-gray-400 dark:text-[#efe9d8]0" />
                    <select value={carCommentSort} onChange={(e) => setCarCommentSort(e.target.value)}
                      className="text-xs text-gray-600 bg-white dark:bg-[#262222] border border-gray-200 dark:border-[#6b5c2e] rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer">
                      <option value="best">Best</option>
                      <option value="newest">Newest</option>
                      <option value="oldest">Oldest</option>
                      <option value="controversial">Most Discussed</option>
                    </select>
                  </div>
                )}
              </div>

              {/* Scrollable Messages Area */}
              <div className="flex-1 overflow-y-auto px-3 py-2 min-h-0">
                {sortedCarComments.length === 0 ? (
                  <div className="p-4 text-center text-gray-400 text-xs">
                    No comments yet. Be the first to comment!
                  </div>
                ) : (
                  sortedCarComments.map(comment => renderCarComment(comment, 0))
                )}
              </div>

              {/* Chat Input - Pinned to bottom */}
              <div className="p-3 border-t bg-gray-50 rounded-b-lg">
                {!currentUser ? (
                  <button onClick={() => setShowAuthPrompt(true)} className="w-full text-center py-3 text-sm text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
                    Sign in to join the conversation
                  </button>
                ) : (<>
                {carReplyingTo && (
                  <div className="mb-2 flex items-center gap-2 text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                    <MessageCircle size={12} />
                    <span>Replying to <strong>{(() => { const found = findReplyById(carComments, carReplyingTo); return found ? found.author : 'comment'; })()}</strong></span>
                    <button onClick={() => { setCarReplyingTo(null); setCarReplyText(''); }} className="ml-auto text-gray-400 hover:text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0"><X size={14} /></button>
                  </div>
                )}
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-[9px] shrink-0 mt-0.5">
                    {currentUser.avatar}
                  </div>
                  <div className="flex-1">
                    <textarea
                      value={carCommentText}
                      onChange={(e) => setCarCommentText(e.target.value)}
                      placeholder={carReplyingTo ? 'Write a reply...' : 'Add a comment...'}
                      className="w-full border rounded-lg p-2 text-xs resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      rows="2"
                    />
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-[10px] text-gray-400 dark:text-[#efe9d8]0">{currentUser.name}</span>
                      <button
                        onClick={() => handlePostCarComment(isInCarThread && carThreadRoot ? carThreadRoot.id : null)}
                        disabled={!carCommentText.trim()}
                        className="bg-blue-600 text-white px-3 py-1 rounded-lg text-[11px] font-medium hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1"
                      >
                        <Send size={10} /> Comment
                      </button>
                    </div>
                  </div>
                </div>
                </>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Forum sections — each is a top-level entry point
  const forumSections = [
    {
      name: 'Buy/Sell Talk',
      icon: '🤝',
      description: 'Pricing questions, negotiation tips, and buying/selling advice',
      color: 'bg-blue-100 text-blue-700',
      darkColor: 'dark:bg-blue-900/30 dark:text-blue-300',
      accent: 'border-blue-500',
      gradient: 'from-blue-600 to-blue-800',
    },
    {
      name: 'Car Reviews',
      icon: '⭐',
      description: 'Honest reviews of cars and dealers from real buyers',
      color: 'bg-yellow-100 text-yellow-700',
      darkColor: 'dark:bg-yellow-900/30 dark:text-yellow-300',
      accent: 'border-yellow-500',
      gradient: 'from-yellow-500 to-yellow-700',
    },
    {
      name: 'Maintenance Help',
      icon: '🔧',
      description: 'DIY tips, mechanic recommendations, and repair guides',
      color: 'bg-green-100 text-green-700',
      darkColor: 'dark:bg-green-900/30 dark:text-green-300',
      accent: 'border-green-500',
      gradient: 'from-green-600 to-green-800',
    },
    {
      name: 'Scam Alerts',
      icon: '⚠️',
      description: 'Fraud warnings, suspicious listings, and scam reports',
      color: 'bg-red-100 text-red-700',
      darkColor: 'dark:bg-red-900/30 dark:text-red-300',
      accent: 'border-red-500',
      gradient: 'from-red-600 to-red-800',
    },
    {
      name: 'Dealer Corner',
      icon: '🏪',
      description: 'Hire purchase, car parts, and dealer-to-buyer discussions',
      color: 'bg-purple-100 text-purple-700',
      darkColor: 'dark:bg-purple-900/30 dark:text-purple-300',
      accent: 'border-purple-500',
      gradient: 'from-purple-600 to-purple-800',
    },
  ];

  const handleCreateTopic = ({ title, category, content, tags }) => {
    if (!requireAuth()) return;
    const newTopic = {
      id: Date.now(),
      title,
      category,
      author: currentUser.name,
      avatar: currentUser.avatar,
      content,
      views: 0,
      likes: 0,
      createdAt: 'Just now',
      isHot: false,
      isPinned: false,
      tags,
      replies: []
    };
    setForumTopics([newTopic, ...forumTopics]);
    setShowNewTopicModal(false);
  };

  // ── Community memos ── computed once per forumTopics change, not on every render ──
  const totalForumReplies = useMemo(
    () => forumTopics.reduce((sum, t) => sum + countAllReplies(t.replies), 0),
    [forumTopics]
  );

  const SEVEN_DAYS_MINS = 7 * 24 * 60;
  const hotDiscussions = useMemo(() => {
    return forumTopics
      .filter(t => parseRelativeTime(t.createdAt) <= SEVEN_DAYS_MINS)
      .map(t => {
        const replies = countAllReplies(t.replies);
        return { ...t, _replies: replies, _score: replies * 3 + t.views * 0.05 + t.likes * 2 };
      })
      .sort((a, b) => b._score - a._score)
      .slice(0, 5);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [forumTopics]);

  const handleTogglePin = (topicId) => {
    if (!isMod) return;
    setForumTopics(prev => prev.map(t =>
      t.id === topicId ? { ...t, isPinned: !t.isPinned } : t
    ));
  };

  const handleToggleTopicLike = (topicId) => {
    if (!requireAuth()) return;
    if (likedTopics.includes(topicId)) {
      setLikedTopics(likedTopics.filter(id => id !== topicId));
      setForumTopics(forumTopics.map(t => t.id === topicId ? { ...t, likes: t.likes - 1 } : t));
    } else {
      setLikedTopics([...likedTopics, topicId]);
      setForumTopics(forumTopics.map(t => t.id === topicId ? { ...t, likes: t.likes + 1 } : t));
    }
  };



  const handleOpenTopic = (topic, replyId = null) => {
    setForumTopics(forumTopics.map(t => t.id === topic.id ? { ...t, views: t.views + 1 } : t));
    setGlobalSearch('');
    if (globalSearchRef.current) globalSearchRef.current.value = '';
    setHasGlobalInput(false);
    setScrollToReplyId(replyId);
    setSelectedTopic(topic);
  };

  // Community View
  // Shared topic row used inside both the section view and the "My Posts" view
  const TopicRow = ({ topic, showSection = false }) => {
    const isLiked = likedTopics.includes(topic.id);
    const pinned = topic.isPinned;
    const lastReplyLabel = getLatestReplyLabel(topic);
    const showLastReply = sectionSort === 'latest-activity' && lastReplyLabel !== null;
    const authorBadge = getUserBadge(topic.author, forumTopics);
    const badgeMeta = authorBadge ? BADGE_META[authorBadge] : null;
    const topicReportCount = getReportCount(topic.id);
    const isFlagged = topicReportCount >= 3;

    return (
      <div
        className={`relative cursor-pointer transition-colors
          ${pinned
            ? 'bg-amber-50 dark:bg-amber-900/10 hover:bg-amber-100/70 dark:hover:bg-amber-900/20 border-l-[3px] border-amber-400 dark:border-amber-500'
            : 'hover:bg-gray-50 dark:hover:bg-[#262222]'
          }`}
        onClick={() => handleOpenTopic(topic)}
      >
        {/* Pinned banner strip */}
        {pinned && (
          <div className="flex items-center gap-1.5 px-4 pt-2.5 pb-0">
            <Pin size={11} className="text-amber-500 fill-amber-400 shrink-0" />
            <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-widest">
              Pinned
            </span>
          </div>
        )}

        {/* Flagged banner — shown when report count >= 3 */}
        {isFlagged && (
          <div className="flex items-center gap-1.5 px-4 pt-2 pb-0">
            <Flag size={11} className="text-red-500 fill-red-400 shrink-0" />
            <span className="text-[10px] font-semibold text-red-600 dark:text-red-400 uppercase tracking-widest">
              Under Review · {topicReportCount} reports
            </span>
          </div>
        )}

        <div className="p-4 pt-2">
          <div className="flex items-start gap-3">
            {/* Avatar */}
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm shrink-0 text-white
              ${pinned ? 'bg-amber-500' : badgeMeta ? badgeMeta.avatarBg : 'bg-blue-600'}`}>
              {topic.avatar}
            </div>

            <div className="flex-1 min-w-0">
              {/* Title row */}
              <div className="flex items-start gap-2 mb-1 pr-7">
                <h3 className={`font-semibold text-sm leading-tight flex-1
                  ${pinned ? 'text-gray-900 dark:text-amber-100' : 'dark:text-[#efe9d8]'}`}>
                  {topic.title}
                </h3>
                {topic.isHot && <span className="text-sm shrink-0">🔥</span>}
              </div>

              {/* Section badge + author */}
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                {showSection && (
                  <span className={`text-xs px-2 py-0.5 rounded ${getCategoryColor(topic.category)}`}>
                    {topic.category}
                  </span>
                )}
                <span className="text-xs text-gray-500 dark:text-[#c2ae70]">by {topic.author}</span>
                <BadgePill badgeKey={authorBadge} />
              </div>

              {/* Tags */}
              {topic.tags && topic.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-1.5">
                  {topic.tags.map(tag => (
                    <button
                      key={tag}
                      onClick={(e) => { e.stopPropagation(); if (sectionSearchRef.current) sectionSearchRef.current.value = tag; setSectionSearch(tag); }}
                      className={`text-[10px] px-1.5 py-0.5 rounded transition-colors
                        ${pinned
                          ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 hover:bg-amber-200'
                          : 'bg-gray-100 dark:bg-[#262222] text-gray-500 hover:bg-blue-100 hover:text-blue-600'
                        }`}
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              )}

              {/* Content preview */}
              <p className={`text-xs line-clamp-2 mb-2
                ${pinned ? 'text-gray-600 dark:text-amber-200/70' : 'text-gray-500'}`}>
                {topic.content}
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-3 text-xs text-gray-400 dark:text-[#c2ae70]">
                <span className={`flex items-center gap-1 font-semibold
                  ${pinned ? 'text-amber-700 dark:text-amber-400' : 'text-gray-700 dark:text-[#efe9d8]'}`}>
                  <MessageCircle size={13} className={pinned ? 'text-amber-500' : 'text-blue-500'} />
                  {countAllReplies(topic.replies)}
                  <span className="font-normal text-gray-400 dark:text-[#c2ae70]">
                    {countAllReplies(topic.replies) === 1 ? 'reply' : 'replies'}
                  </span>
                </span>
                <span className="flex items-center gap-1">
                  <Eye size={12} /> {topic.views}
                </span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleToggleTopicLike(topic.id); }}
                  className={`flex items-center gap-1 rounded-full px-2 py-0.5 transition-colors font-medium
                    ${isLiked
                      ? 'bg-rose-50 dark:bg-rose-900/30 text-rose-500 dark:text-rose-400'
                      : 'text-gray-400 dark:text-[#c2ae70] hover:bg-rose-50 dark:hover:bg-rose-900/20 hover:text-rose-500'
                    }`}
                >
                  <Heart size={12} className={isLiked ? 'fill-rose-500' : ''} />
                  <span>{topic.likes}</span>
                </button>
                {showLastReply ? (
                  <span className="ml-auto flex items-center gap-1 text-blue-500 dark:text-blue-400 font-medium">
                    <Clock size={11} />
                    {lastReplyLabel}
                  </span>
                ) : (
                  <span className="ml-auto">{topic.createdAt}</span>
                )}
                {/* Report button */}
                <button
                  title="Report this post"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenReport({ type: 'topic', id: topic.id, topicId: topic.id, author: topic.author, content: topic.title });
                  }}
                  className="flex items-center gap-0.5 text-gray-300 dark:text-[#473d1e] hover:text-red-400 transition-colors ml-1"
                >
                  <Flag size={11} className={isFlagged ? 'fill-red-400 text-red-400' : ''} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mod-only pin/unpin button — top-right corner */}
        {isMod && (
          <button
            title={pinned ? 'Unpin this post' : 'Pin this post'}
            onClick={(e) => { e.stopPropagation(); handleTogglePin(topic.id); }}
            className={`absolute top-3 right-3 p-1.5 rounded-full transition-colors
              ${pinned
                ? 'text-amber-500 bg-amber-100 dark:bg-amber-900/30 hover:bg-amber-200 dark:hover:bg-amber-900/50'
                : 'text-gray-300 dark:text-[#6b5c2e] bg-transparent hover:bg-gray-100 dark:hover:bg-[#262222] hover:text-amber-500'
              }`}
          >
            <Pin size={13} className={pinned ? 'fill-amber-400' : ''} />
          </button>
        )}
      </div>
    );
  };

  // ── Global Search Results ─────────────────────────────────────────────────
  const GlobalSearchResults = ({ query }) => {
    const q = query.toLowerCase().trim();

    // Flatten entire nested reply tree into a flat array
    const flattenReplies = (replies) => {
      if (!replies || !replies.length) return [];
      return replies.reduce((acc, r) => {
        acc.push(r);
        if (r.children && r.children.length) acc.push(...flattenReplies(r.children));
        return acc;
      }, []);
    };

    // Extract a text snippet around the first match of `q` in `text`
    const getSnippet = (text) => {
      if (!text) return null;
      const idx = text.toLowerCase().indexOf(q);
      if (idx === -1) return null;
      const start = Math.max(0, idx - 40);
      const end = Math.min(text.length, idx + q.length + 80);
      const raw = text.slice(start, end);
      const prefix = start > 0 ? '…' : '';
      const suffix = end < text.length ? '…' : '';
      return prefix + raw + suffix;
    };

    // Highlight matched substring inside a snippet string
    const HighlightedSnippet = ({ text }) => {
      if (!text) return null;
      const lower = text.toLowerCase();
      const idx = lower.indexOf(q);
      if (idx === -1) return <span className="text-xs text-gray-500 dark:text-[#c2ae70] leading-relaxed">{text}</span>;
      const before = text.slice(0, idx);
      const match  = text.slice(idx, idx + q.length);
      const after  = text.slice(idx + q.length);
      return (
        <span className="text-xs text-gray-500 dark:text-[#c2ae70] leading-relaxed">
          {before}
          <mark className="bg-yellow-200 dark:bg-yellow-700/50 text-gray-900 dark:text-[#efe9d8] rounded px-0.5 not-italic font-medium">{match}</mark>
          {after}
        </span>
      );
    };

    // Collect matching topics; each entry can also carry a matching reply
    const results = forumTopics
      .map(topic => {
        const matchTitle   = topic.title.toLowerCase().includes(q);
        const matchAuthor  = topic.author.toLowerCase().includes(q);
        const matchTags    = topic.tags && topic.tags.some(tag => tag.toLowerCase().includes(q));
        const matchContent = topic.content && topic.content.toLowerCase().includes(q);

        // Search all replies (full depth)
        const allReplies = flattenReplies(topic.replies);
        const matchingReply = allReplies.find(
          r => !r.isDeleted && (
            (r.content && r.content.toLowerCase().includes(q)) ||
            (r.author && r.author.toLowerCase().includes(q))
          )
        );

        if (!matchTitle && !matchAuthor && !matchTags && !matchContent && !matchingReply) return null;

        // Decide what snippet / source to show — priority: OP content > reply content > title > tags
        let snippet = null;
        let snippetSource = null;
        let snippetReply = null;

        if (matchContent) {
          snippet = getSnippet(topic.content);
          snippetSource = 'op-content';
        } else if (matchingReply && matchingReply.content && matchingReply.content.toLowerCase().includes(q)) {
          snippet = getSnippet(matchingReply.content);
          snippetSource = 'reply-content';
          snippetReply = matchingReply;
        } else if (matchTitle) {
          snippetSource = 'title';
        } else if (matchTags) {
          snippetSource = 'tags';
        } else if (matchingReply) {
          // author-only match in reply
          snippetSource = 'reply-author';
          snippetReply = matchingReply;
        }

        return { topic, matchTitle, matchAuthor, matchTags, matchContent, snippet, snippetSource, snippetReply };
      })
      .filter(Boolean);

    if (!q) return null;

    return (
      <div className="space-y-4">
        {/* Header bar */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => { setGlobalSearch(''); if (globalSearchRef.current) globalSearchRef.current.value = ''; setHasGlobalInput(false); }}
            className="flex items-center gap-1 text-blue-600 dark:text-blue-400 text-xs font-medium hover:underline"
          >
            <ChevronLeft size={14} /> Back to Forums
          </button>
          <span className="text-gray-400 text-xs">·</span>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70]">
            {results.length} result{results.length !== 1 ? 's' : ''} for <span className="font-semibold text-gray-700 dark:text-[#efe9d8]">"{query}"</span>
          </p>
        </div>

        {results.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-xl shadow p-10 text-center">
            <Search size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="font-semibold text-gray-500">No results found</p>
            <p className="text-xs text-gray-400 mt-1">Try a different keyword, or browse the forum sections.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {results.map(({ topic, matchTitle, matchAuthor, matchTags, snippet, snippetSource, snippetReply }) => {
              const replyCount = countAllReplies(topic.replies);
              const authorBadge = getUserBadge(topic.author, forumTopics);
              const catSection = forumSections.find(s => s.name === topic.category);

              return (
                <div
                  key={topic.id}
                  className="bg-white dark:bg-[#0b0b0b] rounded-xl shadow border border-gray-100 dark:border-[#262222] cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleOpenTopic(topic, snippetReply ? snippetReply.id : null)}
                >
                  <div className="p-4">
                    {/* Category pill + reply count */}
                    <div className="flex items-center gap-2 mb-2">
                      {catSection && (
                        <button
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${getCategoryColor(topic.category)} shrink-0`}
                          onClick={(e) => { e.stopPropagation(); setGlobalSearch(''); if (globalSearchRef.current) globalSearchRef.current.value = ''; setHasGlobalInput(false); setSelectedSection(topic.category); }}
                        >
                          <span>{catSection.icon}</span>
                          <span>{topic.category}</span>
                        </button>
                      )}
                      {topic.isPinned && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 flex items-center gap-0.5">
                          <Pin size={9} className="fill-amber-400" /> Pinned
                        </span>
                      )}
                      <span className="ml-auto flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 font-semibold shrink-0">
                        <MessageCircle size={12} />
                        {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
                      </span>
                    </div>

                    {/* Thread title — highlight if title matched */}
                    <p className="font-semibold text-sm text-gray-900 dark:text-[#efe9d8] leading-snug mb-1.5">
                      {matchTitle ? <HighlightedSnippet text={topic.title} /> : topic.title}
                    </p>

                    {/* OP body snippet */}
                    {snippetSource === 'op-content' && snippet && (
                      <div className="bg-gray-50 dark:bg-[#151515] rounded-lg px-3 py-2 mb-2 border-l-2 border-blue-300 dark:border-blue-700">
                        <HighlightedSnippet text={snippet} />
                      </div>
                    )}

                    {/* Reply snippet — matched comment body */}
                    {snippetSource === 'reply-content' && snippet && snippetReply && (
                      <div className="bg-gray-50 dark:bg-[#151515] rounded-lg px-3 py-2 mb-2 border-l-2 border-purple-300 dark:border-purple-700">
                        <p className="text-[10px] font-semibold text-purple-500 dark:text-purple-400 mb-1 flex items-center gap-1">
                          <MessageCircle size={10} /> Comment by {snippetReply.author} · {snippetReply.timeAgo}
                        </p>
                        <HighlightedSnippet text={snippet} />
                      </div>
                    )}

                    {/* Reply author-only match notice */}
                    {snippetSource === 'reply-author' && snippetReply && (
                      <div className="bg-gray-50 dark:bg-[#151515] rounded-lg px-3 py-2 mb-2 border-l-2 border-purple-300 dark:border-purple-700">
                        <p className="text-[10px] font-semibold text-purple-500 dark:text-purple-400 flex items-center gap-1">
                          <MessageCircle size={10} /> <span className="text-yellow-700 dark:text-yellow-400 underline decoration-dotted">{snippetReply.author}</span> commented in this thread
                        </p>
                      </div>
                    )}

                    {/* Matched tags */}
                    {matchTags && topic.tags && (
                      <div className="flex flex-wrap gap-1 mb-2">
                        {topic.tags.map(tag => (
                          <span
                            key={tag}
                            className={`text-[10px] px-1.5 py-0.5 rounded-full border ${tag.toLowerCase().includes(q) ? 'bg-yellow-100 dark:bg-yellow-700/30 border-yellow-300 dark:border-yellow-600 text-yellow-800 dark:text-yellow-300 font-semibold' : 'bg-gray-100 dark:bg-[#262222] border-gray-200 dark:border-[#3a3a3a] text-gray-500 dark:text-[#c2ae70]'}`}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Author line (OP) */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-bold shrink-0 ${authorBadge && BADGE_META[authorBadge] ? BADGE_META[authorBadge].avatarBg : 'bg-blue-500'}`}>
                        {topic.avatar || topic.author.slice(0, 2).toUpperCase()}
                      </div>
                      <span className={`text-xs font-medium ${matchAuthor ? 'text-yellow-700 dark:text-yellow-400 underline decoration-dotted' : 'text-gray-600 dark:text-[#c2ae70]'}`}>
                        {topic.author}
                      </span>
                      <BadgePill badgeKey={authorBadge} />
                      <span className="text-gray-300 dark:text-[#3a3a3a] text-xs">·</span>
                      <span className="text-[10px] text-gray-400 dark:text-[#c2ae70]">{topic.createdAt}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // Section landing page — threads filtered to one forum section
  const SectionView = ({ sectionName }) => {
    const section = forumSections.find(s => s.name === sectionName);

    const sectionTopics = forumTopics
      .filter(t => {
        if (t.category !== sectionName) return false;
        if (sectionSearch) {
          const q = sectionSearch.toLowerCase();
          return t.title.toLowerCase().includes(q) || (t.tags && t.tags.some(tag => tag.toLowerCase().includes(q)));
        }
        return true;
      })
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        if (sectionSort === 'most-replies') return countAllReplies(b.replies) - countAllReplies(a.replies);
        if (sectionSort === 'most-views') return b.views - a.views;
        if (sectionSort === 'hot') return (b.isHot ? 1 : 0) - (a.isHot ? 1 : 0) || b.likes - a.likes;
        if (sectionSort === 'latest-activity') return getLatestActivityTime(a) - getLatestActivityTime(b);
        return 0;
      });

    const totalThreads = forumTopics.filter(t => t.category === sectionName).length;
    const totalReplies = forumTopics.filter(t => t.category === sectionName).reduce((sum, t) => sum + countAllReplies(t.replies), 0);
    const latestPost = forumTopics.filter(t => t.category === sectionName)[0];

    if (!section) return null;

    return (
      <div className="space-y-4">
        {/* Section header */}
        <div className={`bg-gradient-to-br ${section.gradient} text-white rounded-lg p-5`}>
          <button
            onClick={() => setSelectedSection(null)}
            className="flex items-center gap-1 text-white/70 hover:text-white text-xs mb-3 transition-colors"
          >
            <ChevronLeft size={14} /> Back to Forums
          </button>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{section.icon}</span>
            <div>
              <h1 className="text-xl font-bold">{section.name}</h1>
              <p className="text-white/70 text-xs mt-0.5">{section.description}</p>
            </div>
          </div>
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{totalThreads}</p>
              <p className="text-xs text-white/70">Threads</p>
            </div>
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{totalReplies}</p>
              <p className="text-xs text-white/70">Replies</p>
            </div>
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-sm font-bold leading-tight truncate">{latestPost ? latestPost.author : '—'}</p>
              <p className="text-xs text-white/70">Last post by</p>
            </div>
          </div>
          {/* Latest post preview */}
          {latestPost && (
            <div
              className="mt-3 bg-white/10 rounded-lg p-3 cursor-pointer hover:bg-white/20 transition-colors"
              onClick={() => handleOpenTopic(latestPost)}
            >
              <p className="text-[10px] text-white/60 uppercase tracking-wide mb-1">Latest Post</p>
              <p className="text-sm font-medium leading-snug line-clamp-2">{latestPost.title}</p>
              <p className="text-xs text-white/60 mt-1">{latestPost.createdAt} · {countAllReplies(latestPost.replies)} replies</p>
            </div>
          )}
        </div>

        {/* Search + sort */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search in this section..."
              ref={sectionSearchRef}
              onChange={(e) => {
                const val = e.target.value;
                clearTimeout(sectionSearchRef._t);
                sectionSearchRef._t = setTimeout(() => setSectionSearch(val), 300);
              }}
              className="w-full bg-white dark:bg-[#262222] border border-gray-200 dark:border-[#6b5c2e] rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={sectionSort}
            onChange={(e) => setSectionSort(e.target.value)}
            className="text-sm bg-white dark:bg-[#262222] border border-gray-200 dark:border-[#6b5c2e] dark:text-[#c2ae70] rounded-lg px-3 py-2 focus:outline-none cursor-pointer"
          >
            <option value="latest-activity">Latest Activity</option>
            <option value="newest">Newest</option>
            <option value="most-replies">Most Replies</option>
            <option value="most-views">Most Views</option>
            <option value="hot">Hot</option>
          </select>
        </div>

        {/* Thread count */}
        <p className="text-sm text-gray-500 dark:text-[#c2ae70]">
          {sectionTopics.length} thread{sectionTopics.length !== 1 ? 's' : ''}
          {sectionTopics.filter(t => t.isPinned).length > 0 && (
            <span className="ml-2 text-amber-500 font-medium">
              · {sectionTopics.filter(t => t.isPinned).length} pinned
            </span>
          )}
        </p>

        {/* Thread list — pinned group first, then normal discussions */}
        {sectionTopics.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-8 text-center">
            <MessageCircle size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No threads yet</p>
            <p className="text-gray-400 text-sm mt-1">Be the first to start a discussion in {sectionName}.</p>
            <button
              onClick={() => { if (requireAuth()) setShowNewTopicModal(true); }}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Start a Thread
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {/* ── Pinned posts ──────────────────────────────────── */}
            {sectionTopics.filter(t => t.isPinned).length > 0 && (
              <div className="rounded-xl overflow-hidden shadow border border-amber-200 dark:border-amber-900/40">
                {/* Group header */}
                <div className="flex items-center gap-2 px-4 py-2 bg-amber-50 dark:bg-amber-900/20 border-b border-amber-200 dark:border-amber-900/40">
                  <Pin size={12} className="text-amber-500 fill-amber-400" />
                  <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
                    Pinned Posts
                  </span>
                  <span className="ml-auto text-[10px] text-amber-500 dark:text-amber-500">
                    {sectionTopics.filter(t => t.isPinned).length} post{sectionTopics.filter(t => t.isPinned).length !== 1 ? 's' : ''}
                  </span>
                </div>
                <div className="bg-white dark:bg-[#0b0b0b] divide-y divide-amber-100 dark:divide-amber-900/20">
                  {sectionTopics.filter(t => t.isPinned).map(topic => (
                    <TopicRow key={topic.id} topic={topic} showSection={false} />
                  ))}
                </div>
              </div>
            )}

            {/* ── Regular discussions ───────────────────────────── */}
            {sectionTopics.filter(t => !t.isPinned).length > 0 && (
              <div className="rounded-xl overflow-hidden shadow bg-white dark:bg-[#0b0b0b]">
                {/* Group header — only shown when there are also pinned posts */}
                {sectionTopics.filter(t => t.isPinned).length > 0 && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 dark:bg-[#151515] border-b border-gray-100 dark:border-[#262222]">
                    <MessageCircle size={12} className="text-gray-400" />
                    <span className="text-xs font-bold text-gray-500 dark:text-[#c2ae70] uppercase tracking-wider">
                      Discussions
                    </span>
                    <span className="ml-auto text-[10px] text-gray-400">
                      {sectionTopics.filter(t => !t.isPinned).length} thread{sectionTopics.filter(t => !t.isPinned).length !== 1 ? 's' : ''}
                    </span>
                  </div>
                )}
                <div className="divide-y dark:divide-[#262222]">
                  {sectionTopics.filter(t => !t.isPinned).map(topic => (
                    <TopicRow key={topic.id} topic={topic} showSection={false} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* FAB */}
        <button
          onClick={() => { if (requireAuth()) setShowNewTopicModal(true); }}
          className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors z-30"
        >
          <Plus size={24} />
        </button>

        {showNewTopicModal && (
          <NewTopicModal
            onClose={() => setShowNewTopicModal(false)}
            onSubmit={handleCreateTopic}
            currentUser={currentUser}
          />
        )}
      </div>
    );
  };

  // My Posts view — threads created by the current user
  const MyPostsView = () => {
    const myTopics = forumTopics.filter(t => currentUser && t.author === currentUser.name);
    return (
      <div className="space-y-4">
        <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
          <h2 className="font-bold text-base dark:text-[#efe9d8]">My Posts</h2>
          <p className="text-sm text-gray-500 dark:text-[#c2ae70] mt-0.5">{myTopics.length} thread{myTopics.length !== 1 ? 's' : ''} created</p>
        </div>
        {myTopics.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-8 text-center">
            <MessageCircle size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">No posts yet</p>
            <p className="text-gray-400 text-sm mt-1">You haven't posted any topics yet.</p>
            <button
              onClick={() => { if (requireAuth()) setShowNewTopicModal(true); }}
              className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              Create Your First Topic
            </button>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow divide-y dark:divide-[#262222]">
            {myTopics.map(topic => <TopicRow key={topic.id} topic={topic} showSection={true} />)}
          </div>
        )}
        {showNewTopicModal && (
          <NewTopicModal
            onClose={() => setShowNewTopicModal(false)}
            onSubmit={handleCreateTopic}
            currentUser={currentUser}
          />
        )}
      </div>
    );
  };

  // ── Moderation Queue — admin only ────────────────────────────────────────
  const ModerationQueueView = () => {
    const pendingReports = reports.filter(r => r.status === 'pending');
    const reviewedReports = reports.filter(r => r.status !== 'pending');

    const updateReportStatus = (reportId, status) => {
      setReports(prev => prev.map(r => r.id === reportId ? { ...r, status } : r));
    };

    const groupedByTarget = pendingReports.reduce((acc, r) => {
      const key = `${r.target.type}-${r.target.id}`;
      if (!acc[key]) acc[key] = { target: r.target, reports: [] };
      acc[key].reports.push(r);
      return acc;
    }, {});

    const groups = Object.values(groupedByTarget).sort((a, b) => b.reports.length - a.reports.length);

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-gradient-to-br from-red-600 to-red-800 text-white rounded-lg p-5">
          <div className="flex items-center gap-2 mb-1">
            <Shield size={20} />
            <h1 className="text-xl font-bold">Moderation Queue</h1>
          </div>
          <p className="text-red-200 text-sm">Review reported content from the community</p>
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{pendingReports.length}</p>
              <p className="text-xs text-red-200">Pending Reports</p>
            </div>
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{groups.length}</p>
              <p className="text-xs text-red-200">Flagged Items</p>
            </div>
            <div className="bg-white/15 rounded-lg p-2 text-center">
              <p className="text-lg font-bold">{reviewedReports.length}</p>
              <p className="text-xs text-red-200">Resolved</p>
            </div>
          </div>
        </div>

        {groups.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-10 text-center">
            <CheckCircle size={40} className="mx-auto text-green-400 mb-3" />
            <p className="font-semibold text-gray-700 dark:text-[#efe9d8]">All clear!</p>
            <p className="text-sm text-gray-400 dark:text-[#c2ae70] mt-1">No pending reports to review.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {groups.map(({ target, reports: groupReports }) => {
              const topicObj = forumTopics.find(t => t.id === target.topicId);
              const reportCount = groupReports.length;
              const reasonCounts = groupReports.reduce((acc, r) => {
                acc[r.reason] = (acc[r.reason] || 0) + 1;
                return acc;
              }, {});

              return (
                <div key={`${target.type}-${target.id}`} className="bg-white dark:bg-[#0b0b0b] rounded-xl shadow border border-red-100 dark:border-red-900/30 overflow-hidden">
                  {/* Report count badge */}
                  <div className="flex items-center gap-2 px-4 py-2.5 bg-red-50 dark:bg-red-900/20 border-b border-red-100 dark:border-red-900/30">
                    <Flag size={13} className="text-red-500 fill-red-400 shrink-0" />
                    <span className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-wide">
                      {reportCount} Report{reportCount !== 1 ? 's' : ''} · {target.type === 'reply' ? 'Comment' : 'Post'}
                    </span>
                    {reportCount >= 3 && (
                      <span className="ml-auto text-[10px] bg-red-600 text-white px-2 py-0.5 rounded-full font-bold">HIGH PRIORITY</span>
                    )}
                  </div>

                  <div className="p-4">
                    {/* Reported content preview */}
                    <div className="mb-3">
                      <p className="text-[10px] text-gray-400 dark:text-[#c2ae70] uppercase tracking-wide mb-1">
                        {target.type === 'reply' ? 'Comment' : 'Post'} by <span className="font-semibold text-gray-600 dark:text-[#efe9d8]">{target.author}</span>
                        {topicObj && (
                          <> · in <span className="text-blue-600 dark:text-blue-400">{topicObj.title}</span></>
                        )}
                      </p>
                      <p className="text-sm text-gray-800 dark:text-[#efe9d8] bg-gray-50 dark:bg-[#151515] rounded-lg p-3 border dark:border-[#262222] line-clamp-3">
                        {target.content}
                      </p>
                    </div>

                    {/* Reason breakdown */}
                    <div className="mb-4">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-1.5">Reported for</p>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(reasonCounts).map(([reason, count]) => (
                          <span key={reason} className="text-[11px] bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-2 py-0.5 rounded-full font-medium">
                            {reason} {count > 1 && `×${count}`}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* View in context + Actions */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {topicObj && (
                        <button
                          onClick={() => { handleOpenTopic(topicObj); setCommunityTab('discussions'); }}
                          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 font-medium border border-blue-200 dark:border-blue-800 rounded-lg px-3 py-1.5 transition-colors"
                        >
                          <Eye size={13} /> View in Thread
                        </button>
                      )}
                      <div className="ml-auto flex items-center gap-2">
                        <button
                          onClick={() => groupReports.forEach(r => updateReportStatus(r.id, 'dismissed'))}
                          className="text-xs text-gray-500 border border-gray-200 dark:border-[#473d1e] hover:border-gray-400 rounded-lg px-3 py-1.5 transition-colors font-medium"
                        >
                          Dismiss
                        </button>
                        <button
                          onClick={() => groupReports.forEach(r => updateReportStatus(r.id, 'reviewed'))}
                          className="text-xs bg-red-600 text-white hover:bg-red-700 rounded-lg px-3 py-1.5 transition-colors font-medium flex items-center gap-1"
                        >
                          <CheckCircle size={12} /> Mark Reviewed
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Individual reports list (collapsed by default) */}
                  <details className="border-t dark:border-[#262222]">
                    <summary className="px-4 py-2 text-[11px] text-gray-400 cursor-pointer hover:text-gray-600 select-none">
                      View {groupReports.length} individual report{groupReports.length !== 1 ? 's' : ''}
                    </summary>
                    <div className="divide-y dark:divide-[#262222]">
                      {groupReports.map(r => (
                        <div key={r.id} className="px-4 py-2.5 flex items-start gap-3">
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-gray-700 dark:text-[#efe9d8]">{r.reason}</p>
                            {r.details && <p className="text-[11px] text-gray-500 dark:text-[#c2ae70] mt-0.5">"{r.details}"</p>}
                            <p className="text-[10px] text-gray-400 mt-0.5">by {r.reportedBy} · {new Date(r.reportedAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              );
            })}
          </div>
        )}

        {/* Resolved Reports */}
        {reviewedReports.length > 0 && (
          <details className="bg-white dark:bg-[#0b0b0b] rounded-xl shadow">
            <summary className="px-4 py-3 text-sm font-semibold text-gray-500 dark:text-[#c2ae70] cursor-pointer hover:text-gray-700 select-none flex items-center gap-2">
              <CheckCircle size={15} className="text-green-500" />
              {reviewedReports.length} resolved report{reviewedReports.length !== 1 ? 's' : ''}
            </summary>
            <div className="divide-y dark:divide-[#262222] border-t dark:border-[#262222]">
              {reviewedReports.map(r => (
                <div key={r.id} className="px-4 py-3 flex items-start gap-3 opacity-60">
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-gray-600 dark:text-[#efe9d8]">{r.target.type === 'reply' ? 'Comment' : 'Post'} · {r.reason}</p>
                    <p className="text-[10px] text-gray-400 truncate">by {r.target.author}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.status === 'reviewed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </details>
        )}
      </div>
    );
  };
  // ─────────────────────────────────────────────────────────────────────────────

  // Forum home — shows the 5 section cards (or global search results)
  const communityViewJSX = (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-lg p-5">
        <h1 className="text-xl font-bold mb-1">Community Forums</h1>
        <p className="text-blue-200 text-sm mb-4">Share tips, ask questions, and connect with car enthusiasts</p>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white bg-opacity-15 rounded-lg p-2 text-center">
            <p className="text-lg font-bold">{forumTopics.length}</p>
            <p className="text-xs text-blue-200">Topics</p>
          </div>
          <div className="bg-white bg-opacity-15 rounded-lg p-2 text-center">
            <p className="text-lg font-bold">{totalForumReplies}</p>
            <p className="text-xs text-blue-200">Replies</p>
          </div>
          <div className="bg-white bg-opacity-15 rounded-lg p-2 text-center">
            <p className="text-lg font-bold">5.2k</p>
            <p className="text-xs text-blue-200">Members</p>
          </div>
        </div>
        {/* Global search bar — inside header banner */}
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none" />
          <input
            type="text"
            placeholder="Search threads, posts, authors, tags…"
            ref={globalSearchRef}
            onChange={(e) => {
              const val = e.target.value;
              setHasGlobalInput(val.length > 0);
              clearTimeout(globalSearchRef._t);
              globalSearchRef._t = setTimeout(() => setGlobalSearch(val), 300);
            }}
            className="w-full bg-white/15 placeholder-white/50 text-white text-sm rounded-lg pl-9 pr-8 py-2.5 focus:outline-none focus:ring-2 focus:ring-white/40 border border-white/20"
          />
          {hasGlobalInput && (
            <button
              onClick={() => {
                if (globalSearchRef.current) globalSearchRef.current.value = '';
                setHasGlobalInput(false);
                setGlobalSearch('');
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Show search results OR normal tabs + section cards */}
      {globalSearch.trim() ? (
        <GlobalSearchResults query={globalSearch.trim()} />
      ) : (
        <>
          {/* Discussions / My Posts / Moderation tabs */}
          <div className="flex bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-1 gap-1">
            <button
              onClick={() => setCommunityTab('discussions')}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${communityTab === 'discussions' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-[#c2ae70] hover:bg-gray-100 dark:hover:bg-[#262222]'}`}
            >
              Forums
            </button>
            <button
              onClick={() => { if (requireAuth()) setCommunityTab('my-posts'); }}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${communityTab === 'my-posts' ? 'bg-blue-600 text-white' : 'text-gray-600 dark:text-[#c2ae70] hover:bg-gray-100 dark:hover:bg-[#262222]'}`}
            >
              My Posts
            </button>
            {isMod && (
              <button
                onClick={() => setCommunityTab('moderation')}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors flex items-center justify-center gap-1 relative ${communityTab === 'moderation' ? 'bg-red-600 text-white' : 'text-gray-600 dark:text-[#c2ae70] hover:bg-gray-100 dark:hover:bg-[#262222]'}`}
              >
                <Shield size={13} />
                Mod
                {reports.filter(r => r.status === 'pending').length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {reports.filter(r => r.status === 'pending').length > 9 ? '9+' : reports.filter(r => r.status === 'pending').length}
                  </span>
                )}
              </button>
            )}
          </div>

          {communityTab === 'moderation' && isMod ? (
            <ModerationQueueView />
          ) : communityTab === 'my-posts' ? (
            <MyPostsView />
          ) : (
            <>
              {/* ── 🔥 Hot Discussions strip ──────────────────────────────── */}
              {hotDiscussions.length > 0 && (() => {
                const CARD_GRADIENTS = {
                  'Buy/Sell Talk':    'from-blue-500 to-blue-700',
                  'Car Reviews':      'from-yellow-500 to-amber-600',
                  'Maintenance Help': 'from-green-500 to-green-700',
                  'Scam Alerts':      'from-red-500 to-red-700',
                  'Dealer Corner':    'from-purple-500 to-purple-700',
                };
                const CARD_BADGE = {
                  'Buy/Sell Talk':    'bg-blue-400/30 text-blue-100',
                  'Car Reviews':      'bg-yellow-400/30 text-yellow-100',
                  'Maintenance Help': 'bg-green-400/30 text-green-100',
                  'Scam Alerts':      'bg-red-400/30 text-red-100',
                  'Dealer Corner':    'bg-purple-400/30 text-purple-100',
                };
                return (
                  <div>
                    <div className="flex items-center gap-2 mb-2 px-0.5">
                      <span className="text-base">🔥</span>
                      <h2 className="text-sm font-bold text-gray-800 dark:text-[#efe9d8]">Hot Discussions</h2>
                      <span className="text-[10px] text-gray-400 dark:text-[#c2ae70] ml-1">Past 7 days</span>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory">
                      {hotDiscussions.map((topic, idx) => {
                        const gradient = CARD_GRADIENTS[topic.category] || 'from-gray-500 to-gray-700';
                        const badge    = CARD_BADGE[topic.category]    || 'bg-white/20 text-white';
                        const section  = forumSections.find(s => s.name === topic.category);
                        return (
                          <div
                            key={topic.id}
                            className={`snap-start shrink-0 w-52 bg-gradient-to-br ${gradient} rounded-xl p-3.5 cursor-pointer hover:scale-[1.02] transition-transform shadow-md flex flex-col gap-2`}
                            onClick={() => handleOpenTopic(topic)}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-white/60 text-[10px] font-bold uppercase tracking-wider">#{idx + 1}</span>
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${badge} flex items-center gap-0.5`}>
                                {section?.icon} {topic.category}
                              </span>
                            </div>
                            <p className="text-white text-xs font-semibold leading-snug line-clamp-3 flex-1">{topic.title}</p>
                            <div className="flex items-center gap-3 mt-auto">
                              <span className="flex items-center gap-1 text-white/80 text-[10px]">
                                <MessageCircle size={10} />
                                <span className="font-bold text-white">{topic._replies}</span>
                              </span>
                              <span className="flex items-center gap-1 text-white/80 text-[10px]">
                                <Eye size={10} />
                                <span className="font-bold text-white">{topic.views >= 1000 ? `${(topic.views / 1000).toFixed(1)}k` : topic.views}</span>
                              </span>
                              <span className="flex items-center gap-1 text-white/80 text-[10px]">
                                <Heart size={10} />
                                <span className="font-bold text-white">{topic.likes}</span>
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Section cards */}
              <div className="space-y-3">
                {forumSections.map(section => {
                  const sectionTopics = forumTopics.filter(t => t.category === section.name);
                  const threadCount = sectionTopics.length;
                  const replyCount = sectionTopics.reduce((sum, t) => sum + countAllReplies(t.replies), 0);
                  const latest = sectionTopics[0];

                  return (
                    <div
                      key={section.name}
                      className={`bg-white dark:bg-[#0b0b0b] rounded-lg shadow border-l-4 ${section.accent} cursor-pointer hover:shadow-md transition-shadow`}
                      onClick={() => setSelectedSection(section.name)}
                    >
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl shrink-0">{section.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-0.5">
                              <h2 className="font-bold text-sm dark:text-[#efe9d8]">{section.name}</h2>
                              <ChevronRight size={16} className="text-gray-400 shrink-0" />
                            </div>
                            <p className="text-xs text-gray-500 dark:text-[#c2ae70] mb-3">{section.description}</p>
                            {/* Stats row */}
                            <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-[#c2ae70]">
                              <span className="flex items-center gap-1">
                                <MessageCircle size={12} />
                                <span className="font-medium dark:text-[#efe9d8]">{threadCount}</span> thread{threadCount !== 1 ? 's' : ''}
                              </span>
                              <span className="flex items-center gap-1">
                                <ArrowUpDown size={12} />
                                <span className="font-medium dark:text-[#efe9d8]">{replyCount}</span> replies
                              </span>
                            </div>
                            {/* Latest post preview */}
                            {latest && (
                              <div className="mt-2.5 pt-2.5 border-t border-gray-100 dark:border-[#262222]">
                                <p className="text-[10px] text-gray-400 dark:text-[#c2ae70] uppercase tracking-wide mb-0.5">Latest</p>
                                <p className="text-xs text-gray-700 dark:text-[#efe9d8] font-medium truncate">{latest.title}</p>
                                <p className="text-[10px] text-gray-400 dark:text-[#c2ae70] mt-0.5">by {latest.author} · {latest.createdAt}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}

      {/* FAB */}
      <button
        onClick={() => { if (requireAuth()) setShowNewTopicModal(true); }}
        className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors z-30"
      >
        <Plus size={24} />
      </button>

      {showNewTopicModal && (
        <NewTopicModal
          onClose={() => setShowNewTopicModal(false)}
          onSubmit={handleCreateTopic}
          currentUser={currentUser}
        />
      )}
    </div>
  );


  // Dealers View
  const DealersView = () => (
    <div className="space-y-6">
      {currentUser?.role === 'dealer' && (
        <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-lg shadow p-4 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-lg flex items-center gap-2">
              <Store size={20} /> My Dashboard
            </h3>
            <p className="text-yellow-100 text-sm mt-1">Manage your dealership and inventory</p>
          </div>
          <ChevronRight size={20} className="text-yellow-200" />
        </div>
      )}
      <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold mb-2 dark:text-[#efe9d8]">Verified Dealers</h1>
        <p className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Browse trusted car dealers with verified credentials</p>
      </div>

      <div className="space-y-4">
        {mockDealers.map(dealer => (
          <div
            key={dealer.id}
            className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedDealer(dealer)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-lg dark:text-[#efe9d8]">{dealer.name}</h3>
                  {dealer.verified && (
                    <CheckCircle size={20} className="text-blue-600" />
                  )}
                </div>
                <div className="flex items-center gap-1 text-sm mb-2">
                  <Star size={16} className="fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{dealer.rating}</span>
                  <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">({dealer.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
                  <MapPin size={16} />
                  <span>{dealer.location}</span>
                </div>
              </div>
              <ChevronRight className="text-gray-400 dark:text-[#efe9d8]0" />
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{dealer.carsCount}</div>
                <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Cars Available</div>
              </div>
              <div className="text-center">
                <div className="text-sm font-bold text-gray-700 flex items-center justify-center gap-1">
                  <Clock size={14} />
                  {dealer.responseTime}
                </div>
                <div className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Response Time</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Dealer Detail View
  const DealerDetailView = ({ dealer }) => {
    const dealerCars = allCars.filter(car => car.dealerId === dealer.id && car.status !== 'Sold');

    return (
      <div className="space-y-4">
        <button
          onClick={() => { setSelectedDealer(null); setSelectedDealerMake('All'); }}
          className="text-blue-600 font-medium"
        >
          ← Back to Dealers
        </button>

        <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-6">
          <div className="flex items-center gap-2 mb-3">
            <h1 className="text-2xl font-bold dark:text-[#efe9d8]">{dealer.name}</h1>
            {dealer.verified && (
              <CheckCircle size={24} className="text-blue-600" />
            )}
          </div>

          <div className="flex items-center gap-1 text-lg mb-3">
            <Star size={20} className="fill-yellow-400 text-yellow-400" />
            <span className="font-bold">{dealer.rating}</span>
            <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">({dealer.reviews} reviews)</span>
          </div>

          <div className="space-y-2 text-sm text-gray-600 mb-4">
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{dealer.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>Avg Response: {dealer.responseTime}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => requireAuth()} className="bg-blue-600 text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2">
              <Phone size={18} />
              Call Dealer
            </button>
            <button onClick={() => requireAuth()} className="border-2 border-blue-600 text-blue-600 py-2 rounded-lg font-medium">
              Visit Location
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
          <h2 className="font-bold mb-4">About {dealer.name}</h2>
          <p className="text-sm text-gray-700 mb-4">
            {dealer.name} has been serving Lagos car buyers since 2018. We specialize in quality Nigerian-used and tokunbo vehicles with complete documentation.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Member Since:</span>
              <span className="font-medium ml-2">Jan 2026</span>
            </div>
            <div>
              <span className="text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Cars Sold:</span>
              <span className="font-medium ml-2">12</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
          <h2 className="font-bold mb-4">Current Inventory</h2>

          {/* Car Make Filter */}
          <div className="grid grid-cols-5 gap-2 mb-4">
            {carMakes.map(make => (
              <button
                key={make.name}
                onClick={() => setSelectedDealerMake(make.name)}
                className={`flex flex-col items-center gap-1 py-2.5 rounded-xl border-2 transition-all ${
                  selectedDealerMake === make.name
                    ? 'border-blue-600 bg-blue-50 shadow-md'
                    : 'border-gray-200 dark:border-[#6b5c2e] bg-white dark:bg-[#0b0b0b] hover:border-blue-300 hover:bg-gray-50 dark:hover:bg-[#262222]'
                }`}
              >
                <span className="text-lg">{make.icon}</span>
                <span className={`text-[10px] font-semibold ${
                  selectedDealerMake === make.name ? 'text-blue-600' : 'text-gray-700'
                }`}>
                  {make.name === 'Mercedes-Benz' ? 'Benz' : make.name}
                </span>
              </button>
            ))}
          </div>

          {/* Inventory Count + Grid */}
          {(() => {
            const filteredDealerCars = selectedDealerMake === 'All'
              ? dealerCars
              : dealerCars.filter(car => car.make === selectedDealerMake);
            return (
              <>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
                    {selectedDealerMake === 'All' ? `${filteredDealerCars.length} cars` : `${filteredDealerCars.length} ${selectedDealerMake} cars`}
                  </span>
                </div>
                {filteredDealerCars.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="text-4xl mb-3">🔍</div>
                    <p className="text-gray-600 font-medium">No {selectedDealerMake} cars in inventory</p>
                    <button
                      onClick={() => setSelectedDealerMake('All')}
                      className="mt-3 text-blue-600 font-medium text-sm hover:underline"
                    >
                      Show all cars
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {filteredDealerCars.map(car => (
                      <div
                        key={car.id}
                        className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow border border-gray-200 overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
                        onClick={() => setSelectedCar(car)}
                      >
                        <div className="relative">
                          <img src={(car.images || [])[0] || car.image} alt={`${car.make} ${car.model}`} className="w-full h-32 object-cover" />
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSaveCar(car.id);
                            }}
                            className="absolute top-2 right-2 bg-white/80 rounded-full p-1"
                          >
                            <Heart
                              size={16}
                              className={savedCars.includes(car.id) ? 'fill-red-500 text-red-500' : 'text-gray-400 dark:text-[#efe9d8]0'}
                            />
                          </button>
                        </div>
                        <div className="p-2.5">
                          <h3 className="font-bold text-sm leading-tight mb-1">{car.year} {car.make} {car.model}</h3>
                          <p className="text-base font-bold text-blue-600 mb-1.5">{formatPrice(car.price)}</p>

                          <div className="flex items-center gap-1 text-xs text-gray-600 mb-1">
                            <Store size={12} />
                            <span className="font-medium truncate">{car.dealer}</span>
                            <CheckCircle size={10} className="text-blue-600 shrink-0" />
                          </div>

                          <div className="flex items-center gap-1 text-xs text-gray-600 mb-1.5">
                            <MapPin size={12} />
                            <span className="truncate">{car.location}</span>
                          </div>

                          <div className="flex justify-between text-xs text-gray-600 mb-2">
                            <span>{car.mileage}</span>
                            <span>{car.transmission}</span>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-gray-200 dark:border-[#473d1e]">
                            <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">
                              <span>👁 {car.views}</span>
                              <span className="flex items-center gap-0.5">
                                <MessageCircle size={12} />
                                {car.comments}
                              </span>
                            </div>
                            <div className="flex items-center gap-0.5 text-xs">
                              <Star size={12} className="fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{car.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </div>

        <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-4">
          <h2 className="font-bold mb-4">Customer Reviews</h2>
          <div className="space-y-4">
            <div className="border-b pb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm font-medium dark:text-[#efe9d8]">Kunle_VI</span>
                <span className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">1 week ago</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-[#c2ae70]">Bought 2018 Accord from {dealer.name} last week. Excellent experience! Very transparent about the car's condition.</p>
              <button className="text-xs text-gray-600 mt-2">👍 23 people found this helpful</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Profile View
  const ProfileView = () => (
    <div className="pb-20">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white p-6 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-2xl font-bold dark:text-[#efe9d8]">
            {currentUser.avatar}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold dark:text-[#efe9d8]">{currentUser.name}</h2>
              {currentUser.verified && <CheckCircle size={18} className="text-green-300" />}
            </div>
            {currentUser.role === 'dealer' && currentUser.businessName && (
              <p className="text-blue-100 text-sm flex items-center gap-1">
                <Store size={14} /> {currentUser.businessName}
              </p>
            )}
            <div className="flex items-center gap-2 mt-1">
              <p className="text-blue-200 text-sm">{currentUser.username}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                currentUser.role === 'dealer' ? 'bg-yellow-400 text-yellow-900' :
                currentUser.role === 'seller' ? 'bg-green-400 text-green-900' :
                'bg-blue-400 text-blue-900'
              }`}>
                {currentUser.role === 'dealer' ? 'Dealer' : currentUser.role === 'seller' ? 'Seller' : 'Buyer'}
              </span>
            </div>
            <p className="text-blue-200 text-sm flex items-center gap-1 mt-1">
              <MapPin size={14} /> {currentUser.location}
            </p>
          </div>
        </div>
        <p className="text-blue-100 text-sm">{currentUser.bio || 'No bio yet.'}</p>
        <p className="text-blue-300 text-xs mt-2 flex items-center gap-1">
          <Calendar size={12} /> Member since {currentUser.memberSince}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-3 p-4 -mt-6">
        <div className="bg-white dark:bg-[#0b0b0b] rounded-xl p-3 shadow-sm text-center">
          <p className="text-lg font-bold text-blue-600">{savedCars.length}</p>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Saved</p>
        </div>
        <div className="bg-white dark:bg-[#0b0b0b] rounded-xl p-3 shadow-sm text-center">
          <p className="text-lg font-bold text-blue-600">{currentUser.stats.messagesCount}</p>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Messages</p>
        </div>
        <div className="bg-white dark:bg-[#0b0b0b] rounded-xl p-3 shadow-sm text-center">
          <p className="text-lg font-bold text-blue-600">{vinRequests.length}</p>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">VIN Reqs</p>
        </div>
        <div className="bg-white dark:bg-[#0b0b0b] rounded-xl p-3 shadow-sm text-center">
          <p className="text-lg font-bold text-blue-600">{currentUser.stats.viewedCars}</p>
          <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Viewed</p>
        </div>
      </div>

      {/* Dealer Business Info Card */}
      {currentUser.role === 'dealer' && currentUser.businessName && (
        <div className="px-4 mb-4">
          <div className="bg-white dark:bg-[#0b0b0b] rounded-xl p-4 shadow-sm border border-yellow-100">
            <div className="flex items-center gap-2 mb-3">
              <Store size={18} className="text-yellow-600" />
              <h3 className="font-semibold text-gray-800 dark:text-[#efe9d8]">Business Info</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Business Name</span>
                <span className="font-medium text-gray-800 dark:text-[#efe9d8]">{currentUser.businessName}</span>
              </div>
              {currentUser.cacRegNumber && (
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">CAC Number</span>
                  <span className="font-medium text-gray-800 dark:text-[#efe9d8]">{currentUser.cacRegNumber}</span>
                </div>
              )}
              {currentUser.businessAddress && (
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Address</span>
                  <span className="font-medium text-gray-800 text-right max-w-[60%]">{currentUser.businessAddress}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Profile Options */}
      <div className="px-4 space-y-2">
        <h3 className="font-semibold text-gray-800 dark:text-[#efe9d8] mb-3">Account</h3>

        <button className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm">
          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
            <User size={20} className="text-blue-600" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium dark:text-[#efe9d8]">Edit Profile</p>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Update your personal information</p>
          </div>
          <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
        </button>

        {currentUser.role !== 'buyer' && (
          <button onClick={() => setShowMyListings(true)} className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm">
            <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center">
              <Car size={20} className="text-emerald-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium dark:text-[#efe9d8]">My Listings</p>
              <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{userListings.filter(c => c.sellerId === currentUser.id).length} car listings</p>
            </div>
            <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
          </button>
        )}

        {swapListings.filter(s => s.userId === currentUser.id).length > 0 && (
          <button onClick={() => setShowMySwaps(true)} className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm">
            <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center">
              <ArrowLeftRight size={20} className="text-purple-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium dark:text-[#efe9d8]">My Swaps</p>
              <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{swapListings.filter(s => s.userId === currentUser.id).length} swap listings</p>
            </div>
            <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
          </button>
        )}

        <button className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm">
          <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
            <Heart size={20} className="text-green-600" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium dark:text-[#efe9d8]">Saved Cars</p>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">{savedCars.length} cars saved</p>
          </div>
          <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
        </button>

        <button
          onClick={() => setCurrentTab('messages')}
          className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm"
        >
          <div className="w-10 h-10 bg-purple-50 rounded-full flex items-center justify-center relative">
            <MessageCircle size={20} className="text-purple-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium dark:text-[#efe9d8]">My Messages</p>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70]">{conversations.length} conversation{conversations.length !== 1 ? 's' : ''}{unreadCount > 0 ? ` · ${unreadCount} unread` : ''}</p>
          </div>
          <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
        </button>

        <button className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm">
          <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
            <Bell size={20} className="text-orange-600" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium dark:text-[#efe9d8]">Notifications</p>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Manage your alerts</p>
          </div>
          <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
        </button>

        <button onClick={logout} className="w-full flex items-center gap-3 p-3 bg-white dark:bg-[#0b0b0b] rounded-xl shadow-sm">
          <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
            <LogOut size={20} className="text-red-600" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-red-600">Sign Out</p>
            <p className="text-xs text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Log out of your account</p>
          </div>
          <ChevronRight size={18} className="text-gray-400 dark:text-[#efe9d8]0" />
        </button>
      </div>
    </div>
  );

  // Bottom Navigation
  // ── Messages View ─────────────────────────────────────────────────────────
  const MessagesView = () => {
    const getOtherParticipant = (conv) => {
      const idx = conv.participantNames.indexOf(currentUser?.name);
      const otherIdx = idx === 0 ? 1 : 0;
      return { name: conv.participantNames[otherIdx], avatar: conv.participantAvatars[otherIdx] };
    };

    const formatMsgTime = (ts) => {
      const d = new Date(ts);
      const now = new Date();
      const isToday = d.toDateString() === now.toDateString();
      if (isToday) return d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });
      return d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short' });
    };

    // ── Inbox list ──
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-lg p-5">
          <h1 className="text-xl font-bold mb-0.5">Messages</h1>
          <p className="text-blue-200 text-sm">Your conversations with sellers and dealers</p>
        </div>

        {conversations.length === 0 ? (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow p-10 text-center">
            <MessageCircle size={40} className="mx-auto text-gray-300 mb-3" />
            <p className="font-semibold text-gray-700 dark:text-[#efe9d8]">No messages yet</p>
            <p className="text-sm text-gray-400 dark:text-[#c2ae70] mt-1">Start a conversation from any car or swap listing.</p>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#0b0b0b] rounded-lg shadow divide-y dark:divide-[#262222]">
            {conversations.map(conv => {
              const other = getOtherParticipant(conv);
              const lastMsg = conv.messages[conv.messages.length - 1];
              const convUnread = conv.messages.filter(m => m.from !== currentUser?.name && !m.read).length;
              return (
                <button
                  key={conv.id}
                  onClick={() => openThread(conv.id)}
                  className="w-full text-left flex items-start gap-3 p-4 hover:bg-gray-50 dark:hover:bg-[#151515] transition-colors"
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    <div className="w-11 h-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                      {other.avatar}
                    </div>
                    {convUnread > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-[#0b0b0b]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2 mb-0.5">
                      <p className={`text-sm truncate ${convUnread > 0 ? 'font-bold dark:text-[#efe9d8]' : 'font-medium dark:text-[#efe9d8]'}`}>{other.name}</p>
                      {lastMsg && <span className="text-[10px] text-gray-400 shrink-0">{formatMsgTime(lastMsg.ts)}</span>}
                    </div>
                    {conv.context?.label && (
                      <p className="text-[11px] text-blue-500 dark:text-blue-400 truncate mb-0.5">{conv.context.label}</p>
                    )}
                    {lastMsg && (
                      <p className={`text-xs truncate ${convUnread > 0 ? 'text-gray-800 dark:text-[#c2ae70] font-medium' : 'text-gray-400'}`}>
                        {lastMsg.from === currentUser?.name ? 'You: ' : ''}{lastMsg.text}
                      </p>
                    )}
                  </div>
                  {convUnread > 0 && (
                    <span className="shrink-0 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{convUnread}</span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };
  // ─────────────────────────────────────────────────────────────────────────────

  const BottomNav = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#0b0b0b] border-t border-gray-200 dark:border-[#473d1e] px-4 py-2 flex justify-around items-center z-50">
      <button
        onClick={() => setCurrentTab('marketplace')}
        className={`flex flex-col items-center gap-1 ${currentTab === 'marketplace' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-[#c2ae70]'}`}
      >
        <Car size={24} />
        <span className="text-xs">Cars</span>
      </button>
      <button
        onClick={() => setCurrentTab('community')}
        className={`flex flex-col items-center gap-1 ${currentTab === 'community' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-[#c2ae70]'}`}
      >
        <Users size={24} />
        <span className="text-xs">Community</span>
      </button>
      <button
        onClick={() => setCurrentTab('dealers')}
        className={`flex flex-col items-center gap-1 ${currentTab === 'dealers' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-[#c2ae70]'}`}
      >
        <Store size={24} />
        <span className="text-xs">Dealers</span>
      </button>
      <button
        onClick={() => { if (!currentUser) { setShowAuthPrompt(true); return; } if (currentTab === 'messages' && activeConvId) { closeThread(); } else { setCurrentTab('messages'); } }}
        className={`flex flex-col items-center gap-1 relative ${currentTab === 'messages' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-[#c2ae70]'}`}
      >
        <MessageCircle size={24} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 right-3 min-w-[16px] h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1 leading-none">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
        <span className="text-xs">Messages</span>
      </button>
      <button
        onClick={() => setCurrentTab('profile')}
        className={`flex flex-col items-center gap-1 ${currentTab === 'profile' ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-[#c2ae70]'}`}
      >
        <User size={24} />
        <span className="text-xs">Me</span>
      </button>
    </div>
  );

  // Install PWA Prompt
  const InstallPrompt = () => (
    showInstallPrompt && (
      <div className="bg-blue-600 text-white p-4 rounded-lg mb-4 flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-bold mb-1 flex items-center gap-2">
            <Home size={20} />
            Install CarConnect
          </h3>
          <p className="text-sm text-blue-100 mb-3">
            Add to your home screen for faster access and notifications when your dream car is listed!
          </p>
          <button className="bg-white text-blue-600 px-4 py-2 rounded-lg text-sm font-medium dark:text-[#efe9d8]">
            Install Now
          </button>
        </div>
        <button
          onClick={() => setShowInstallPrompt(false)}
          className="text-blue-100 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>
    )
  );

  // Main Render
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-[#0b0b0b] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Car className="text-white" size={22} />
          </div>
          <p className="text-sm text-gray-500 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0b0b0b] dark:text-[#efe9d8] pb-20">
      {/* Header */}
      <div className="bg-white dark:bg-[#0b0b0b] border-b border-gray-200 dark:border-[#473d1e] p-4 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Car className="text-white" size={20} />
            </div>
            <div>
              <h1 className="font-bold text-lg dark:text-[#efe9d8]">CarConnect</h1>
              <p className="text-xs text-gray-600 dark:text-[#c2ae70] dark:text-[#efe9d8]0">Nigeria</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-blue-600" />
            {/* Dark-mode toggle — always visible, no login required */}
            <button
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 flex items-center justify-center rounded-full transition-colors hover:bg-gray-100 dark:hover:bg-[#262222]"
            >
              {theme === 'dark'
                ? <Sun size={18} className="text-yellow-400" />
                : <Moon size={18} className="text-gray-500" />
              }
            </button>
            {currentUser ? (
              <Heart
                size={20}
                className={savedCars.length > 0 ? 'text-red-500' : 'text-gray-400 dark:text-[#efe9d8]0'}
              />
            ) : (
              <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors">
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl lg:max-w-6xl mx-auto p-4">
        {currentTab === 'marketplace' && !selectedCar && !selectedSwapId && <InstallPrompt />}

        {currentTab === 'marketplace' && !selectedCar && !selectedSwapId && marketplaceToggleJSX}

        {currentTab === 'marketplace' && !selectedCar && !selectedSwapId && marketplaceMode === 'buy' && (
          <div className="flex gap-6">
            {desktopSidebarJSX}
            <div className="flex-1 min-w-0">
              {marketplaceViewJSX}
            </div>
          </div>
        )}

        {currentTab === 'marketplace' && !selectedCar && !selectedSwapId && marketplaceMode === 'swap' && (
          <div className="max-w-2xl mx-auto">
            {swapViewJSX}
          </div>
        )}

        {currentTab === 'marketplace' && !selectedCar && selectedSwapId && (() => {
          const swap = allSwaps.find(s => s.id === selectedSwapId);
          return swap ? <SwapDetailView swap={swap} /> : null;
        })()}

        {currentTab === 'marketplace' && selectedCar && <CarDetailView car={selectedCar} />}
        {/* Messages tab */}
        {currentTab === 'messages' && (
          <div className="lg:max-w-3xl lg:mx-auto">
            <MessagesView />
          </div>
        )}

        {/* Community, Dealers & Profile — single-column on desktop, capped at a comfortable reading width */}
        {(currentTab === 'community' || currentTab === 'dealers' || currentTab === 'profile') && (
          <div className="lg:max-w-3xl lg:mx-auto">
            {currentTab === 'community' && !selectedTopic && !selectedSection && communityViewJSX}
            {currentTab === 'community' && !selectedTopic && selectedSection && <SectionView sectionName={selectedSection} />}
            {currentTab === 'community' && selectedTopic && <ForumTopicView topic={selectedTopic} forumTopics={forumTopics} setForumTopics={setForumTopics} likedTopics={likedTopics} handleToggleTopicLike={handleToggleTopicLike} currentUser={currentUser} setSelectedTopic={setSelectedTopic} requireAuth={requireAuth} scrollToReplyId={scrollToReplyId} onScrollComplete={() => setScrollToReplyId(null)} onTagClick={(tag) => { if (sectionSearchRef.current) sectionSearchRef.current.value = tag; setSectionSearch(tag); setSelectedTopic(null); }} handleOpenReport={handleOpenReport} getReportCount={getReportCount} />}
            {currentTab === 'dealers' && !selectedDealer && !selectedCar && <DealersView />}
            {currentTab === 'dealers' && selectedDealer && !selectedCar && <DealerDetailView dealer={selectedDealer} />}
            {currentTab === 'dealers' && selectedCar && <CarDetailView car={selectedCar} />}
            {currentTab === 'profile' && currentUser && <ProfileView />}
            {currentTab === 'profile' && !currentUser && (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <User size={36} className="text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Join CarConnect</h2>
                <p className="text-sm text-gray-500 mb-6 max-w-xs">Sign in to save cars, message dealers, join the community, and more.</p>
                <div className="flex gap-3">
                  <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                    Sign In
                  </button>
                  <button onClick={() => navigate('/signup')} className="border-2 border-blue-600 text-blue-600 px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
                    Sign Up
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Message Thread Overlay — inline JSX so it always sees fresh App state. */}
      {activeConvId && currentTab === 'messages' && (() => {
        const tConv = conversations.find(c => c.id === activeConvId);
        if (!tConv) return null;
        const tIdx = tConv.participantNames.indexOf(currentUser?.name);
        const tOtherIdx = tIdx === 0 ? 1 : 0;
        const tOther = { name: tConv.participantNames[tOtherIdx], avatar: tConv.participantAvatars[tOtherIdx] };

        // Modern relative time display
        const fmtTime = (ts) => {
          const d = new Date(ts);
          const now = new Date();
          const diffMs = now - d;
          const diffSec = Math.floor(diffMs / 1000);
          const diffMin = Math.floor(diffSec / 60);
          const diffHr = Math.floor(diffMin / 60);
          const diffDays = Math.floor(diffHr / 24);
          if (diffSec < 60) return 'just now';
          if (diffMin < 60) return `${diffMin}m ago`;
          if (diffHr < 24) return d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' });
          if (diffDays === 1) return `Yesterday ${d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}`;
          if (diffDays < 7) return `${d.toLocaleDateString('en-NG', { weekday: 'short' })} ${d.toLocaleTimeString('en-NG', { hour: '2-digit', minute: '2-digit' })}`;
          return d.toLocaleDateString('en-NG', { day: 'numeric', month: 'short', ...(diffDays > 365 ? { year: 'numeric' } : {}) });
        };

        // Shared send logic
        const doSend = () => {
          const draft = threadInputRef.current?.value || '';
          if (draft.trim()) {
            sendMessage(tConv.id, draft, replyingTo);
            if (threadInputRef.current) {
              threadInputRef.current.value = '';
              setThreadInputEmpty(true);
            }
            // Clear the saved draft for this conversation
            setThreadDrafts(prev => ({ ...prev, [tConv.id]: '' }));
            setReplyingTo(null);
            setTappedMsgId(null);
          }
        };

        return (
          <div className="fixed inset-x-0 top-[57px] bottom-[64px] z-[49] flex flex-col bg-gray-50 dark:bg-[#0b0b0b]">
            {/* Thread header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-[#0b0b0b] border-b dark:border-[#262222] shrink-0">
              <button onClick={() => closeThread()} className="text-blue-600 flex items-center gap-1 text-sm font-medium shrink-0">
                <ChevronLeft size={18} /> Back
              </button>
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
                {tOther.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate dark:text-[#efe9d8]">{tOther.name}</p>
                {tConv.context?.label && <p className="text-[11px] text-gray-400 dark:text-[#c2ae70] truncate">{tConv.context.label}</p>}
              </div>
            </div>

            {/* Context chip */}
            {tConv.context?.label && (
              <div className="mx-4 mt-3 shrink-0 flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-lg px-3 py-2">
                <Car size={13} className="text-blue-500 shrink-0" />
                <span className="text-xs text-blue-700 dark:text-blue-300 truncate">{tConv.context.label}</span>
              </div>
            )}

            {/* Messages scroll area */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 min-h-0">
              {tConv.messages.length === 0 && (
                <div className="text-center py-10 text-gray-400 text-sm">
                  <MessageCircle size={36} className="mx-auto mb-2 text-gray-300" />
                  Say hello to {tOther.name}!
                </div>
              )}
              {tConv.messages.map((msg) => {
                const isMine = msg.from === currentUser?.name;
                const isRevealed = tappedMsgId === msg.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isMine ? 'justify-end' : 'justify-start'} group items-end gap-1`}
                  >
                    {/* Reply button — shown to the left for others' messages */}
                    {!isMine && (
                      <button
                        onClick={e => { e.stopPropagation(); setReplyingTo({ id: msg.id, from: msg.from, text: msg.text }); }}
                        className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-gray-300 dark:text-gray-600 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 active:text-blue-600 active:bg-blue-50 active:scale-110 transition-all"
                        title="Reply"
                      >
                        <CornerUpLeft size={15} />
                      </button>
                    )}

                    <div className={`max-w-[78%] ${isMine ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
                      {/* Quote block — only shown if this message is a reply */}
                      {msg.replyTo && (
                        <div className={`w-full px-2 py-1.5 rounded-lg border-l-2 border-blue-400 mb-0.5 ${isMine ? 'bg-blue-500/20' : 'bg-gray-100 dark:bg-[#262222]'}`}>
                          <span className="text-[11px] font-semibold text-blue-500 dark:text-blue-400 block leading-tight">{msg.replyTo.from}</span>
                          <span className="text-[11px] text-gray-500 dark:text-gray-400 block leading-tight line-clamp-2">{msg.replyTo.text.length > 80 ? msg.replyTo.text.substring(0, 80) + '…' : msg.replyTo.text}</span>
                        </div>
                      )}

                      {/* Message bubble */}
                      <div className={`px-3 py-2 rounded-2xl text-sm leading-snug ${isMine ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-[#262222] text-gray-800 dark:text-[#efe9d8] rounded-bl-sm shadow-sm'}`}>
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-gray-400 px-1">{fmtTime(msg.ts)}</span>
                    </div>

                    {/* Reply button — shown to the right for my messages */}
                    {isMine && (
                      <button
                        onClick={e => { e.stopPropagation(); setReplyingTo({ id: msg.id, from: msg.from, text: msg.text }); }}
                        className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-gray-300 dark:text-gray-600 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 active:text-blue-600 active:bg-blue-50 active:scale-110 transition-all"
                        title="Reply"
                      >
                        <CornerUpLeft size={15} />
                      </button>
                    )}
                  </div>
                );
              })}
              <div ref={threadBottomRef} />
            </div>

            {/* Reply preview bar — shown above input when replying to a message */}
            {replyingTo && (
              <div className="px-4 pt-2.5 pb-1.5 border-t dark:border-[#262222] bg-white dark:bg-[#0b0b0b] shrink-0 flex items-start gap-2">
                <div className="flex-1 border-l-2 border-blue-400 pl-2 min-w-0">
                  <p className="text-[11px] font-semibold text-blue-500 leading-tight">{replyingTo.from}</p>
                  <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate leading-tight mt-0.5">{replyingTo.text.length > 80 ? replyingTo.text.substring(0, 80) + '…' : replyingTo.text}</p>
                </div>
                <button onClick={() => setReplyingTo(null)} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 shrink-0 mt-0.5 p-0.5 rounded hover:bg-gray-100 dark:hover:bg-[#262222] transition-colors">
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Input bar */}
            <div className={`px-4 py-3 bg-white dark:bg-[#0b0b0b] shrink-0 flex items-end gap-2 ${replyingTo ? '' : 'border-t dark:border-[#262222]'}`}>
              <textarea
                ref={threadInputRef}
                defaultValue=""
                onChange={e => setThreadInputEmpty(e.target.value.trim() === '')}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); doSend(); } }}
                placeholder="Type a message…"
                rows={1}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="sentences"
                spellCheck={false}
                className="flex-1 border border-gray-300 dark:border-[#473d1e] rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white dark:bg-[#151515] dark:text-[#efe9d8]"
              />
              <button
                onClick={doSend}
                disabled={threadInputEmpty}
                className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shrink-0"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        );
      })()}

      {/* Bottom Navigation */}
      <BottomNav />

      {/* List a Car FAB — visible for sellers and dealers */}
      {currentUser && currentUser.role !== 'buyer' && currentTab === 'marketplace' && !selectedCar && marketplaceMode === 'buy' && (
        <button
          onClick={() => setShowListingForm(true)}
          className="fixed bottom-24 right-4 w-14 h-14 bg-green-600 text-white rounded-full shadow-lg flex items-center justify-center z-40 hover:bg-green-700 transition-colors"
        >
          <Plus size={24} />
        </button>
      )}

      {/* List a Swap FAB — visible for authenticated users in swap mode, not when viewing a swap detail */}
      {currentUser && currentTab === 'marketplace' && !selectedCar && !selectedSwapId && marketplaceMode === 'swap' && (
        <button
          onClick={() => setShowSwapForm(true)}
          className="fixed bottom-24 right-4 h-14 px-5 bg-purple-600 text-white rounded-full shadow-lg flex items-center justify-center gap-2 z-40 hover:bg-purple-700 transition-colors"
        >
          <ArrowLeftRight size={20} />
          <span className="text-sm font-medium dark:text-[#efe9d8]">List Swap</span>
        </button>
      )}

      {/* Share Menu — global, always mounted so it works on any tab */}
      {shareMenu && <ShareMenu text={shareMenu.text} url={shareMenu.url} onClose={() => setShareMenu(null)} />}

      {/* Report Modal — global, works on any post or reply */}
      {reportModal && (
        <ReportModal
          target={reportModal}
          onClose={() => setReportModal(null)}
          onSubmit={handleSubmitReport}
        />
      )}

      {/* Listing Form Modal */}
      {showListingForm && <ListingFormModal />}

      {/* My Listings Panel */}
      {showMyListings && (
        <MyListingsPanel
          listings={userListings.filter(c => c.sellerId === currentUser?.id)}
          onClose={() => setShowMyListings(false)}
          onMarkSold={handleMarkAsSold}
          onRelist={handleRelistCar}
          onDelete={handleDeleteListing}
          onEdit={(car) => { setEditingListing(car); setShowMyListings(false); }}
          formatPrice={formatPrice}
        />
      )}

      {/* Edit Listing Modal */}
      {editingListing && (
        <EditListingModal
          car={editingListing}
          onClose={() => setEditingListing(null)}
          onSave={handleEditListing}
        />
      )}

      {/* Swap Form Modal */}
      {showSwapForm && <SwapFormModal />}

      {/* My Swaps Panel */}
      {showMySwaps && (
        <MySwapsPanel
          swaps={swapListings.filter(s => s.userId === currentUser?.id)}
          onClose={() => setShowMySwaps(false)}
          onMarkSwapped={handleMarkAsSwapped}
          onRelist={handleRelistSwap}
          onDelete={handleDeleteSwap}
          onEdit={(swap) => { setEditingSwap(swap); setShowMySwaps(false); }}
          formatPrice={formatPrice}
        />
      )}

      {/* Edit Swap Modal */}
      {editingSwap && (
        <EditSwapModal
          swap={editingSwap}
          onClose={() => setEditingSwap(null)}
          onSave={handleEditSwap}
        />
      )}


      {/* Auth Prompt Modal — shown when guest tries a gated action */}
      {showAuthPrompt && (
        <div className="fixed inset-0 bg-black/50 z-[70] flex items-end sm:items-center justify-center" onClick={() => setShowAuthPrompt(false)}>
          <div className="bg-white dark:bg-[#0b0b0b] w-full sm:max-w-sm sm:rounded-2xl rounded-t-2xl p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-center mb-4">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                <Shield size={28} className="text-blue-600" />
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-900 text-center mb-1">Sign in Required</h3>
            <p className="text-sm text-gray-500 text-center mb-6">
              Create a free account or sign in to save cars, comment, message dealers, and more.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => { setShowAuthPrompt(false); navigate('/login'); }}
                className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => { setShowAuthPrompt(false); navigate('/signup'); }}
                className="w-full border-2 border-blue-600 text-blue-600 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors"
              >
                Create Account
              </button>
              <button
                onClick={() => setShowAuthPrompt(false)}
                className="w-full text-gray-500 py-2 text-sm hover:text-gray-700"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
