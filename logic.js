// ===================================================
//  IdeaForge PK — Pakistan Startup Idea Generator
// ===================================================

// ====== DATA: Pakistan Startup Ideas Database ======
const ideasDatabase = {
    agritech: [
        {
            title: "KisanConnect",
            description: "A mobile-first marketplace that connects Pakistani farmers in Punjab and Sindh directly with urban buyers, eliminating middlemen (arthis). Uses AI-powered price prediction based on mandi rates, weather data, and crop cycles. Supports Urdu/Punjabi voice interface for low-literacy farmers and integrates JazzCash/Easypaisa for instant payments.",
            industry: "AgriTech",
            market: "B2B2C",
            scores: { innovation: 85, feasibility: 78, marketSize: 92, profitability: 76 },
            targetAudience: ["Small-scale farmers (5-50 acres)", "Urban grocery retailers and restaurants", "Agricultural cooperatives", "Export houses and food processors"],
            revenueStreams: ["Transaction commission (2-4%)", "Premium listings for bulk sellers", "Logistics coordination fees", "Crop advisory subscription (PKR 500/mo)"],
            marketOpportunities: ["Agriculture is 23% of Pakistan's GDP (PKR 18T)", "42M farmers with limited market access", "Post-harvest losses of 30-40% due to supply chain gaps", "Government Digital Pakistan initiative supporting AgriTech"],
            keyRisks: ["Low smartphone penetration in rural areas", "Trust deficit among traditional farmers", "Seasonal revenue fluctuations", "Logistics infrastructure in remote areas"],
            mission: "To empower every Pakistani farmer with fair market access and transparent pricing, eliminating exploitative middlemen through technology.",
            phases: {
                phase1: ["Launch MVP in 5 districts of Punjab", "Onboard 2,000 farmers via on-ground agents", "Integrate JazzCash & Easypaisa payments", "Build Urdu voice-based interface"],
                phase2: ["Expand to Sindh and KPK", "Add cold chain logistics partnerships", "Launch crop advisory AI module", "Reach 15,000 active farmers"],
                phase3: ["Cover all 4 provinces + Gilgit-Baltistan", "Launch export facilitation module", "Partner with PAFDA and agriculture banks", "Target PKR 5 Crore monthly GMV"]
            },
            financials: { year1Revenue: "PKR 60 Lakh", year2Revenue: "PKR 3.5 Crore", year3Revenue: "PKR 18 Crore", breakeven: "Month 16" },
            competitors: [
                { name: "Tazah Technologies", strength: "Strong B2B fresh produce supply chain", weakness: "Limited farmer-facing features" },
                { name: "CropIn (India)", strength: "Proven AgriTech model in South Asia", weakness: "Not localized for Pakistan's mandi system" },
                { name: "Farmdar", strength: "Satellite-based crop monitoring", weakness: "No marketplace or payment features" },
                { name: "BaKhabar Kissan", strength: "Good content and advisory platform", weakness: "No transaction or logistics capability" }
            ],
            techStack: [
                { category: "Backend", tools: "Node.js, Express, PostgreSQL, Redis" },
                { category: "AI/ML", tools: "Python, Prophet, TensorFlow Lite" },
                { category: "Mobile", tools: "React Native, Expo, Firebase" },
                { category: "Payments", tools: "JazzCash API, Easypaisa API, Stripe PK" }
            ]
        },
        {
            title: "CropGuard AI",
            description: "An AI-powered crop disease detection and advisory platform built for Pakistani farmers. Farmers take a photo of their crop using a basic smartphone, and the AI instantly identifies diseases, pests, and nutrient deficiencies — providing treatment recommendations in Urdu with local pesticide brand names and dosages available at nearby dealers.",
            industry: "AgriTech",
            market: "B2C",
            scores: { innovation: 88, feasibility: 80, marketSize: 85, profitability: 70 },
            targetAudience: ["Smallholder farmers across Pakistan", "Agricultural extension workers", "Pesticide dealers and agri-input shops", "Provincial agriculture departments"],
            revenueStreams: ["Freemium app (PKR 200/mo premium)", "Agri-input company advertising", "Data licensing to research institutions", "Government contract for extension services"],
            marketOpportunities: ["Crop losses of PKR 500B+ annually from pests/diseases", "65M+ smartphone users in rural Pakistan", "Only 1 agriculture extension worker per 2,000 farmers", "USAID and World Bank funding for digital agriculture"],
            keyRisks: ["AI accuracy across diverse Pakistani crops", "Internet connectivity in remote areas (offline mode needed)", "Farmer willingness to pay for digital services", "Competition from free government advisory services"],
            mission: "To put an AI crop doctor in every Pakistani farmer's pocket, preventing billions in crop losses through instant, accurate disease detection.",
            phases: {
                phase1: ["Train AI on 15 major Pakistani crops", "Launch Android app with offline capability", "Partner with 5 agriculture universities for data", "Pilot in 3 districts of Punjab"],
                phase2: ["Expand to 50+ crop varieties", "Add weather-based disease prediction", "Integrate with local pesticide dealer network", "Reach 100,000 downloads"],
                phase3: ["Launch satellite-based field health monitoring", "Add yield prediction features", "Partner with crop insurance providers", "Expand to Central Asian markets"]
            },
            financials: { year1Revenue: "PKR 35 Lakh", year2Revenue: "PKR 2.2 Crore", year3Revenue: "PKR 12 Crore", breakeven: "Month 20" },
            competitors: [
                { name: "Plantix", strength: "Established global crop disease AI", weakness: "Generic advice, not Pakistan-specific" },
                { name: "Farmdar", strength: "Satellite imagery for Pakistan farms", weakness: "No disease detection at plant level" },
                { name: "AgriApp (India)", strength: "Comprehensive farming app", weakness: "India-focused, no Urdu support" },
                { name: "CABI PlantWise", strength: "Extensive plant health database", weakness: "Not mobile-first, complex interface" }
            ],
            techStack: [
                { category: "AI/ML", tools: "PyTorch, YOLOv8, MobileNet, ONNX Runtime" },
                { category: "Backend", tools: "FastAPI, PostgreSQL, Celery, MinIO" },
                { category: "Mobile", tools: "Flutter, TFLite, SQLite (offline)" },
                { category: "Infrastructure", tools: "AWS, CloudFront CDN, Firebase" }
            ]
        }
    ],
    islamicfintech: [
        {
            title: "HalalPay",
            description: "Pakistan's first fully Sharia-compliant digital wallet and micro-lending platform, certified by leading Pakistani Sharia scholars. Offers interest-free Murabaha-based micro-loans (up to PKR 200K), Takaful micro-insurance, and halal investment options — all through a mobile app designed for Pakistan's 97% Muslim population.",
            industry: "Islamic FinTech",
            market: "B2C",
            scores: { innovation: 90, feasibility: 73, marketSize: 94, profitability: 80 },
            targetAudience: ["Unbanked population (100M+ Pakistanis)", "Small shopkeepers and vendors", "Religious-conscious middle class", "Women entrepreneurs in home-based businesses"],
            revenueStreams: ["Murabaha profit margin (8-12%)", "Transaction fees on P2P transfers", "Takaful premium commissions", "Merchant payment processing fees"],
            marketOpportunities: ["100M+ unbanked adults in Pakistan", "Islamic banking growing at 30% CAGR in Pakistan", "SBP pushing for 30% Islamic banking share by 2025", "JazzCash/Easypaisa proved mobile money viability"],
            keyRisks: ["SBP regulatory approval process", "Sharia compliance certification complexity", "Competition from established mobile wallets", "Agent network establishment costs"],
            mission: "To bring Sharia-compliant financial services to every Pakistani, ensuring no one is excluded from the financial system due to religious beliefs.",
            phases: {
                phase1: ["Obtain SBP EMI license", "Build Sharia advisory board (3 scholars)", "Launch digital wallet with P2P transfers", "Establish 500 agent locations in Punjab"],
                phase2: ["Launch Murabaha micro-lending product", "Add Takaful micro-insurance", "Expand agent network to 3,000 across Pakistan", "Reach 500K registered users"],
                phase3: ["Launch halal investment products", "Add QR-based merchant payments", "Partner with Islamic banks for co-lending", "Target 2M active users"]
            },
            financials: { year1Revenue: "PKR 80 Lakh", year2Revenue: "PKR 5 Crore", year3Revenue: "PKR 25 Crore", breakeven: "Month 18" },
            competitors: [
                { name: "JazzCash", strength: "50M+ users, massive agent network", weakness: "Not Sharia-compliant, conventional model" },
                { name: "Easypaisa", strength: "Established brand, Telenor backing", weakness: "No Islamic finance products" },
                { name: "SadaPay", strength: "Modern UX, tech-savvy audience", weakness: "No Sharia focus, limited lending" },
                { name: "NayaPay", strength: "Business-focused payments", weakness: "Urban-only, not Islamic-focused" }
            ],
            techStack: [
                { category: "Backend", tools: "Java Spring Boot, PostgreSQL, Kafka" },
                { category: "Security", tools: "PCI-DSS compliance, AES-256, HSM" },
                { category: "Mobile", tools: "Kotlin (Android), Swift (iOS), Firebase" },
                { category: "Infrastructure", tools: "AWS PK Region, Kubernetes, Terraform" }
            ]
        },
        {
            title: "ZakatFlow",
            description: "An automated Zakat calculation, collection, and transparent distribution platform. Integrates with bank accounts, real estate records, and gold prices to automatically calculate Zakat obligations. Connects donors with verified NGOs and individual recipients, with blockchain-based tracking so donors can see exactly where their Zakat goes.",
            industry: "Islamic FinTech",
            market: "B2C",
            scores: { innovation: 86, feasibility: 80, marketSize: 83, profitability: 68 },
            targetAudience: ["Practicing Muslims in Pakistan (180M+)", "Islamic charitable organizations", "Corporate CSR departments", "Pakistani diaspora abroad"],
            revenueStreams: ["Platform fee on disbursements (1.5%)", "Premium Zakat advisory subscription", "Corporate Zakat management contracts", "Cross-border remittance for diaspora Zakat"],
            marketOpportunities: ["PKR 300B+ annual Zakat potential in Pakistan", "Only 30% of Zakat is formally collected", "Growing demand for transparent charity platforms", "Pakistan diaspora sends $30B+ in remittances annually"],
            keyRisks: ["Sensitive religious nature of the product", "Verification of recipient eligibility", "Trust-building for financial data sharing", "Competition from existing Zakat organizations"],
            mission: "To maximize the social impact of Zakat in Pakistan through transparent, technology-driven collection and distribution that donors can trust.",
            phases: {
                phase1: ["Build Zakat calculator with Pakistani asset classes", "Partner with 10 verified NGOs", "Launch web and mobile apps", "Process PKR 5 Crore in first Ramadan"],
                phase2: ["Add blockchain-based tracking", "Integrate with Pakistani banks for auto-calculation", "Launch corporate Zakat module", "Expand to 50 NGO partners"],
                phase3: ["Launch diaspora portal for overseas Pakistanis", "Add Sadaqah and Fitrana modules", "Partner with provincial Zakat departments", "Target PKR 100 Crore annual flow"]
            },
            financials: { year1Revenue: "PKR 45 Lakh", year2Revenue: "PKR 2.8 Crore", year3Revenue: "PKR 14 Crore", breakeven: "Month 22" },
            competitors: [
                { name: "Pakistan Zakat Council", strength: "Government-backed, nationwide reach", weakness: "Inefficient, low transparency, bureaucratic" },
                { name: "Akhuwat Foundation", strength: "Trusted brand, interest-free lending pioneer", weakness: "No technology platform for donors" },
                { name: "LaunchGood", strength: "Good crowdfunding platform for Muslims", weakness: "US-based, not Pakistan-specific" },
                { name: "Daraz Nekki", strength: "Built into popular e-commerce platform", weakness: "Limited scope, not Zakat-specific" }
            ],
            techStack: [
                { category: "Backend", tools: "Python, Django, PostgreSQL, Celery" },
                { category: "Blockchain", tools: "Hyperledger Fabric, IPFS" },
                { category: "Frontend", tools: "Next.js, React, TailwindCSS" },
                { category: "Payments", tools: "Stripe PK, JazzCash, bank APIs" }
            ]
        }
    ],
    edtech: [
        {
            title: "TaleemAI",
            description: "An AI-powered adaptive learning platform designed for Pakistani students (Grade 1-12) that delivers personalized education in both Urdu and English. Aligned with Punjab, Sindh, KPK, and Federal board curricula, it uses AI to identify learning gaps and creates custom study plans. Features animated video lessons by top Pakistani teachers and gamified assessments.",
            industry: "EdTech",
            market: "B2C",
            scores: { innovation: 84, feasibility: 82, marketSize: 93, profitability: 77 },
            targetAudience: ["School students (Grade 1-12)", "Parents seeking supplementary education", "Students in remote areas without quality teachers", "Matric/FSc exam preparation students"],
            revenueStreams: ["Monthly subscription (PKR 500-1500/mo)", "Exam prep crash courses (PKR 2,000-5,000)", "School licensing for classroom use", "Ad-supported free tier"],
            marketOpportunities: ["50M+ school-age children in Pakistan", "22.8M out-of-school children (world's 2nd highest)", "EdTech market growing 45% annually in Pakistan", "Only 25% of schools have qualified science/math teachers"],
            keyRisks: ["Low willingness to pay for education apps", "Internet accessibility in rural areas", "Competition from free YouTube content", "Curriculum changes across provinces"],
            mission: "To give every Pakistani child access to world-class education regardless of their location, language, or economic background.",
            phases: {
                phase1: ["Launch with Punjab Board curriculum (Grade 6-10)", "Create 500+ animated video lessons in Urdu", "Build AI-based learning gap assessment", "Acquire 50,000 free users"],
                phase2: ["Add Sindh, KPK, and Federal Board curricula", "Launch Matric/FSc exam prep modules", "Partner with 100 schools for bulk licensing", "Convert 10,000 paid subscribers"],
                phase3: ["Expand to Grade 1-5 and FSc Part-II", "Launch teacher marketplace for live tutoring", "Add English language learning module", "Target 500,000 active users"]
            },
            financials: { year1Revenue: "PKR 50 Lakh", year2Revenue: "PKR 3.8 Crore", year3Revenue: "PKR 20 Crore", breakeven: "Month 17" },
            competitors: [
                { name: "Maqsad", strength: "Good video content, growing user base", weakness: "Limited AI personalization" },
                { name: "Sabaq.pk", strength: "Quality animated lessons", weakness: "Not adaptive, no assessment engine" },
                { name: "BYKEA Academy", strength: "Brand awareness through Bykea", weakness: "Early stage, limited content" },
                { name: "Khan Academy Urdu", strength: "Free, trusted Khan Academy brand", weakness: "Not aligned with Pakistani curriculum" }
            ],
            techStack: [
                { category: "AI Engine", tools: "Python, GPT-4 API, LangChain, FAISS" },
                { category: "Backend", tools: "Node.js, NestJS, PostgreSQL, Redis" },
                { category: "Frontend", tools: "React, Next.js, TailwindCSS" },
                { category: "Mobile", tools: "Flutter, Firebase, Hive (offline storage)" }
            ]
        },
        {
            title: "SkillPakistan",
            description: "A vocational training and job placement platform targeting Pakistan's massive youth population (64% under 30). Offers industry-certified short courses in high-demand skills like web development, graphic design, digital marketing, and e-commerce — taught in Urdu by Pakistani instructors, with direct job placement partnerships with local companies and freelancing platforms.",
            industry: "EdTech",
            market: "B2C",
            scores: { innovation: 78, feasibility: 85, marketSize: 90, profitability: 80 },
            targetAudience: ["Unemployed youth (18-30 age group)", "Women seeking work-from-home skills", "Freelancers wanting to upskill", "Small business owners going digital"],
            revenueStreams: ["Course fees (PKR 3,000-15,000 per course)", "Job placement commissions", "Corporate training contracts", "Government NAVTTC/PSDF partnerships"],
            marketOpportunities: ["31% youth unemployment rate in Pakistan", "Pakistan is #4 on Fiverr for freelancing globally", "IT exports reached $2.6B — growing 25% annually", "Government allocating PKR 10B+ for skill development"],
            keyRisks: ["Course completion rates in online learning", "Quality assurance across instructors", "Competition from free YouTube tutorials", "Placement guarantee expectations"],
            mission: "To skill Pakistan's youth for the global digital economy, turning unemployment into a talent export opportunity.",
            phases: {
                phase1: ["Launch 10 courses in tech and digital marketing", "Partner with 20 companies for job placements", "Onboard 50 verified instructors", "Enroll 5,000 students"],
                phase2: ["Add freelancing bootcamp with Fiverr/Upwork prep", "Launch women-only cohorts in 5 cities", "Partner with NAVTTC for certification", "Reach 25,000 enrolled students"],
                phase3: ["Expand to blue-collar skill courses", "Launch corporate upskilling product", "Add AI-based career counseling", "Target 100,000 students annually"]
            },
            financials: { year1Revenue: "PKR 70 Lakh", year2Revenue: "PKR 4.5 Crore", year3Revenue: "PKR 22 Crore", breakeven: "Month 14" },
            competitors: [
                { name: "DigiSkills.pk", strength: "Government-backed, free courses", weakness: "Outdated content, no job placement" },
                { name: "Coursera (Pakistan)", strength: "Global brand, quality content", weakness: "English-only, expensive, not localized" },
                { name: "Enablers", strength: "Popular e-commerce training", weakness: "Narrow focus, controversial reputation" },
                { name: "iCodeGuru", strength: "Good coding community", weakness: "Volunteer-based, not scalable" }
            ],
            techStack: [
                { category: "Backend", tools: "Django, PostgreSQL, Celery, Redis" },
                { category: "Video", tools: "Mux, FFmpeg, HLS streaming" },
                { category: "Frontend", tools: "Next.js, React, TailwindCSS" },
                { category: "AI", tools: "GPT-4 API, custom recommendation engine" }
            ]
        }
    ],
    ecommerce: [
        {
            title: "PakCraft",
            description: "A curated e-commerce marketplace exclusively for Pakistani artisans, craftsmen, and cottage industry workers. Features handmade products from truck art, blue pottery, Multani handicrafts, Swati woodwork, and Sindhi ajrak — with international shipping capabilities. Each product has a story page showing the artisan's profile and craft heritage.",
            industry: "E-Commerce",
            market: "B2C",
            scores: { innovation: 82, feasibility: 80, marketSize: 86, profitability: 75 },
            targetAudience: ["International buyers interested in Pakistani crafts", "Pakistani diaspora seeking cultural products", "Interior designers and boutique retailers", "Tourist and gift buyers"],
            revenueStreams: ["Marketplace commission (15-20%)", "International shipping markup", "Featured artisan promotions", "Corporate gifting bulk orders"],
            marketOpportunities: ["Global handicraft market worth $752B", "Pakistan's handicraft exports potential of $5B+", "Growing 'shop local/ethical' consumer movement", "Pakistani diaspora of 9M+ worldwide"],
            keyRisks: ["Quality consistency from diverse artisans", "International shipping logistics and returns", "Competition from established platforms like Etsy", "Artisan digital literacy challenges"],
            mission: "To preserve Pakistan's rich craft heritage by connecting talented artisans with global buyers who value authentic, handmade art.",
            phases: {
                phase1: ["Onboard 200 artisans from 5 craft categories", "Build marketplace with artisan story pages", "Set up fulfillment center in Lahore", "Launch with local shipping"],
                phase2: ["Add international shipping (US, UK, UAE)", "Expand to 1,000 artisans across all provinces", "Launch corporate gifting vertical", "Partner with Pakistan Tourism Board"],
                phase3: ["Add custom order and commissioning feature", "Launch artisan training program", "Expand to B2B wholesale for international retailers", "Target PKR 10 Crore monthly GMV"]
            },
            financials: { year1Revenue: "PKR 55 Lakh", year2Revenue: "PKR 3.2 Crore", year3Revenue: "PKR 16 Crore", breakeven: "Month 18" },
            competitors: [
                { name: "Daraz.pk", strength: "Largest e-commerce platform in Pakistan", weakness: "Mass market, not craft-focused" },
                { name: "Etsy", strength: "Global handmade marketplace", weakness: "Complex for Pakistani artisans, USD pricing" },
                { name: "Markhor", strength: "Premium Pakistani leather brand", weakness: "Single category, very high-end only" },
                { name: "Generation/Khaadi Online", strength: "Strong Pakistani fashion brand", weakness: "Mass-produced, not artisan-focused" }
            ],
            techStack: [
                { category: "Backend", tools: "Node.js, Express, MongoDB, Redis" },
                { category: "Frontend", tools: "Next.js, React, TailwindCSS" },
                { category: "Payments", tools: "Stripe, JazzCash, PayPal, wire transfers" },
                { category: "Logistics", tools: "TCS API, Leopards API, DHL API" }
            ]
        }
    ],
    healthtech: [
        {
            title: "SehatBridge",
            description: "A telemedicine platform designed for Pakistan's underserved rural population. Connects patients in remote areas of Balochistan, KPK, and Sindh with qualified doctors via video, voice, and chat consultations in Urdu, Pashto, and Sindhi. Includes AI-powered symptom assessment, e-prescriptions accepted at local pharmacies, and integration with Lady Health Workers for follow-up care.",
            industry: "HealthTech",
            market: "B2C",
            scores: { innovation: 83, feasibility: 75, marketSize: 91, profitability: 72 },
            targetAudience: ["Rural population with limited healthcare access", "Women seeking female doctor consultations", "Chronic disease patients needing regular follow-ups", "Government primary healthcare programs"],
            revenueStreams: ["Consultation fees (PKR 300-800 per session)", "Corporate health packages for factories", "Government PHC contracts", "Pharmacy referral commissions"],
            marketOpportunities: ["1 doctor per 1,300 people in Pakistan (WHO: 1:1000)", "70% of population lives in rural areas with poor healthcare", "Telehealth market in Pakistan growing at 40% CAGR", "Universal Health Coverage is government priority"],
            keyRisks: ["Low bandwidth internet in target rural areas", "Regulatory framework for telemedicine still evolving", "Doctor recruitment and retention", "Patient trust in virtual consultations"],
            mission: "To ensure every Pakistani, regardless of geography or gender, has access to quality healthcare through technology-enabled telemedicine.",
            phases: {
                phase1: ["Launch in 10 rural districts of Punjab and KPK", "Onboard 100 verified doctors (50% female)", "Build multi-language support (Urdu, Pashto, Sindhi)", "Integrate with 200 local pharmacies"],
                phase2: ["Add AI symptom checker and triage system", "Launch Lady Health Worker mobile toolkit", "Expand to Balochistan and Sindh", "Reach 50,000 consultations/month"],
                phase3: ["Add chronic disease management programs", "Launch mental health counseling vertical", "Partner with Sehat Sahulat Card program", "Integrate with hospital EMR systems"]
            },
            financials: { year1Revenue: "PKR 75 Lakh", year2Revenue: "PKR 4 Crore", year3Revenue: "PKR 20 Crore", breakeven: "Month 19" },
            competitors: [
                { name: "Oladoc", strength: "Largest doctor booking platform in PK", weakness: "Urban-focused, expensive doctors" },
                { name: "Marham", strength: "Good doctor directory and reviews", weakness: "Limited telemedicine capabilities" },
                { name: "Sehat Kahani", strength: "Women-focused health platform", weakness: "Small scale, limited tech investment" },
                { name: "DoctHERs", strength: "Female doctor network", weakness: "Limited to women's health only" }
            ],
            techStack: [
                { category: "Backend", tools: "Node.js, NestJS, PostgreSQL, Redis" },
                { category: "Video/Chat", tools: "WebRTC, Twilio, Socket.io" },
                { category: "AI", tools: "Python, GPT-4 API, custom symptom model" },
                { category: "Mobile", tools: "React Native, Firebase, offline-first PWA" }
            ]
        }
    ],
    logistics: [
        {
            title: "LoadShare PK",
            description: "A digital freight marketplace that matches truck owners and transporters with businesses needing cargo delivery across Pakistan. Solves the massive problem of trucks running 40% empty on return trips. Features real-time GPS tracking, digital documentation (bilty), automated payments, and route optimization for Pakistan's highway network including CPEC routes.",
            industry: "Logistics",
            market: "B2B",
            scores: { innovation: 81, feasibility: 82, marketSize: 90, profitability: 79 },
            targetAudience: ["Fleet owners and individual truckers", "Manufacturers and FMCG companies", "Agricultural commodity traders", "CPEC trade corridor businesses"],
            revenueStreams: ["Booking commission (3-5%)", "GPS tracking subscription (PKR 500/truck/mo)", "Insurance facilitation fees", "Fleet management SaaS for enterprises"],
            marketOpportunities: ["Pakistan's logistics market worth PKR 4.7T", "3.5M commercial vehicles with poor utilization", "CPEC creating massive new trade corridors", "Fuel is 40% of transport cost — optimization saves billions"],
            keyRisks: ["Fragmented market with millions of individual truckers", "Low tech adoption among truck drivers", "Payment collection challenges", "Fuel price volatility affecting pricing models"],
            mission: "To digitize Pakistan's trucking industry, reducing empty miles and bringing efficiency to the backbone of the nation's supply chain.",
            phases: {
                phase1: ["Launch Lahore-Karachi corridor with 500 trucks", "Build driver app in Urdu with voice features", "Integrate digital bilty and payments", "Achieve 200 loads/month"],
                phase2: ["Expand to Islamabad, Peshawar, Faisalabad corridors", "Add real-time GPS fleet tracking", "Launch enterprise dashboard for shippers", "Reach 2,000 loads/month"],
                phase3: ["Cover all major Pakistani highways + CPEC routes", "Add fuel card and driver insurance products", "Launch cross-border feature (Pak-China, Pak-Iran)", "Target PKR 50 Crore monthly GMV"]
            },
            financials: { year1Revenue: "PKR 85 Lakh", year2Revenue: "PKR 5.5 Crore", year3Revenue: "PKR 28 Crore", breakeven: "Month 15" },
            competitors: [
                { name: "Truck It In", strength: "Early mover in Pakistan digital freight", weakness: "Limited technology, manual matching" },
                { name: "Porter (India)", strength: "Proven model in similar South Asian market", weakness: "Not present in Pakistan" },
                { name: "BlackBuck (India)", strength: "$1B+ valuation, full-stack logistics", weakness: "India-only, no Pakistan operations" },
                { name: "Swyft Logistics", strength: "Growing last-mile delivery in PK", weakness: "Focused on e-commerce, not freight" }
            ],
            techStack: [
                { category: "Backend", tools: "Go, PostgreSQL, gRPC, Apache Kafka" },
                { category: "Real-time", tools: "Redis Streams, WebSocket, MQTT" },
                { category: "Mobile", tools: "Flutter, Google Maps API, Firebase" },
                { category: "Analytics", tools: "Python, Apache Spark, Metabase" }
            ]
        }
    ],
    textiletech: [
        {
            title: "TexConnect",
            description: "A B2B digital platform connecting Pakistan's textile manufacturers with international buyers. Features virtual fabric showroom with 3D visualization, order management system, quality assurance tracking, and compliance documentation — streamlining the PKR 3.5T textile export supply chain from yarn to finished garment.",
            industry: "Textile Tech",
            market: "B2B",
            scores: { innovation: 80, feasibility: 78, marketSize: 91, profitability: 82 },
            targetAudience: ["Pakistan textile exporters (5,000+ companies)", "International fashion brands and retailers", "Textile buying houses and agents", "Denim, towel, and bedding manufacturers"],
            revenueStreams: ["Subscription for manufacturer profiles (PKR 25K-100K/mo)", "Transaction commission on orders (1-2%)", "Quality inspection service fees", "Virtual showroom hosting fees"],
            marketOpportunities: ["Pakistan is world's 4th largest cotton producer", "Textile exports worth $16B (60% of Pakistan's exports)", "Digital B2B trade growing 30% annually", "Post-COVID shift to diversified sourcing away from China"],
            keyRisks: ["Textile industry traditional mindset towards digital", "Long sales cycles in B2B textile trade", "Quality assurance in remote inspections", "Currency fluctuation affecting pricing"],
            mission: "To position Pakistan as the world's preferred digital textile sourcing hub, connecting quality manufacturers with global buyers seamlessly.",
            phases: {
                phase1: ["Onboard 100 textile manufacturers from Faisalabad and Karachi", "Build virtual showroom with 3D fabric viewer", "Launch order management system", "Attract 50 international buyer accounts"],
                phase2: ["Add quality inspection and compliance module", "Integrate with shipping and customs documentation", "Expand to 500 manufacturers across Pakistan", "Process $5M in orders"],
                phase3: ["Launch AI-powered fabric matching and recommendation", "Add financial services (LC, trade finance)", "Expand to home textile and sportswear verticals", "Target $50M in annual order volume"]
            },
            financials: { year1Revenue: "PKR 90 Lakh", year2Revenue: "PKR 5.8 Crore", year3Revenue: "PKR 30 Crore", breakeven: "Month 14" },
            competitors: [
                { name: "Alibaba.com", strength: "Massive global B2B marketplace", weakness: "Not specialized for Pakistan textile" },
                { name: "Joor", strength: "Good wholesale fashion platform", weakness: "Not for raw textiles, US-focused" },
                { name: "Fashinza (India)", strength: "AI-powered apparel manufacturing", weakness: "India-based, competes with Pakistan exporters" },
                { name: "Pak Textile Exchange", strength: "Existing textile industry network", weakness: "Offline, no digital marketplace" }
            ],
            techStack: [
                { category: "Backend", tools: "Python, Django, PostgreSQL, Celery" },
                { category: "3D/Visual", tools: "Three.js, WebGL, Cloudinary" },
                { category: "Frontend", tools: "React, Next.js, TailwindCSS" },
                { category: "Infrastructure", tools: "AWS, CloudFront, Elasticsearch" }
            ]
        }
    ],
    proptech: [
        {
            title: "ZameenSmart",
            description: "An AI-powered property valuation and investment analysis platform for Pakistan's real estate market. Uses satellite imagery, government records, development plans, and market data to provide accurate property valuations in Pakistani cities. Helps buyers avoid fraud with title verification, and gives investors ROI predictions for residential and commercial properties.",
            industry: "PropTech",
            market: "B2C",
            scores: { innovation: 85, feasibility: 70, marketSize: 93, profitability: 80 },
            targetAudience: ["Property buyers and sellers", "Real estate investors and developers", "Banks and mortgage companies", "Overseas Pakistanis investing in property"],
            revenueStreams: ["Valuation report fees (PKR 5,000-25,000)", "Investor subscription (PKR 2,500/mo)", "API licensing to banks and mortgage companies", "Premium listings and lead generation"],
            marketOpportunities: ["Pakistan real estate market worth $5.6T", "80% of property transactions lack proper valuation", "FBR digitization creating new data sources", "7M+ overseas Pakistanis invest in Pakistani property"],
            keyRisks: ["Unreliable government land records", "Real estate market opacity and cash economy", "Property fraud and title disputes", "Regulatory uncertainty around digital valuations"],
            mission: "To bring transparency and data-driven intelligence to Pakistan's opaque real estate market, protecting buyers and empowering investors.",
            phases: {
                phase1: ["Build AI valuation model for Lahore and Islamabad", "Integrate with available land record databases", "Launch web platform with property reports", "Validate accuracy to within 10% of market price"],
                phase2: ["Expand to Karachi, Faisalabad, Rawalpindi", "Add satellite imagery-based development tracking", "Launch bank/mortgage API integration", "Add overseas Pakistani investor portal"],
                phase3: ["Cover all major Pakistani cities (20+)", "Add rental yield analysis and predictions", "Launch property fraud detection system", "Partner with major housing societies"]
            },
            financials: { year1Revenue: "PKR 65 Lakh", year2Revenue: "PKR 4.2 Crore", year3Revenue: "PKR 22 Crore", breakeven: "Month 17" },
            competitors: [
                { name: "Zameen.com", strength: "Dominant property listing platform in PK", weakness: "No AI valuation or analytics" },
                { name: "Graana.com", strength: "Tech-forward real estate marketplace", weakness: "Limited data analytics capabilities" },
                { name: "Ilaan.com", strength: "Growing property portal", weakness: "Basic listings, no valuation tools" },
                { name: "PropSure", strength: "Property due diligence services", weakness: "Manual processes, not AI-driven" }
            ],
            techStack: [
                { category: "AI/ML", tools: "Python, XGBoost, TensorFlow, GeoPandas" },
                { category: "Backend", tools: "FastAPI, PostgreSQL, PostGIS, Redis" },
                { category: "Frontend", tools: "React, Next.js, Mapbox GL, Recharts" },
                { category: "Data", tools: "Apache Airflow, Scrapy, Snowflake" }
            ]
        }
    ],
    foodtech: [
        {
            title: "DastarKhan",
            description: "A cloud kitchen and food delivery platform showcasing authentic Pakistani regional cuisines — from Lahori nihari and Peshawari chapli kebab to Karachiite biryani and Quetta's sajji. Partners with home-based female chefs and small restaurants to deliver restaurant-quality Pakistani food. Features AI-powered menu optimization and demand forecasting for kitchen partners.",
            industry: "FoodTech",
            market: "B2C",
            scores: { innovation: 79, feasibility: 83, marketSize: 88, profitability: 76 },
            targetAudience: ["Urban food enthusiasts in major cities", "Office workers seeking quality lunch delivery", "Families ordering for gatherings and events", "Home-based female chefs seeking income"],
            revenueStreams: ["Delivery commission (20-25%)", "Cloud kitchen rental (PKR 50K-150K/mo)", "Subscription meal plans (PKR 8,000-15,000/mo)", "Corporate catering contracts"],
            marketOpportunities: ["Pakistan food delivery market worth PKR 180B", "Cloud kitchen market growing at 50% CAGR", "1.5M home-based food businesses (mostly women)", "Growing middle class spending more on food delivery"],
            keyRisks: ["Intense competition from Foodpanda and Careem Food", "Food quality and hygiene consistency", "Delivery logistics in congested cities", "Thin margins in food delivery business"],
            mission: "To celebrate Pakistan's incredible food heritage by bringing authentic regional cuisines to every doorstep while empowering home-based food entrepreneurs.",
            phases: {
                phase1: ["Launch in Lahore with 50 kitchen partners", "Build delivery fleet of 100 riders", "Launch subscription meal plans", "Achieve 500 orders/day"],
                phase2: ["Expand to Karachi and Islamabad", "Launch cloud kitchen spaces (3 locations)", "Add women home-chef onboarding program", "Reach 2,000 orders/day"],
                phase3: ["Expand to 8 major cities", "Launch corporate catering vertical", "Add frozen food delivery (nationwide)", "Target PKR 5 Crore monthly GMV"]
            },
            financials: { year1Revenue: "PKR 80 Lakh", year2Revenue: "PKR 4.8 Crore", year3Revenue: "PKR 24 Crore", breakeven: "Month 16" },
            competitors: [
                { name: "Foodpanda Pakistan", strength: "Market leader, massive rider network", weakness: "High commissions, quality inconsistency" },
                { name: "Careem Food", strength: "Strong brand, ride-hailing user base", weakness: "Limited menu variety, urban only" },
                { name: "Cheetay", strength: "Full-stack delivery platform", weakness: "Lahore-focused, limited growth" },
                { name: "EatMubarak", strength: "Home-cooked food marketplace", weakness: "Small scale, no delivery fleet" }
            ],
            techStack: [
                { category: "Backend", tools: "Node.js, Express, MongoDB, Redis" },
                { category: "Real-time", tools: "Socket.io, Firebase, Google Maps API" },
                { category: "Mobile", tools: "React Native, Expo" },
                { category: "AI", tools: "Python, Prophet, demand forecasting models" }
            ]
        }
    ],
    mobility: [
        {
            title: "SafarEV",
            description: "Pakistan's first electric vehicle ride-hailing and charging infrastructure platform. Deploys a fleet of affordable EV rickshaws and bikes in major cities with a network of solar-powered charging stations. Riders pay lower per-km fares, drivers earn more due to lower fuel costs, and the platform earns from both rides and charging — tackling Pakistan's air pollution crisis.",
            industry: "Mobility",
            market: "B2C",
            scores: { innovation: 91, feasibility: 65, marketSize: 87, profitability: 74 },
            targetAudience: ["Daily commuters in Lahore, Karachi, Islamabad", "Current rickshaw and bike riders", "Environmentally-conscious consumers", "Corporate employee transportation"],
            revenueStreams: ["Ride commission (18-22%)", "EV charging station fees", "Vehicle leasing to drivers", "Carbon credit monetization"],
            marketOpportunities: ["Pakistan imports $15B in fuel annually", "Lahore ranked world's most polluted city", "Government EV policy offering tax incentives", "EV rickshaw cost 70% less per km than petrol"],
            keyRisks: ["High upfront cost of EV fleet", "Limited EV infrastructure in Pakistan", "Electricity load-shedding challenges", "Regulatory uncertainty for EV ride-hailing"],
            mission: "To decarbonize Pakistan's urban transport by making electric mobility affordable and accessible for both drivers and riders.",
            phases: {
                phase1: ["Deploy 200 EV rickshaws in Lahore", "Install 20 solar charging stations", "Launch rider app with EV-first matching", "Achieve 1,000 rides/day"],
                phase2: ["Expand to Karachi and Islamabad", "Add EV bikes for shorter distances", "Scale to 1,000 vehicles and 100 charging stations", "Launch driver financing program"],
                phase3: ["Expand to 6 cities", "Add EV car category", "Monetize carbon credits internationally", "Target 10,000 rides/day across network"]
            },
            financials: { year1Revenue: "PKR 95 Lakh", year2Revenue: "PKR 6 Crore", year3Revenue: "PKR 30 Crore", breakeven: "Month 20" },
            competitors: [
                { name: "Careem", strength: "Dominant ride-hailing brand in Pakistan", weakness: "All petrol vehicles, no EV fleet" },
                { name: "InDriver", strength: "Growing market share with bid model", weakness: "No sustainability focus" },
                { name: "Bykea", strength: "Strong bike ride-hailing and delivery", weakness: "100% petrol bikes" },
                { name: "Jia EV", strength: "EV manufacturing in Pakistan", weakness: "No ride-hailing or charging network" }
            ],
            techStack: [
                { category: "Backend", tools: "Go, PostgreSQL, gRPC, Apache Kafka" },
                { category: "IoT/EV", tools: "MQTT, OCPP protocol, custom BMS" },
                { category: "Mobile", tools: "Flutter, Firebase, Google Maps SDK" },
                { category: "Infrastructure", tools: "AWS, Kubernetes, TimescaleDB" }
            ]
        }
    ],
    saas: [
        {
            title: "DukaanOS",
            description: "An all-in-one SaaS platform for Pakistan's 10M+ small shopkeepers (dukaandars) to digitize their business. Features include digital khata (ledger) with Urdu interface, inventory management via photo scanning, supplier ordering, customer credit tracking, and WhatsApp-integrated billing — all designed for non-tech-savvy shopkeepers with voice-first Urdu interaction.",
            industry: "SaaS",
            market: "SMB",
            scores: { innovation: 84, feasibility: 81, marketSize: 92, profitability: 78 },
            targetAudience: ["Kiryana store owners", "General merchants and wholesalers", "Medical store operators", "Hardware and building material shops"],
            revenueStreams: ["Freemium SaaS (PKR 500-2,000/mo premium)", "Payment processing fees", "Supplier advertising and promotions", "FMCG company data insights (anonymized)"],
            marketOpportunities: ["10M+ small retail shops in Pakistan", "Less than 5% are digitized", "UPI-style QR payments coming to Pakistan (Raast)", "FMCG companies willing to pay for retail data"],
            keyRisks: ["Very low willingness to pay among shopkeepers", "Feature phone usage among target audience", "Cash-dominated transactions", "Need for massive on-ground sales force"],
            mission: "To digitize Pakistan's retail backbone — the kiryana store — making every shopkeeper a smart business owner with data-driven insights.",
            phases: {
                phase1: ["Launch with digital khata and WhatsApp billing", "Deploy in 500 shops across Lahore", "Build Urdu voice-first interface", "Achieve 80% weekly active usage"],
                phase2: ["Add inventory management and supplier ordering", "Launch Raast QR payment integration", "Expand to 5,000 shops in Punjab", "Launch FMCG data partnership pilot"],
                phase3: ["Scale to 50,000 shops nationwide", "Add micro-lending based on shop data", "Launch supplier marketplace", "Target PKR 2 Crore MRR"]
            },
            financials: { year1Revenue: "PKR 45 Lakh", year2Revenue: "PKR 3.5 Crore", year3Revenue: "PKR 18 Crore", breakeven: "Month 18" },
            competitors: [
                { name: "Tajir", strength: "B2B ordering for kiryana stores", weakness: "Ordering-only, no full shop management" },
                { name: "Retailo", strength: "Well-funded B2B marketplace", weakness: "Distributor-focused, not shopkeeper SaaS" },
                { name: "Dastgyr", strength: "Growing B2B commerce platform", weakness: "Logistics focus, limited SaaS features" },
                { name: "Khatabook (India)", strength: "Proven digital ledger model", weakness: "Not in Pakistan, India-specific" }
            ],
            techStack: [
                { category: "Backend", tools: "Node.js, NestJS, PostgreSQL, Redis" },
                { category: "AI", tools: "Python, Whisper (Urdu STT), OCR models" },
                { category: "Mobile", tools: "Flutter, Firebase, WhatsApp Business API" },
                { category: "Payments", tools: "Raast API, JazzCash, 1Link" }
            ]
        }
    ],
    ai_ml: [
        {
            title: "UrduGPT Studio",
            description: "A specialized AI platform for Urdu language processing — offering Urdu chatbots, content generation, translation, and sentiment analysis APIs. Built for Pakistani businesses who need AI that truly understands Urdu, Roman Urdu, and Pakistan's cultural context. Powers customer support bots, content creation tools, and social media management for Urdu-speaking markets.",
            industry: "AI / ML",
            market: "B2B",
            scores: { innovation: 93, feasibility: 70, marketSize: 85, profitability: 81 },
            targetAudience: ["Pakistani tech companies needing Urdu NLP", "Media and content companies", "Customer support operations", "Government and public sector organizations"],
            revenueStreams: ["API usage-based pricing", "Enterprise license subscriptions", "Custom model fine-tuning services", "Academic and research licenses"],
            marketOpportunities: ["Urdu is world's 10th most spoken language (230M speakers)", "No major LLM optimized for Urdu", "Growing demand for vernacular AI in Pakistan", "Government Digital Pakistan initiative needs Urdu AI"],
            keyRisks: ["Training data scarcity for Urdu NLP", "Competition from Google Translate improvements", "High compute costs for model training", "Open-source models catching up quickly"],
            mission: "To build Pakistan's foundational AI infrastructure by creating the most capable Urdu language AI, enabling a new generation of Urdu-first digital products.",
            phases: {
                phase1: ["Build Urdu language model fine-tuned from LLaMA", "Create Urdu + Roman Urdu training dataset (10B tokens)", "Launch API with chatbot and translation endpoints", "Onboard 20 enterprise beta customers"],
                phase2: ["Add sentiment analysis and content generation", "Launch no-code chatbot builder for businesses", "Partner with Urdu media companies for data", "Reach 100 paying customers"],
                phase3: ["Release open-source small Urdu model", "Add Pashto, Sindhi, Punjabi language support", "Launch developer community and marketplace", "Position as South Asia's NLP infrastructure"]
            },
            financials: { year1Revenue: "PKR 70 Lakh", year2Revenue: "PKR 4.5 Crore", year3Revenue: "PKR 25 Crore", breakeven: "Month 19" },
            competitors: [
                { name: "OpenAI (GPT)", strength: "Best general-purpose LLM", weakness: "Poor Urdu and Roman Urdu performance" },
                { name: "Google Cloud NLP", strength: "Good multi-language support", weakness: "Generic, not optimized for Pakistani Urdu" },
                { name: "Cohere", strength: "Good multilingual embeddings", weakness: "No specific Urdu focus" },
                { name: "Local university projects", strength: "Domain expertise in Urdu NLP", weakness: "Academic, not production-ready" }
            ],
            techStack: [
                { category: "AI/ML", tools: "PyTorch, Hugging Face, LLaMA, RLHF pipeline" },
                { category: "Backend", tools: "Python, FastAPI, PostgreSQL, Redis" },
                { category: "Infrastructure", tools: "AWS p4d instances, Kubernetes, MLflow" },
                { category: "Frontend", tools: "Next.js, React, TailwindCSS" }
            ]
        }
    ]
};

