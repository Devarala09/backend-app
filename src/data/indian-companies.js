/**
 * Indian Companies Data
 * Contains categorized list of top Indian companies for transaction categorization
 */

const indianCompanies = {
  // Banking & Financial Services
  banking: [
    'State Bank of India', 'SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank',
    'Punjab National Bank', 'PNB', 'Bank of Baroda', 'Canara Bank', 'Union Bank of India',
    'Bank of India', 'Indian Bank', 'IDBI Bank', 'Yes Bank', 'IndusInd Bank', 'Federal Bank',
    'RBL Bank', 'Bandhan Bank', 'IDFC First Bank', 'South Indian Bank', 'Karnataka Bank',
    'UCO Bank', 'Bank of Maharashtra', 'Central Bank of India', 'Indian Overseas Bank',
    'Punjab & Sind Bank', 'City Union Bank', 'Dhanlaxmi Bank', 'Karur Vysya Bank',
    'Jammu & Kashmir Bank', 'DCB Bank', 'CSB Bank', 'Nainital Bank', 'Tamilnad Mercantile Bank'
  ],
  
  // Insurance
  insurance: [
    'LIC', 'Life Insurance Corporation', 'HDFC Life', 'ICICI Prudential', 'SBI Life Insurance',
    'Max Life Insurance', 'Bajaj Allianz', 'Aditya Birla Sun Life', 'Kotak Life',
    'Tata AIA Life', 'Exide Life', 'Canara HSBC OBC Life', 'PNB MetLife', 'Bharti AXA Life',
    'Aviva Life', 'Sahara Life', 'Shriram Life', 'Star Union Dai-ichi Life', 'Edelweiss Tokio Life',
    'IDBI Federal Life', 'Pramerica Life', 'Future Generali', 'Aegon Life', 'Reliance Nippon Life',
    'New India Assurance', 'United India Insurance', 'National Insurance', 'Oriental Insurance',
    'HDFC ERGO', 'ICICI Lombard', 'Bajaj Allianz General', 'SBI General', 'Tata AIG',
    'Reliance General', 'Cholamandalam MS', 'Universal Sompo', 'Magma HDI', 'Liberty General',
    'Raheja QBE', 'Edelweiss General', 'Kotak General', 'Go Digit', 'Acko', 'IFFCO Tokio'
  ],
  
  // Retail & E-commerce
  shopping: [
    'Reliance Retail', 'DMart', 'Future Retail', 'Big Bazaar', 'Shoppers Stop', 'Lifestyle',
    'Pantaloons', 'Westside', 'Croma', 'Vijay Sales', 'Reliance Digital', 'Flipkart', 'Amazon India',
    'Myntra', 'Ajio', 'Nykaa', 'Meesho', 'Snapdeal', 'Tata CLiQ', 'Swiggy Instamart',
    'BigBasket', 'Grofers', 'JioMart', 'Firstcry', 'Lenskart', 'Pepperfry', 'Urban Ladder',
    'Tata 1mg', 'PharmEasy', 'Netmeds', 'Apollo Pharmacy', 'MedPlus', 'Zivame', 'Bewakoof',
    'The Souled Store', 'Chumbak', 'Fabindia', 'Biba', 'W for Women', 'Metro Shoes', 'Bata India',
    'Woodland', 'Tanishq', 'Kalyan Jewellers', 'PC Jeweller', 'Malabar Gold & Diamonds',
    'Joyalukkas', 'Titan', 'Fastrack'
  ],
  
  // Telecom
  utilities: [
    'Jio', 'Reliance Jio', 'Airtel', 'Bharti Airtel', 'Vi', 'Vodafone Idea', 'BSNL',
    'MTNL', 'Tata Communications', 'ACT Fibernet', 'Hathway', 'Excitel', 'Spectra',
    'Airtel Xstream Fiber', 'Jio Fiber', 'SITI Networks', 'DEN Networks', 'Tata Play'
  ],
  
  // Energy & Utilities
  utilities_energy: [
    'NTPC', 'Power Grid Corporation', 'NHPC', 'Tata Power', 'Adani Power', 'JSW Energy',
    'Reliance Power', 'Torrent Power', 'CESC', 'SJVN', 'NLC India', 'GAIL', 'Indian Oil',
    'IOCL', 'BPCL', 'HPCL', 'Oil India', 'ONGC', 'Reliance Industries', 'Adani Gas',
    'Indraprastha Gas', 'Mahanagar Gas', 'Gujarat Gas', 'Petronet LNG'
  ],
  
  // IT & Technology
  tech: [
    'TCS', 'Tata Consultancy Services', 'Infosys', 'Wipro', 'HCL Technologies', 'Tech Mahindra',
    'LTI Mindtree', 'Mphasis', 'Persistent Systems', 'L&T Technology Services', 'Coforge',
    'Happiest Minds', 'Zensar Technologies', 'Sonata Software', 'KPIT Technologies',
    'Birlasoft', 'Hexaware Technologies', 'Cyient', 'Sasken Technologies', 'Mastek',
    'eClerx Services', 'Intellect Design Arena', 'Newgen Software', 'Ramco Systems',
    'Tata Elxsi', 'Zoho', 'Freshworks', 'Zomato', 'Swiggy', 'Paytm', 'PhonePe', 'Razorpay',
    'BYJU\'S', 'Unacademy', 'upGrad', 'Vedantu', 'Ola', 'Uber India', 'MakeMyTrip', 'Yatra',
    'Oyo Rooms', 'Policybazaar', 'Cred', 'Zerodha', 'Groww', 'Urban Company', 'Dunzo',
    'BigBasket', 'Delhivery', 'Lenskart', 'CarDekho', 'CarTrade', 'Cars24', 'Dream11',
    'MPL', 'Sharechat', 'Dailyhunt', 'InMobi'
  ],
  
  // Automotive
  automotive: [
    'Maruti Suzuki', 'Tata Motors', 'Mahindra & Mahindra', 'Hyundai Motor India',
    'Kia India', 'Toyota Kirloskar', 'Honda Cars India', 'MG Motor India', 'Skoda Auto India',
    'Volkswagen India', 'Renault India', 'Nissan India', 'Jeep India', 'Mercedes-Benz India',
    'BMW India', 'Audi India', 'Jaguar Land Rover India', 'Volvo Cars India', 'Lexus India',
    'Hero MotoCorp', 'Bajaj Auto', 'TVS Motor', 'Royal Enfield', 'Honda Motorcycle',
    'Yamaha Motor India', 'Suzuki Motorcycle India', 'Jawa Motorcycles', 'Ola Electric',
    'Ather Energy', 'Hero Electric', 'Tata Motors Electric', 'Mahindra Electric',
    'Ashok Leyland', 'Eicher Motors', 'Force Motors', 'SML Isuzu', 'Bharat Benz'
  ],
  
  // Pharmaceuticals & Healthcare
  healthcare: [
    'Sun Pharmaceutical', 'Dr. Reddy\'s Laboratories', 'Cipla', 'Aurobindo Pharma',
    'Lupin', 'Torrent Pharmaceuticals', 'Zydus Lifesciences', 'Biocon', 'Glenmark Pharmaceuticals',
    'Alkem Laboratories', 'Mankind Pharma', 'Ipca Laboratories', 'Alembic Pharmaceuticals',
    'Granules India', 'Laurus Labs', 'Natco Pharma', 'Wockhardt', 'Strides Pharma',
    'JB Chemicals', 'FDC', 'Sanofi India', 'Abbott India', 'Pfizer India', 'GSK India',
    'AstraZeneca Pharma India', 'Apollo Hospitals', 'Fortis Healthcare', 'Max Healthcare',
    'Narayana Health', 'Aster DM Healthcare', 'Medanta', 'Manipal Hospitals', 'KIMS Hospitals',
    'Cloudnine Hospitals', 'Artemis Hospitals', 'Columbia Asia', 'Rainbow Children\'s Hospital',
    'Aakash Healthcare', 'Wockhardt Hospitals', 'Jaslok Hospital', 'Kokilaben Hospital',
    'Hinduja Hospital', 'Jaypee Hospital', 'BLK Hospital', 'Sir Ganga Ram Hospital',
    'Lilavati Hospital', 'Breach Candy Hospital', 'Tata Memorial Hospital', 'AIIMS'
  ],
  
  // Entertainment & Media
  entertainment: [
    'Netflix India', 'Amazon Prime Video India', 'Disney+ Hotstar', 'SonyLIV', 'Sony LIV', 'ZEE5',
    'Voot', 'JioCinema', 'ALTBalaji', 'Eros Now', 'MX Player', 'Lionsgate Play',
    'Apple TV+ India', 'Discovery+ India', 'Sun NXT', 'Hoichoi', 'BookMyShow Stream',
    'Hungama Play', 'ShemarooMe', 'Mubi India', 'DocuBay', 'Epic On', 'Tata Play',
    'Dish TV', 'D2H', 'Airtel Digital TV', 'Sun Direct', 'DD Free Dish',
    'PVR Cinemas', 'INOX', 'Cinepolis India', 'Carnival Cinemas', 'SPI Cinemas',
    'Miraj Cinemas', 'MovieTime Cinemas', 'Wave Cinemas', 'BookMyShow', 'Paytm Movies',
    'Zee Entertainment', 'Star India', 'Sony Pictures Networks', 'Sun TV Network',
    'Viacom18', 'Times Network', 'Network18', 'ABP Network', 'NDTV', 'India Today Group',
    'Zee Media', 'TV Today Network', 'Reliance Entertainment', 'Yash Raj Films',
    'Dharma Productions', 'Excel Entertainment', 'T-Series', 'Eros International',
    'Balaji Telefilms', 'Shemaroo Entertainment', 'Tips Industries', 'Saregama India',
    'Gaana', 'JioSaavn', 'Wynk Music', 'Spotify India', 'Apple Music India', 'YouTube Music India',
    'Amazon Music India', 'Hungama Music', 'Resso'
  ],

  // Food & Beverages
  dining: [
    'Zomato', 'Swiggy', 'Domino\'s Pizza', 'Pizza Hut', 'McDonald\'s India', 'Burger King India',
    'KFC India', 'Subway India', 'Starbucks India', 'Cafe Coffee Day', 'Barista', 'Chaayos',
    'Chai Point', 'Haldiram\'s', 'Bikanervala', 'Saravana Bhavan', 'Barbeque Nation',
    'Mainland China', 'Wow! Momo', 'Behrouz Biryani', 'Faasos', 'Box8', 'Rebel Foods',
    'Parle', 'Britannia', 'ITC Foods', 'Nestle India', 'Amul', 'Mother Dairy',
    'Dabur', 'Marico', 'Patanjali', 'Hindustan Unilever', 'Godrej Consumer Products',
    'MTR Foods', 'Haldiram\'s', 'Bikaji Foods', 'Balaji Wafers', 'Prataap Snacks',
    'DFM Foods', 'Pepsico India', 'Coca-Cola India', 'Varun Beverages', 'Parle Agro',
    'Hector Beverages', 'Paper Boat', 'Raw Pressery', 'Bisleri', 'Kingfisher', 'United Breweries',
    'Radico Khaitan', 'United Spirits', 'Pernod Ricard India', 'Sula Vineyards'
  ],
  
  // Travel & Hospitality
  travel: [
    'MakeMyTrip', 'Yatra', 'Cleartrip', 'EaseMyTrip', 'Goibibo', 'IRCTC', 'Ixigo',
    'Oyo Rooms', 'Treebo Hotels', 'FabHotels', 'Taj Hotels', 'Oberoi Hotels',
    'ITC Hotels', 'Leela Palaces', 'Marriott India', 'Hyatt India', 'Radisson India',
    'Lemon Tree Hotels', 'Club Mahindra', 'Sterling Holidays', 'IndiGo Airlines',
    'Air India', 'SpiceJet', 'Vistara', 'Go First', 'AirAsia India', 'Alliance Air',
    'Akasa Air', 'Jet Airways', 'Air India Express', 'Pawan Hans', 'Deccan Aviation'
  ],
  
  // Education
  education: [
    'BYJU\'S', 'Unacademy', 'Vedantu', 'upGrad', 'Great Learning', 'Simplilearn',
    'Coursera India', 'Udemy India', 'Emeritus', 'Eruditus', 'Toppr', 'Cuemath',
    'WhiteHat Jr', 'Doubtnut', 'Testbook', 'Gradeup', 'Aakash Institute',
    'FIITJEE', 'Allen Career Institute', 'Resonance', 'Vibrant Academy', 'Brilliant Tutorials',
    'TIME', 'Career Launcher', 'IMS Learning', 'PT Education', 'Triumphant Institute',
    'Vidyamandir Classes', 'Motion Education', 'Narayana Group', 'Sri Chaitanya',
    'Amity University', 'Lovely Professional University', 'Manipal University',
    'Sharda University', 'SRM University', 'VIT', 'BITS Pilani', 'Ashoka University',
    'O.P. Jindal Global University', 'FLAME University', 'Azim Premji University',
    'Ahmedabad University', 'BML Munjal University', 'Shiv Nadar University'
  ],
  
  // FMCG & Consumer Goods
  groceries: [
    'Hindustan Unilever', 'ITC Limited', 'Nestle India', 'Britannia Industries',
    'Dabur India', 'Marico', 'Godrej Consumer Products', 'Colgate-Palmolive India',
    'Emami', 'Bajaj Consumer Care', 'Gillette India', 'Procter & Gamble Hygiene',
    'Reckitt Benckiser', 'Jyothy Labs', 'Patanjali Ayurved', 'Tata Consumer Products',
    'Parle Products', 'Amul', 'Mother Dairy', 'Haldiram\'s', 'MTR Foods', 'Bikaji Foods',
    'Balaji Wafers', 'Prataap Snacks', 'DFM Foods', 'Varun Beverages', 'Parle Agro',
    'Hector Beverages', 'Paper Boat', 'Raw Pressery', 'Bisleri', 'Havells India',
    'Crompton Greaves Consumer', 'Voltas', 'Blue Star', 'Whirlpool India', 'LG India',
    'Samsung India', 'Godrej Appliances', 'IFB Industries', 'Bajaj Electricals',
    'Orient Electric', 'Symphony Limited', 'TTK Prestige', 'Hawkins Cookers',
    'Butterfly Gandhimathi', 'Stovekraft', 'Wonderchef'
  ],
  
  // Real Estate & Construction
  realestate: [
    'DLF', 'Godrej Properties', 'Prestige Estates', 'Oberoi Realty', 'Brigade Enterprises',
    'Sobha Limited', 'Mahindra Lifespace', 'Puravankara', 'Kolte-Patil Developers',
    'Sunteck Realty', 'Indiabulls Real Estate', 'Phoenix Mills', 'Embassy Office Parks REIT',
    'Mindspace Business Parks REIT', 'Brookfield India Real Estate Trust', 'Nexus Select Trust',
    'Lodha Group', 'Hiranandani Group', 'Raheja Developers', 'Shapoorji Pallonji Real Estate',
    'Tata Housing', 'Unitech', 'Omaxe', 'Ansal Properties', 'Parsvnath Developers',
    'NBCC India', 'Larsen & Toubro', 'L&T', 'GMR Infrastructure', 'Adani Infrastructure',
    'IRB Infrastructure', 'NCC Limited', 'Ashoka Buildcon', 'KNR Constructions',
    'PNC Infratech', 'Dilip Buildcon', 'JMC Projects', 'Ahluwalia Contracts',
    'Capacit\'e Infraprojects', 'PSP Projects', 'Man Infraconstruction', 'ITD Cementation',
    'J Kumar Infraprojects', 'HG Infra Engineering', 'Gayatri Projects'
  ]
};

module.exports = indianCompanies;
