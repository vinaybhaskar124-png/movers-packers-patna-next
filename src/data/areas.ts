export interface AreaData {
  slug: string;
  name: string;
  type: "local" | "route" | "city";
  description: string;
  pincode?: string;
  distance?: string;
  landmarks?: string[];
  nearbyAreas?: string[];
}

export const areas: AreaData[] = [
  // Local Areas in Patna
  { slug: "boring-road", name: "Boring Road", type: "local", pincode: "800001", description: "one of the busiest commercial and residential areas in Patna", landmarks: ["Sri Krishna Memorial Hall", "Boring Road Crossing", "Hanuman Mandir"], nearbyAreas: ["Fraser Road", "Kankarbagh", "Rajendra Nagar"] },
  { slug: "kankarbagh", name: "Kankarbagh", type: "local", pincode: "800020", description: "a densely populated residential hub in the heart of Patna", landmarks: ["Kankarbagh Main Road", "Lohia Nagar", "Hanuman Nagar"], nearbyAreas: ["Boring Road", "Rajendra Nagar", "Ashiana Nagar"] },
  { slug: "rajendra-nagar", name: "Rajendra Nagar", type: "local", pincode: "800016", description: "a prime residential locality known for its well-planned infrastructure", landmarks: ["Rajendra Nagar Terminal", "Eco Park", "Indira Gandhi Planetarium"], nearbyAreas: ["Boring Road", "Kankarbagh", "Bailey Road"] },
  { slug: "bailey-road", name: "Bailey Road", type: "local", pincode: "800014", description: "the entertainment and commercial corridor of Patna", landmarks: ["Mangal Talab", "Buddha Smriti Park", "Patna Museum"], nearbyAreas: ["Rajendra Nagar", "Danapur", "Digha"] },
  { slug: "danapur", name: "Danapur", type: "local", pincode: "801503", description: "a major cantonment area and satellite town of Patna", landmarks: ["Danapur Cantonment", "Danapur Railway Station", "Khagaul Road"], nearbyAreas: ["Khagaul", "Bailey Road", "Saguna More"] },
  { slug: "ashiana-nagar", name: "Ashiana Nagar", type: "local", pincode: "800025", description: "a rapidly developing residential colony in south-western Patna", landmarks: ["Ashiana Digha Road", "More Supermarket", "Ashiana Housing Colony"], nearbyAreas: ["Kankarbagh", "Phulwari Sharif", "Jakkanpur"] },
  { slug: "phulwari-sharif", name: "Phulwari Sharif", type: "local", pincode: "801505", description: "a historically and culturally significant area in Patna", landmarks: ["Phulwari Sharif Dargah", "AIIMS Patna", "Anandpur"], nearbyAreas: ["Ashiana Nagar", "Danapur", "Sampatchak"] },
  { slug: "sampatchak", name: "Sampatchak", type: "local", pincode: "800007", description: "an emerging residential zone with excellent connectivity", landmarks: ["Sampatchak Block Office", "Patna–Gaya Road"], nearbyAreas: ["Phulwari Sharif", "Jakkanpur", "Gardanibagh"] },
  { slug: "bankipur", name: "Bankipur", type: "local", pincode: "800004", description: "the historical core of Patna and an upscale residential area", landmarks: ["Gandhi Maidan", "Patna High Court", "Golghar"], nearbyAreas: ["Kadamkuan", "Fraser Road", "Boring Road"] },
  { slug: "kadamkuan", name: "Kadamkuan", type: "local", pincode: "800003", description: "a well-connected locality close to Patna Junction", landmarks: ["Kadamkuan Railway Halt", "Mahavir Mandir", "Patna Junction"], nearbyAreas: ["Bankipur", "Anisabad", "Mahendru"] },
  { slug: "mahendru", name: "Mahendru", type: "local", pincode: "800006", description: "a riverside locality along the banks of the Ganga", landmarks: ["Mahendru Ghat", "NIT Patna", "Collectorate"], nearbyAreas: ["Kadamkuan", "Gardanibagh", "Patna City"] },
  { slug: "gardanibagh", name: "Gardanibagh", type: "local", pincode: "800002", description: "a prominent government and residential area of Patna", landmarks: ["Gardanibagh Colony", "ITI Road", "Patna Secretariat"], nearbyAreas: ["Jakkanpur", "Sampatchak", "Mahendru"] },
  { slug: "jakkanpur", name: "Jakkanpur", type: "local", pincode: "800001", description: "a well-established residential locality in central Patna", landmarks: ["Jakkanpur Bus Stand", "Lohia Path", "Patna Zoo"], nearbyAreas: ["Gardanibagh", "Ashiana Nagar", "Kankarbagh"] },
  { slug: "anisabad", name: "Anisabad", type: "local", pincode: "800002", description: "a densely populated mixed-use area in Patna", landmarks: ["Anisabad Golambar", "St. Xavier's School", "Rukanpura"], nearbyAreas: ["Kadamkuan", "Kurji", "Sheikhpura"] },
  { slug: "saguna-more", name: "Saguna More", type: "local", pincode: "801503", description: "a rapidly growing commercial and residential junction", landmarks: ["Saguna More Chowk", "BSNL Office", "NH-30 Junction"], nearbyAreas: ["Danapur", "Khagaul", "Bailey Road"] },
  { slug: "khagaul", name: "Khagaul", type: "local", pincode: "801105", description: "a historic town and railway junction near Patna", landmarks: ["Khagaul Railway Station", "Khagaul Cantonment", "Air Force Station"], nearbyAreas: ["Danapur", "Saguna More", "Phulwari Sharif"] },
  { slug: "digha", name: "Digha", type: "local", pincode: "800011", description: "one of the fastest developing areas in Patna", landmarks: ["Digha Ghat", "IGIMS Hospital", "Anta Ghat"], nearbyAreas: ["Bailey Road", "Kurji", "Patliputra Colony"] },
  { slug: "kurji", name: "Kurji", type: "local", pincode: "800010", description: "a well-known locality home to Kurji Holy Family Hospital", landmarks: ["Kurji Holy Family Hospital", "Sadaqat Ashram", "Kurji More"], nearbyAreas: ["Digha", "Anisabad", "Patliputra Colony"] },
  { slug: "patliputra-colony", name: "Patliputra Colony", type: "local", pincode: "800013", description: "one of the most premium residential colonies in Patna", landmarks: ["Patliputra Industrial Area", "Patliputra Station", "Buddha Colony"], nearbyAreas: ["Kurji", "Digha", "Bailey Road"] },
  { slug: "patna-city", name: "Patna City", type: "local", pincode: "800008", description: "the old town area rich in history and culture", landmarks: ["Patna Sahib Gurudwara", "Agam Kuan", "Padri Ki Haveli"], nearbyAreas: ["Mahendru", "Bankipur", "Gulzarbagh"] },
  { slug: "fraser-road", name: "Fraser Road", type: "local", pincode: "800001", description: "the central business district and commercial heart of Patna", landmarks: ["Maurya Lok Complex", "Gandhi Maidan", "Bihar State Museum"], nearbyAreas: ["Boring Road", "Bankipur", "Kadamkuan"] },
  { slug: "sheikhpura", name: "Sheikhpura", type: "local", pincode: "800014", description: "a peaceful residential area with growing infrastructure", landmarks: ["Sheikhpura Housing Colony", "BSFC Office"], nearbyAreas: ["Anisabad", "Kurji", "Kadamkuan"] },
  { slug: "gulzarbagh", name: "Gulzarbagh", type: "local", pincode: "800007", description: "a historic locality near the eastern banks of Patna", landmarks: ["Gulzarbagh Railway Station", "Takht Sri Patna Sahib"], nearbyAreas: ["Patna City", "Mahendru", "Bankipur"] },
  { slug: "rukanpura", name: "Rukanpura", type: "local", pincode: "800014", description: "a centrally located area with easy access to major roads", landmarks: ["Rukanpura Flyover", "PMCH Road"], nearbyAreas: ["Anisabad", "Sheikhpura", "Bailey Road"] },
  { slug: "naubatpur", name: "Naubatpur", type: "local", pincode: "801109", description: "a developing block on the outskirts of Patna", landmarks: ["Naubatpur Block Office", "Naubatpur Market"], nearbyAreas: ["Phulwari Sharif", "Danapur", "Masaurhi"] },

  // Routes from Patna to major cities
  { slug: "patna-to-delhi", name: "Patna to Delhi", type: "route", distance: "1,000 km", description: "one of the most popular relocation routes from Bihar to the national capital" },
  { slug: "patna-to-mumbai", name: "Patna to Mumbai", type: "route", distance: "1,680 km", description: "a major long-distance moving corridor connecting Bihar to Maharashtra" },
  { slug: "patna-to-kolkata", name: "Patna to Kolkata", type: "route", distance: "590 km", description: "a frequently used relocation route connecting Bihar to West Bengal" },
  { slug: "patna-to-bangalore", name: "Patna to Bangalore", type: "route", distance: "1,870 km", description: "a long-distance moving route popular among IT professionals" },
  { slug: "patna-to-chennai", name: "Patna to Chennai", type: "route", distance: "1,860 km", description: "a vital relocation corridor for professionals moving to South India" },
  { slug: "patna-to-hyderabad", name: "Patna to Hyderabad", type: "route", distance: "1,490 km", description: "a growing route for relocations to the IT hub of Telangana" },
  { slug: "patna-to-pune", name: "Patna to Pune", type: "route", distance: "1,570 km", description: "a popular route for students and professionals moving to Maharashtra" },
  { slug: "patna-to-jaipur", name: "Patna to Jaipur", type: "route", distance: "1,050 km", description: "a well-traveled route connecting Bihar to Rajasthan" },
  { slug: "patna-to-lucknow", name: "Patna to Lucknow", type: "route", distance: "530 km", description: "a frequently used short-to-medium distance relocation route" },
  { slug: "patna-to-ranchi", name: "Patna to Ranchi", type: "route", distance: "320 km", description: "a popular inter-state route connecting Bihar to Jharkhand's capital" },
  { slug: "patna-to-guwahati", name: "Patna to Guwahati", type: "route", distance: "880 km", description: "a key route for relocations to the Northeast region of India" },
  { slug: "patna-to-bhubaneswar", name: "Patna to Bhubaneswar", type: "route", distance: "660 km", description: "a vital corridor for moves to Odisha" },
  { slug: "patna-to-chandigarh", name: "Patna to Chandigarh", type: "route", distance: "1,180 km", description: "a route frequently used by professionals relocating to Punjab and Haryana" },
  { slug: "patna-to-ahmedabad", name: "Patna to Ahmedabad", type: "route", distance: "1,500 km", description: "a long-distance route connecting Bihar to Gujarat" },
  { slug: "patna-to-noida", name: "Patna to Noida", type: "route", distance: "980 km", description: "a highly popular route for IT and corporate professionals moving to NCR" },
  { slug: "patna-to-gurgaon", name: "Patna to Gurgaon", type: "route", distance: "1,040 km", description: "a top relocation route for corporate professionals moving to Haryana" },
  { slug: "patna-to-varanasi", name: "Patna to Varanasi", type: "route", distance: "250 km", description: "a short-distance route popular for moves within eastern Uttar Pradesh" },
  { slug: "patna-to-indore", name: "Patna to Indore", type: "route", distance: "1,200 km", description: "a growing relocation route connecting Bihar to Madhya Pradesh" },

  // Bihar cities
  { slug: "gaya", name: "Gaya", type: "city", pincode: "823001", distance: "100 km", description: "a major pilgrimage and tourist city in central Bihar", landmarks: ["Bodh Gaya", "Vishnupad Temple", "Mangla Gauri Temple"], nearbyAreas: ["Bodhgaya", "Tekari", "Atri"] },
  { slug: "muzaffarpur", name: "Muzaffarpur", type: "city", pincode: "842001", distance: "70 km", description: "the lychee capital of India and a major city in North Bihar", landmarks: ["Litchi Garden", "Jubilee Park", "Muzaffarpur Junction"], nearbyAreas: ["Hajipur", "Vaishali", "Sitamarhi"] },
  { slug: "bhagalpur", name: "Bhagalpur", type: "city", pincode: "812001", distance: "250 km", description: "the silk city of India known for Bhagalpuri silk", landmarks: ["Vikramshila University Ruins", "Mandar Hill", "Bhagalpur Silk Market"], nearbyAreas: ["Naugachia", "Sultanganj", "Kahalgaon"] },
  { slug: "nalanda", name: "Nalanda", type: "city", pincode: "803111", distance: "90 km", description: "the ancient seat of learning and a UNESCO World Heritage area", landmarks: ["Nalanda University Ruins", "Rajgir", "Pawapuri"], nearbyAreas: ["Rajgir", "Bihar Sharif", "Gaya"] },
  { slug: "darbhanga", name: "Darbhanga", type: "city", pincode: "846004", distance: "140 km", description: "the cultural capital of Mithila and a major North Bihar city", landmarks: ["Darbhanga Raj", "Chandradhari Museum", "Shyama Kali Temple"], nearbyAreas: ["Madhubani", "Samastipur", "Muzaffarpur"] },
  { slug: "purnia", name: "Purnia", type: "city", pincode: "854301", distance: "300 km", description: "a major commercial center in the Kosi region of Bihar", landmarks: ["Purani Dargah", "Kali Mandir", "Purnia College"], nearbyAreas: ["Katihar", "Araria", "Kishanganj"] },
  { slug: "arrah", name: "Arrah", type: "city", pincode: "802301", distance: "60 km", description: "the headquarters of Bhojpur district with rich freedom struggle history", landmarks: ["Arrah House", "Sher Shah Suri Tomb (nearby)", "Veer Kunwar Singh Fort"], nearbyAreas: ["Buxar", "Jagdishpur", "Dumraon"] },
  { slug: "begusarai", name: "Begusarai", type: "city", pincode: "851101", distance: "130 km", description: "the industrial capital of Bihar with major refinery operations", landmarks: ["Barauni Refinery", "Kanwar Lake Bird Sanctuary", "Simaria Ghat"], nearbyAreas: ["Khagaria", "Samastipur", "Munger"] },
  { slug: "chapra", name: "Chapra", type: "city", pincode: "841301", distance: "80 km", description: "a historic city in Saran district along the confluence of Ganga and Ghaghara", landmarks: ["Chirand Archaeological Site", "Ambika Bhawani Temple", "Gauri Shankar Mandir"], nearbyAreas: ["Siwan", "Hajipur", "Vaishali"] },
  { slug: "sasaram", name: "Sasaram", type: "city", pincode: "821115", distance: "150 km", description: "home to the magnificent tomb of Sher Shah Suri", landmarks: ["Sher Shah Suri Tomb", "Rohtasgarh Fort", "Gupta Dynasty Caves"], nearbyAreas: ["Dehri", "Rohtas", "Arrah"] },
  { slug: "motihari", name: "Motihari", type: "city", pincode: "845401", distance: "170 km", description: "the birthplace of George Orwell and freedom movement hub in Bihar", landmarks: ["George Orwell's Birthplace", "Kesariya Stupa", "Motihari Museum"], nearbyAreas: ["Bettiah", "Raxaul", "Muzaffarpur"] },
  { slug: "hajipur", name: "Hajipur", type: "city", pincode: "844101", distance: "25 km", description: "the banana capital and Vaishali district headquarters just across the Ganga from Patna", landmarks: ["Mahatma Gandhi Setu", "Vaishali Ruins", "Hajipur Junction"], nearbyAreas: ["Patna", "Muzaffarpur", "Chapra"] },
  { slug: "bettiah", name: "Bettiah", type: "city", pincode: "845438", distance: "200 km", description: "the headquarters of West Champaran district with historical significance", landmarks: ["Bettiah Raj", "Valmiki National Park (nearby)", "Lauriya Nandangarh"], nearbyAreas: ["Motihari", "Bagaha", "Raxaul"] },
  { slug: "siwan", name: "Siwan", type: "city", pincode: "841226", distance: "130 km", description: "a culturally rich district in western Bihar", landmarks: ["Mahendra Math", "Siwan Junction", "Daha River"], nearbyAreas: ["Chapra", "Gopalganj", "Maharajganj"] },
];

export const getAreaBySlug = (slug: string): AreaData | undefined => {
  return areas.find(a => a.slug === slug);
};

export const getAreasByType = (type: AreaData["type"]): AreaData[] => {
  return areas.filter(a => a.type === type);
};