// ====== PAKISTAN INDUSTRY TRENDS DATA ======
const trendsData = [
    { title: "Freelancing & IT Exports Boom", description: "Pakistan's IT exports crossed $2.6B with 300K+ registered freelancers. Government targets $15B by 2030 through PSEB initiatives.", badge: "hot", growth: "+25%", icon: "💻" },
    { title: "Digital Payments Revolution", description: "Raast P2P transactions surged 400%. SBP's push for digital payments is transforming Pakistan's cash-heavy economy with 80M+ mobile wallets.", badge: "hot", growth: "+400%", icon: "📱" },
    { title: "AgriTech Modernization", description: "Pakistan's $60B agriculture sector is seeing unprecedented tech adoption with satellite monitoring, AI crop advisory, and digital mandi systems.", badge: "up", growth: "+65%", icon: "🌾" },
    { title: "Islamic FinTech Growth", description: "Islamic banking assets in Pakistan grew to PKR 7.2T. Sharia-compliant digital lending and Takaful platforms are emerging rapidly.", badge: "hot", growth: "+30%", icon: "🕌" },
    { title: "E-Commerce Acceleration", description: "Pakistan's e-commerce market reached $6B with Daraz, Foodpanda, and social commerce on Facebook/WhatsApp driving growth.", badge: "up", growth: "+45%", icon: "🛒" },
    { title: "CPEC Digital Corridor", description: "China-Pakistan Economic Corridor's digital initiative is creating new opportunities in cross-border trade, logistics tech, and smart cities.", badge: "new", growth: "+80%", icon: "🛤️" },
    { title: "EV & Clean Energy Push", description: "Pakistan's EV policy is attracting investment. Solar installations doubled and EV rickshaw/bike adoption is accelerating in urban areas.", badge: "new", growth: "+120%", icon: "⚡" },
    { title: "Women in Tech Movement", description: "Female participation in Pakistan's tech sector grew 35%. Platforms like WomenInTechPK and CodeGirls are breaking barriers.", badge: "up", growth: "+35%", icon: "👩‍💻" },
    { title: "Cloud Kitchen & Food Delivery", description: "Pakistan's food delivery market crossed PKR 180B. Cloud kitchens are the fastest-growing food segment in Lahore and Karachi.", badge: "up", growth: "+50%", icon: "🍽️" },
    { title: "Urdu AI & NLP Advances", description: "Breakthrough developments in Urdu language AI models. Pakistani startups building Urdu chatbots, content tools, and voice assistants.", badge: "new", growth: "+150%", icon: "🤖" },
    { title: "Textile Tech Transformation", description: "Pakistan's $16B textile industry is adopting AI quality control, digital B2B platforms, and sustainable manufacturing tech.", badge: "up", growth: "+28%", icon: "🧵" },
    { title: "PropTech & Digital Real Estate", description: "Online property platforms processing PKR 500B+ in listings. AI valuations and virtual tours reshaping how Pakistanis buy property.", badge: "hot", growth: "+55%", icon: "🏘️" },
    { title: "HealthTech & Telemedicine", description: "Telemedicine consultations in Pakistan grew 300% post-COVID. Government integrating digital health with Sehat Sahulat program.", badge: "up", growth: "+70%", icon: "🏥" },
    { title: "Youth Entrepreneurship Wave", description: "Pakistan's 64% under-30 population is driving a startup revolution. Incubators like NIC, Plan9, and Nest I/O scaling support.", badge: "hot", growth: "+40%", icon: "🚀" },
    { title: "Remittance Tech Innovation", description: "Overseas Pakistanis sent $30B+ via digital channels. New platforms offering investment, property, and family support services.", badge: "up", growth: "+38%", icon: "💸" }
];

