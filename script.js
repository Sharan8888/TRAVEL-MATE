/* ==========================================
   TravelMate Application Logic
   ========================================== */

// Destination Database
const DESTINATIONS = [
    { name: "Tokyo", country: "Japan", category: "Culture & Tech", costTier: "$$$", defaultLodging: 120, defaultFood: 45, defaultAct: 35 },
    { name: "Paris", country: "France", category: "Romantic", costTier: "$$$", defaultLodging: 150, defaultFood: 55, defaultAct: 40 },
    { name: "Bali", country: "Indonesia", category: "Tropical Escape", costTier: "$$", defaultLodging: 55, defaultFood: 20, defaultAct: 25 },
    { name: "Rome", country: "Italy", category: "Historical", costTier: "$$", defaultLodging: 110, defaultFood: 45, defaultAct: 30 },
    { name: "New York", country: "USA", category: "Metropolis", costTier: "$$$$", defaultLodging: 220, defaultFood: 60, defaultAct: 50 },
    { name: "Sydney", country: "Australia", category: "Coastal Vibe", costTier: "$$$", defaultLodging: 130, defaultFood: 50, defaultAct: 35 },
    { name: "Kyoto", country: "Japan", category: "Historical", costTier: "$$", defaultLodging: 95, defaultFood: 40, defaultAct: 25 },
    { name: "London", country: "UK", category: "Metropolis", costTier: "$$$$", defaultLodging: 180, defaultFood: 55, defaultAct: 40 },
    { name: "Barcelona", country: "Spain", category: "Coastal & Culture", costTier: "$$", defaultLodging: 100, defaultFood: 40, defaultAct: 30 },
    { name: "Maldives", country: "Maldives", category: "Tropical Escape", costTier: "$$$$", defaultLodging: 350, defaultFood: 80, defaultAct: 60 }
];

