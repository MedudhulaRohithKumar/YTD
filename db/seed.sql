-- =====================================================================
-- Seed Data for Sri Lakshmi Narasimha Swamy Devasthanam — Yadagirigutta
-- Idempotent (safe to re-run via ON CONFLICT DO UPDATE)
-- =====================================================================

INSERT INTO ritual_timings (id, period, time_range, start_minutes, end_minutes, title, subtitle, description, tag, icon, sort_order) VALUES
  ('suprabhatam', 'morning', '04:00 AM – 04:30 AM', 240, 270, 'Suprabhatam', 'Sacred Dawn Awakening', 'Vedic hymns and melodic chanting awaken Sri Lakshmi Narasimha Swamy inside the Krishna Sila sanctum.', 'Ritual', 'wb_twilight', 1),
  ('binde', 'morning', '04:30 AM – 05:00 AM', 270, 300, 'Binde Teertam', 'Sacred Water Procession', 'Holy water drawn in brass vessels is ceremonially brought for the morning abhishekam rituals.', 'Ritual', 'water_drop', 2),
  ('balabhogam', 'morning', '05:00 AM – 05:30 AM', 300, 330, 'Bala Bhogam', 'First Morning Offering', 'First sanctified naivedyam offered to the presiding deities before the grand abhishekam.', 'Ritual', 'local_fire_department', 3),
  ('nijabhishekam', 'morning', '05:30 AM – 06:30 AM', 330, 390, 'Nijabhishekam', 'Sacred Abhishekam Darshan', 'Deeply revered ablution of the Swayambhu deity with milk, curd, honey, sandalwood, and panchamritam.', 'VIP', 'spa', 4),
  ('morning-archana', 'morning', '06:30 AM – 07:15 AM', 390, 435, 'Sahasra Namarchana', 'Thousand Sacred Names', 'Priests recite the 1,008 auspicious names of Lord Narasimha accompanied by tulasi and lotus offerings.', 'Ritual', 'menu_book', 5),
  ('morning-darshan', 'morning', '07:15 AM – 11:30 AM', 435, 690, 'Darshanams (All Queues)', 'Sarva, Seeghra & VIP Break', 'General free Sarva Darshan, ₹150 Seeghra Darshan, and scheduled morning VIP Break Darshan (09:00–10:00 AM).', 'Darshan', 'temple_hindu', 6),
  ('maharaja-bhogam', 'afternoon', '11:30 AM – 12:30 PM', 690, 750, 'Maharaja Bhogam', 'Midday Royal Naivedyam', 'Grand midday feast offering prepared in the temple Madapalli kitchen following Pancharatra Agama traditions.', 'Ritual', 'restaurant', 7),
  ('afternoon-darshan', 'afternoon', '12:30 PM – 03:00 PM', 750, 900, 'Midday Darshanams', 'Continuous Queue Access', 'Afternoon darshan session open to Sarva Darshan, Seeghra, and Athi Seeghra pilgrims.', 'Darshan', 'groups', 8),
  ('dwarabandhanam', 'afternoon', '03:00 PM – 04:00 PM', 900, 960, 'Dwarabandhanam', 'Midday Sanctum Closure', 'Sanctum doors remain respectfully closed for one hour during midday rest and inner sanctum maintenance.', 'Break', 'lock_clock', 9),
  ('special-darshan', 'evening', '04:00 PM – 05:00 PM', 960, 1020, 'Special & VIP Break Darshan', 'Afternoon Priority Slot', 'Pre-booked priority Break Darshan batch immediately after Dwarabandhanam reopens.', 'VIP', 'verified', 10),
  ('evening-darshan', 'evening', '05:00 PM – 07:00 PM', 1020, 1140, 'Evening Darshanams', 'All Pilgrims & Jodu Seva', 'Golden twilight darshan alongside evening Jodu Seva and oil-lamp illumination across the prakaram.', 'Darshan', 'light_mode', 11),
  ('aaradhana', 'evening', '07:00 PM – 07:30 PM', 1140, 1170, 'Aaradhana', 'Evening Deeparadhana', 'Ceremonial lamp waving accompanied by nadaswaram, drum beats, and evening Vedic hymns.', 'Ritual', 'flare', 12),
  ('evening-archana', 'evening', '07:30 PM – 08:15 PM', 1170, 1215, 'Archana', 'Night Sacred Chanting', 'Devotional evening archana performed before the final public darshan window.', 'Ritual', 'auto_awesome', 13),
  ('night-darshan', 'evening', '08:15 PM – 09:00 PM', 1215, 1260, 'Final Darshanams', 'All Devotees', 'Last general public darshan of the day under the illuminated Krishna Sila gopurams.', 'Darshan', 'nights_stay', 14),
  ('maha-nivedhana', 'evening', '09:00 PM – 09:30 PM', 1260, 1290, 'Maha Nivedhana', 'Night Sacred Offering', 'Concluding daily food offering and Pavalimpu preparations inside the main sanctum.', 'Ritual', 'dinner_dining', 15),
  ('shayanotsavam', 'evening', '09:30 PM – 09:45 PM', 1290, 1305, 'Shayanotsavam & Close', 'Ceremonial Rest Ritual', 'Gentle lullaby service marking the close of the temple day promptly at 09:45 PM.', 'Ritual', 'bedtime', 16)