// ====== PAKISTAN ECOSYSTEM STATS ======
const ecosystemStats = {
    freelancers: "300K+",
    itExports: "$2.6B",
    startups: "3,000+",
    mobileUsers: "190M+",
    youthPopulation: "64%",
    unicorns: "2"
};

// ====== TYPING ANIMATION PHRASES ======
const typingPhrases = [
    "AgriTech platform for Pakistani farmers",
    "Islamic FinTech solution for Sharia-compliant banking",
    "EdTech app for Pakistani students in Urdu",
    "E-Commerce marketplace for local artisans",
    "HealthTech for rural communities in Balochistan",
    "Logistics platform for CPEC trade routes",
    "AI-powered Urdu language processing tool",
    "Cloud kitchen for authentic Pakistani cuisine",
    "Digital khata app for kiryana store owners",
    "EV ride-hailing for Pakistan's cities"
];

// ====== STATE ======
let savedIdeas = JSON.parse(localStorage.getItem('savedIdeas') || '[]');
let currentIdea = null;
let isGenerating = false;
let totalGenCount = parseInt(localStorage.getItem('totalGenerated') || '0');

// ====== DOM ELEMENTS ======
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const generateBtn = $('#generateBtn');
const loadingState = $('#loadingState');
const resultsSection = $('#resultsSection');
const loadingText = $('#loadingText');
const savedCount = $('#savedCount');
const historyBtn = $('#historyBtn');
const savedModal = $('#savedModal');
const closeModal = $('#closeModal');
const modalOverlay = $('#modalOverlay');
const saveIdeaBtn = $('#saveIdeaBtn');
const refreshTrendsBtn = $('#refreshTrends');

