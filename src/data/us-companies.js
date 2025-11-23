/**
 * US Companies Data
 * Contains categorized list of top US companies for transaction categorization
 */

const usCompanies = {
  // Banking & Financial Services
  banking: [
    'JPMorgan Chase', 'Bank of America', 'Citigroup', 'Citibank', 'Citi', 'Wells Fargo', 'Goldman Sachs',
    'Morgan Stanley', 'US Bancorp', 'PNC Financial', 'Truist Financial', 'Capital One',
    'Bank of New York Mellon', 'State Street', 'American Express', 'Discover Financial',
    'Ally Financial', 'Fifth Third Bank', 'KeyBank', 'Citizens Bank', 'Regions Bank',
    'M&T Bank', 'Huntington Bank', 'Synchrony Financial', 'First Republic Bank',
    'SVB Financial', 'Comerica', 'Zions Bancorp', 'First Horizon', 'New York Community Bank',
    'Signature Bank', 'Popular Inc', 'Synovus Financial', 'First Citizens BancShares',
    'Webster Financial', 'Western Alliance', 'Cullen/Frost Bankers', 'Commerce Bancshares',
    'BOK Financial', 'East West Bancorp', 'Valley National Bank', 'Prosperity Bancshares'
  ],
  
  // Insurance
  insurance: [
    'UnitedHealth Group', 'Berkshire Hathaway', 'Anthem', 'Cigna', 'Humana', 'CVS Health',
    'Centene', 'Molina Healthcare', 'State Farm', 'Progressive', 'Allstate', 'Liberty Mutual',
    'USAA', 'Travelers', 'Chubb', 'AIG', 'MetLife', 'Prudential Financial', 'New York Life',
    'Northwestern Mutual', 'Massachusetts Mutual', 'Lincoln Financial', 'Principal Financial',
    'Aflac', 'Nationwide', 'Hartford Financial', 'Farmers Insurance', 'American Family Insurance',
    'Auto-Owners Insurance', 'Erie Insurance', 'Mutual of Omaha', 'Pacific Life',
    'Guardian Life', 'Securian Financial', 'Genworth Financial', 'Unum Group', 'Assurant',
    'Primerica', 'CNO Financial', 'Globe Life', 'Voya Financial', 'Brighthouse Financial',
    'Athene Holding', 'Reinsurance Group of America', 'Fidelity National Financial'
  ],
  
  // Retail & E-commerce
  shopping: [
    'Amazon', 'Walmart', 'Target', 'Costco', 'Home Depot', 'Lowe\'s', 'Best Buy',
    'Kroger', 'Dollar General', 'Dollar Tree', 'TJX Companies', 'Ross Stores',
    'Gap', 'L Brands', 'Nordstrom', 'Kohl\'s', 'Macy\'s', 'Foot Locker', 'AutoZone',
    'O\'Reilly Auto Parts', 'Advance Auto Parts', 'Tractor Supply', 'Ulta Beauty',
    'Dick\'s Sporting Goods', 'Williams-Sonoma', 'RH', 'Wayfair', 'Etsy', 'eBay',
    'Chewy', 'Carvana', 'CarMax', 'Albertsons', 'Publix', 'H-E-B', 'Aldi US',
    'Trader Joe\'s', 'Whole Foods Market', 'Sprouts Farmers Market', 'Wegmans',
    'Rite Aid', 'CVS', 'Walgreens', 'GameStop', 'Bed Bath & Beyond', 'Office Depot',
    'Staples', 'PetSmart', 'Petco', 'Michaels', 'Hobby Lobby', 'JOANN Stores',
    'Barnes & Noble', 'Apple Store', 'Microsoft Store', 'Nike', 'Adidas', 'Under Armour',
    'Lululemon', 'Columbia Sportswear', 'North Face', 'REI', 'Patagonia', 'IKEA'
  ],
  
  // Telecom & Media
  utilities: [
    'AT&T', 'Verizon', 'T-Mobile', 'Comcast', 'Charter Communications', 'Dish Network',
    'Altice USA', 'Frontier Communications', 'Lumen Technologies', 'Cox Communications',
    'Windstream', 'Consolidated Communications', 'Cincinnati Bell', 'Cable One',
    'WideOpenWest', 'RCN', 'Mediacom', 'Sparklight', 'Astound Broadband', 'Optimum',
    'Spectrum', 'Xfinity', 'DirecTV', 'Boost Mobile', 'Cricket Wireless', 'Metro by T-Mobile',
    'Visible', 'Mint Mobile', 'Consumer Cellular', 'Tracfone', 'Straight Talk', 'US Cellular'
  ],
  
  // Energy & Utilities
  utilities_energy: [
    'ExxonMobil', 'Chevron', 'ConocoPhillips', 'Marathon Petroleum', 'Phillips 66',
    'Valero Energy', 'EOG Resources', 'Occidental Petroleum', 'Kinder Morgan',
    'Williams Companies', 'Energy Transfer', 'Enterprise Products', 'TC Energy',
    'Enbridge', 'Cheniere Energy', 'NextEra Energy', 'Duke Energy', 'Southern Company',
    'Dominion Energy', 'Exelon', 'American Electric Power', 'Sempra Energy',
    'Public Service Enterprise Group', 'Consolidated Edison', 'WEC Energy Group',
    'Xcel Energy', 'DTE Energy', 'CenterPoint Energy', 'Entergy', 'FirstEnergy',
    'Ameren', 'Evergy', 'Alliant Energy', 'CMS Energy', 'NiSource', 'Pinnacle West Capital',
    'American Water Works', 'Essential Utilities', 'SJW Group', 'California Water Service'
  ],
  
  // Technology
  tech: [
    'Apple', 'Microsoft', 'Alphabet', 'Google', 'Meta', 'Facebook', 'Amazon Web Services',
    'IBM', 'Intel', 'Cisco', 'Oracle', 'Salesforce', 'Adobe', 'PayPal',
    'Dell', 'HP', 'Hewlett-Packard', 'Lenovo', 'Samsung', 'Xiaomi', 'OnePlus', 'Oppo', 'Vivo',
    'Realme', 'Asus', 'Acer', 'Sony', 'LG', 'Panasonic', 'Philips', 'Sharp', 'Toshiba',
    'Nvidia', 'AMD', 'Qualcomm', 'Texas Instruments', 'Broadcom', 'Micron Technology',
    'Applied Materials', 'Lam Research', 'KLA Corporation', 'Western Digital', 'Seagate',
    'HP Inc', 'Dell Technologies', 'Hewlett Packard Enterprise', 'Xerox', 'Intuit',
    'Autodesk', 'Cadence Design Systems', 'Synopsys', 'ServiceNow', 'Workday',
    'Zoom Video', 'DocuSign', 'Dropbox', 'Box', 'Slack', 'Twitter', 'Snap Inc',
    'Pinterest', 'Spotify', 'Uber', 'Lyft', 'Airbnb', 'DoorDash', 'Instacart',
    'Robinhood', 'Coinbase', 'Block', 'Square', 'Stripe', 'Plaid', 'Chime', 'SoFi',
    'Affirm', 'Palantir', 'Snowflake', 'Databricks', 'UiPath', 'Roblox', 'Unity',
    'Epic Games', 'Electronic Arts', 'Activision Blizzard', 'Take-Two Interactive'
  ],
  
  // Automotive
  automotive: [
    'General Motors', 'Ford Motor Company', 'Tesla', 'Stellantis', 'Toyota USA',
    'Honda America', 'Nissan USA', 'Hyundai USA', 'Kia America', 'Subaru of America',
    'Volkswagen Group of America', 'BMW USA', 'Mercedes-Benz USA', 'Audi USA',
    'Volvo Car USA', 'Mazda USA', 'Mitsubishi Motors USA', 'Jaguar Land Rover USA',
    'Porsche Cars North America', 'Bentley Motors USA', 'Rolls-Royce Motor Cars USA',
    'Ferrari North America', 'Lamborghini America', 'Maserati USA', 'Bugatti USA',
    'Rivian', 'Lucid Motors', 'Fisker', 'Canoo', 'Lordstown Motors', 'Faraday Future',
    'Nikola Corporation', 'Workhorse Group', 'Harley-Davidson', 'Indian Motorcycle',
    'Polaris Industries', 'BRP USA', 'Zero Motorcycles', 'Goodyear Tire & Rubber',
    'Cooper Tire & Rubber', 'Bridgestone Americas', 'Michelin North America',
    'Continental Tire', 'Pirelli Tire North America', 'AutoZone', 'O\'Reilly Auto Parts',
    'Advance Auto Parts', 'NAPA Auto Parts', 'Genuine Parts Company'
  ],
  
  // Pharmaceuticals & Healthcare
  healthcare: [
    'Johnson & Johnson', 'Pfizer', 'AbbVie', 'Merck & Co', 'Bristol Myers Squibb',
    'Eli Lilly', 'Amgen', 'Gilead Sciences', 'Regeneron Pharmaceuticals', 'Biogen',
    'CVS', 'CVS Pharmacy', 'CVS Health', 'Walgreens', 'Walgreens Boots Alliance',
    'Rite Aid', 'Duane Reade',
    'Vertex Pharmaceuticals', 'Moderna', 'Seagen', 'Alexion Pharmaceuticals',
    'Incyte', 'Jazz Pharmaceuticals', 'Alkermes', 'Ionis Pharmaceuticals',
    'Alnylam Pharmaceuticals', 'BioMarin Pharmaceutical', 'Sarepta Therapeutics',
    'Novavax', 'United Therapeutics', 'Emergent BioSolutions', 'Viatris', 'Organon',
    'Abbott Laboratories', 'Danaher', 'Thermo Fisher Scientific', 'Becton Dickinson',
    'Stryker', 'Boston Scientific', 'Baxter International', 'Zimmer Biomet',
    'Edwards Lifesciences', 'ResMed', 'Align Technology', 'Hologic', 'IDEXX Laboratories',
    'Quest Diagnostics', 'Laboratory Corp of America', 'DaVita', 'Universal Health Services',
    'HCA Healthcare', 'Community Health Systems', 'Tenet Healthcare', 'Encompass Health',
    'Select Medical Holdings', 'Acadia Healthcare', 'Brookdale Senior Living',
    'Amedisys', 'LHC Group', 'Addus HomeCare', 'CVS Health', 'Walgreens Boots Alliance',
    'Rite Aid', 'McKesson', 'AmerisourceBergen', 'Cardinal Health', 'Cigna',
    'UnitedHealth Group', 'Anthem', 'Humana', 'Centene', 'Molina Healthcare',
    'Bright Health Group', 'Oscar Health', 'Clover Health', 'Alignment Healthcare',
    'Mayo Clinic', 'Cleveland Clinic', 'Johns Hopkins Medicine', 'Mass General Brigham',
    'NewYork-Presbyterian', 'UCLA Health', 'UCSF Health', 'Stanford Health Care',
    'Northwestern Medicine', 'Cedars-Sinai', 'Houston Methodist', 'Mount Sinai Health System',
    'Kaiser Permanente', 'Geisinger', 'Intermountain Healthcare', 'Providence'
  ],
  
  // Entertainment & Media
  entertainment: [
    'Netflix', 'Disney', 'Warner Bros', 'Universal Pictures', 'Paramount Pictures',
    'Sony Pictures', 'Hulu', 'HBO Max', 'Peacock', 'Paramount+', 'Apple TV+',
    'Amazon Prime Video', 'YouTube Premium', 'Spotify', 'Pandora', 'Apple Music',
    'Amazon Music', 'Tidal', 'YouTube Music', 'SiriusXM', 'iHeartRadio',
    'AMC Theatres', 'Regal Cinemas', 'Cinemark', 'IMAX', 'Alamo Drafthouse',
    'Live Nation', 'Ticketmaster', 'StubHub', 'SeatGeek', 'Vivid Seats',
    'Electronic Arts', 'Activision Blizzard', 'Take-Two Interactive', 'Epic Games',
    'Roblox', 'Unity', 'Valve', 'Steam', 'Xbox Game Pass', 'PlayStation Plus',
    'Nintendo Switch Online', 'Twitch', 'ESPN', 'Fox Sports', 'NBC Sports',
    'CBS Sports', 'TNT Sports', 'Disney+', 'Showtime', 'Starz', 'Discovery+',
    'Crunchyroll', 'Funimation', 'Shudder', 'Criterion Channel', 'Mubi',
    'Comcast', 'Charter Communications', 'Dish Network', 'DirecTV', 'Spectrum',
    'Xfinity', 'Cox Communications', 'Viacom', 'CBS', 'NBC Universal', 'Fox Corporation',
    'WarnerMedia', 'AMC Networks', 'Discovery', 'Lionsgate', 'MGM', 'A24'
  ],

  // Food & Beverages
  dining: [
    'McDonald\'s', 'Starbucks', 'Subway', 'Taco Bell', 'Chick-fil-A', 'Wendy\'s',
    'Burger King', 'Dunkin\'', 'Domino\'s Pizza', 'Pizza Hut', 'Chipotle Mexican Grill',
    'KFC', 'Sonic Drive-In', 'Panera Bread', 'Olive Garden', 'Applebee\'s', 'Chili\'s',
    'Outback Steakhouse', 'Texas Roadhouse', 'Red Lobster', 'Buffalo Wild Wings',
    'Cracker Barrel', 'IHOP', 'Denny\'s', 'Cheesecake Factory', 'Shake Shack',
    'Five Guys', 'In-N-Out Burger', 'Whataburger', 'Popeyes', 'Jimmy John\'s',
    'Jersey Mike\'s', 'Arby\'s', 'Little Caesars', 'Papa John\'s', 'Panda Express',
    'Raising Cane\'s', 'Zaxby\'s', 'Wingstop', 'Dairy Queen', 'Hardee\'s', 'Carl\'s Jr.',
    'Jack in the Box', 'Culver\'s', 'White Castle', 'Krispy Kreme', 'Tim Hortons',
    'Jamba Juice', 'Smoothie King', 'Cold Stone Creamery', 'Baskin-Robbins',
    'The Coca-Cola Company', 'PepsiCo', 'Keurig Dr Pepper', 'Monster Beverage',
    'Constellation Brands', 'Brown-Forman', 'Boston Beer Company', 'Molson Coors',
    'Anheuser-Busch InBev', 'Kraft Heinz', 'General Mills', 'Kellogg\'s', 'Campbell Soup',
    'Conagra Brands', 'J.M. Smucker', 'Hershey', 'Mondelez International', 'Tyson Foods',
    'Hormel Foods', 'Pilgrim\'s Pride', 'Sanderson Farms', 'McCormick & Company',
    'Lamb Weston', 'Post Holdings', 'Flowers Foods', 'Lancaster Colony', 'B&G Foods',
    'TreeHouse Foods', 'Beyond Meat', 'Impossible Foods', 'Oatly', 'Chobani',
    'Blue Bottle Coffee', 'Peet\'s Coffee', 'Dutch Bros Coffee'
  ],
  
  // Travel & Hospitality
  travel: [
    'Marriott International', 'Hilton Worldwide', 'Hyatt Hotels', 'Wyndham Hotels & Resorts',
    'Choice Hotels', 'InterContinental Hotels Group', 'Accor North America',
    'Best Western Hotels & Resorts', 'MGM Resorts International', 'Las Vegas Sands',
    'Wynn Resorts', 'Caesars Entertainment', 'Penn National Gaming', 'Boyd Gaming',
    'Red Roof Inn', 'Motel 6', 'Extended Stay America', 'Four Seasons Hotels and Resorts',
    'Ritz-Carlton', 'W Hotels', 'St. Regis', 'Waldorf Astoria', 'Conrad Hotels',
    'Delta Air Lines', 'Delta Airlines', 'American Airlines', 'United Airlines', 'Southwest Airlines',
    'JetBlue Airways', 'Alaska Airlines', 'Spirit Airlines', 'Frontier Airlines',
    'Hawaiian Airlines', 'Allegiant Air', 'Expedia Group', 'Booking Holdings', 'Airbnb',
    'TripAdvisor', 'Vrbo', 'Hotels.com', 'Priceline', 'Kayak', 'Hotwire', 'Travelocity',
    'Orbitz', 'Carnival Corporation', 'Royal Caribbean Group', 'Norwegian Cruise Line',
    'Disney Cruise Line', 'MSC Cruises USA', 'Viking Cruises', 'Holland America Line',
    'Princess Cruises', 'Celebrity Cruises', 'Cunard Line', 'Hertz', 'Avis', 'Enterprise',
    'National Car Rental', 'Alamo Rent a Car', 'Budget', 'Dollar', 'Thrifty', 'Zipcar',
    'Turo', 'Amtrak', 'Greyhound Lines', 'Megabus', 'FlixBus', 'BoltBus', 'Peter Pan Bus Lines',
    'Coach USA', 'Uber', 'Lyft', 'Via', 'Curb', 'Blacklane', 'SuperShuttle'
  ],
  
  // Education
  education: [
    'Chegg', 'Coursera', 'Udemy', 'edX', '2U', 'Stride', 'Adtalem Global Education',
    'Strategic Education', 'Perdoceo Education', 'American Public Education',
    'Grand Canyon Education', 'Laureate Education', 'Udacity', 'Khan Academy',
    'Duolingo', 'Rosetta Stone', 'Pluralsight', 'LinkedIn Learning', 'Skillshare',
    'MasterClass', 'Brilliant', 'Quizlet', 'Kahoot!', 'Cambium Learning Group',
    'Renaissance Learning', 'Instructure', 'PowerSchool', 'Blackboard', 'Ellucian',
    'McGraw Hill', 'Pearson', 'Houghton Mifflin Harcourt', 'Scholastic', 'Wiley',
    'Cengage', 'Kaplan', 'Princeton Review', 'Sylvan Learning', 'Kumon North America',
    'Mathnasium', 'Huntington Learning Centers', 'Tutor.com', 'Varsity Tutors',
    'Wyzant', 'TutorMe', 'Preply', 'Cambly', 'iTutorGroup', 'VIPKid'
  ],
  
  // FMCG & Consumer Goods
  groceries: [
    'Procter & Gamble', 'Unilever', 'Colgate-Palmolive', 'Kimberly-Clark', 'Church & Dwight',
    'Clorox', 'Estée Lauder', 'Coty', 'Revlon', 'e.l.f. Beauty', 'Ulta Beauty', 'Sephora',
    'Bath & Body Works', 'L\'Oréal USA', 'Johnson & Johnson Consumer', 'Edgewell Personal Care',
    'Spectrum Brands', 'Energizer Holdings', 'Hasbro', 'Mattel', 'LEGO Group USA',
    'Funko', 'Spin Master', 'Melissa & Doug', 'VTech USA', 'LeapFrog', 'Fisher-Price',
    'Nike', 'Adidas USA', 'Under Armour', 'Lululemon', 'Columbia Sportswear',
    'VF Corporation', 'Hanesbrands', 'PVH Corp', 'Ralph Lauren', 'Tapestry', 'Capri Holdings',
    'G-III Apparel', 'Carter\'s', 'Kontoor Brands', 'Levi Strauss & Co', 'Gildan USA',
    'Skechers', 'Deckers Brands', 'Crocs', 'Steve Madden', 'Wolverine Worldwide',
    'Caleres', 'Designer Brands', 'Whirlpool', 'Electrolux North America', 'GE Appliances',
    'LG Electronics USA', 'Samsung Electronics America', 'Haier America', 'Bosch Home Appliances',
    'Miele USA', 'Sub-Zero Group', 'Newell Brands', 'Helen of Troy', 'iRobot', 'SharkNinja',
    'Dyson USA', 'Bissell', 'Tupperware', 'Corelle Brands', 'Vitamix', 'Breville USA',
    'De\'Longhi America', 'Nespresso USA', 'Keurig', 'Kraft Heinz', 'General Mills',
    'Kellogg\'s', 'Campbell Soup', 'Conagra Brands', 'J.M. Smucker', 'Hershey',
    'Mondelez International', 'Tyson Foods', 'Hormel Foods', 'Pilgrim\'s Pride',
    'Sanderson Farms', 'McCormick & Company', 'Lamb Weston', 'Post Holdings',
    'Flowers Foods', 'Lancaster Colony', 'B&G Foods', 'TreeHouse Foods', 'Beyond Meat',
    'Impossible Foods', 'Oatly', 'Chobani', 'Blue Bottle Coffee', 'Peet\'s Coffee',
    'Dutch Bros Coffee'
  ],
  
  // Real Estate & Construction
  realestate: [
    'Lennar', 'D.R. Horton', 'PulteGroup', 'NVR', 'Toll Brothers', 'KB Home',
    'Meritage Homes', 'Taylor Morrison', 'Century Communities', 'LGI Homes',
    'Tri Pointe Homes', 'M/I Homes', 'Beazer Homes', 'Hovnanian Enterprises',
    'Dream Finders Homes', 'Cavco Industries', 'Skyline Champion', 'Legacy Housing',
    'American Homes 4 Rent', 'Invitation Homes', 'AvalonBay Communities',
    'Equity Residential', 'Essex Property Trust', 'UDR', 'Mid-America Apartment Communities',
    'Camden Property Trust', 'Independence Realty Trust', 'Apartment Income REIT',
    'Centerspace', 'BRT Apartments', 'Prologis', 'Duke Realty', 'First Industrial Realty Trust',
    'Rexford Industrial Realty', 'Terreno Realty', 'EastGroup Properties',
    'Americold Realty Trust', 'Simon Property Group', 'Realty Income', 'Kimco Realty',
    'Brixmor Property Group', 'Regency Centers', 'Federal Realty Investment Trust',
    'Weingarten Realty Investors', 'Kite Realty Group Trust', 'Retail Opportunity Investments',
    'Acadia Realty Trust', 'Tanger Factory Outlet Centers', 'Saul Centers', 'RPT Realty',
    'Urstadt Biddle Properties', 'Welltower', 'Ventas', 'Healthpeak Properties',
    'Omega Healthcare Investors', 'Medical Properties Trust', 'Healthcare Realty Trust',
    'National Health Investors', 'CareTrust REIT', 'LTC Properties', 'Sabra Health Care REIT',
    'New Senior Investment Group', 'American Tower', 'Crown Castle International',
    'SBA Communications', 'Equinix', 'Digital Realty Trust', 'CyrusOne', 'CoreSite Realty',
    'QTS Realty Trust', 'Iron Mountain', 'Weyerhaeuser', 'Rayonier', 'PotlatchDeltic',
    'CatchMark Timber Trust', 'Host Hotels & Resorts', 'Park Hotels & Resorts',
    'Ryman Hospitality Properties', 'Sunstone Hotel Investors', 'DiamondRock Hospitality',
    'Pebblebrook Hotel Trust', 'RLJ Lodging Trust', 'Xenia Hotels & Resorts',
    'Apple Hospitality REIT', 'Summit Hotel Properties', 'Chatham Lodging Trust'
  ]
};

module.exports = usCompanies;