ON CONFLICT (id) DO UPDATE SET
  time_range = EXCLUDED.time_range,
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  sort_order = EXCLUDED.sort_order;

INSERT INTO darshan_types (id, name, telugu_name, price_inr, badge, wait_estimate, prasadam, reporting_point, description, slots_json, highlights_json, daily_quota) VALUES
  ('sarva', 'Sarva Darshan', 'సర్వ దర్శనం', 0, 'Free Entry', '45–90 mins (weekday)', 'Theertham & Shatari', 'East Rajagopuram Queue Complex', 'Open general queue for every devotee seeking the blessings of Pancha Narasimha Swamy.', '["07:15 AM","09:30 AM","12:30 PM","05:00 PM","08:15 PM"]'::jsonb, '["No ticket fee required","Accessible queue ramps for seniors"]'::jsonb, 3000),
  ('athi-seeghra', 'Athi Seeghra Darshan', 'అతి శీఘ్ర దర్శనం', 100, 'Classic + Laddu', '25–45 mins', '1 Laddu (100g) included', 'Maharaja Gopuram Counter B', 'Official swift-queue pass including a sanctified 100g Yadadri Laddu prasadam per devotee.', '["07:30 AM","10:30 AM","01:00 PM","05:30 PM","08:15 PM"]'::jsonb, '["100g Temple Laddu included","Dedicated fast-moving corridor"]'::jsonb, 1200),
  ('seeghra', 'Seeghra Darshan', 'శీఘ్ర దర్శనం', 150, 'Most Popular', '15–30 mins', 'Laddu counters on exit', 'West Special Queue Gate', 'Priority queue reducing wait time by more than half across continuous morning and evening sessions.', '["07:15 AM","08:30 AM","10:00 AM","12:45 PM","02:00 PM","05:15 PM","06:15 PM","08:15 PM"]'::jsonb, '["Fastest continuous access","Digital QR e-Pass accepted"]'::jsonb, 1000),
  ('vip-break', 'VIP Break Darshan', 'వీఐపీ బ్రేక్ దర్శనం', 300, 'Limited Quota', '10–15 mins', '1 Premium Laddu + Pulihora coupon', 'VIP Protocol Entrance (North)', 'Serene, low-crowd sanctum viewing during dedicated morning and post-Dwarabandhanam break windows.', '["09:00 AM – 10:00 AM","04:00 PM – 05:00 PM"]'::jsonb, '["Capped batch quota","Traditional attire mandatory"]'::jsonb, 200)
ON CONFLICT (id) DO UPDATE SET
  price_inr = EXCLUDED.price_inr,
  slots_json = EXCLUDED.slots_json,
  daily_quota = EXCLUDED.daily_quota;