// Rich Activity Activities Database (Morning, Afternoon, Evening) for main destinations
const ACTIVITIES_DB = {
    Tokyo: {
        Adventure: [
            { time: "09:00 AM", title: "Shibuya Sky Climb", desc: "Ascend to the top deck of Shibuya Sky for a breathtaking 360-degree panoramic view of the metropolis morning rush." },
            { time: "02:00 PM", title: "Gundam Factory & Odaiba Tour", desc: "Head to Odaiba waterfront, view the massive giant robot statue, and rent a high-speed jet ski or ride coastal rollercoasters." },
            { time: "07:30 PM", title: "Shinjuku VR Zone & Arcade Crawl", desc: "Dive into cutting-edge VR gaming setups and retro multi-story arcades in the heart of Kabukicho." }
        ],
        Relaxation: [
            { time: "08:30 AM", title: "Stroll in Rikugien Gardens", desc: "Walk along quiet ponds and stone bridges. Experience traditional landscape design at its finest." },
            { time: "01:30 PM", title: "Hama-rikyu Garden Matcha Tea", desc: "Sit in a wooden teahouse floating on a tidal pond and sip hot matcha tea paired with seasonal wagashi sweets." },
            { time: "08:00 PM", title: "Thermae-Yu Onsen Bathing", desc: "Relax in natural hot spring waters piped in from Izu, soothing your feet and muscles after a day of walking." }
        ],
        Foodie: [
            { time: "06:00 AM", title: "Tsukiji Outer Market Food Tour", desc: "Eat fresh Uni (sea urchin), tamagoyaki (sweet omelets), and grilled wagyu skewers straight from market stalls." },
            { time: "01:00 PM", title: "Ramen Alley Crawl", desc: "Visit Tokyo Station's underground Ramen Street and taste rich Tonkotsu broth cooked for over 18 hours." },
            { time: "07:00 PM", title: "Omoide Yokocho Izakaya Dinner", desc: "Squeeze into a tiny, open-grill stall for charcoal-fired Yakitori (chicken skewers) and local draft beer in a nostalgic alleyway." }
        ],
        Culture: [
            { time: "09:30 AM", title: "Senso-ji Temple & Nakamise-dori", desc: "Pass through the Thunder Gate, burn incense for good health, and explore Tokyo's oldest Buddhist temple site." },
            { time: "02:00 PM", title: "Edo-Tokyo Museum Exploration", desc: "Walk through scale models of ancient Kabuki theaters and learn how a fishing village transformed into Tokyo." },
            { time: "06:00 PM", title: "Traditional Kabuki Performance", desc: "Watch a classical Japanese dance-drama performance characterized by elaborate make-up and stylized acting." }
        ],
        Nature: [
            { time: "07:00 AM", title: "Shinjuku Gyoen Jog & Walk", desc: "Wander through French formal, English landscape, and traditional Japanese gardens covered in local flora." },
            { time: "02:00 PM", title: "Ueno Park & Lotus Pond stroll", desc: "Browse tree-lined paths and watch local painters capture the giant lotus leaves at Shinobazu Pond." },
            { time: "06:30 PM", title: "Meguro River Sunset Walk", desc: "Stroll along the canal walls underneath weeping green trees (or cherry blossoms depending on the season)." }
        ]
    },
    Paris: {
        Adventure: [
            { time: "09:00 AM", title: "Eiffel Tower Stairs Ascent", desc: "Skip the lift and climb 674 steps up to the second floor of the iron tower, feeling the architectural scale on foot." },
            { time: "02:30 PM", title: "Catacombs Subterranean Tour", desc: "Explore the dark underground ossuary holding the remains of six million Parisians in a labyrinth of tunnels." },
            { time: "08:00 PM", title: "Seine Night Kayaking or Speedboat", desc: "Paddle under the historic arches of Pont Neuf as the monuments light up around you." }
        ],
        Relaxation: [
            { time: "09:30 AM", title: "Espresso at Café de Flore", desc: "Sit on the terrace of this iconic literary hub, sip café au lait, and watch Saint-Germain-des-Prés wake up." },
            { time: "01:00 PM", title: "Sunbathing in Jardin du Luxembourg", desc: "Grab one of the classic green metal chairs, relax by the Medici Fountain, and read a classic novel." },
            { time: "06:00 PM", title: "Seine River Sunset Cruise", desc: "Glide down the river on a glass-topped boat listening to soft jazz while sipping a glass of Champagne." }
        ],
        Foodie: [
            { time: "08:30 AM", title: "Croissant Baking Workshop", desc: "Learn the secrets of laminating dough and baking golden, flaky croissants from a master Parisian baker." },
            { time: "01:00 PM", title: "Marais Cheese & Wine Tasting", desc: "Descend into a 17th-century cellar to pair cured meats and local cheeses (Brie, Comté) with Bordeaux wines." },
            { time: "08:00 PM", title: "Classic French Bistro Dinner", desc: "Dine on Escargot, Duck Confit, and Crème Brûlée at a historic bistro with brass rails and vintage mirrors." }
        ],
        Culture: [
            { time: "09:00 AM", title: "Louvre Museum Masterpieces", desc: "Explore the vast gallery halls to view the Mona Lisa, Winged Victory, and the grand paintings of the French Renaissance." },
            { time: "02:00 PM", title: "Musée d'Orsay Impressionism", desc: "Admire works by Monet, Van Gogh, and Renoir inside a stunningly converted Beaux-Arts railway station." },
            { time: "08:30 PM", title: "Opera at Palais Garnier", desc: "Marvel at the marble grand staircase and Chagall-painted ceiling before enjoying a classical concert or ballet." }
        ],
        Nature: [
            { time: "09:00 AM", title: "Tuileries Garden Walk", desc: "Stroll along gravel paths flanking symmetric fountains and beautifully manicured rose beds." },
            { time: "02:00 PM", title: "Bois de Boulogne Lake Rowing", desc: "Rent a vintage wooden rowboat and glide around the peaceful lake surrounded by dense woodland." },
            { time: "06:30 PM", title: "Parc des Buttes-Chaumont Hike", desc: "Walk up the steep suspension bridge to the Temple de la Sibylle for an elevated view of Paris at dusk." }
        ]
    },
    Bali: {
        Adventure: [
            { time: "02:30 AM", title: "Mount Batur Sunrise Trekking", desc: "Hike up an active volcano under the stars to watch the sun rise over Lake Batur and surrounding clouds." },
            { time: "11:00 AM", title: "Ayung River White Water Rafting", desc: "Navigate wild class II & III rapids cutting through lush tropical rainforests and carved stone cliffs." },
            { time: "04:00 PM", title: "ATV Quad Biking in Ubud", desc: "Drive through wet mud tracks, bamboo forests, rice paddies, and natural limestone caves." }
        ],
        Relaxation: [
            { time: "08:30 AM", title: "Morning Yoga at The Yoga Barn", desc: "Align your mind and body in an open-air wooden shala surrounded by green tropical valleys." },
            { time: "02:00 PM", title: "Balinese Luxury Spa Session", desc: "Indulge in a 2-hour deep tissue massage, traditional body scrub, and a warm frangipani flower bath." },
            { time: "06:00 PM", title: "Jimbaran Beach Sunset Lounge", desc: "Sit on beanbags on the sand, watch waves lap the shore, and listen to acoustic guitar sets." }
        ],
        Foodie: [
            { time: "08:00 AM", title: "Balinese Cooking Class", desc: "Visit a local morning market to buy spices, then grind them on a stone pestle to cook Satay Lilit and Lawar." },
            { time: "01:00 PM", title: "Canggu Cafe Hopping", desc: "Enjoy colorful smoothie bowls, smashed avocado toast, and locally roasted organic Kintamani coffee." },
            { time: "07:00 PM", title: "Jimbaran Bay Seafood BBQ", desc: "Dine on grilled snapper, jumbo prawns, and calamari basted in spicy local sambal on the beach." }
        ],
        Culture: [
            { time: "09:00 AM", title: "Tirta Empul Holy Water Temple", desc: "Participate in a traditional purification ritual, stepping into stone pools fed by mountain springs." },
            { time: "02:00 PM", title: "Ubud Palace & Heritage Walk", desc: "Walk through royal courtyards and admire Balinese stone carvings and gates dating to the 1800s." },
            { time: "06:30 PM", title: "Uluwatu Cliffside Kecak Fire Dance", desc: "Watch an intense choral chant dance on a cliff edge backdropped by a dramatic Indian Ocean sunset." }
        ],
        Nature: [
            { time: "08:00 AM", title: "Tegallalang Rice Terraces", desc: "Walk down the green valleys and terraced hills, learning about the ancient Subak cooperative irrigation system." },
            { time: "01:30 PM", title: "Tegenungan Waterfall Dip", desc: "Swim in the large pool at the base of the waterfall, surrounded by dense green jungle cliffs." },
            { time: "06:00 PM", title: "Sacred Monkey Forest Walk", desc: "Wander through tall banyan trees, ancient mossy temples, and observe hundreds of playful grey macaques." }
        ]
    },
    Rome: {
        Adventure: [
            { time: "09:00 AM", title: "Appian Way Bike Tour", desc: "Rent a mountain bike and ride along the ancient Roman stone road, passing catacombs, tombs, and ruins." },
            { time: "02:00 PM", title: "Catacombs Subterranean Explorer", desc: "Go deep into the underground burial chambers of San Sebastiano to see ancient Christian wall inscriptions." },
            { time: "08:00 PM", title: "Tiber River Kayaking", desc: "Paddle down the river at dusk, passing beneath the ancient stone arches of Ponte Sant'Angelo." }
        ],
        Relaxation: [
            { time: "09:30 AM", title: "Coffee at Piazza Navona", desc: "Sit at an outdoor cafe tableside, sip double espresso, and admire Bernini's Fountain of the Four Rivers." },
            { time: "01:30 PM", title: "Villa Borghese Lake Rowing", desc: "Rent a boat on the small lake, rowing past the Temple of Asclepius under shady oak trees." },
            { time: "06:00 PM", title: "QC Termeroma Roman Baths", desc: "Soak in steam rooms, thermal pools, and bio-saunas modeled after ancient imperial Roman baths." }
        ],
        Foodie: [
            { time: "09:00 AM", title: "Espresso & Pastry Crawl", desc: "Visit historical coffee shops near the Pantheon and eat crispy cream-filled Maritozzo buns." },
            { time: "01:00 PM", title: "Trastevere Street Food Tour", desc: "Taste local delicacies like Suppli (fried rice balls with mozzarella), Porchetta, and artisanal pizza slices." },
            { time: "07:30 PM", title: "Pasta Making Class & Dining", desc: "Learn to knead flour and eggs to make authentic Tagliatelle, cook it with Cacio e Pepe sauce, and dine." }
        ],
        Culture: [
            { time: "08:30 AM", title: "Colosseum & Roman Forum Tour", desc: "Walk the path of gladiators inside the arena floor, then wander the temples of the ancient Roman Forum." },
            { time: "01:30 PM", title: "Vatican Museums & Sistine Chapel", desc: "Browse miles of art collections, culminating in Michelangelo's breathtaking ceiling frescoes." },
            { time: "06:00 PM", title: "Trevi Fountain Coin Toss", desc: "Stroll to the Baroque fountain, learn its history, and toss a coin over your shoulder to ensure your return." }
        ],
        Nature: [
            { time: "08:00 AM", title: "Villa Borghese Gardens Walk", desc: "Jog or stroll through Rome's largest landscaped park, filled with statues, busts, and temples." },
            { time: "01:00 PM", title: "Orto Botanico Greenhouse Tour", desc: "Explore the Botanical Gardens in Trastevere, boasting rare cacti, Japanese gardens, and tropical greenhouses." },
            { time: "06:30 PM", title: "Gianicolo Hill Sunset View", desc: "Walk up Janiculum hill to watch the sun set over the dome-studded skyline of historical Rome." }
        ]
    },
    "New York": {
        Adventure: [
            { time: "09:00 AM", title: "Walk the Brooklyn Bridge", desc: "Walk across the historic suspension bridge, dodging cyclists and enjoying skyline views." },
            { time: "02:00 PM", title: "The Edge Skywalk & Climb", desc: "Step out onto the highest outdoor sky deck in the Western Hemisphere, looking down 100 stories." },
            { time: "08:30 PM", title: "Times Square High-energy Walk", desc: "Walk through the neon billboards, climb the red steps, and feel the high-octane energy of the city." }
        ],
        Relaxation: [
            { time: "09:30 AM", title: "Picnic in Sheep Meadow", desc: "Spread a blanket on the grass in Central Park, soak up the sun, and enjoy views of midtown skyscrapers." },
            { time: "02:00 PM", title: "AIRE Ancient Baths Spa Session", desc: "Soak in hot, cold, and salted thermal baths inside a restored 1883 factory building lit by candles." },
            { time: "06:00 PM", title: "Rose Main Reading Room Stroll", desc: "Sit quietly in the majestic, wood-carved ceiling library reading room of the New York Public Library." }
        ],
        Foodie: [
            { time: "08:30 AM", title: "Bagel & Coffee Crawl", desc: "Get fresh hot-rolled bagels with lox and cream cheese from a classic Lower East Side shop." },
            { time: "01:00 PM", title: "Chelsea Market Tasting Crawl", desc: "Walk through the indoor market to taste lobster rolls, tacos, meat pies, and artisanal halva." },
            { time: "07:30 PM", title: "Michelin-star Fine Dining", desc: "Indulge in a premium tasting menu at a world-renowned restaurant in Tribeca or Midtown." }
        ],
        Culture: [
            { time: "09:30 AM", title: "Metropolitan Museum of Art Tour", desc: "Wander through thousands of years of human history, from Egyptian temples to contemporary art." },
            { time: "02:00 PM", title: "Statue of Liberty & Ellis Island", desc: "Take a ferry to Liberty Island, explore the pedestal museum, and read immigration records." },
            { time: "08:00 PM", title: "Broadway Show Performance", desc: "Watch a high-budget musical or award-winning drama in NYC's historic Theater District." }
        ],
        Nature: [
            { time: "08:00 AM", title: "Central Park Rowboat Rental", desc: "Rent a rowboat at Loeb Boathouse and explore the lake, rowing under stone arches and weeping willows." },
            { time: "01:30 PM", title: "The High Line Park Stroll", desc: "Walk along the converted elevated railway tracks, blooming with wildflowers and public art installations." },
            { time: "06:30 PM", title: "Hudson River Park Sunset Walk", desc: "Walk along the river bank piers to watch the sun sink below the Hudson River." }
        ]
    },
    Sydney: {
        Adventure: [
            { time: "08:30 AM", title: "Sydney Harbour BridgeClimb", desc: "Put on a safety harness and climb the steel arches of the bridge for a dizzying, spectacular view." },
            { time: "01:30 PM", title: "Bondi Beach Surfing Lesson", desc: "Learn to catch waves from local pros on the gold sands of Australia's most famous surf break." },
            { time: "05:00 PM", title: "Jet Boat Ride in Sydney Harbour", desc: "Experience 360-degree spins, power slides, and high speeds under the bridge on a speedboat." }
        ],
        Relaxation: [
            { time: "09:00 AM", title: "Lounging at Camp Cove Beach", desc: "Relax on the calm, flat-water beach inside Sydney Harbour, swimming in pristine turquoise waters." },
            { time: "02:00 PM", title: "Darling Harbour Spa Day", desc: "Relax with a Swedish massage and facial treatment looking out at the marina luxury yachts." },
            { time: "06:00 PM", title: "Sunset Ferry Ride to Manly", desc: "Take the iconic public ferry from Circular Quay, enjoying harbor sunset views and sea breezes." }
        ],
        Foodie: [
            { time: "08:30 AM", title: "Surry Hills Coffee Tasting", desc: "Explore local roasteries and cafes, enjoying a Flat White and gourmet breakfast boards." },
            { time: "12:30 PM", title: "Sydney Fish Market Feast", desc: "Browse stalls for fresh oysters, cooked lobster, sushi, and grilled garlic prawns, dining outdoors." },
            { time: "07:30 PM", title: "Harbour View Fine Dining", desc: "Enjoy contemporary Australian dining looking out at the glowing sails of the Opera House." }
        ],
        Culture: [
            { time: "09:30 AM", title: "Sydney Opera House Guided Tour", desc: "Step inside the iconic white sails to learn about the structural engineering and concert hall design." },
            { time: "02:00 PM", title: "Aboriginal Heritage Walk", desc: "Walk through the Royal Botanic Gardens with an indigenous guide to learn about traditional bush foods." },
            { time: "06:00 PM", title: "Art Gallery of NSW Tour", desc: "Explore extensive galleries showcasing Australian art, European masters, and Indigenous art." }
        ],
        Nature: [
            { time: "08:00 AM", title: "Bondi to Coogee Coastal Walk", desc: "Walk the cliff paths, looking down at ocean pools, sandstone cliffs, and pristine ocean bays." },
            { time: "01:30 PM", title: "Taronga Zoo Gondola & Walk", desc: "Take a ferry to the zoo, ride the cable car up, and walk past koalas, kangaroos, and platypuses." },
            { time: "06:30 PM", title: "Royal Botanic Garden Walk", desc: "Stroll around Mrs Macquarie's Point to watch the harbor lights turn on at twilight." }
        ]
    }
};