// ====== INITIALIZE ======
updateSavedCount();
renderTrends();
updateTotalGenerated();
initTypingAnimation();
initScrollToTop();
initMobileMenu();
initParticles();

// ====== EVENT LISTENERS ======
generateBtn.addEventListener('click', generateIdea);
historyBtn.addEventListener('click', openSavedModal);
closeModal.addEventListener('click', closeSavedModal);
modalOverlay.addEventListener('click', closeSavedModal);
saveIdeaBtn.addEventListener('click', saveCurrentIdea);
$('#exportIdeaBtn').addEventListener('click', exportIdea);
$('#shareIdeaBtn').addEventListener('click', shareIdea);

refreshTrendsBtn.addEventListener('click', () => {
    refreshTrendsBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => { refreshTrendsBtn.style.transform = ''; }, 400);
    renderTrends();
    showToast('Trends refreshed!');
});

$$('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        $$('.tab-btn').forEach(b => b.classList.remove('active'));
        $$('.tab-panel').forEach(p => {
            p.classList.add('hidden');
            p.classList.remove('active');
        });
        btn.classList.add('active');
        const panel = $(`#tab-${btn.dataset.tab}`);
        panel.classList.remove('hidden');
        panel.classList.add('active');
    });
});

// ====== TYPING ANIMATION ======
function initTypingAnimation() {
    const typingEl = $('#typingText');
    if (!typingEl) return;

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = typingPhrases[phraseIdx];
        if (isDeleting) {
            typingEl.textContent = currentPhrase.substring(0, charIdx - 1);
            charIdx--;
        } else {
            typingEl.textContent = currentPhrase.substring(0, charIdx + 1);
            charIdx++;
        }

        let delay = isDeleting ? 30 : 50;
        if (!isDeleting && charIdx === currentPhrase.length) {
            delay = 2000;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            phraseIdx = (phraseIdx + 1) % typingPhrases.length;
            delay = 400;
        }
        setTimeout(type, delay);
    }
    type();
}