INSERT INTO sevas (id, name, category, price_inr, timing, persons_allowed, day_rule, prasadam, description, featured) VALUES
  ('suprabhata-seva', 'Suprabhata Seva', 'Daily', 50, '04:00 AM – 04:30 AM', 1, 'Daily', 'Theertham & Kumkum', 'Participate in the sacred dawn awakening hymns before the presiding Swayambhu deity.', FALSE),
  ('nijabhishekam-single', 'Nijabhishekam', 'Daily', 250, '05:30 AM – 06:30 AM', 1, 'Daily', '1 Laddu & Vadamala', 'Morning holy ablution ritual performed amidst Pancharatra Agama Vedic chanting.', TRUE),
  ('nijabhishekam-couple', 'Nijabhishekam (Couple)', 'Daily', 500, '05:30 AM – 06:30 AM', 2, 'Daily', '2 Laddus & Kumkum', 'Sacred dawn abhishekam sankalpam performed in the names of a couple (Grihastha).', FALSE),
  ('sahasra-namarchana', 'Sahasra Namarchana', 'Daily', 216, '06:30 AM – 07:15 AM', 2, 'Daily', '1 Laddu & Tulasi', 'Recitation of the thousand sacred names of Sri Lakshmi Narasimha Swamy with floral offerings.', FALSE),
  ('swarna-pushparchana', 'Swarna Pushparchana', 'Daily', 516, '07:15 AM – 09:00 AM', 2, 'Daily', '2 Laddus (100g) & Sesha Vastram', 'Ceremonial offering of golden lotus petals seeking prosperity, harmony, and divine grace.', TRUE),
  ('sudarshana-homam', 'Sri Sudarshana Narasimha Homam', 'Homam & Special', 1116, '08:00 AM – 10:00 AM', 2, 'Daily', '2 Laddus, Pulihora & Raksha', 'Powerful protective fire ritual invoking Sri Sudarshana Chakra and Lord Narasimha.', TRUE),
  ('kalyanotsavam', 'Nitya Kalyanotsavam', 'Daily', 1250, '09:00 AM – 11:30 AM', 2, 'Daily', '2 Laddus, Vastram & Akshinthalu', 'Celestial wedding celebration of Sri Lakshmi Narasimha Swamy and Andal Ammavaru.', TRUE),
  ('satyanarayana-vratham', 'Sri Satyanarayana Swamy Vratham', 'Festival & Vratam', 500, '07:30 AM, 10:00 AM, 12:00 PM, 04:00 PM', 2, 'Daily (4 batches)', 'Vratham Prasadam & 1 Laddu', 'Dedicated group vratham conducted four times daily inside the spacious Vratham Mandapam.', FALSE),
  ('kumkumarchana', 'Kumkumarchana (Friday)', 'Weekly', 100, '08:30 AM – 09:00 AM', 1, 'Fridays only', 'Blessed Kumkum & Prasadam', 'Special Friday worship of Sri Andal Ammavaru at the Utsava Mandapam.', FALSE),
  ('anjaneya-akupuja', 'Anjaneya Swamy Akupuja', 'Weekly', 316, '09:00 AM – 11:00 AM', 2, 'Tuesdays only', '1 Laddu & Vadamala', 'Betel-leaf archana honoring Kshetrapalaka Sri Anjaneya Swamy, guide of Sage Yadarishi.', FALSE),
  ('andal-abhishekam', 'Andal Ammavari Abhishekam', 'Weekly', 216, '07:30 AM – 08:30 AM', 2, 'Fridays only', 'Blessed Turmeric & Kumkum', 'Weekly Friday sacred ablution dedicated to Goddess Andal Ammavaru.', FALSE),
  ('jodu-seva', 'Jodu Seva', 'Daily', 500, '05:00 PM – 06:45 PM', 2, 'Daily', '2 Laddus & Kumkum', 'Combined evening darshan and archana seva performed during the serene twilight lamp hour.', FALSE),
  ('pavalimpu-seva', 'Pavalimpu Seva', 'Daily', 50, '09:00 PM – 09:30 PM', 1, 'Daily', 'Evening Theertham', 'Devotional night-time rest offering accompanying the concluding Shayanotsavam hymns.', FALSE),
  ('shathagatabhishekam', 'Astothara Shathagatabhishekam', 'Festival & Vratam', 750, '04:30 AM – 07:00 AM', 2, 'Swathi Nakshatram only', '2 Laddus & Kalasha Teertam', 'Performed monthly on Lord Narasimha birth star (Swathi) with 108 consecrated water pots.', FALSE),
  ('laksha-tulasi', 'Sri Ammavari Laksha Tulasi Archana', 'Homam & Special', 2500, '07:30 AM – 09:00 AM', 2, 'Advance booking', '2 Laddus, Silk Vastram & Tulasi', 'Auspicious offering of 100,000 sacred tulasi leaves dedicated to Goddess Lakshmi.', FALSE),
  ('annaprasana', 'Annaprasana (After Nivedhana)', 'Homam & Special', 216, '12:15 PM (Post-Naivedyam)', 4, 'Daily', 'Sanctified Payasam & Kumkum', 'Blessing ceremony for an infant first solid food offering inside the sacred precincts.', FALSE),
  ('one-day-brahmotsavam', 'One-Day Brahmotsavam', 'Grand', 2001, '09:00 AM – 11:30 AM', 4, 'Advance booking', '4 Laddus & Sesha Vastram', 'Sponsored ceremonial seva mirroring the grandeur of the annual Brahmotsavam rituals.', FALSE),
  ('five-day-brahmotsavam', 'Five-Day Brahmotsavam', 'Grand', 3516, '09:00 AM – 11:30 AM (5 Days)', 4, 'Advance booking', 'Special Prasadam & Silver memento', 'Extended five-day family sponsorship with daily sankalpam and Vedic blessings.', FALSE),
  ('sarvaseva-pathakam', 'Sarvaseva Pathakam', 'Grand', 51116, '04:00 AM – 09:00 PM', 5, 'Full-Day Sponsorship', 'Full-day temple honours & Vastram', 'Highest patron endowment participating in every daily ritual from Suprabhatam to Pavalimpu.', FALSE)