// Generic default templates for "Other" destinations typed by users
const GENERIC_ACTIVITIES = {
    Adventure: [
        { time: "09:00 AM", title: "Morning Outdoor Excursion", desc: "Embark on an active exploration of the local terrain, such as a guided hike, biking tour, or water sports activity." },
        { time: "02:00 PM", title: "Local Thrill Seek Activity", desc: "Check out a high-energy attraction in the region (ziplining, rock climbing, or speed boating)." },
        { time: "08:00 PM", title: "Night Walk or Exploration", desc: "Explore the dark streets or trails on a guided night tour to learn local legends and secrets." }
    ],
    Relaxation: [
        { time: "09:30 AM", title: "Leisurely Cafe Breakfast", desc: "Enjoy a long, slow breakfast at a local cafe, reading the news and watching the daily flow of local life." },
        { time: "02:00 PM", title: "Wellness Spa Treatment", desc: "Visit a highly rated local spa for a steam bath, massage, or thermal mineral pool soak." },
        { time: "06:00 PM", title: "Scenic Sunset Viewing Point", desc: "Travel to a recommended panoramic spot to watch the sun set with a relaxing drink." }
    ],
    Foodie: [
        { time: "09:00 AM", title: "Local Street Food Tasting", desc: "Visit a popular morning market or street vendor cluster to sample traditional breakfast foods." },
        { time: "01:00 PM", title: "Culinary Tasting Tour", desc: "Take a food walk through the culinary heart of the city, learning about spice profiles and histories." },
        { time: "07:30 PM", title: "Traditional Dinner Experience", desc: "Dine at a highly recommended local restaurant specializing in authentic regional cuisine." }
    ],
    Culture: [
        { time: "09:30 AM", title: "Historical Monument Tour", desc: "Visit the area's main historic site, landmark, temple, or cathedral to admire architectural details." },
        { time: "02:00 PM", title: "Museum or Gallery Visit", desc: "Explore the local history museum, cultural center, or art museum to understand regional heritage." },
        { time: "06:00 PM", title: "Traditional Cultural Performance", desc: "Attend a live performance, such as music, theatre, or dance showcasing local customs." }
    ],
    Nature: [
        { time: "08:00 AM", title: "Park or Botanical Walk", desc: "Take a refreshing walk through local gardens, public parks, or paths lined with native flora." },
        { time: "01:30 PM", title: "Scenic Wilderness Excursion", desc: "Travel to a nearby waterfall, lake, forest, or canyon for stunning landscape photography and nature connection." },
        { time: "06:00 PM", title: "Sunset River or Beach Walk", desc: "Enjoy a peaceful evening walk along the waterfront, observing the sunset over the horizon." }
    ]
};