// ====== MOBILE MENU ======
function initMobileMenu() {
    const toggle = $('#mobileMenuToggle');
    const menu = $('#mobileMenu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
        menu.classList.toggle('open');
        toggle.classList.toggle('active');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.remove('open');
            toggle.classList.remove('active');
        });
    });
}

// ====== SCROLL TO TOP ======
function initScrollToTop() {
    const btn = $('#scrollTopBtn');
    if (!btn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ====== PARTICLE CANVAS ======
function initParticles() {
    const canvas = $('#particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1
    }));

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(139, 92, 246, ${p.opacity})`;
            ctx.fill();
        });

        particles.forEach((a, i) => {
            particles.slice(i + 1).forEach(b => {
                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 120)})`;
                    ctx.stroke();
                }
            });
        });
        requestAnimationFrame(draw);
    }
    draw();
}

// ====== GENERATE IDEA ======
async function generateIdea() {
    if (isGenerating) return;
    isGenerating = true;
    generateBtn.disabled = true;

    const industry = $('#industry').value;
    const targetMarket = $('#targetMarket').value;

    resultsSection.classList.add('hidden');
    loadingState.classList.remove('hidden');

    const loadingMessages = [
        "Scanning Pakistan market opportunities...",
        "Analyzing local industry trends...",
        "Evaluating competitive landscape...",
        "Generating business models in PKR...",
        "Calculating market potential...",
        "Crafting your Pakistani startup idea..."
    ];

    let msgIndex = 0;
    const msgInterval = setInterval(() => {
        msgIndex = (msgIndex + 1) % loadingMessages.length;
        loadingText.style.opacity = '0';
        loadingText.style.transform = 'translateY(8px)';
        setTimeout(() => {
            loadingText.textContent = loadingMessages[msgIndex];
            loadingText.style.opacity = '1';
            loadingText.style.transform = 'translateY(0)';
        }, 200);
    }, 900);

    loadingText.style.transition = 'all 0.2s ease';

    await new Promise(resolve => setTimeout(resolve, 2500 + Math.random() * 1000));

    clearInterval(msgInterval);

    const idea = selectIdea(industry, targetMarket);
    currentIdea = idea;

    populateIdeaCard(idea);

    loadingState.classList.add('hidden');
    resultsSection.classList.remove('hidden');

    setTimeout(() => animateScores(idea.scores), 200);

    isGenerating = false;
    generateBtn.disabled = false;

    totalGenCount++;
    localStorage.setItem('totalGenerated', totalGenCount);
    updateTotalGenerated();

    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// ====== SELECT IDEA ======
function selectIdea(industry, targetMarket) {
    let pool = [];
    if (industry === 'any') {
        Object.values(ideasDatabase).forEach(ideas => pool.push(...ideas));
    } else if (ideasDatabase[industry]) {
        pool = [...ideasDatabase[industry]];
    } else {
        Object.values(ideasDatabase).forEach(ideas => pool.push(...ideas));
    }

    if (targetMarket !== 'any') {
        const marketMap = { b2b: 'B2B', b2c: 'B2C', b2b2c: 'B2B2C', enterprise: 'Enterprise', smb: 'SMB' };
        const filtered = pool.filter(idea => idea.market === marketMap[targetMarket]);
        if (filtered.length > 0) pool = filtered;
    }

    return pool[Math.floor(Math.random() * pool.length)];
}

// ====== POPULATE IDEA CARD ======
function populateIdeaCard(idea) {
    $('#ideaTitle').textContent = idea.title;
    $('#ideaDescription').textContent = idea.description;
    $('#ideaIndustryBadge').textContent = idea.industry;
    $('#ideaMarketBadge').textContent = idea.market;

    $('#scoreInnovation').textContent = idea.scores.innovation + '/100';
    $('#scoreFeasibility').textContent = idea.scores.feasibility + '/100';
    $('#scoreMarket').textContent = idea.scores.marketSize + '/100';
    $('#scoreProfit').textContent = idea.scores.profitability + '/100';

    populateList('targetAudience', idea.targetAudience, 'purple');
    populateList('revenueStreams', idea.revenueStreams, 'cyan');
    populateList('marketOpportunities', idea.marketOpportunities, 'pk-green');
    populateList('keyRisks', idea.keyRisks, 'amber');

    $('#mission').textContent = idea.mission;
    populateList('phase1', idea.phases.phase1, 'purple');
    populateList('phase2', idea.phases.phase2, 'cyan');
    populateList('phase3', idea.phases.phase3, 'pk-green');

    const financials = $('#financials');
    financials.innerHTML = `
        <div class="financial-card">
            <div class="financial-label">Year 1</div>
            <div class="financial-value purple">${idea.financials.year1Revenue}</div>
        </div>
        <div class="financial-card">
            <div class="financial-label">Year 2</div>
            <div class="financial-value cyan">${idea.financials.year2Revenue}</div>
        </div>
        <div class="financial-card">
            <div class="financial-label">Year 3</div>
            <div class="financial-value pk-green">${idea.financials.year3Revenue}</div>
        </div>
        <div class="financial-card">
            <div class="financial-label">Break-even</div>
            <div class="financial-value emerald">${idea.financials.breakeven}</div>
        </div>
    `;

    const competitorsList = $('#competitorsList');
    competitorsList.innerHTML = idea.competitors.map(c => `
        <div class="competitor-card">
            <div class="competitor-name">${c.name}</div>
            <div class="competitor-detail">
                <span class="icon-good">+</span>
                <span><span class="detail-label">Strength: </span><span class="detail-text">${c.strength}</span></span>
            </div>
            <div class="competitor-detail">
                <span class="icon-bad">−</span>
                <span><span class="detail-label">Weakness: </span><span class="detail-text">${c.weakness}</span></span>
            </div>
        </div>
    `).join('');

    const techStackList = $('#techStackList');
    techStackList.innerHTML = idea.techStack.map(t => `
        <div class="tech-card">
            <div class="tech-category">${t.category}</div>
            <p class="tech-tools">${t.tools}</p>
        </div>
    `).join('');

    $$('.tab-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
    $$('.tab-panel').forEach((p, i) => {
        p.classList.toggle('hidden', i !== 0);
        p.classList.toggle('active', i === 0);
    });

    updateSaveButton();
}

function populateList(elementId, items, color) {
    const el = $(`#${elementId}`);
    const colorName = color === 'pk-green' ? 'emerald' : color;
    el.innerHTML = items.map((item, i) => `
        <li style="animation-delay: ${i * 0.05}s">
            <span class="list-icon" style="background: rgba(${getColorRGB(colorName)}, 0.12); color: var(--${colorName}${colorName === 'amber' ? '' : '-light'});">›</span>
            <span>${item}</span>
        </li>
    `).join('');
}

function getColorRGB(color) {
    const map = {
        purple: '139, 92, 246',
        cyan: '6, 182, 212',
        fuchsia: '217, 70, 239',
        emerald: '16, 185, 129',
        amber: '245, 158, 11'
    };
    return map[color] || map.purple;
}

// ====== ANIMATE SCORES ======
function animateScores(scores) {
    animateBar('barInnovation', scores.innovation);
    animateBar('barFeasibility', scores.feasibility);
    animateBar('barMarket', scores.marketSize);
    animateBar('barProfit', scores.profitability);
}

function animateBar(barId, value) {
    const bar = $(`#${barId}`);
    bar.style.width = '0%';
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            bar.style.width = value + '%';
        });
    });
}