ON CONFLICT (id) DO UPDATE SET
  price_inr = EXCLUDED.price_inr,
  timing = EXCLUDED.timing;

INSERT INTO accommodation_blocks (id, name, location, ac_type, total_units, non_ac_count, ac_count, price_min_inr, price_max_inr, capacity, distance, amenities_json, image_path, description) VALUES
  ('pv-rooms', 'P.V. Rooms Block', 'Uphill', 'Mixed', 53, 42, 11, 150, 1000, 4, '250m from Maharaja Gopuram', '["Hot Water","24h Borewell Supply","CCTV Security","Lift Access"]'::jsonb, './images/hero-temple.jpg', 'Convenient uphill pilgrim block ideal for early morning Suprabhatam and Nijabhishekam attendees.'),
  ('rg-rooms', 'R.G. Rooms Block', 'Uphill', 'Mixed', 65, 57, 8, 100, 1000, 4, '300m from East Gopuram', '["Hot Water","Spacious Verandah","CCTV Security","SPF Patrol"]'::jsonb, './images/temple-colonnade.jpg', 'Well-maintained hilltop suites offering both economical Non-AC rooms and serene AC accommodations.'),
  ('sri-chakra', 'Sri Chakra Complex', 'Uphill', 'Non-AC', 77, 77, 0, 50, 200, 4, '350m from Queue Complex', '["RO Drinking Water","Clean Restrooms","Family Rooms","Shoe Stand Nearby"]'::jsonb, './images/temple-vimana-07.jpg', 'Largest hilltop choultry block designed for families seeking affordable, dignified overnight stays.'),
  ('np-km-jn', 'K.M. / J.N. / N.P. Cottages', 'Uphill', 'Non-AC', 88, 88, 0, 75, 600, 5, '400m from Main Temple', '["Quiet Hilltop Air","Parking Bay","Hot Water","24h Security"]'::jsonb, './images/temple-prakaram-08.jpg', 'Cluster of classic hilltop pilgrim rooms (K.M. 39, J.N. 40, N.P. 9) overlooking Yadadri slopes.'),
  ('ln-sadanam', 'Lakshmi Nrusimha Sadanam', 'Downhill', 'Non-AC', 78, 78, 0, 150, 400, 4, 'At Foothill Shuttle Terminal', '["Direct Electric Bus Access","Ample Parking","Drinking Water","Medical Desk"]'::jsonb, './images/temple-night-alt.jpg', 'Modern foothill pilgrim complex steps away from the TGSRTC electric shuttle boarding bay.'),
  ('yogananda-nilayam', 'Yogananda Nilayam & Halls', 'Downhill', 'Hall', 57, 50, 0, 100, 250, 12, 'Near Lakshmi Pushkarini', '["Group Dormitories","7 Function Halls","Bathrooms & Lockers","Canteen Access"]'::jsonb, './images/temple-dhwaja.jpg', '50 Non-AC rooms and 7 large pilgrim halls suited for bhajan groups, yatras, and extended families.'),
  ('suites-yadarushi', '12 Suites Guest Houses & Yadarushi Nilayam', 'Downhill', 'AC', 53, 53, 0, 250, 2000, 4, 'Downhill Presidential Precinct', '["Garden Grounds","Family Suites","Private Parking","24h Helpdesk"]'::jsonb, './images/temple-courtyard-02.jpg', 'Includes 34 Suites Guest Houses, 17 Yadarushi Nilayam rooms, and 2 Keshava Nilayam VIP quarters.')