// Global App State
let appState = {
    destination: '',
    startDate: '',
    endDate: '',
    durationDays: 5,
    groupSize: 1,
    accommodationLevel: 'budget',
    preferences: ['Adventure', 'Relaxation'],
    budget: {
        flights: 400,
        lodging: 50,
        food: 30,
        activities: 25,
        shopping: 100,
        total: 0,
        perPerson: 0
    },
    generatedItinerary: null
};

// DOM Elements
document.addEventListener("DOMContentLoaded", () => {
    // Navigation Scroll Listener
    const header = document.querySelector(".navbar-container");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Theme Toggle Logic
    const themeToggle = document.getElementById("themeToggle");
    const moonIcon = themeToggle.querySelector(".moon-icon");
    const sunIcon = themeToggle.querySelector(".sun-icon");

    // Check Local Storage for Theme
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
        document.body.classList.add("dark-theme");
        moonIcon.style.display = "none";
        sunIcon.style.display = "block";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        const isDark = document.body.classList.contains("dark-theme");
        localStorage.setItem("theme", isDark ? "dark" : "light");

        if (isDark) {
            moonIcon.style.display = "none";
            sunIcon.style.display = "block";
        } else {
            moonIcon.style.display = "block";
            sunIcon.style.display = "none";
        }
    });

    // Mobile Hamburger Menu Drawer Toggle
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileDrawer = document.getElementById("mobileDrawer");
    const menuIcon = mobileMenuBtn.querySelector(".menu-icon");
    const closeIcon = mobileMenuBtn.querySelector(".close-icon");

    mobileMenuBtn.addEventListener("click", () => {
        mobileDrawer.classList.toggle("open");
        const isOpen = mobileDrawer.classList.contains("open");
        
        if (isOpen) {
            menuIcon.style.display = "none";
            closeIcon.style.display = "block";
        } else {
            menuIcon.style.display = "block";
            closeIcon.style.display = "none";
        }
    });

    // Close drawer when link clicked
    document.querySelectorAll(".drawer-link").forEach(link => {
        link.addEventListener("click", () => {
            mobileDrawer.classList.remove("open");
            menuIcon.style.display = "block";
            closeIcon.style.display = "none";
        });
    });

    // Initialize Date Inputs to enforce valid entries
    const startDateInput = document.getElementById("startDate");
    const endDateInput = document.getElementById("endDate");
    const today = new Date().toISOString().split("T")[0];
    
    startDateInput.min = today;
    endDateInput.min = today;

    startDateInput.addEventListener("change", (e) => {
        endDateInput.min = e.target.value;
        if (endDateInput.value && endDateInput.value < e.target.value) {
            endDateInput.value = e.target.value;
        }
        calculateDates();
    });

    endDateInput.addEventListener("change", () => {
        calculateDates();
    });

    // Search Autocomplete Systems
    setupAutocomplete("searchInput", "suggestionsDropdown", handleHeroSearchSelect);
    setupAutocomplete("plannerDestination", "plannerSuggestions", handlePlannerDestinationSelect);

    // Hero Search Button Click Handler
    document.getElementById("searchBtn").addEventListener("click", () => {
        const searchVal = document.getElementById("searchInput").value.trim();
        if (searchVal) {
            loadDestinationToForm(searchVal);
        }
    });

    // Popular Tag Buttons
    document.querySelectorAll(".popular-tag-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const destName = btn.textContent;
            document.getElementById("searchInput").value = destName;
            loadDestinationToForm(destName);
        });
    });

    // Featured Destinations Cards Click
    document.querySelectorAll(".destination-card").forEach(card => {
        card.addEventListener("click", () => {
            const dest = card.getAttribute("data-destination");
            loadDestinationToForm(dest);
        });
    });

    // Trip specifications form Tag multi-select togglers
    const preferenceTagsContainer = document.getElementById("preferenceTags");
    preferenceTagsContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("pref-tag-btn")) {
            e.preventDefault();
            const btn = e.target;
            const pref = btn.getAttribute("data-pref");
            
            // Toggle active state
            if (btn.classList.contains("active")) {
                // Ensure at least one preference is selected
                const activeCount = preferenceTagsContainer.querySelectorAll(".pref-tag-btn.active").length;
                if (activeCount > 1) {
                    btn.classList.remove("active");
                    appState.preferences = appState.preferences.filter(p => p !== pref);
                } else {
                    alert("Please select at least one activity preference.");
                }
            } else {
                btn.classList.add("active");
                if (!appState.preferences.includes(pref)) {
                    appState.preferences.push(pref);
                }
            }
        }
    });

    // Radio Button Custom Cards Accommodation selector
    const radioCards = document.querySelectorAll(".radio-card");
    radioCards.forEach(card => {
        card.addEventListener("click", () => {
            radioCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            
            const radioInput = card.querySelector("input[type='radio']");
            radioInput.checked = true;
            
            appState.accommodationLevel = radioInput.value;
            applyAccommodationDefaults();
        });
    });

    // Budget Sliders Listeners
    setupBudgetSlider("flightSlider", "flightVal", "flights");
    setupBudgetSlider("lodgingSlider", "lodgingVal", "lodging");
    setupBudgetSlider("foodSlider", "foodVal", "food");
    setupBudgetSlider("activitiesSlider", "activitiesVal", "activities");
    setupBudgetSlider("shoppingSlider", "shoppingVal", "shopping");

    // Group Size Selector Change
    document.getElementById("groupSize").addEventListener("change", (e) => {
        appState.groupSize = parseInt(e.target.value);
        calculateBudget();
    });

    // Form Submit Event -> Itinerary Generator
    document.getElementById("tripForm").addEventListener("submit", (e) => {
        e.preventDefault();
        generateItinerary();
    });

    // Save Trip Button Handler
    document.getElementById("saveTripBtn").addEventListener("click", saveCurrentTrip);

    // Print Trip Button Handler
    document.getElementById("printTripBtn").addEventListener("click", () => {
        window.print();
    });

    // Contact Form submission
    const contactForm = document.getElementById("contactForm");
    const contactSuccessState = document.getElementById("contactSuccessState");
    const contactSubmitBtn = document.getElementById("contactSubmitBtn");
    
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        contactSubmitBtn.disabled = true;
        const spanText = contactSubmitBtn.querySelector("span");
        const originalText = spanText.textContent;
        spanText.textContent = "Sending...";
        
        // Mock API Network Delay
        setTimeout(() => {
            contactForm.style.display = "none";
            contactSuccessState.style.display = "flex";
            contactForm.reset();
            contactSubmitBtn.disabled = false;
            spanText.textContent = originalText;
        }, 1200);
    });

    document.getElementById("contactResetBtn").addEventListener("click", () => {
        contactSuccessState.style.display = "none";
        contactForm.style.display = "block";
    });

    // Load saved trips on boot
    loadSavedTrips();
    calculateBudget(); // Run initial budget calculations based on page defaults
});

