const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

/**
 * Rich hardcoded dataset of 15 real-world destinations (India + International).
 * Each destination supports multi-tag matching across climate, terrain, budgetLevel, and vibe,
 * plus separated activity pools (person1Style & person2Style) for balanced itinerary blending.
 */
const DESTINATIONS = [
  {
    id: "rishikesh",
    name: "Rishikesh",
    country: "India",
    tagline: "Himalayan river rapids meet serene yoga ashrams and twilight Ganga Aarti.",
    imageUrl: "https://images.unsplash.com/photo-1588083949404-c4f1ed1323b3?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 30.0869, lng: 78.2676 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["pleasant", "cold"],
      terrain: ["mountains", "forest"],
      budgetLevel: "low",
      vibe: ["adventure", "relaxation", "culture"],
    },
    estimatedCostPerPerson: 18000,
    foodSpots: [
      { name: "Chotiwala Iconic Thali House", type: "veg-vegan", mustTry: "Sattvic Garhwali vegetarian thali & lassi", neighborhood: "Swargashram" },
      { name: "Laxman Jhula Chaat & Jalebi Corner", type: "street-food", mustTry: "Crispy aloo tikki, hot jalebis & masala chai", neighborhood: "Laxman Jhula" },
      { name: "Ganga Beach Cafe", type: "local-cuisine", mustTry: "Wood-fired flatbreads, mountain trout & ginger lemon tea", neighborhood: "Tapovan" },
      { name: "Jal & Jalebi at Taj Rishikesh", type: "fine-dining", mustTry: "Elevated Himalayan tasting plates overlooking the Ganga", neighborhood: "Singthali" },
    ],
    activities: {
      person1Style: [
        {
          title: "White-Water Rafting on the Ganga",
          description: "Tackle Grade III-IV rapids from Shivpuri down to Laxman Jhula.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Kunjapuri Temple Sunrise Ridge Trek",
          description: "Early ascent to panoramic Garhwal Himalayan snow peaks at dawn.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Bungee Jumping & Giant Swing at Mohan Chatti",
          description: "Adrenaline-pumping canyon jump surrounded by forested hills.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Neer Garh Waterfall Forest Trail",
          description: "Hike past terraced streams to tiered jungle waterfalls and natural pools.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Riverside Bonfire & Stargazing Camp",
          description: "Unwind along the pebble beaches of Shivpuri under clear mountain skies.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Mountain Biking Along Rajaji Foothills",
          description: "Guided dirt-track ride winding through sal forests and river bends.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Cliff Jumping & Body Surfing Session",
          description: "Mid-river rock leap into emerald Himalayan meltwater currents.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Night Walk Across Ram Jhula & Bazaar",
          description: "Cross the illuminated suspension bridge and explore local spice stalls.",
          vibe: "culture",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Riverside Sunrise Hatha Yoga Session",
          description: "Guided breathwork and gentle flow overlooking the misty riverbanks.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Beatles Ashram Heritage & Mural Walk",
          description: "Stroll through peaceful forested domes filled with vibrant street art.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Ayurvedic Shirodhara Spa Therapy",
          description: "Warm herbal oil massage and restorative wellness ritual.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Artisan Cafe Hopping in Tapovan",
          description: "Slow lunch with organic bowls, herbal teas, and cliffside river views.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Triveni Ghat Ganga Aarti Ceremony",
          description: "Floating oil lamps, temple bells, and evening chants along the ghats.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Sound Healing & Tibetan Singing Bowl Class",
          description: "Deep relaxation meditation in a quiet hillside studio.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Secret Beach Hammock & Book Hour",
          description: "Quiet white-sand cove away from town noise for pure unwinding.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Sattvic Candlelight Courtyard Dinner",
          description: "Wholesome Himalayan regional thali under warm lantern light.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "goa",
    name: "Goa",
    country: "India",
    tagline: "Golden palm-fringed shores, Portuguese heritage quarters, and vibrant coastal nights.",
    imageUrl: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 15.2993, lng: 74.124 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#06b6d4",
    tags: {
      climate: ["tropical", "pleasant"],
      terrain: ["beaches", "forest", "city"],
      budgetLevel: "medium",
      vibe: ["nightlife", "relaxation", "culture", "adventure"],
    },
    estimatedCostPerPerson: 24000,
    foodSpots: [
      { name: "Mapusa Friday Market Ross Omelette & Poi", type: "street-food", mustTry: "Spiced Goan chorizo & masala poi street bites", neighborhood: "Mapusa" },
      { name: "Bean Me Up Vegan Garden", type: "veg-vegan", mustTry: "Organic plant-based bowls, kombucha & jackfruit curry", neighborhood: "Vagator" },
      { name: "Vinayak Family Restaurant", type: "local-cuisine", mustTry: "Authentic Goan fish curry rice & butter-garlic clams", neighborhood: "Assagao" },
      { name: "Thalassa Cliffside Dining", type: "fine-dining", mustTry: "Sunset Mediterranean-Goan seafood & craft cocktails", neighborhood: "Siolim" },
    ],
    activities: {
      person1Style: [
        {
          title: "Jet Skiing & Parasailing at Baga-Calangute",
          description: "High-speed coastal rides with sweeping views of the Arabian Sea.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Dudhsagar Falls & Spice Plantation Jeep Trail",
          description: "Off-road excursion through Western Ghats jungle to towering cascades.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Scuba Diving & Snorkeling at Grande Island",
          description: "Explore coral reefs, shipwrecks, and tropical marine life.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Kayaking Through Chapora Backwater Mangroves",
          description: "Paddle silent tidal channels bordered by tropical birdlife.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Chapora Fort Sunset Scramble & Cliff Views",
          description: "Climb laterite ramparts overlooking Vagator Beach and fishing boats.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "E-Bike Heritage Trail in Divar Island",
          description: "Cycle across ferry-linked river villages and paddy embankments.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Stand-Up Paddleboarding at Ashwem",
          description: "Ride gentle morning swells along wide northern sands.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Anjuna & Vagator Cliffside Club Hopping",
          description: "Open-air DJ sets and seaside cocktail lounges past midnight.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Fontainhas Latin Quarter Heritage Walk",
          description: "Wander pastel Portuguese villas, bakeries, and quiet tiled lanes.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Slow Morning Lounging at Palolem Crescent",
          description: "Calm turquoise waters, beach cabanas, and fresh coconut water.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Goan Seafood & Feni Tasting Lunch",
          description: "Traditional coastal thali with kingfish curry and cashew feni.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Spa & Hammock Afternoon at Agonda Beach",
          description: "Quiet southern coastline far from crowds for deep coastal rest.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Sunset Beach Shack Cocktails & Live Acoustic Music",
          description: "Toes-in-the-sand dining as the sky turns amber over the sea.",
          vibe: "nightlife",
          bestTime: "evening",
        },
        {
          title: "Old Goa Baroque Cathedrals Visit",
          description: "Explore Basilica of Bom Jesus and Se Cathedral's grand architecture.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Boutique Shopping in Assagao",
          description: "Browse concept design stores, linen studios, and garden cafes.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Arpora Saturday Night Market & Food Stalls",
          description: "Browse indie crafts, live bands, and global street food under fairy lights.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "manali",
    name: "Manali",
    country: "India",
    tagline: "Snow-dusted cedar valleys, alpine passes, and cozy riverside cafes.",
    imageUrl: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 32.2432, lng: 77.1892 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["cold", "pleasant"],
      terrain: ["mountains", "forest"],
      budgetLevel: "medium",
      vibe: ["adventure", "relaxation", "culture"],
    },
    estimatedCostPerPerson: 22000,
    foodSpots: [
      { name: "Mall Road Steaming Momos & Thukpa Carts", type: "street-food", mustTry: "Hot Himalayan dumplings & spicy ginger broth", neighborhood: "Mall Road" },
      { name: "The Lazy Dog Vegan & Organic Bowls", type: "veg-vegan", mustTry: "Fresh millet bowls, herbal infusions & river deck seating", neighborhood: "Old Manali" },
      { name: "Johnson's Cafe & Himachali Trout Kitchen", type: "local-cuisine", mustTry: "Pan-seared river trout & traditional Himachali siddu", neighborhood: "Circuit House Road" },
      { name: "1947 Riverside Italian & Grill", type: "fine-dining", mustTry: "Candlelit stone-hearth dining beside the Beas River", neighborhood: "Bahang" },
    ],
    activities: {
      person1Style: [
        {
          title: "Solang Valley Paragliding & Ziplining",
          description: "Soar above snowy alpine meadows and pine ridges.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Atal Tunnel & Sissu Glacier Drive",
          description: "Cross into Lahaul's dramatic high-altitude valley and frozen waterfalls.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Jogini Waterfall Forest Hike",
          description: "Climb through deodar woods above Vashisht to cascading mountain waters.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "River Crossing & Rock Rappelling in Beas Valley",
          description: "Guided alpine rope adventure beside roaring glacier streams.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Lama Dugh Ridge Sunset Trek",
          description: "Ascend steep cedar trails for sweeping golden-hour valley views.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Hampta Pass Snowline Excursion",
          description: "Day trek to high alpine meadows framed by sheer Pir Panjal walls.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "ATV Trail Ride in Snow Meadows",
          description: "Rugged mountain quad-bike loop through open alpine bowls.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Old Manali Live-Music Pub Evening",
          description: "Acoustic mountain jams, wood-fired pizza, and warm fireplaces.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Hadimba Devi Cedar Grove Morning Walk",
          description: "Stroll beneath ancient towering deodars around the pagoda temple.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Vashisht Natural Hot Sulphur Springs",
          description: "Soak in mineral-rich steaming stone pools with valley views.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Riverside Cafe Brunch in Old Manali",
          description: "Fresh Himalayan trout, hot chocolate, and acoustic cafe vibes.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Naggar Castle & Roerich Art Gallery",
          description: "Timber-and-stone heritage estate overlooking the entire Kullu valley.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Bonfire & Himachali Siddu Dinner",
          description: "Cozy evening savoring steamed mountain delicacies by glowing embers.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Tibetan Monastery & Mall Road Stroll",
          description: "Spin prayer wheels and browse handwoven Kullu shawls.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Apple Orchard Picnic in Sethan Valley",
          description: "Quiet afternoon surrounded by fruit trees and crisp alpine air.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Mountain View Terrace Tea & Stargazing",
          description: "Wrap up in wool blankets with Kashmiri kahwa under crisp stars.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "gokarna",
    name: "Gokarna",
    country: "India",
    tagline: "Untamed cliffside beach treks, sacred temple lanes, and bohemian coves.",
    imageUrl: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 14.5479, lng: 74.3188 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#06b6d4",
    tags: {
      climate: ["tropical", "pleasant"],
      terrain: ["beaches", "forest"],
      budgetLevel: "low",
      vibe: ["relaxation", "adventure", "culture"],
    },
    estimatedCostPerPerson: 15000,
    foodSpots: [
      { name: "Car Street Banana Buns & Filter Coffee", type: "street-food", mustTry: "Warm coastal buns, bajji & brass-tumbler coffee", neighborhood: "Gokarna Town" },
      { name: "Mantra Cafe Organic Shack", type: "veg-vegan", mustTry: "Plant-based smoothie bowls, tofu curries & fresh coconut", neighborhood: "Kudle Beach" },
      { name: "Prema Restaurant Coastal Kitchen", type: "local-cuisine", mustTry: "Uttara Kannada thalis, neer dosa & fresh catch", neighborhood: "Main Beach Road" },
      { name: "Namaste Cafe Cliffside Deck", type: "fine-dining", mustTry: "Sunset grilled seafood platters overlooking Om Beach", neighborhood: "Om Beach" },
    ],
    activities: {
      person1Style: [
        {
          title: "Five-Beach Coastal Cliff Trek",
          description: "Hike rocky headlands linking Belekan, Paradise, Half Moon, Om, and Kudle.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Yana Caves Limestone Rock Hike",
          description: "Trek deep into Western Ghats rainforest to dramatic black karst spires.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Kayaking & Snorkeling off Half Moon Beach",
          description: "Paddle around granite sea stacks to hidden turquoise coves.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Mirjan Fort & Honnavar Backwater Exploration",
          description: "Climb moss-covered fort walls and kayak coastal mangrove islands.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Paradise Beach Bioluminescence & Night Camp",
          description: "Lantern-lit coastal hike and stargazing on a vehicle-free cove.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Surf Lesson at Kudle Beach Swells",
          description: "Beginner-friendly morning wave riding with local surf instructors.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Vibhooti Falls Jungle Trail",
          description: "Refresh under forest cascades nestled inside Uttara Kannada hills.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Kudle Ridge Sunset Drum Circle",
          description: "Watch fire dancers and acoustic jam sessions above the surf.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Sunrise Yoga & Sea Breeze at Kudle Beach",
          description: "Stretch on quiet golden sands as fishing boats return at dawn.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Mahabaleshwar Temple & Koti Teertha Walk",
          description: "Explore ancient coastal Karnataka shrines and sacred temple tanks.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Namaste Cafe Cliffside Lunch at Om Beach",
          description: "Slow afternoon watching waves crash into the Om-shaped bay.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Hammock Siesta & Ayurvedic Head Massage",
          description: "Unplug under swaying coconut palms with ocean white noise.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Candlelit Seafood Dinner on the Sand",
          description: "Grilled pomfret, garlic naan, and calm waves under starry skies.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Gokarna Old Town Filter Coffee & Temple Street",
          description: "Taste authentic South Indian filter coffee and handmade banana chips.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Boat Ride Dolphin Spotting Cruise",
          description: "Gentle wooden boat glide along rocky headlands in search of dolphins.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Quiet Acoustic Cafe Evening at Sunset Point",
          description: "Sip fresh mango lassi while the horizon glows deep crimson.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "munnar",
    name: "Munnar",
    country: "India",
    tagline: "Emerald velvet tea slopes, misty cloud peaks, and spice-scented valleys.",
    imageUrl: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 10.0889, lng: 77.0595 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["pleasant", "cold"],
      terrain: ["mountains", "forest"],
      budgetLevel: "low",
      vibe: ["relaxation", "adventure", "culture"],
    },
    estimatedCostPerPerson: 17000,
    foodSpots: [
      { name: "Town Bazaar Banana Fritters & Sulaimani", type: "street-food", mustTry: "Crisp pazham pori & spiced black cardamom tea", neighborhood: "Munnar Market" },
      { name: "Saravana Bhavan Highland Veg", type: "veg-vegan", mustTry: "Ghee-free appam, vegetable stew & crispy dosas", neighborhood: "MG Road" },
      { name: "Rapsy Restaurant Local Flavors", type: "local-cuisine", mustTry: "Kerala parotta, Malabar curry & fresh estate spices", neighborhood: "Old Munnar" },
      { name: "Eastend Spice Plantation Dining", type: "fine-dining", mustTry: "Curated multi-course estate-to-table Kerala tasting", neighborhood: "Devikulam" },
    ],
    activities: {
      person1Style: [
        {
          title: "Kolukkumalai Sunrise Jeep Safari",
          description: "Pre-dawn 4x4 climb to the world's highest organic tea estate above the clouds.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Meesapulimala Shola Forest Trek",
          description: "Guided ridge hike through rolling cloud grasslands and misty peaks.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Eravikulam National Park Ridge Walk",
          description: "Spot endangered Nilgiri Tahr along dramatic high-altitude cliffs.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Ziplining & Cycling Through Lockhart Tea Trails",
          description: "Pedal winding estate roads flanked by mist and valley drops.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Lakkam Waterfalls & Night Forest Campfire",
          description: "Warm campfire under crisp Western Ghats mountain air.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Chokramudi Peak Cloud Hike",
          description: "Steep panoramic ascent overlooking Idukki reservoirs and tea valleys.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Kayaking at Kundala Lake Dam",
          description: "Paddle across calm eucalyptus-rimmed highland waters.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Night Wildlife & Mist Drive Around Chinnar",
          description: "Spot nocturnal forest life along quiet highland corridors.",
          vibe: "adventure",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Tata Tea Museum & Tasting Session",
          description: "Learn artisanal tea rolling and sample fragrant white and cardamom brews.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Misty Morning Balcony Tea at a Estate Bungalow",
          description: "Watch fog drift across sculpted green hills from a heritage veranda.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Kerala Ayurvedic Abhyanga Massage",
          description: "Restorative warm herbal oil therapy surrounded by cardamom groves.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Spice Garden Walk & Homemade Chocolate Tasting",
          description: "Discover black pepper, vanilla pods, and artisan mountain chocolates.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Traditional Kerala Sadhya & Kathakali Show",
          description: "Classical dance performance followed by a banana-leaf feast.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Mattupetty Lake Pedal Boat & Rose Garden",
          description: "Leisurely morning among blooming highland gardens and calm waters.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Pothamedu Viewpoint Sunset Chai",
          description: "Sip hot ginger tea overlooking layered tea ridges at golden hour.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Cozy Fireplace Dinner with Appam & Stew",
          description: "Relaxed highland evening with warm coconut-milk curries.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    tagline: "Volcanic sunrise treks, emerald rice terraces, and world-class beach clubs.",
    imageUrl: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: -8.4095, lng: 115.1889 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#f59e0b",
    tags: {
      climate: ["tropical", "pleasant"],
      terrain: ["beaches", "forest", "mountains", "both"],
      budgetLevel: "medium",
      vibe: ["relaxation", "adventure", "culture", "nightlife"],
    },
    estimatedCostPerPerson: 52000,
    foodSpots: [
      { name: "Gianyar Night Market Babi Guling & Satay", type: "street-food", mustTry: "Charcoal-grilled skewers, crispy tempeh & tropical fruit", neighborhood: "Gianyar" },
      { name: "Sayuri Healing Food", type: "veg-vegan", mustTry: "Raw vegan sushi, ceremonial cacao & smoothie bowls", neighborhood: "Ubud" },
      { name: "Warung Nia Balinese Kitchen", type: "local-cuisine", mustTry: "Nasi campur, sambal matah & aromatic Balinese curry", neighborhood: "Seminyak" },
      { name: "Locavore NXT Tasting Room", type: "fine-dining", mustTry: "Hyper-local Indonesian fine dining in the jungle", neighborhood: "Ubud" },
    ],
    activities: {
      person1Style: [
        {
          title: "Mount Batur Sunrise Volcano Trek",
          description: "Hike up volcanic lava ridges in time for sunrise over Lake Batur.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Nusa Penida Kelingking Cliff & Manta Snorkel",
          description: "Speedboat expedition to towering coastal cliffs and manta ray bays.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Ayung River White-Water Rafting in Ubud",
          description: "Navigate jungle gorges lined with carved stone reliefs and waterfalls.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Canggu Surf Session & Reef Ride",
          description: "Catch long rolling Indian Ocean waves with local surf coaches.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Uluwatu Cliff Kecak Fire Dance at Dusk",
          description: "Dramatic sunset performance perched high above crashing surf.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Sekumpul Waterfall Canyon Trek",
          description: "Descend lush bamboo stairs to Bali's tallest jungle cascades.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "ATV Jungle & Rice Terrace Mud Trail",
          description: "Ride through hidden river tunnels and emerald Ubud plantations.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Seminyak & Canggu Beachfront Nightlife",
          description: "Poolside DJs and tropical cocktails at iconic oceanfront lounges.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Tegallalang Rice Terrace Morning Stroll",
          description: "Golden early light filtering through palm-framed terraced paddies.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Tirta Empul Sacred Water Purification",
          description: "Traditional Balinese temple blessing amidst carved koi ponds.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Ubud Flower Bath & Balinese Spa Ritual",
          description: "Frangipani petals, volcanic stone massage, and jungle canyon views.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Seminyak Boutique & Smoothie Bowl Crawl",
          description: "Slow island afternoon browsing linen studios and artisan cafes.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Jimbaran Bay Candlelit Seafood Sunset",
          description: "Fresh grilled snapper right on the shoreline as lanterns flicker.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Balinese Cooking Class & Morning Market",
          description: "Shop for lemongrass and galangal before crafting authentic satay.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Infinity Pool & Cabana Afternoon in Uluwatu",
          description: "Lounging high above turquoise swells with chilled coconuts.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Ubud Acoustic Rooftop Dinner & Cocktails",
          description: "Warm tropical evening with live jazz and Nusantara tasting plates.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "interlaken",
    name: "Interlaken",
    country: "Switzerland",
    tagline: "Turquoise glacial lakes nestled beneath dramatic Bernese Oberland peaks.",
    imageUrl: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 46.6863, lng: 7.8632 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["cold", "pleasant"],
      terrain: ["mountains", "city"],
      budgetLevel: "high",
      vibe: ["adventure", "relaxation", "culture"],
    },
    estimatedCostPerPerson: 145000,
    foodSpots: [
      { name: "Höheweg Pretzel & Alpine Raclette Stalls", type: "street-food", mustTry: "Warm melted raclette baguettes & roasted chestnuts", neighborhood: "Central Interlaken" },
      { name: "Velo Vegan & Alpine Bowl Bar", type: "veg-vegan", mustTry: "Warm root-vegetable rostis, oat lattes & plant bowls", neighborhood: "Marktgasse" },
      { name: "Hüsi Bierhaus Swiss Chalet", type: "local-cuisine", mustTry: "Traditional Gruyère fondue, rösti & alpine pastries", neighborhood: "Unterseen" },
      { name: "La Terrasse at Victoria-Jungfrau", type: "fine-dining", mustTry: "Gourmet Swiss-French tasting menu facing the Jungfrau", neighborhood: "Höheweg" },
    ],
    activities: {
      person1Style: [
        {
          title: "Tandem Paragliding Over Lakes Thun & Brienz",
          description: "Launch from Beatenberg and glide between twin glacial lakes.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "First Cliff Walk & Flyer Zipline in Grindelwald",
          description: "Steel skywalk along sheer limestone walls facing the Eiger.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Canyoning in Saxeten Gorge",
          description: "Rappel waterfalls and slide down carved alpine granite chutes.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Lauterbrunnen Valley E-Bike Waterfall Loop",
          description: "Cycle past 72 cliffs and Staubbach Falls through emerald meadows.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Harder Kulm Funicular Sunset Overlook",
          description: "Watch alpenglow paint the Jungfrau massif from Two Lakes Bridge.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Jungfraujoch Top of Europe Glacier Excursion",
          description: "Cogwheel train ascent into permanent alpine ice and snowfields.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Turquoise Lake Brienz Sea Kayaking",
          description: "Paddle beneath Ringgenberg castle cliffs on mirror-still glacial water.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Evening Alpine Fondue & Craft Beer Tavern",
          description: "Hearty Swiss mountain tavern atmosphere after active days.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Scenic Paddle Steamer Cruise on Lake Thun",
          description: "Glide past lakeside castles, vineyards, and snowy horizons.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Swiss Chocolate Making Workshop",
          description: "Craft artisan pralines and truffles with local master chocolatiers.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Panoramic Thermal Spa & Infinity Pool",
          description: "Warm outdoor alpine pools overlooking snow-capped peaks.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Mürren Car-Free Village Balcony Stroll",
          description: "Sip Swiss hot chocolate along wooden chalet lanes above the clouds.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Candlelit Raclette & Swiss Wine Dinner",
          description: "Savor melted alpine cheese and regional whites in a cozy chalet.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Brienz Woodcarving & Lakeside Promenade",
          description: "Explore historic Brunngasse timber chalets and artisan studios.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Hohematte Park & Pastry Cafe Afternoon",
          description: "Watch paragliders land while enjoying fresh berry tarts.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Twilight Walk Along the Aare Canal",
          description: "Peaceful stroll as town lanterns reflect on glacial blue waters.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    tagline: "Table Mountain cliffs crashing into twin oceans, vineyards, and vibrant culture.",
    imageUrl: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: -33.9249, lng: 18.4241 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#f59e0b",
    tags: {
      climate: ["pleasant", "tropical"],
      terrain: ["both", "mountains", "beaches", "city"],
      budgetLevel: "high",
      vibe: ["adventure", "culture", "nightlife", "relaxation"],
    },
    estimatedCostPerPerson: 115000,
    foodSpots: [
      { name: "Eastern Food Bazaar Market", type: "street-food", mustTry: "Cape Gatsby wraps, bunny chow & spiced rotis", neighborhood: "CBD" },
      { name: "Plant Cafe & Vegan Kitchen", type: "veg-vegan", mustTry: "Plant-based Cape Malay bowls & cold-pressed juices", neighborhood: "Loop Street" },
      { name: "Biesmiellah Cape Malay Kitchen", type: "local-cuisine", mustTry: "Aromatic bobotie, pickled fish & koeksisters", neighborhood: "Bo-Kaap" },
      { name: "Fyn Restaurant Culinary Studio", type: "fine-dining", mustTry: "Acclaimed South African-Japanese tasting menu", neighborhood: "City Bowl" },
    ],
    activities: {
      person1Style: [
        {
          title: "Table Mountain Platteklip Gorge Hike",
          description: "Climb sheer sandstone paths to sweeping 360-degree Atlantic views.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Cape Point & Boulders Beach Coastal Cycle",
          description: "Ride dramatic ocean cliffs past wild baboons and African penguins.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Sea Kayaking with Dolphins at Mouille Point",
          description: "Paddle beneath Signal Hill with the city skyline rising behind you.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Signal Hill Tandem Paragliding",
          description: "Launch above Sea Point and touch down right by the Atlantic promenade.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Lion's Head Golden Hour Summit Hike",
          description: "Climb chain-assisted ledges for Cape Town's iconic 360-degree sunset.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Muizenberg Surf Lesson in False Bay",
          description: "Catch gentle Atlantic rollers beside colorful Victorian beach huts.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Chapman's Peak Drive & Noordhoek Horse Ride",
          description: "Carved coastal cliffs opening onto a 6-km white sand beach.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Long Street & Bree Street Cocktail Hop",
          description: "Live jazz bars, craft gin lounges, and vibrant rooftop nightlife.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Bo-Kaap Colorful Heritage & Cape Malay Walk",
          description: "Stroll cobblestone streets and taste spiced koeksisters and samosas.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Kirstenbosch Botanical Gardens Canopy Walk",
          description: "Wander beneath fynbos blooms on the mountain's lush eastern slopes.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Constantia Estate Wine & Cheese Pairing",
          description: "Sip Sauvignon Blanc in South Africa's oldest oak-shaded vineyards.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Clifton 4th Beach Lounging & Ocean Dip",
          description: "Granite-boulder sheltered cove with powdery white Atlantic sands.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Camps Bay Sunset Dining Strip",
          description: "Oysters and sundowners facing the Twelve Apostles bathed in pink light.",
          vibe: "nightlife",
          bestTime: "evening",
        },
        {
          title: "Zeitz MOCAA Contemporary Art & Waterfront",
          description: "Explore Africa's premier art museum inside historic grain silos.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Oranjezicht City Farm Market Brunch",
          description: "Artisanal pastries, flowers, and coastal views at Granger Bay.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "V&A Waterfront Sunset Catamaran Cruise",
          description: "Champagne sail as city lights flicker on below Table Mountain.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "queenstown",
    name: "Queenstown",
    country: "New Zealand",
    tagline: "The adventure capital set beside glassy alpine fjords and Central Otago vineyards.",
    imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: -45.0312, lng: 168.6626 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["cold", "pleasant"],
      terrain: ["mountains", "forest"],
      budgetLevel: "high",
      vibe: ["adventure", "nightlife", "relaxation"],
    },
    estimatedCostPerPerson: 155000,
    foodSpots: [
      { name: "Fergburger & Fergbaker Lakeside", type: "street-food", mustTry: "Iconic gourmet mountain burgers & hot meat pies", neighborhood: "Shotover Street" },
      { name: "Bespoke Kitchen Plant-Forward Cafe", type: "veg-vegan", mustTry: "Seasonal vegan brunch bowls & almond flat whites", neighborhood: "Isle Street" },
      { name: "Pedro's House of Lamb", type: "local-cuisine", mustTry: "Slow-roasted Central Otago lamb & garlic potatoes", neighborhood: "Queenstown Hill" },
      { name: "Amisfield Bistro & Winery", type: "fine-dining", mustTry: "Foraged New Zealand degustation paired with Pinot Noir", neighborhood: "Lake Hayes" },
    ],
    activities: {
      person1Style: [
        {
          title: "Kawarau Bridge Bungy & Canyon Swing",
          description: "Leap over turquoise glacial rivers at the birthplace of commercial bungy.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Shotover Jet High-Speed Canyon Ride",
          description: "360-degree spins skimming inches past narrow schist rock walls.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Ben Lomond Alpine Saddle Trek",
          description: "Climb tussock ridges for jaw-dropping Remarkables and lake panoramas.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Skyline Luge & Gondola Mountain Biking",
          description: "Race gravity luge tracks winding through pine forests above town.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Queenstown Hill Sunset Summit Walk",
          description: "Twilight ridge lookout above Lake Wakatipu's jagged mountain skyline.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Milford Sound Fjord Day Flight & Cruise",
          description: "Soar over Southern Alps glaciers into sheer waterfall-lined fjords.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Skippers Canyon 4WD Gold-Rush Trail",
          description: "Dramatic cliffside road carved above the Shotover River gorge.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Steamer Wharf Craft Bars & Fergburger Night",
          description: "Lively lakeside pubs, alpine cocktails, and iconic late-night bites.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "TSS Earnslaw Vintage Steamship Cruise",
          description: "Sail Lake Wakatipu aboard a 1912 coal-fired steamer to Walter Peak.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Arrowtown Historic Gold-Rush Village Stroll",
          description: "Autumn-hued cottages, riverside paths, and cozy artisan bakeries.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Onsen Hot Pools Private Canyon Soak",
          description: "Steaming cedar hot tubs overlooking the dramatic Shotover River.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Gibbston Valley Pinot Noir Cellar Tasting",
          description: "Sample world-renowned Central Otago wines inside a mountain cave.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Lakeside Fine Dining & Pinot Sunset",
          description: "South Island lamb and local wines beside flickering lakeside hearths.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Queenstown Gardens Lakeside Botanical Walk",
          description: "Peaceful peninsula trail shaded by giant sequoias and rose beds.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Glenorchy Wharf & Paradise Valley Drive",
          description: "Mirror-still braided rivers framed by snowy Lord of the Rings peaks.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Skyline Stargazing & Gondola Dessert",
          description: "Guided southern hemisphere telescope viewing high above town lights.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    tagline: "Vertical pastel cliff towns, lemon groves, and cobalt Mediterranean coves.",
    imageUrl: "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 40.6333, lng: 14.6029 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#06b6d4",
    tags: {
      climate: ["pleasant", "tropical"],
      terrain: ["beaches", "mountains", "both", "city"],
      budgetLevel: "high",
      vibe: ["relaxation", "culture", "nightlife"],
    },
    estimatedCostPerPerson: 140000,
    foodSpots: [
      { name: "Cuoppo d'Amalfi Seafront Cones", type: "street-food", mustTry: "Paper cones of crispy fried calamari & zucchini blossoms", neighborhood: "Amalfi Piazza" },
      { name: "Collina Bakery Vegan & Lemon Kitchen", type: "veg-vegan", mustTry: "Wood-fired marinara pizza, roasted artichokes & lemon sorbet", neighborhood: "Positano" },
      { name: "Da Adolfo Beachfront Trattoria", type: "local-cuisine", mustTry: "Grilled mozzarella on lemon leaves & fresh mussel pasta", neighborhood: "Laurito Cove" },
      { name: "Rossellinis at Palazzo Avino", type: "fine-dining", mustTry: "Michelin-starred coastal tasting perched over Ravello cliffs", neighborhood: "Ravello" },
    ],
    activities: {
      person1Style: [
        {
          title: "Sentiero degli Dei (Path of the Gods) Hike",
          description: "Traverse dramatic clifftop trails from Bomerano high above Positano.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Sea Kayaking Into Hidden Grottos of Amalfi",
          description: "Paddle past sea arches and dive into crystalline coastal caves.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Valle delle Ferriere Waterfall Canyon Trek",
          description: "Hike up lush fern-filled valleys behind Amalfi past medieval mills.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Vespa Ride Along the Winding Amalfi Drive",
          description: "Zip past sheer coastal cliffs linking Praiano, Conca, and Ravello.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Positano Stairs & Sunset Cliff Bar",
          description: "Climb vertical alleyways to panoramic aperitivo terraces at dusk.",
          vibe: "nightlife",
          bestTime: "evening",
        },
        {
          title: "Capri Monte Solaro Ridge & Faraglioni Swim",
          description: "Hike Capri's highest peak before swimming beside towering sea stacks.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Fiordo di Furore Cliff Cove Dive",
          description: "Swim beneath an iconic stone arch bridge wedged in a narrow gorge.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Ravello Twilight Jazz & Piazzetta Drinks",
          description: "Evening espresso martinis and live strings under coastal stars.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Villa Cimbrone & Ravello Terrace Gardens",
          description: "Stroll marble busts and blooming wisteria on the Terrace of Infinity.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Private Wooden Gozzo Boat Cruise to Capri",
          description: "Sunbathe on cushioned teak decks and swim in emerald coves.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Lemon Grove Walk & Limoncello Tasting",
          description: "Sip freshly pressed lemon granita beneath terraced pergola orchards.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Arienzo Beach Club Cabana & Sunbed",
          description: "Lazy Mediterranean swim and chilled rosé on pebbled Positano shores.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Cliffside Candlelit Pasta & Seafood Dinner",
          description: "Handmade scialatielli ai frutti di mare overlooking lantern-lit bays.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Amalfi Duomo & Vietri Ceramics Shopping",
          description: "Admire Moorish cloisters and hand-painted coastal majolica pottery.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Homemade Pasta & Tiramisu Cooking Class",
          description: "Hands-on coastal culinary afternoon in a panoramic hillside villa.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Gelato & Evening Passeggiata in Positano",
          description: "Unwind with pistachio gelato along twinkling seafront promenades.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "leh",
    name: "Leh",
    country: "India",
    tagline: "High-altitude moonscapes, turquoise glacial lakes, and ancient cliffside monasteries.",
    imageUrl: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 34.1526, lng: 77.5771 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["cold"],
      terrain: ["mountains"],
      budgetLevel: "medium",
      vibe: ["adventure", "culture", "relaxation"],
    },
    estimatedCostPerPerson: 32000,
    foodSpots: [
      { name: "Motimarket Hot Momos & Khambir Stalls", type: "street-food", mustTry: "Steamed vegetable momos, spicy chutney & apricot juice", neighborhood: "Leh Main Bazaar" },
      { name: "Bon Appetit Rooftop Plant Kitchen", type: "veg-vegan", mustTry: "Organic quinoa, wood-fired veg pizzas & herbal kahwa", neighborhood: "Changspa" },
      { name: "The Tibetan Kitchen", type: "local-cuisine", mustTry: "Hand-pulled thenthuk, skyu stew & butter tea", neighborhood: "Fort Road" },
      { name: "Alchi Kitchen Heritage Dining", type: "fine-dining", mustTry: "Curated Ladakhi tasting menu with walnut-apricot reductions", neighborhood: "Alchi / Leh" },
    ],
    activities: {
      person1Style: [
        {
          title: "Khardung La Pass & Nubra Valley Ride",
          description: "Cross one of the world's highest motorable passes into sand dunes.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Zanskar & Indus River Sangam Rafting",
          description: "Navigate icy glacier-fed rapids framed by dramatic purple canyon walls.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Pangong Tso Lakeshore Ridge Exploration",
          description: "Traverse Chang La pass to see shifting cobalt shades at 4,250m.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Magnetic Hill & Hall of Fame ATV Trail",
          description: "Ride across sweeping trans-Himalayan desert plateaus.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Shanti Stupa & Leh Palace Sunset Climb",
          description: "Climb stone steps for twilight over snow-dusted Stok Kangri peaks.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Sham Valley Apricot Ridge Day Trek",
          description: "Hike across high mountain villages, prayer flags, and narrow gorges.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Hunder Sand Dunes Bactrian Camel Safari",
          description: "Explore silver desert dunes set beneath towering snow peaks.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Milky Way Astrophotography at Pangong",
          description: "Crystal-clear high-altitude night skies blazing with star clusters.",
          vibe: "adventure",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Thiksey Monastery Sunrise Morning Prayers",
          description: "Listen to resonant monk horns and morning chants in golden light.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Alchi & Lamayuru Heritage Art Walk",
          description: "Admire thousand-year-old Buddhist murals in tranquil mud-brick halls.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Leh Old Town Bakery & Apricot Jam Tasting",
          description: "Relax on sunny rooftop terraces with sea-buckthorn juice and momos.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Panamik Natural Hot Springs Soak",
          description: "Warm mineral waters surrounded by Nubra's tranquil granite peaks.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Traditional Ladakhi Thukpa & Butter Tea Dinner",
          description: "Cozy timber-beamed kitchen experience with local family hospitality.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Hemis Monastery Courtyard & Museum",
          description: "Explore Ladakh's wealthiest monastic complex and silk thanka scrolls.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Sindhu Ghat Riverbank Quiet Reflection",
          description: "Unwind beside slow willow-lined bends of the Indus River.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Stargazing & Bonfire at Luxury Glamp",
          description: "Heated tent lounge with herbal kahwa under crisp Himalayan stars.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    country: "India",
    tagline: "Living root bridges, glass-clear emerald rivers, and misty plateau canyons.",
    imageUrl: "https://images.unsplash.com/photo-1623068089983-8f7a645a9981?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 25.467, lng: 91.3662 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["pleasant", "cold"],
      terrain: ["mountains", "forest"],
      budgetLevel: "low",
      vibe: ["adventure", "relaxation", "culture"],
    },
    estimatedCostPerPerson: 20000,
    foodSpots: [
      { name: "Laitumkhrah Evening Momo & Chai Carts", type: "street-food", mustTry: "Smoky bamboo-shoot street bites & warm ginger tea", neighborhood: "Laitumkhrah" },
      { name: "Dylan's Cafe Plant-Friendly Plates", type: "veg-vegan", mustTry: "Local millet salads, roasted squash soups & artisan brews", neighborhood: "Rynjah" },
      { name: "Trattoria & Khasi Heritage Kitchen", type: "local-cuisine", mustTry: "Authentic jadoh rice, black sesame pork & tungrymbai", neighborhood: "Police Bazaar" },
      { name: "Café Shillong Heritage Deck", type: "fine-dining", mustTry: "Contemporary Northeast tasting plates & live acoustic sets", neighborhood: "Laitumkhrah" },
    ],
    activities: {
      person1Style: [
        {
          title: "Double-Decker Living Root Bridge & Rainbow Falls Trek",
          description: "Descend 3,500 forest steps in Nongriat to woven ancient tree roots.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Mawsmai & Arwah Limestone Cave Exploration",
          description: "Squeeze through illuminated karst caverns and fossilized coral walls.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Bamboo Trail Cliff Hike at Mawryngkhang",
          description: "Walk hand-tied bamboo bridges suspended along dramatic gorge cliffs.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Dawki River Cliff Jumping & Kayaking",
          description: "Paddle across impossibly transparent emerald riverbeds at Shnongpdeng.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Shnongpdeng Riverside Bonfire Camping",
          description: "Fall asleep beside crystal rapids in quiet forested riverbanks.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Nohkalikai Plateau & Wei Sawdong Falls Scramble",
          description: "Hike three-tiered turquoise pools tucked inside Sohra rainforest.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Mawlynnong Forest Zip & Canopy Walk",
          description: "Soar above Khasi Hills pine forests and mist-draped valleys.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Shillong Police Bazaar & Live Indie Rock Cafe",
          description: "Experience India's rock music capital at cozy acoustic bars.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Laitlum Canyons Misty Sunrise Overlook",
          description: "Sit quietly at the edge of lush amphitheater cliffs above floating clouds.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Mawlynnong Cleanest Village & Flower Walk",
          description: "Stroll bamboo-fenced orchid gardens and taste Khasi black pepper tea.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Wooden Boat Float on Umngot River",
          description: "Drift effortlessly over glass-clear pebbles in shaded gorge waters.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Krang Suri Blue Lagoon & Picnic",
          description: "Dip your feet into sapphire waterfall pools framed by soft moss.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Khasi Heritage Dinner (Jadoh & Dohneiiong)",
          description: "Savor slow-cooked Meghalayan flavors in a warm wooden cottage.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Don Bosco Museum & Ward's Lake Stroll",
          description: "Learn Northeast India's tribal craft traditions around serene gardens.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Sohra Cloud-View Cafe & Fresh Plum Wine",
          description: "Slow rainy-mist afternoon watching waterfalls cascade off plateau rims.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Evening Acoustic Jazz & Café Hopping in Laitumkhrah",
          description: "Shillong's charming cafe quarter with warm pastries and live strings.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "costa-rica",
    name: "Costa Rica",
    country: "Costa Rica",
    tagline: "Volcanic cloud-forest ziplines, tropical wildlife, and laid-back Pura Vida beaches.",
    imageUrl: "https://images.unsplash.com/photo-1518182170546-07661fd94144?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 9.7489, lng: -83.7534 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#f59e0b",
    tags: {
      climate: ["tropical", "pleasant"],
      terrain: ["both", "beaches", "forest", "mountains"],
      budgetLevel: "medium",
      vibe: ["adventure", "relaxation"],
    },
    estimatedCostPerPerson: 95000,
    foodSpots: [
      { name: "La Fortuna Soda & Patacones Stand", type: "street-food", mustTry: "Crispy fried plantains, empanadas & fresh mango batidos", neighborhood: "La Fortuna" },
      { name: "Organico Fortuna Vegan Cafe", type: "veg-vegan", mustTry: "Tropical acai bowls, black-bean casados & cacao smoothies", neighborhood: "Arenal" },
      { name: "Soda Viquez Pura Vida Kitchen", type: "local-cuisine", mustTry: "Gallo pinto, palm-heart ceviche & grilled snapper", neighborhood: "Manuel Antonio" },
      { name: "San Lucas Treetop Dining Experience", type: "fine-dining", mustTry: "Seven-course cloud-forest glass-pod dinner", neighborhood: "Monteverde" },
    ],
    activities: {
      person1Style: [
        {
          title: "Monteverde Cloud Forest Canopy Ziplining",
          description: "Fly across misty emerald treetops on mile-long rainforest cables.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Arenal Volcano Lava Trail Hike",
          description: "Trek solidified volcanic flows beneath the towering Arenal cone.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Pacuare River Class III-IV Rafting",
          description: "Paddle past canyon waterfalls and tropical toucans.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Tamarindo Pacific Surf Session",
          description: "Ride warm golden-coast swells with local Pura Vida surf guides.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Guided Rainforest Night Wildlife Safari",
          description: "Spot red-eyed tree frogs, sloths, and glowing forest life after dark.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "La Fortuna Waterfall Canyon Descent",
          description: "Swim at the base of a 70-meter jungle cascade.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Manuel Antonio Jungle-to-Beach Kayak",
          description: "Paddle mangrove estuaries and coastal sea caves.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Beachfront Fire Show & Reggae Night in Santa Teresa",
          description: "Barefoot oceanfront cocktails under tropical constellations.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Mistico Hanging Bridges Wildlife Walk",
          description: "Gentle morning stroll across treetop bridges spotting macaws and sloths.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Artisanal Coffee & Cacao Farm Tasting",
          description: "Sip single-origin volcanic roast and hand-stone-ground chocolate.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Tabacon Volcanic Thermal Hot Springs",
          description: "Soak in natural warm mineral river pools surrounded by rainforest orchids.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Manuel Antonio White-Sand Cove Afternoon",
          description: "Swim in calm turquoise bays shaded by almond trees and capuchin monkeys.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Oceanfront Ceviche & Sunset Smoothies",
          description: "Watch Pacific surf glow amber while savoring fresh citrus ceviche.",
          vibe: "relaxation",
          bestTime: "evening",
        },
        {
          title: "Pura Vida Morning Beachfront Yoga",
          description: "Open-air bamboo deck flow accompanied by ocean waves.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Catamaran Sunset Sail Along Guanacaste",
          description: "Anchor in secluded bays for relaxed swimming and tropical fruit.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Eco-Lodge Jungle Canopy Dinner",
          description: "Farm-to-table tropical dinner lit by bamboo lanterns.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    tagline: "Vermilion mountain shrines, bamboo groves, and serene lantern-lit teahouses.",
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 35.0116, lng: 135.7681 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#10b981",
    tags: {
      climate: ["pleasant", "cold"],
      terrain: ["city", "forest", "mountains"],
      budgetLevel: "high",
      vibe: ["culture", "relaxation", "nightlife"],
    },
    estimatedCostPerPerson: 135000,
    foodSpots: [
      { name: "Nishiki Market Skewers & Matcha Stalls", type: "street-food", mustTry: "Takoyaki, sesame mochi & fresh roasted green-tea soft serve", neighborhood: "Nakagyo" },
      { name: "Mumokuteki Vegan Kyoto Cafe", type: "veg-vegan", mustTry: "Plant-based ramen, yuba tofu bento & fermented pickles", neighborhood: "Teramachi" },
      { name: "Omen Ginkaku-ji Udon & Tempura", type: "local-cuisine", mustTry: "Silky handmade udon noodles with seasonal Kyoto vegetables", neighborhood: "Philosopher's Path" },
      { name: "Kikunoi Honten Kaiseki", type: "fine-dining", mustTry: "Multi-course seasonal Kyoto kaiseki in a serene garden room", neighborhood: "Higashiyama" },
    ],
    activities: {
      person1Style: [
        {
          title: "Fushimi Inari Summit Torii Trail Hike",
          description: "Climb beyond the crowds through thousands of crimson forest gates.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Kurama to Kibune Mountain Forest Trek",
          description: "Hike cedar peaks linking hillside shrines to riverside dining decks.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Hozugawa River Scenic Boat & Gorge Walk",
          description: "Traditional wooden river rapids through Arashiyama's forested canyon.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "E-Bike Backstreet Tour Through Northern Kyoto",
          description: "Cycle hidden canal paths, Zen gardens, and craft districts.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Pontocho Alley Izakaya & Whisky Crawl",
          description: "Lantern-lit riverside alley packed with yakitori grills and craft bars.",
          vibe: "nightlife",
          bestTime: "evening",
        },
        {
          title: "Mount Hiei Ridge Hike & Enryaku-ji Temple",
          description: "Ascend forested trails overlooking both Kyoto and Lake Biwa.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Kamo River Cycling & Demachiyanagi Stepping Stones",
          description: "Breezy riverside ride across iconic turtle-shaped river stones.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Kiyamachi Canal Craft Cocktails & Ramen",
          description: "Late-night Kyoto bar scene along cherry-tree-lined canals.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Arashiyama Bamboo Grove Dawn Walk",
          description: "Experience towering emerald stalks in peaceful morning stillness.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Private Matcha Tea Ceremony in Uji or Gion",
          description: "Whisk ceremonial-grade green tea alongside seasonal wagashi sweets.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Philosopher's Path & Moss Temple Garden",
          description: "Unhurried canal stroll between koi ponds and raked Zen gravel.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Nishiki Market Culinary Tasting",
          description: "Sample yuba, sesame ice cream, and pickled Kyoto delicacies.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Gion Lantern Walk & Kaiseki Dinner",
          description: "Stroll wooden machiya lanes before a multi-course seasonal dinner.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Kinkaku-ji Golden Pavilion Morning Reflection",
          description: "Admire gold-leaf reflections across the tranquil Mirror Pond.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Traditional Onsen Bathhouse & Spa Afternoon",
          description: "Soak in mineral cypress baths for deep traveler restoration.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Kiyomizu-dera Illuminated Night View",
          description: "Wooden temple stage glowing warmly over Kyoto's evening skyline.",
          vibe: "relaxation",
          bestTime: "evening",
        },
      ],
    },
  },
  {
    id: "split",
    name: "Split",
    country: "Croatia",
    tagline: "Ancient Roman palace alleys opening onto Adriatic island waters and sunset Riva bars.",
    imageUrl: "https://images.unsplash.com/photo-1555990538-c48ab0a194b5?auto=format&fit=crop&w=1200&q=80",
    coordinates: { lat: 43.5081, lng: 16.4402 },
    originCoordinates: { lat: 28.6139, lng: 77.209 },
    pinColor: "#06b6d4",
    tags: {
      climate: ["pleasant", "tropical"],
      terrain: ["beaches", "city", "both"],
      budgetLevel: "medium",
      vibe: ["nightlife", "culture", "relaxation", "adventure"],
    },
    estimatedCostPerPerson: 88000,
    foodSpots: [
      { name: "Riva Burek & Fritule Bakery", type: "street-food", mustTry: "Flaky warm cheese burek & sugar-dusted Adriatic doughnuts", neighborhood: "Riva Promenade" },
      { name: "Pandora Greenbox Vegan Bistro", type: "veg-vegan", mustTry: "Dalmatian herb bowls, zucchini pasta & local olive oil", neighborhood: "Old Town" },
      { name: "Konoba Matejuška", type: "local-cuisine", mustTry: "Charcoal-grilled sea bream, black risotto & peka stew", neighborhood: "Varoš" },
      { name: "Zrno Soli Marina Dining", type: "fine-dining", mustTry: "Refined Adriatic seafood & Dalmatian wine pairing by the harbor", neighborhood: "ACI Marina" },
    ],
    activities: {
      person1Style: [
        {
          title: "Blue Lagoon & Brac Speedboat Island Hop",
          description: "Zip across sparkling Dalmatian islands for cliff jumping and snorkeling.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Cetina River Canyon Rafting & Zipline",
          description: "Rapid river run and canyon ziplines just outside Split in Omis.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Marjan Forest Park Sea-Kayaking Loop",
          description: "Paddle around pine-covered coastal cliffs and hidden pebble coves.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Krka National Park Waterfalls Hike",
          description: "Boardwalk trails across cascading emerald travertine pools.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Marjan Hill Telegrin Sunset Climb",
          description: "Hike stone steps through cypress trees for panoramic island twilight.",
          vibe: "adventure",
          bestTime: "evening",
        },
        {
          title: "Deep Water Soloing & Cliff Dive at Kasjuni",
          description: "Scale coastal limestone ledges above crystalline Adriatic waters.",
          vibe: "adventure",
          bestTime: "morning",
        },
        {
          title: "Stand-Up Paddleboard Sunset Glow Tour",
          description: "LED-lit boards gliding across calm harbor waters after dusk.",
          vibe: "adventure",
          bestTime: "afternoon",
        },
        {
          title: "Diocletian Palace Vault Bars & Bacvice Nightlife",
          description: "Live DJs inside 1,700-year-old Roman cellars and beach clubs.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
      person2Style: [
        {
          title: "Diocletian's Palace Roman Walking Tour",
          description: "Wander marble peristyles, Sphinx courtyards, and sunlit alleyways.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Morning Espresso Along the Palm-Lined Riva",
          description: "Unwind beside bobbing yachts with flaky burek pastries.",
          vibe: "relaxation",
          bestTime: "morning",
        },
        {
          title: "Hvar Lavender Fields & Beach Cabana Afternoon",
          description: "Lazy ferry escape for sunbeds, sea swims, and Adriatic views.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Dalmatian Olive Oil & Plavac Mali Wine Tasting",
          description: "Sample robust coastal reds and aged island cheeses in stone cellars.",
          vibe: "culture",
          bestTime: "afternoon",
        },
        {
          title: "Konoba Peka Dinner Inside Stone Courtyards",
          description: "Slow-roasted seafood under iron bells with crisp white Posip wine.",
          vibe: "culture",
          bestTime: "evening",
        },
        {
          title: "Pazar Open-Air Market & Trogir Old Town",
          description: "Browse figs, lavender sachets, and UNESCO Venetian facades.",
          vibe: "culture",
          bestTime: "morning",
        },
        {
          title: "Kasjuni Beach Sunbed & Gelato Siesta",
          description: "Relaxed afternoon swimming in calm pine-shaded bays.",
          vibe: "relaxation",
          bestTime: "afternoon",
        },
        {
          title: "Sunset Catamaran Sail & Harbor Aperitivo",
          description: "Clink glasses as Split's bell tower glows gold over the sea.",
          vibe: "nightlife",
          bestTime: "evening",
        },
      ],
    },
  },
];

// --- Preference Normalization, Logistics & Scoring Helpers ---

const BUDGET_RANK = { low: 1, medium: 2, high: 3 };

const HOTEL_RATES = {
  hostel: 1500,
  boutique: 4500,
  resort: 10000,
};

const HOTEL_LABELS = {
  hostel: "Hostel / Homestay",
  boutique: "Boutique Hotel",
  resort: "Luxury Resort",
};

const HOTEL_RANK = { hostel: 1, boutique: 2, resort: 3 };

const CAB_RATES = {
  "public-transit": 400,
  "scooter-rental": 800,
  "private-cab": 2500,
};

const CAB_LABELS = {
  "public-transit": "Public Transit",
  "scooter-rental": "Scooter / Bike Rental",
  "private-cab": "Private Cab",
};

const CAB_RANK = { "public-transit": 1, "scooter-rental": 2, "private-cab": 3 };

const FOOD_RATES = {
  "street-food": 800,
  "veg-vegan": 1200,
  "local-cuisine": 1500,
  "fine-dining": 3500,
};

const FOOD_LABELS = {
  "street-food": "Street Food",
  "veg-vegan": "Pure Veg / Vegan",
  "local-cuisine": "Local Cuisine",
  "fine-dining": "Fine Dining",
};

const VIBE_COMPATIBILITY = {
  adventure: ["culture", "nightlife"],
  relaxation: ["culture"],
  culture: ["relaxation", "adventure"],
  nightlife: ["relaxation", "adventure"],
};

const CLIMATE_COMPATIBILITY = {
  cold: ["pleasant"],
  pleasant: ["cold", "tropical"],
  tropical: ["pleasant"],
};

const VETO_ALIASES = {
  snow: "cold",
  freezing: "cold",
  winter: "cold",
  heat: "tropical",
  humid: "tropical",
  hot: "tropical",
  beach: "beaches",
  ocean: "beaches",
  sea: "beaches",
  mountain: "mountains",
  hills: "mountains",
  forests: "forest",
  jungle: "forest",
  cities: "city",
  urban: "city",
  party: "nightlife",
  clubs: "nightlife",
  expensive: "high",
  luxury: "high",
};

function normalizePref(person = {}, fallbackName = "Traveler") {
  const clean = (val) => (typeof val === "string" ? val.trim().toLowerCase() : "");
  const hotel = HOTEL_RATES[clean(person.hotel)] ? clean(person.hotel) : "boutique";
  const food = FOOD_RATES[clean(person.food)] ? clean(person.food) : "local-cuisine";
  const cab = CAB_RATES[clean(person.cab)] ? clean(person.cab) : "scooter-rental";

  const rawVeto = clean(person.veto);
  const veto = rawVeto && rawVeto !== "none" && rawVeto !== "no veto" ? rawVeto : "";

  const rawMustHave = clean(person.mustHave);
  const mustHave =
    rawMustHave && rawMustHave !== "none" && rawMustHave !== "nothing" ? rawMustHave : "";

  return {
    name: typeof person.name === "string" && person.name.trim() ? person.name.trim() : fallbackName,
    climate: clean(person.climate) || "pleasant",
    budget: BUDGET_RANK[clean(person.budget)] ? clean(person.budget) : "medium",
    vibe: clean(person.vibe) || "relaxation",
    terrain: clean(person.terrain) || "mountains",
    hotel,
    food,
    cab,
    veto,
    mustHave,
  };
}

/**
 * Checks whether a destination violates a traveler's veto (by destination name/id,
 * country, climate, terrain, budgetLevel, or vibe keyword).
 */
function isDestinationVetoed(destination, veto) {
  if (!veto) return false;
  const term = VETO_ALIASES[veto] || veto;
  const { id, name, country, tags } = destination;

  if (
    id.toLowerCase() === term ||
    name.toLowerCase().includes(term) ||
    country.toLowerCase().includes(term)
  ) {
    return true;
  }

  if (
    tags.climate.includes(term) ||
    tags.terrain.includes(term) ||
    tags.vibe.includes(term) ||
    tags.budgetLevel === term
  ) {
    return true;
  }

  // If beaches or mountains are vetoed, treat "both" destinations appropriately
  if (term === "beaches" && tags.terrain.includes("both")) return true;
  if (term === "mountains" && tags.terrain.includes("both")) return true;

  return false;
}

/**
 * Checks whether a destination fulfills a traveler's mustHave keyword across
 * tags, tagline, activities, or curated food spots.
 */
function matchesMustHave(destination, mustHave) {
  if (!mustHave) return false;
  const term = VETO_ALIASES[mustHave] || mustHave;
  const { name, country, tagline, tags, activities, foodSpots = [] } = destination;

  const haystack = [
    name,
    country,
    tagline,
    tags.budgetLevel,
    ...tags.climate,
    ...tags.terrain,
    ...tags.vibe,
    ...(activities.person1Style || []).flatMap((a) => [a.title, a.description, a.vibe]),
    ...(activities.person2Style || []).flatMap((a) => [a.title, a.description, a.vibe]),
    ...foodSpots.flatMap((f) => [f.name, f.type, f.mustTry]),
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(term) || haystack.includes(mustHave);
}

/**
 * Scores a destination (0-100) for a single traveler across climate, terrain, budget, vibe,
 * hotel/food/cab fit, plus a must-have boost when matched.
 */
function scoreDestinationForPerson(destination, person) {
  const { tags, foodSpots = [] } = destination;

  // 1. Climate (0-20)
  let climateScore = 3;
  if (tags.climate.includes(person.climate)) {
    climateScore = 20;
  } else if (
    (CLIMATE_COMPATIBILITY[person.climate] || []).some((adj) => tags.climate.includes(adj))
  ) {
    climateScore = 11;
  }

  // 2. Terrain (0-20)
  let terrainScore = 2;
  const hasBoth = tags.terrain.includes("both");
  if (
    tags.terrain.includes(person.terrain) ||
    (hasBoth && (person.terrain === "mountains" || person.terrain === "beaches"))
  ) {
    terrainScore = 20;
  } else if (
    (person.terrain === "forest" && tags.terrain.includes("mountains")) ||
    (person.terrain === "mountains" && tags.terrain.includes("forest")) ||
    (person.terrain === "city" && (tags.terrain.includes("beaches") || hasBoth))
  ) {
    terrainScore = 9;
  }

  // 3. Budget (0-20)
  const personBudgetRank = BUDGET_RANK[person.budget] || 2;
  const destBudgetRank = BUDGET_RANK[tags.budgetLevel] || 2;
  const budgetDiff = destBudgetRank - personBudgetRank;
  let budgetScore = 2;
  if (budgetDiff === 0) {
    budgetScore = 20;
  } else if (budgetDiff < 0) {
    budgetScore = budgetDiff === -1 ? 17 : 14;
  } else if (budgetDiff === 1) {
    budgetScore = 8;
  }

  // 4. Vibe (0-20)
  let vibeScore = 2;
  if (tags.vibe.includes(person.vibe)) {
    vibeScore = 20;
  } else if (
    (VIBE_COMPATIBILITY[person.vibe] || []).some((compat) => tags.vibe.includes(compat))
  ) {
    vibeScore = 9;
  }

  // 5. Hotel / Food / Cab Destination Fit (0-20)
  const hotelRank = HOTEL_RANK[person.hotel] || 2;
  const hotelFitDiff = Math.abs(hotelRank - destBudgetRank);
  const hotelScore = hotelFitDiff === 0 ? 7 : hotelFitDiff === 1 ? 5 : 2;

  const hasExactFoodSpot = foodSpots.some((spot) => spot.type === person.food);
  const foodScore = hasExactFoodSpot ? 7 : 3;

  let cabScore = 4;
  if (person.cab === "private-cab") {
    cabScore = 6;
  } else if (
    person.cab === "scooter-rental" &&
    (tags.terrain.includes("beaches") || tags.terrain.includes("both") || tags.budgetLevel !== "high")
  ) {
    cabScore = 6;
  } else if (
    person.cab === "public-transit" &&
    (tags.terrain.includes("city") || tags.budgetLevel !== "low")
  ) {
    cabScore = 6;
  }

  // 6. Must-Have Boost (+12 when matched)
  const mustHaveBoost = matchesMustHave(destination, person.mustHave) ? 12 : 0;

  const total =
    climateScore + terrainScore + budgetScore + vibeScore + hotelScore + foodScore + cabScore + mustHaveBoost;
  return Math.max(0, Math.min(100, Math.round(total)));
}

/**
 * Measures pairwise compatibility (0-100) between Person 1 and Person 2
 * across hotel tier, food style, and cab/commute preference.
 */
function calculateLogisticsCompatibility(person1, person2) {
  const hotelDiff = Math.abs((HOTEL_RANK[person1.hotel] || 2) - (HOTEL_RANK[person2.hotel] || 2));
  const hotelCompat = hotelDiff === 0 ? 100 : hotelDiff === 1 ? 75 : 45;

  const cabDiff = Math.abs((CAB_RANK[person1.cab] || 2) - (CAB_RANK[person2.cab] || 2));
  const cabCompat = cabDiff === 0 ? 100 : cabDiff === 1 ? 78 : 50;

  let foodCompat = 75;
  if (person1.food === person2.food) {
    foodCompat = 100;
  } else if (
    (person1.food === "street-food" && person2.food === "fine-dining") ||
    (person1.food === "fine-dining" && person2.food === "street-food")
  ) {
    foodCompat = 52;
  } else if (
    (person1.food === "veg-vegan" && person2.food === "local-cuisine") ||
    (person1.food === "local-cuisine" && person2.food === "veg-vegan")
  ) {
    foodCompat = 82;
  }

  return Math.round((hotelCompat + cabCompat + foodCompat) / 3);
}

/**
 * Computes a balanced harmonyScore (0-100) combining mutual destination satisfaction,
 * lopsidedness penalty, and hotel/food/cab logistics compatibility.
 */
function calculateHarmonyScore(person1Score, person2Score, logisticsCompatibility) {
  const average = (person1Score + person2Score) / 2;
  const minimum = Math.min(person1Score, person2Score);
  const imbalance = Math.abs(person1Score - person2Score);
  const destHarmony = 0.65 * average + 0.35 * minimum - 0.15 * imbalance;
  const blended = 0.85 * destHarmony + 0.15 * logisticsCompatibility;
  return Math.max(0, Math.min(100, Math.round(blended)));
}

/**
 * Resolves hotel, transport, and food compromises + detailed INR cost breakdown for 2 travelers.
 */
function buildLogisticsBlend(destination, person1, person2, days, logisticsCompatibility) {
  const nights = days;

  // 1. Hotel Compromise
  const p1HotelRate = HOTEL_RATES[person1.hotel];
  const p2HotelRate = HOTEL_RATES[person2.hotel];
  let hotelTier = person1.hotel;
  let hotelLabel = HOTEL_LABELS[person1.hotel];
  let nightlyRate = p1HotelRate;
  let hotelNote = `Both travelers chose ${HOTEL_LABELS[person1.hotel]} — no compromise needed.`;

  if (person1.hotel !== person2.hotel) {
    const pair = new Set([person1.hotel, person2.hotel]);
    if (pair.has("hostel") && pair.has("resort")) {
      hotelTier = "boutique";
      hotelLabel = "Boutique Hotel (Mid-Ground Blend)";
      nightlyRate = HOTEL_RATES.boutique;
      hotelNote = `Compromised between ${person1.name}'s ${HOTEL_LABELS[person1.hotel]} and ${person2.name}'s ${HOTEL_LABELS[person2.hotel]} by booking a stylish Boutique Hotel (₹4,500/night).`;
    } else if (pair.has("hostel") && pair.has("boutique")) {
      hotelTier = "boutique";
      hotelLabel = "Upscale Social Homestay / Boutique Room";
      nightlyRate = Math.round((p1HotelRate + p2HotelRate) / 2);
      hotelNote = `Blended ${HOTEL_LABELS[person1.hotel]} and ${HOTEL_LABELS[person2.hotel]} rates for a private room at a social boutique stay in ${destination.name}.`;
    } else {
      hotelTier = "boutique-resort";
      hotelLabel = "Boutique Resort / Junior Suite";
      nightlyRate = Math.round((p1HotelRate + p2HotelRate) / 2);
      hotelNote = `Averaged ${HOTEL_LABELS[person1.hotel]} and ${HOTEL_LABELS[person2.hotel]} preferences into a luxury-leaning boutique resort stay.`;
    }
  }
  const hotelTotal = nightlyRate * nights;

  // 2. Cab / Transport Compromise
  const p1CabRate = CAB_RATES[person1.cab];
  const p2CabRate = CAB_RATES[person2.cab];
  const isHillOrMountain = destination.tags.terrain.includes("mountains");
  const isBeach = destination.tags.terrain.includes("beaches") || destination.tags.terrain.includes("both");

  let cabMode = person1.cab;
  let cabLabel = CAB_LABELS[person1.cab];
  let dailyCabRate = p1CabRate;
  let cabNote = `Both travelers agreed on ${CAB_LABELS[person1.cab]} for getting around ${destination.name}.`;

  if (person1.cab !== person2.cab) {
    const cabPair = new Set([person1.cab, person2.cab]);
    dailyCabRate = Math.round((p1CabRate + p2CabRate) / 2);

    if (cabPair.has("private-cab") && cabPair.has("scooter-rental")) {
      cabMode = "cab-scooter-hybrid";
      cabLabel = "Private Cab + Scooter Hybrid";
      cabNote = isHillOrMountain
        ? "Private Cab for steep hill climbs & airport transfers + Scooter Rental for breezy local valley/town hops."
        : "Private Cab for long sightseeing transfers + Scooter Rental for exploring local beaches and cafes.";
    } else if (cabPair.has("private-cab") && cabPair.has("public-transit")) {
      cabMode = "cab-transit-hybrid";
      cabLabel = "Private Cab + Public Transit Mix";
      cabNote = isBeach
        ? "Private Cab for coastal transfers & evening dinners + Public Transit/shuttles for daytime town stops."
        : "Private Cab for airport/scenic viewpoints + Public Transit for easy daytime city sightseeing.";
    } else {
      cabMode = "transit-scooter-hybrid";
      cabLabel = "Public Transit + Scooter Rental Mix";
      cabNote = "Public Transit for main inter-town routes + Scooter Rental for flexible local coves and markets.";
    }
  }
  const cabTotal = dailyCabRate * days;

  // 3. Food Blending
  const p1FoodRate = FOOD_RATES[person1.food];
  const p2FoodRate = FOOD_RATES[person2.food];
  const dailyFoodForTwo = p1FoodRate + p2FoodRate;
  const foodTotal = dailyFoodForTwo * days;

  const spots = destination.foodSpots || [];
  const p1Matches = spots.filter((s) => s.type === person1.food);
  const p2Matches = spots.filter((s) => s.type === person2.food);

  const recommendedFoodSpots = [];
  const seenSpotNames = new Set();

  const pushSpot = (spot, recommendedFor) => {
    if (!spot || seenSpotNames.has(spot.name)) return;
    seenSpotNames.add(spot.name);
    recommendedFoodSpots.push({
      name: spot.name,
      type: spot.type,
      styleLabel: FOOD_LABELS[spot.type] || spot.type,
      mustTry: spot.mustTry,
      specialty: spot.mustTry,
      neighborhood: spot.neighborhood,
      recommendedFor,
    });
  };

  p1Matches.forEach((s) =>
    pushSpot(s, person1.food === person2.food ? `For ${person1.name} & ${person2.name}` : `For ${person1.name}`)
  );
  p2Matches.forEach((s) => pushSpot(s, `For ${person2.name}`));

  for (const s of spots) {
    if (recommendedFoodSpots.length >= 3) break;
    pushSpot(s, "Shared Local Pick");
  }

  const foodNote =
    person1.food === person2.food
      ? `Both prefer ${FOOD_LABELS[person1.food]} (₹${p1FoodRate.toLocaleString("en-IN")}/person/day).`
      : `Alternating ${person1.name}'s ${FOOD_LABELS[person1.food]} (₹${p1FoodRate.toLocaleString("en-IN")}/day) and ${person2.name}'s ${FOOD_LABELS[person2.food]} (₹${p2FoodRate.toLocaleString("en-IN")}/day) spots.`;

  // 4. Activities & Grand Total
  const activitiesTotal =
    Math.round((destination.estimatedCostPerPerson * 0.22 * 2 * (days / 4)) / 100) * 100;
  const grandTotalForTwo = hotelTotal + foodTotal + cabTotal + activitiesTotal;

  return {
    recommendedHotel: {
      tier: hotelTier,
      label: hotelLabel,
      nightlyRate,
      nights,
      hotelTotal,
      compromiseNote: hotelNote,
    },
    recommendedTransport: {
      mode: cabMode,
      label: cabLabel,
      dailyRate: dailyCabRate,
      days,
      cabTotal,
      compromiseNote: cabNote,
    },
    recommendedFoodSpots,
    foodSummary: {
      person1Food: { style: person1.food, label: FOOD_LABELS[person1.food], dailyRate: p1FoodRate },
      person2Food: { style: person2.food, label: FOOD_LABELS[person2.food], dailyRate: p2FoodRate },
      dailyFoodForTwo,
      foodTotal,
      note: foodNote,
    },
    logisticsCompatibilityScore: logisticsCompatibility,
    detailedCostBreakdown: {
      currency: "INR",
      days,
      nights,
      hotelTotal,
      foodTotal,
      cabTotal,
      activitiesTotal,
      grandTotalForTwo,
    },
  };
}

/**
 * Determines which activity pool best fits each traveler based on vibe alignment,
 * preserving person1Style -> person1 and person2Style -> person2 as the default tie-breaker.
 */
function assignActivityPools(destination, person1, person2) {
  const pool1 = destination.activities.person1Style || [];
  const pool2 = destination.activities.person2Style || [];

  const countVibeMatches = (pool, vibe) =>
    pool.filter((act) => act.vibe === vibe).length;

  const p1OnPool1 = countVibeMatches(pool1, person1.vibe);
  const p1OnPool2 = countVibeMatches(pool2, person1.vibe);
  const p2OnPool1 = countVibeMatches(pool1, person2.vibe);
  const p2OnPool2 = countVibeMatches(pool2, person2.vibe);

  const defaultFit = p1OnPool1 + p2OnPool2;
  const swappedFit = p1OnPool2 + p2OnPool1;

  if (swappedFit > defaultFit) {
    return { p1Pool: pool2, p2Pool: pool1 };
  }
  return { p1Pool: pool1, p2Pool: pool2 };
}

/**
 * Selects an activity for a given time slot (morning/afternoon/evening),
 * prioritizing unpicked activities matching both the time of day and traveler's vibe.
 */
function pickActivityForSlot(pool, slot, preferredVibe, usedTitles) {
  const unused = pool.filter((item) => !usedTitles.has(item.title));
  const candidates = unused.length > 0 ? unused : pool;

  const scored = candidates.map((item, idx) => {
    let rank = 0;
    if (item.bestTime === slot) rank += 4;
    if (item.vibe === preferredVibe) rank += 3;
    return { item, rank, idx };
  });

  scored.sort((a, b) => b.rank - a.rank || a.idx - b.idx);
  const chosen = scored[0].item;
  usedTitles.add(chosen.title);
  return chosen;
}

/**
 * Builds a day-by-day blended itinerary (Day 1 to N) alternating Morning, Afternoon,
 * and Evening picks between Person 1 and Person 2 so both travelers get balanced highlights.
 */
function buildBlendedItinerary(destination, person1, person2, days) {
  const { p1Pool, p2Pool } = assignActivityPools(destination, person1, person2);
  const usedP1 = new Set();
  const usedP2 = new Set();

  const slots = ["morning", "afternoon", "evening"];
  const slotLabels = {
    morning: "Morning",
    afternoon: "Afternoon",
    evening: "Evening",
  };

  const itinerary = [];

  for (let day = 1; day <= days; day++) {
    const dayActivities = [];

    slots.forEach((slot, slotIdx) => {
      const isPerson1Turn = (day + slotIdx) % 2 === 1;
      const traveler = isPerson1Turn ? person1 : person2;
      const travelerKey = isPerson1Turn ? "person1" : "person2";
      const pool = isPerson1Turn ? p1Pool : p2Pool;
      const usedSet = isPerson1Turn ? usedP1 : usedP2;

      const picked = pickActivityForSlot(pool, slot, traveler.vibe, usedSet);

      dayActivities.push({
        timeOfDay: slotLabels[slot],
        title: picked.title,
        description: picked.description,
        vibe: picked.vibe,
        forPerson: traveler.name,
        tag: `For ${traveler.name}`,
        pickedFor: travelerKey,
      });
    });

    itinerary.push({
      day,
      theme: `Day ${day}: ${destination.name} Blend (${person1.name} & ${person2.name})`,
      activities: dayActivities,
    });
  }

  return itinerary;
}

// --- Routes ---

app.get("/", (req, res) => {
  res.json({
    service: "Dream Trip Blender API",
    status: "running",
    endpoints: {
      destinations: "GET /api/destinations",
      blend: "POST /api/blend",
      swapActivity: "POST /api/swap-activity",
    },
  });
});

app.get("/api/destinations", (req, res) => {
  res.json({
    count: DESTINATIONS.length,
    destinations: DESTINATIONS,
  });
});

app.post("/api/blend", (req, res) => {
  const { person1: rawP1, person2: rawP2, days: rawDays } = req.body || {};

  if (!rawP1 || !rawP2) {
    return res.status(400).json({
      error: "Both 'person1' and 'person2' preference objects are required.",
    });
  }

  const person1 = normalizePref(rawP1, "Person 1");
  const person2 = normalizePref(rawP2, "Person 2");
  const parsedDays = Number(rawDays);
  const days = Number.isFinite(parsedDays) ? Math.max(1, Math.min(14, Math.round(parsedDays))) : 4;
  const logisticsCompatibility = calculateLogisticsCompatibility(person1, person2);

  // Filter out vetoed destinations
  const nonVetoed = DESTINATIONS.filter(
    (dest) =>
      !isDestinationVetoed(dest, person1.veto) &&
      !isDestinationVetoed(dest, person2.veto)
  );
  const vetoFallbackUsed = nonVetoed.length === 0;
  const candidatePool = vetoFallbackUsed ? DESTINATIONS : nonVetoed;

  const scored = candidatePool.map((dest) => {
    const person1Score = scoreDestinationForPerson(dest, person1);
    const person2Score = scoreDestinationForPerson(dest, person2);
    const harmonyScore = calculateHarmonyScore(person1Score, person2Score, logisticsCompatibility);
    const blendedItinerary = buildBlendedItinerary(dest, person1, person2, days);
    const logisticsBlend = buildLogisticsBlend(dest, person1, person2, days, logisticsCompatibility);
    const { hotelTotal, foodTotal, cabTotal, activitiesTotal, grandTotalForTwo } =
      logisticsBlend.detailedCostBreakdown;

    const mustHaveMatchedBy = [];
    if (matchesMustHave(dest, person1.mustHave)) mustHaveMatchedBy.push(person1.name);
    if (matchesMustHave(dest, person2.mustHave)) mustHaveMatchedBy.push(person2.name);

    return {
      id: dest.id,
      name: dest.name,
      country: dest.country,
      tagline: dest.tagline,
      imageUrl: dest.imageUrl,
      coordinates: dest.coordinates,
      originCoordinates: dest.originCoordinates,
      pinColor: dest.pinColor,
      tags: dest.tags,
      foodSpots: dest.foodSpots,
      estimatedCostPerPerson: dest.estimatedCostPerPerson,
      person1Score,
      person2Score,
      harmonyScore,
      mustHaveMatchedBy,
      totalCostEstimate: grandTotalForTwo,
      costPerPerson: Math.round(grandTotalForTwo / 2),
      costBreakdown: {
        currency: "INR",
        days,
        travelers: 2,
        accommodation: hotelTotal,
        foodAndDining: foodTotal,
        activitiesAndSightseeing: activitiesTotal,
        localTransport: cabTotal,
        totalForTwo: grandTotalForTwo,
      },
      logisticsBlend,
      blendedItinerary,
      itinerary: blendedItinerary,
    };
  });

  scored.sort((a, b) => {
    if (b.harmonyScore !== a.harmonyScore) return b.harmonyScore - a.harmonyScore;
    const mustDiff = b.mustHaveMatchedBy.length - a.mustHaveMatchedBy.length;
    if (mustDiff !== 0) return mustDiff;
    const minDiff = Math.min(b.person1Score, b.person2Score) - Math.min(a.person1Score, a.person2Score);
    if (minDiff !== 0) return minDiff;
    return b.person1Score + b.person2Score - (a.person1Score + a.person2Score);
  });

  const topMatches = scored.slice(0, 5);

  res.json({
    travelers: { person1, person2 },
    days,
    totalEvaluated: candidatePool.length,
    vetoedCount: DESTINATIONS.length - nonVetoed.length,
    vetoFallbackUsed,
    topDestinations: topMatches,
  });
});

app.post("/api/swap-activity", (req, res) => {
  const {
    destinationId,
    personKey,
    currentTitle = "",
    timeOfDay = "Afternoon",
    travelerName,
    preferredVibe = "",
    excludeTitles = [],
  } = req.body || {};

  if (!destinationId || (personKey !== "person1" && personKey !== "person2")) {
    return res.status(400).json({
      error: "Both 'destinationId' and 'personKey' ('person1' or 'person2') are required.",
    });
  }

  const dest = DESTINATIONS.find(
    (d) =>
      d.id.toLowerCase() === String(destinationId).trim().toLowerCase() ||
      d.name.toLowerCase() === String(destinationId).trim().toLowerCase()
  );

  if (!dest) {
    return res.status(404).json({ error: `Destination '${destinationId}' not found.` });
  }

  const primaryPool =
    personKey === "person1" ? dest.activities.person1Style : dest.activities.person2Style;
  const secondaryPool =
    personKey === "person1" ? dest.activities.person2Style : dest.activities.person1Style;

  const excluded = new Set(
    [currentTitle, ...(Array.isArray(excludeTitles) ? excludeTitles : [])]
      .filter(Boolean)
      .map((t) => String(t).toLowerCase())
  );

  const slotKey = String(timeOfDay).trim().toLowerCase();
  const vibeKey = String(preferredVibe).trim().toLowerCase();

  let candidates = primaryPool.filter((act) => !excluded.has(act.title.toLowerCase()));
  if (candidates.length === 0) {
    candidates = secondaryPool.filter((act) => !excluded.has(act.title.toLowerCase()));
  }
  if (candidates.length === 0) {
    candidates = primaryPool.filter((act) => act.title.toLowerCase() !== String(currentTitle).toLowerCase());
  }
  if (candidates.length === 0) {
    candidates = primaryPool;
  }

  const scored = candidates.map((item, idx) => {
    let rank = 0;
    if (item.bestTime === slotKey) rank += 4;
    if (vibeKey && item.vibe === vibeKey) rank += 3;
    return { item, rank, idx };
  });

  scored.sort((a, b) => b.rank - a.rank || a.idx - b.idx);
  const replacement = scored[0].item;
  const resolvedName =
    typeof travelerName === "string" && travelerName.trim()
      ? travelerName.trim()
      : personKey === "person1"
      ? "Person 1"
      : "Person 2";

  res.json({
    destinationId: dest.id,
    personKey,
    swappedActivity: {
      timeOfDay,
      title: replacement.title,
      description: replacement.description,
      vibe: replacement.vibe,
      forPerson: resolvedName,
      tag: `For ${resolvedName}`,
      pickedFor: personKey,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Dream Trip Blender backend running on http://localhost:${PORT}`);
});