ON CONFLICT (id) DO UPDATE SET
  total_units = EXCLUDED.total_units,
  price_min_inr = EXCLUDED.price_min_inr,
  price_max_inr = EXCLUDED.price_max_inr;

INSERT INTO tenders_notifications (id, ref_no, published_date, closing_date, category, title, summary, details_json, status) VALUES
  ('tnd-2026-01', 'Rc.No.YGD/E1/142/2026', '2026-12-18', '2027-01-08', 'Auction', 'Annual Lease Auction — Human Hair Collection (Kalyana Katta)', 'Sealed e-Procurement bids invited for collection and sorting rights at the foothill Kalyana Katta complex.', '["EMD deposit of ₹2,50,000 payable via DD drawn in favour of Executive Officer, SLNSD Yadagirigutta.","Contract period: 12 months from date of handover.","Pre-bid inspection scheduled on 02 Jan 2027 at 11:00 AM."]'::jsonb, 'Active'),
  ('tnd-2026-02', 'Rc.No.YGD/ENG/089/2026', '2026-12-12', '2027-01-04', 'Tender', 'Maintenance of Gold-Plated Kalasams & Prakaram Illumination', 'Annual preventive electrical and architectural lighting maintenance across all 7 gopurams and outer colonnades.', '["Open to Class-II licensed electrical contractors with heritage temple illumination experience.","Online submission closes at 05:00 PM IST on 04 Jan 2027."]'::jsonb, 'Active'),
  ('tnd-2026-03', 'Rc.No.YGD/PRAS/211/2026', '2026-12-05', '2026-12-29', 'Tender', 'Supply of Pure Cow Ghee & Dry Fruits for Madapalli Prasadam', 'Quality-certified quarterly procurement of Agmark Grade-1 cow ghee, cashews, raisins, and cardamom for Laddu production.', '["Mandatory FSSAI & Agmark laboratory test certificates.","Estimated monthly requirement: 14,500 kg pure cow ghee."]'::jsonb, 'Active'),
  ('tnd-2026-04', 'ADV/YGD/DHAN/2026', '2026-12-15', '2027-01-14', 'Festival Advisory', 'Dhanurmasam & Vaikunta Ekadasi Darshan Schedule Advisory', 'Updated morning queue timings and special Thiruppavai chanting schedule for Margali month devotees.', '["Suprabhatam and Thiruppavai begin 30 minutes earlier during peak days.","TGSRTC electric mini-bus shuttles operate every 2 minutes from 03:30 AM."]'::jsonb, 'Upcoming'),
  ('tnd-2026-05', 'NOTIF/YGD/ACC/2026', '2026-11-22', '2027-03-31', 'Notification', 'Expansion of Electric Shuttle Fleet & Senior Queue Assistance', 'Additional battery-operated buggies deployed between foothill parking bays and the Maharaja Gopuram entrance.', '["Complimentary wheelchair assistance available at foothill and hilltop helpdesks.","Round-trip TGSRTC electric ghat shuttle fare remains ₹20 per devotee."]'::jsonb, 'Active')
ON CONFLICT (id) DO UPDATE SET
  status = EXCLUDED.status,
  closing_date = EXCLUDED.closing_date;