/* Helper Functions */

// Enforce date calculation
function calculateDates() {
    const startVal = document.getElementById("startDate").value;
    const endVal = document.getElementById("endDate").value;
    
    if (startVal && endVal) {
        const start = new Date(startVal);
        const end = new Date(endVal);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // Inclusive of first day
        
        appState.startDate = startVal;
        appState.endDate = endVal;
        appState.durationDays = diffDays;
        
        calculateBudget();
    }
}

// Setup Autocomplete inputs
function setupAutocomplete(inputId, dropdownId, onSelectCallback) {
    const input = document.getElementById(inputId);
    const dropdown = document.getElementById(dropdownId);
    
    input.addEventListener("input", () => {
        const val = input.value.trim().toLowerCase();
        dropdown.innerHTML = "";
        
        if (!val) {
            dropdown.style.display = "none";
            return;
        }
        
        // Filter from database
        const matches = DESTINATIONS.filter(item => 
            item.name.toLowerCase().includes(val) || 
            item.country.toLowerCase().includes(val)
        );
        
        if (matches.length === 0) {
            dropdown.style.display = "none";
            return;
        }
        
        matches.forEach(match => {
            const item = document.createElement("div");
            item.className = "suggestion-item";
            item.innerHTML = `
                <i data-lucide="map-pin" class="suggestion-icon"></i>
                <div class="suggestion-details">
                    <span><strong>${match.name}</strong>, ${match.country}</span>
                    <span class="suggestion-country">${match.category} • Price: ${match.costTier}</span>
                </div>
            `;
            item.addEventListener("click", () => {
                input.value = `${match.name}, ${match.country}`;
                dropdown.style.display = "none";
                onSelectCallback(match);
            });
            dropdown.appendChild(item);
        });
        
        dropdown.style.display = "block";
        lucide.createIcons(); // refresh icons inside dropdown
    });
    
    // Close suggestions dropdown when clicking outside
    document.addEventListener("click", (e) => {
        if (e.target !== input && e.target !== dropdown && !dropdown.contains(e.target)) {
            dropdown.style.display = "none";
        }
    });
}

function handleHeroSearchSelect(match) {
    loadDestinationToForm(match.name);
}

function handlePlannerDestinationSelect(match) {
    appState.destination = match.name;
    applyDestinationDefaults(match);
}

// Pull destination details and prefill forms
function loadDestinationToForm(destName) {
    const formInput = document.getElementById("plannerDestination");
    
    // Find destination metadata in local DB
    const match = DESTINATIONS.find(d => d.name.toLowerCase() === destName.toLowerCase());
    
    if (match) {
        formInput.value = `${match.name}, ${match.country}`;
        appState.destination = match.name;
        applyDestinationDefaults(match);
    } else {
        formInput.value = destName;
        appState.destination = destName;
        // Generic defaults
        const genericMatch = { name: destName, defaultLodging: 80, defaultFood: 30, defaultAct: 20 };
        applyDestinationDefaults(genericMatch);
    }
    
    // Smooth scroll navigation to planner workspace
    document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
}

// Set slider averages based on destination choice
function applyDestinationDefaults(destObj) {
    // Reset inputs
    const flightSlider = document.getElementById("flightSlider");
    const lodgingSlider = document.getElementById("lodgingSlider");
    const foodSlider = document.getElementById("foodSlider");
    const activitiesSlider = document.getElementById("activitiesSlider");
    
    // Adjust sliders
    if (destObj.name === "Tokyo" || destObj.name === "Kyoto") {
        flightSlider.value = 800;
    } else if (destObj.name === "Bali") {
        flightSlider.value = 600;
    } else if (destObj.name === "Paris" || destObj.name === "London" || destObj.name === "Rome" || destObj.name === "Barcelona") {
        flightSlider.value = 500;
    } else if (destObj.name === "New York") {
        flightSlider.value = 300;
    } else if (destObj.name === "Sydney") {
        flightSlider.value = 1000;
    } else if (destObj.name === "Maldives") {
        flightSlider.value = 1200;
    } else {
        flightSlider.value = 400; // default generic flights
    }

    lodgingSlider.value = destObj.defaultLodging;
    foodSlider.value = destObj.defaultFood;
    activitiesSlider.value = destObj.defaultAct;
    
    // Apply changes to state
    appState.budget.flights = parseInt(flightSlider.value);
    appState.budget.lodging = parseInt(lodgingSlider.value);
    appState.budget.food = parseInt(foodSlider.value);
    appState.budget.activities = parseInt(activitiesSlider.value);
    
    // Trigger visual label shifts
    updateSliderLabel("flightSlider", "flightVal");
    updateSliderLabel("lodgingSlider", "lodgingVal");
    updateSliderLabel("foodSlider", "foodVal");
    updateSliderLabel("activitiesSlider", "activitiesVal");
    
    calculateBudget();
}