// ====== SAVE / LOAD IDEAS ======
function saveCurrentIdea() {
    if (!currentIdea) return;
    const isAlreadySaved = savedIdeas.some(i => i.title === currentIdea.title);
    if (isAlreadySaved) {
        savedIdeas = savedIdeas.filter(i => i.title !== currentIdea.title);
        showToast('Idea removed from saved!');
    } else {
        savedIdeas.push({ ...currentIdea, savedAt: new Date().toISOString() });
        showToast('Idea saved successfully!');
    }
    localStorage.setItem('savedIdeas', JSON.stringify(savedIdeas));
    updateSavedCount();
    updateSaveButton();
}

function updateSaveButton() {
    if (!currentIdea) return;
    const isSaved = savedIdeas.some(i => i.title === currentIdea.title);
    const svg = saveIdeaBtn.querySelector('svg');
    if (isSaved) {
        svg.setAttribute('fill', 'currentColor');
        saveIdeaBtn.classList.add('saved');
    } else {
        svg.setAttribute('fill', 'none');
        saveIdeaBtn.classList.remove('saved');
    }
}

function updateSavedCount() {
    savedCount.textContent = savedIdeas.length;
}

function updateTotalGenerated() {
    const el = $('#totalGenerated');
    if (el) el.textContent = totalGenCount;
}