// Set slider averages based on accommodation tier selected
function applyAccommodationDefaults() {
    const lodgingSlider = document.getElementById("lodgingSlider");
    const currentLodgingVal = parseInt(lodgingSlider.value);
    
    // Scaling multiplier
    let baseRate = 80;
    
    const match = DESTINATIONS.find(d => d.name.toLowerCase() === appState.destination.toLowerCase());
    if (match) {
        baseRate = match.defaultLodging;
    }
    
    if (appState.accommodationLevel === 'budget') {
        lodgingSlider.value = Math.max(15, Math.round(baseRate * 0.45));
    } else if (appState.accommodationLevel === 'midrange') {
        lodgingSlider.value = baseRate;
    } else if (appState.accommodationLevel === 'luxury') {
        lodgingSlider.value = Math.round(baseRate * 2.2);
    }
    
    appState.budget.lodging = parseInt(lodgingSlider.value);
    updateSliderLabel("lodgingSlider", "lodgingVal");
    calculateBudget();
}

// Bind sliders to visual value labels
function setupBudgetSlider(sliderId, labelId, stateField) {
    const slider = document.getElementById(sliderId);
    
    slider.addEventListener("input", () => {
        updateSliderLabel(sliderId, labelId);
        appState.budget[stateField] = parseInt(slider.value);
        calculateBudget();
    });
}

function updateSliderLabel(sliderId, labelId) {
    const slider = document.getElementById(sliderId);
    const label = document.getElementById(labelId);
    label.textContent = `$${slider.value}`;
}

// Budget Calculation Engine
function calculateBudget() {
    const flights = appState.budget.flights;
    const lodging = appState.budget.lodging;
    const food = appState.budget.food;
    const activities = appState.budget.activities;
    const shopping = appState.budget.shopping;
    
    const days = appState.durationDays;
    const groupSize = appState.groupSize;
    const nights = Math.max(1, days - 1);
    
    // Lodge room allocation rule: Assume 1 hotel room for every 2 people in the group
    const rooms = Math.ceil(groupSize / 2);
    
    // Calculates
    const flightsTotal = flights * groupSize;
    const lodgingTotal = lodging * nights * rooms;
    const foodTotal = food * days * groupSize;
    const activitiesTotal = activities * days * groupSize;
    const shoppingTotal = shopping; // total general extras
    
    const grandTotal = flightsTotal + lodgingTotal + foodTotal + activitiesTotal + shoppingTotal;
    const perPerson = Math.round(grandTotal / groupSize);
    
    appState.budget.total = grandTotal;
    appState.budget.perPerson = perPerson;
    
    // Update DOM texts
    document.getElementById("totalAmount").textContent = `$${grandTotal.toLocaleString()}`;
    document.getElementById("perPersonAmount").textContent = `($${perPerson.toLocaleString()} per person)`;
    
    // Update visual Stack Progress bar
    updateProgressBarChart(flightsTotal, lodgingTotal, foodTotal, activitiesTotal, shoppingTotal, grandTotal);
}

// Update Stack progress bar sizes
function updateProgressBarChart(fl, lo, fo, ac, sh, total) {
    const flightsBar = document.querySelector(".bar-segment.flights");
    const lodgingBar = document.querySelector(".bar-segment.lodging");
    const foodBar = document.querySelector(".bar-segment.food");
    const activitiesBar = document.querySelector(".bar-segment.activities");
    const shoppingBar = document.querySelector(".bar-segment.shopping");
    
    if (total === 0) {
        flightsBar.style.width = "0%";
        lodgingBar.style.width = "0%";
        foodBar.style.width = "0%";
        activitiesBar.style.width = "0%";
        shoppingBar.style.width = "0%";
        return;
    }
    
    const flPct = (fl / total) * 100;
    const loPct = (lo / total) * 100;
    const foPct = (fo / total) * 100;
    const acPct = (ac / total) * 100;
    const shPct = (sh / total) * 100;
    
    flightsBar.style.width = `${flPct}%`;
    lodgingBar.style.width = `${loPct}%`;
    foodBar.style.width = `${foPct}%`;
    activitiesBar.style.width = `${acPct}%`;
    shoppingBar.style.width = `${shPct}%`;
    
    // Set HTML titles dynamically to show values on hover
    flightsBar.title = `Flights: $${fl.toLocaleString()} (${Math.round(flPct)}%)`;
    lodgingBar.title = `Lodging: $${lo.toLocaleString()} (${Math.round(loPct)}%)`;
    foodBar.title = `Food: $${fo.toLocaleString()} (${Math.round(foPct)}%)`;
    activitiesBar.title = `Activities: $${ac.toLocaleString()} (${Math.round(acPct)}%)`;
    shoppingBar.title = `Shopping: $${sh.toLocaleString()} (${Math.round(shPct)}%)`;
}

// Day-wise Itinerary Generator Engine
function generateItinerary() {
    const destInput = document.getElementById("plannerDestination").value.trim();
    if (!destInput) return;
    
    // Enforce form inputs
    const startVal = document.getElementById("startDate").value;
    const endVal = document.getElementById("endDate").value;
    
    if (!startVal || !endVal) {
        alert("Please select trip start and end dates to map itinerary days.");
        return;
    }
    
    const destName = appState.destination || destInput.split(",")[0].trim();
    appState.destination = destName;
    
    // Fetch matched templates
    let destActivities = ACTIVITIES_DB[destName];
    let isGeneric = false;
    
    if (!destActivities) {
        destActivities = GENERIC_ACTIVITIES;
        isGeneric = true;
    }
    
    // Calculate total days
    calculateDates();
    const days = appState.durationDays;
    
    const itinerary = [];
    const prefs = appState.preferences;
    
    // Compile activities day by day
    for (let d = 1; d <= days; d++) {
        // Choose a dynamic primary theme tag for the day based on user preference array
        const activePref = prefs[(d - 1) % prefs.length];
        
        // Grab theme pool
        let themePool = destActivities[activePref] || destActivities["Relaxation"];
        
        // Select morning, afternoon, evening activities
        // Rotate indices to prevent duplicate activities if trip is very long
        const morningIndex = (d - 1) % themePool.length;
        const morningAct = themePool[morningIndex];
        
        // Grab afternoon activity from another theme if possible to add diversity
        const secondaryPref = prefs[d % prefs.length];
        const secondaryPool = destActivities[secondaryPref] || destActivities["Adventure"];
        const afternoonIndex = Math.floor((d - 1) / 2) % secondaryPool.length;
        const afternoonAct = secondaryPool[afternoonIndex];
        
        // Grab evening activity from food category if selected, otherwise generic/rotating
        let eveningAct;
        if (prefs.includes("Foodie") && destActivities["Foodie"]) {
            const foodieIndex = (d - 1) % destActivities["Foodie"].length;
            eveningAct = destActivities["Foodie"][foodieIndex];
        } else {
            const tertiaryPref = prefs[(d + 1) % prefs.length];
            const tertiaryPool = destActivities[tertiaryPref] || destActivities["Nature"];
            const eveningIndex = (d - 1) % tertiaryPool.length;
            eveningAct = tertiaryPool[eveningIndex];
        }
        
        itinerary.push({
            dayNumber: d,
            theme: activePref,
            activities: [
                { time: morningAct.time, title: morningAct.title, desc: morningAct.desc, period: "Morning", completed: false },
                { time: afternoonAct.time, title: afternoonAct.title, desc: afternoonAct.desc, period: "Afternoon", completed: false },
                { time: eveningAct.time, title: eveningAct.title, desc: eveningAct.desc, period: "Evening", completed: false }
            ]
        });
    }
    
    appState.generatedItinerary = itinerary;
    
    // Render Itinerary Cards
    renderItineraryHTML();
    
    // Open first day accordion by default
    setTimeout(() => {
        const firstDay = document.querySelector(".itinerary-day-wrapper");
        if (firstDay) {
            toggleDayAccordion(firstDay);
        }
    }, 100);
}