// ====== EXPORT IDEA ======
function exportIdea() {
    if (!currentIdea) return;
    const text = `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  ${currentIdea.title} — ${currentIdea.industry}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${currentIdea.description}

Market: ${currentIdea.market}
Innovation: ${currentIdea.scores.innovation}/100
Feasibility: ${currentIdea.scores.feasibility}/100
Market Size: ${currentIdea.scores.marketSize}/100
Profitability: ${currentIdea.scores.profitability}/100

Mission: ${currentIdea.mission}

Revenue Streams:
${currentIdea.revenueStreams.map(r => '  • ' + r).join('\n')}

Financials:
  Year 1: ${currentIdea.financials.year1Revenue}
  Year 2: ${currentIdea.financials.year2Revenue}
  Year 3: ${currentIdea.financials.year3Revenue}
  Break-even: ${currentIdea.financials.breakeven}

Generated by IdeaForge PK — Pakistan Startup Idea Generator
    `.trim();

    navigator.clipboard.writeText(text).then(() => {
        showToast('Idea copied to clipboard!');
    }).catch(() => {
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${currentIdea.title.replace(/\s+/g, '_')}_idea.txt`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Idea downloaded!');
    });
}

// ====== SHARE IDEA ======
function shareIdea() {
    if (!currentIdea) return;
    const shareText = `Check out this Pakistani startup idea: "${currentIdea.title}" — ${currentIdea.description.substring(0, 120)}... Generated by IdeaForge PK`;

    if (navigator.share) {
        navigator.share({ title: currentIdea.title, text: shareText }).catch(() => {});
    } else {
        const waUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
        window.open(waUrl, '_blank');
        showToast('Sharing via WhatsApp!');
    }
}

// ====== MODAL FUNCTIONS ======
function openSavedModal() {
    savedModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderSavedIdeas();
}

function closeSavedModal() {
    savedModal.classList.add('hidden');
    document.body.style.overflow = '';
}

function renderSavedIdeas() {
    const list = $('#savedIdeasList');
    const noSaved = $('#noSavedIdeas');

    if (savedIdeas.length === 0) {
        list.innerHTML = '';
        noSaved.classList.remove('hidden');
        return;
    }

    noSaved.classList.add('hidden');
    list.innerHTML = savedIdeas.map((idea, index) => `
        <div class="saved-card" style="animation-delay: ${index * 0.06}s">
            <div class="saved-card-header">
                <div>
                    <div class="saved-card-badges">
                        <span class="badge-tag purple">${idea.industry}</span>
                        <span class="badge-tag cyan">${idea.market}</span>
                    </div>
                    <div class="saved-card-title">${idea.title}</div>
                </div>
                <button class="btn-delete" onclick="deleteSavedIdea(${index})" title="Delete">
                    <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
            </div>
            <p class="saved-card-desc">${idea.description}</p>
            <div class="saved-card-meta">
                <span>Innovation: ${idea.scores.innovation}/100</span>
                <span>Market: ${idea.scores.marketSize}/100</span>
                <span>${new Date(idea.savedAt).toLocaleDateString()}</span>
            </div>
        </div>
    `).join('');
}

function deleteSavedIdea(index) {
    savedIdeas.splice(index, 1);
    localStorage.setItem('savedIdeas', JSON.stringify(savedIdeas));
    updateSavedCount();
    updateSaveButton();
    renderSavedIdeas();
    showToast('Idea deleted');
}
window.deleteSavedIdea = deleteSavedIdea;

// ====== RENDER TRENDS ======
function renderTrends() {
    const grid = $('#trendsGrid');
    const shuffled = [...trendsData].sort(() => Math.random() - 0.5).slice(0, 6);

    grid.innerHTML = shuffled.map((trend, i) => `
        <div class="trend-card" style="animation: fadeUp 0.4s ease-out ${i * 0.08}s both;">
            <div class="trend-top">
                <span class="trend-emoji">${trend.icon}</span>
                <span class="trend-badge ${trend.badge}">
                    ${trend.badge === 'hot' ? '🔥 Hot' : trend.badge === 'up' ? '📈 Trending' : '✨ New'}
                </span>
            </div>
            <h3 class="trend-title">${trend.title}</h3>
            <p class="trend-desc">${trend.description}</p>
            <div class="trend-growth">${trend.growth}<span class="trend-growth-label">YoY growth</span></div>
        </div>
    `).join('');
}

// ====== TOAST NOTIFICATION ======
let toastTimeout = null;
function showToast(message) {
    const toast = $('#toast');
    const toastMessage = $('#toastMessage');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastMessage.textContent = message;
    toast.classList.remove('hide');
    toast.classList.add('show');
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hide');
    }, 2500);
}

// ====== KEYBOARD SHORTCUTS ======
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSavedModal();
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) generateIdea();
});

// ====== SMOOTH SCROLL ======
$$('.nav-links a, .mobile-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});

// ====== SCROLL ANIMATIONS ======
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ====== FAQ ACCORDION ======
$$('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isOpen = item.classList.contains('open');
        $$('.faq-item').forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
    });
});