// Render dynamic HTML elements into Itinerary Section
function renderItineraryHTML() {
    const itinerarySection = document.getElementById("itinerarySection");
    const badge = document.getElementById("itineraryBadge");
    const heading = document.getElementById("itineraryMainHeading");
    const dates = document.getElementById("itineraryDateRange");
    const timeline = document.getElementById("daysTimeline");
    
    badge.textContent = `${appState.destination} ${appState.preferences.join(" & ")}`;
    heading.textContent = `Custom Itinerary for ${appState.destination}`;
    
    // Format Dates legibly
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const startFmt = new Date(appState.startDate).toLocaleDateString('en-US', options);
    const endFmt = new Date(appState.endDate).toLocaleDateString('en-US', options);
    dates.innerHTML = `<i data-lucide="calendar"></i> ${startFmt} - ${endFmt} (${appState.durationDays} Days)`;
    
    // Inject Days
    timeline.innerHTML = "";
    appState.generatedItinerary.forEach((day, dIdx) => {
        const dayWrapper = document.createElement("div");
        dayWrapper.className = "itinerary-day-wrapper";
        dayWrapper.setAttribute("data-day-idx", dIdx);
        
        // Generate activity items HTML
        let activitiesHTML = "";
        day.activities.forEach((act, aIdx) => {
            let periodIcon = "coffee";
            if (act.period === "Afternoon") periodIcon = "sun";
            if (act.period === "Evening") periodIcon = "moon";
            
            activitiesHTML += `
                <div class="timeline-item ${act.completed ? 'completed' : ''}" data-act-idx="${aIdx}">
                    <div class="timeline-dot-wrapper">
                        <div class="timeline-dot">
                            <i data-lucide="${periodIcon}"></i>
                        </div>
                    </div>
                    <div class="timeline-details">
                        <span class="timeline-time">${act.time} — ${act.period}</span>
                        <div class="timeline-act-title">
                            <h5>${act.title}</h5>
                            <button class="checkbox-btn" aria-label="Mark completed" title="Toggle Completion">
                                <i data-lucide="${act.completed ? 'check-square' : 'square'}"></i>
                            </button>
                        </div>
                        <p class="timeline-act-desc">${act.desc}</p>
                    </div>
                </div>
            `;
        });
        
        dayWrapper.innerHTML = `
            <div class="itinerary-day-header">
                <div class="day-header-left">
                    <div class="day-badge">D${day.dayNumber}</div>
                    <div class="day-title-text">
                        <h4>Day ${day.dayNumber} Itinerary</h4>
                        <span class="day-theme-tag"><i data-lucide="sparkles" style="width: 12px; height: 12px; display: inline; vertical-align: middle;"></i> Theme Focus: ${day.theme}</span>
                    </div>
                </div>
                <div class="day-header-right">
                    <i data-lucide="chevron-down" class="day-chevron"></i>
                </div>
            </div>
            <div class="itinerary-day-content">
                <div class="day-timeline-inner">
                    ${activitiesHTML}
                </div>
            </div>
        `;
        
        // Attach click triggers to Day header accordion
        dayWrapper.querySelector(".itinerary-day-header").addEventListener("click", () => {
            toggleDayAccordion(dayWrapper);
        });
        
        // Attach checkbox button triggers
        dayWrapper.querySelectorAll(".checkbox-btn").forEach((chkBtn) => {
            chkBtn.addEventListener("click", (e) => {
                e.stopPropagation(); // prevent accordion toggling
                const timelineItem = chkBtn.closest(".timeline-item");
                const actIdx = parseInt(timelineItem.getAttribute("data-act-idx"));
                
                // Toggle state
                const isCompleted = !day.activities[actIdx].completed;
                day.activities[actIdx].completed = isCompleted;
                
                if (isCompleted) {
                    timelineItem.classList.add("completed");
                    chkBtn.innerHTML = `<i data-lucide="check-square"></i>`;
                } else {
                    timelineItem.classList.remove("completed");
                    chkBtn.innerHTML = `<i data-lucide="square"></i>`;
                }
                
                lucide.createIcons(); // refresh icons inside checked item
            });
        });
        
        timeline.appendChild(dayWrapper);
    });
    
    // Refresh Icons inside generated contents
    lucide.createIcons();
    
    // Make section visible
    itinerarySection.style.display = "block";
    
    // Scroll down to itinerary header
    itinerarySection.scrollIntoView({ behavior: "smooth" });
}

// Toggle accordion sliding animation height
function toggleDayAccordion(dayWrapper) {
    const content = dayWrapper.querySelector(".itinerary-day-content");
    const allWrappers = document.querySelectorAll(".itinerary-day-wrapper");
    
    // Close other day accordions for single-view cleanliness
    allWrappers.forEach(w => {
        if (w !== dayWrapper && w.classList.contains("open")) {
            w.classList.remove("open");
            w.querySelector(".itinerary-day-content").style.maxHeight = "0px";
        }
    });

    dayWrapper.classList.toggle("open");
    const isOpen = dayWrapper.classList.contains("open");
    
    if (isOpen) {
        // Enforce slide-down height calculation
        content.style.maxHeight = `${content.scrollHeight}px`;
    } else {
        content.style.maxHeight = "0px";
    }
}

// Local Storage Systems

// Save completed trip plan to localStorage
function saveCurrentTrip() {
    if (!appState.destination || !appState.generatedItinerary) return;
    
    // Check if dates exist
    if (!appState.startDate || !appState.endDate) return;
    
    const savedTripsStr = localStorage.getItem("saved_trips");
    let savedTrips = [];
    
    if (savedTripsStr) {
        savedTrips = JSON.parse(savedTripsStr);
    }
    
    // Check for duplicates (same destination and dates)
    const duplicateIdx = savedTrips.findIndex(t => 
        t.destination.toLowerCase() === appState.destination.toLowerCase() && 
        t.startDate === appState.startDate && 
        t.endDate === appState.endDate
    );
    
    const tripToSave = {
        id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
        destination: appState.destination,
        startDate: appState.startDate,
        endDate: appState.endDate,
        durationDays: appState.durationDays,
        groupSize: appState.groupSize,
        accommodationLevel: appState.accommodationLevel,
        preferences: [...appState.preferences],
        budget: { ...appState.budget },
        itinerary: JSON.parse(JSON.stringify(appState.generatedItinerary)) // deep clone activities
    };
    
    if (duplicateIdx !== -1) {
        // Overwrite duplicate
        savedTrips[duplicateIdx] = tripToSave;
        alert(`Overwrote existing plan for ${appState.destination}!`);
    } else {
        savedTrips.push(tripToSave);
        alert(`Successfully saved plan for ${appState.destination} to My Trips!`);
    }
    
    localStorage.setItem("saved_trips", JSON.stringify(savedTrips));
    loadSavedTrips(); // Refresh saved trips list displays
}

// Load saved trips list display
function loadSavedTrips() {
    const emptyState = document.getElementById("savedTripsEmpty");
    const grid = document.getElementById("savedTripsGrid");
    
    const savedTripsStr = localStorage.getItem("saved_trips");
    let savedTrips = [];
    
    if (savedTripsStr) {
        savedTrips = JSON.parse(savedTripsStr);
    }
    
    if (savedTrips.length === 0) {
        emptyState.style.display = "flex";
        grid.style.display = "none";
        return;
    }
    
    emptyState.style.display = "none";
    grid.innerHTML = "";
    
    // Reverse display order (newest first)
    savedTrips.slice().reverse().forEach(trip => {
        const card = document.createElement("div");
        card.className = "saved-trip-card glass-container";
        
        // Format Dates
        const options = { month: 'short', day: 'numeric' };
        const start = new Date(trip.startDate).toLocaleDateString('en-US', options);
        const end = new Date(trip.endDate).toLocaleDateString('en-US', options);
        const yr = new Date(trip.startDate).getFullYear();
        
        card.innerHTML = `
            <div class="saved-trip-meta">
                <div>
                    <h4 class="saved-trip-dest">${trip.destination}</h4>
                    <span class="saved-trip-dates"><i data-lucide="calendar" style="width: 14px; height: 14px;"></i> ${start} - ${end}, ${yr}</span>
                </div>
                <span class="saved-trip-days">${trip.durationDays} Days</span>
            </div>
            
            <div class="saved-trip-details">
                <div class="saved-trip-detail-item">
                    <span>Total Cost</span>
                    <strong>$${trip.budget.total.toLocaleString()}</strong>
                </div>
                <div class="saved-trip-detail-item">
                    <span>Group Size</span>
                    <strong>${trip.groupSize} Person(s)</strong>
                </div>
            </div>
            
            <div class="saved-trip-actions">
                <button class="btn btn-secondary btn-load" data-id="${trip.id}">Load Plan</button>
                <button class="btn btn-delete" data-id="${trip.id}"><i data-lucide="trash-2"></i></button>
            </div>
        `;
        
        // Click handlers for card buttons
        card.querySelector(".btn-load").addEventListener("click", () => {
            loadSavedTripToState(trip.id);
        });
        
        card.querySelector(".btn-delete").addEventListener("click", () => {
            deleteSavedTrip(trip.id);
        });
        
        grid.appendChild(card);
    });
    
    grid.style.display = "grid";
    lucide.createIcons(); // refresh icons inside grid
}

// Load a specific trip back into form values and regenerate Itinerary
function loadSavedTripToState(tripId) {
    const savedTripsStr = localStorage.getItem("saved_trips");
    if (!savedTripsStr) return;
    
    const savedTrips = JSON.parse(savedTripsStr);
    const trip = savedTrips.find(t => t.id === tripId);
    
    if (!trip) return;
    
    // Restore state values
    appState = {
        destination: trip.destination,
        startDate: trip.startDate,
        endDate: trip.endDate,
        durationDays: trip.durationDays,
        groupSize: trip.groupSize,
        accommodationLevel: trip.accommodationLevel,
        preferences: [...trip.preferences],
        budget: { ...trip.budget },
        generatedItinerary: JSON.parse(JSON.stringify(trip.itinerary))
    };
    
    // Prefill form inputs DOM
    document.getElementById("plannerDestination").value = trip.destination;
    document.getElementById("startDate").value = trip.startDate;
    document.getElementById("endDate").value = trip.endDate;
    document.getElementById("groupSize").value = trip.groupSize.toString();
    
    // Sync accommodation radio visual classes
    const radioCards = document.querySelectorAll(".radio-card");
    radioCards.forEach(card => {
        const input = card.querySelector("input[type='radio']");
        if (input.value === trip.accommodationLevel) {
            card.classList.add("active");
            input.checked = true;
        } else {
            card.classList.remove("active");
        }
    });
    
    // Sync activity preference tags visual classes
    const prefTags = document.querySelectorAll(".pref-tag-btn");
    prefTags.forEach(btn => {
        const pref = btn.getAttribute("data-pref");
        if (trip.preferences.includes(pref)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    
    // Sync budget sliders
    document.getElementById("flightSlider").value = trip.budget.flights;
    document.getElementById("lodgingSlider").value = trip.budget.lodging;
    document.getElementById("foodSlider").value = trip.budget.food;
    document.getElementById("activitiesSlider").value = trip.budget.activities;
    document.getElementById("shoppingSlider").value = trip.budget.shopping;
    
    // Refresh slider labels
    updateSliderLabel("flightSlider", "flightVal");
    updateSliderLabel("lodgingSlider", "lodgingVal");
    updateSliderLabel("foodSlider", "foodVal");
    updateSliderLabel("activitiesSlider", "activitiesVal");
    updateSliderLabel("shoppingSlider", "shoppingVal");
    
    // Refresh calculations
    calculateBudget();
    
    // Render Itinerary list display
    renderItineraryHTML();
    
    // Open first day accordion by default
    setTimeout(() => {
        const firstDay = document.querySelector(".itinerary-day-wrapper");
        if (firstDay) {
            toggleDayAccordion(firstDay);
        }
    }, 100);
    
    // Alert and scroll down
    alert(`Loaded saved plan for ${trip.destination}!`);
    document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
}

// Delete saved trip from localStorage
function deleteSavedTrip(tripId) {
    const savedTripsStr = localStorage.getItem("saved_trips");
    if (!savedTripsStr) return;
    
    let savedTrips = JSON.parse(savedTripsStr);
    
    // Filter out item
    const tripToDelete = savedTrips.find(t => t.id === tripId);
    if (!tripToDelete) return;
    
    const confirmDelete = confirm(`Are you sure you want to delete your trip to ${tripToDelete.destination}?`);
    if (!confirmDelete) return;
    
    savedTrips = savedTrips.filter(t => t.id !== tripId);
    
    localStorage.setItem("saved_trips", JSON.stringify(savedTrips));
    loadSavedTrips(); // Refresh saved trips list displays
}
