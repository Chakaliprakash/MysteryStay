-- ==============================================================================
-- Flyway Migration: V10__seed_10_luxury_hotels.sql
-- Description: Idempotent seed for 10 verified 5-star luxury hotels, room types,
--              amenities, active mystery deals, real image URLs & 14-day inventory
-- ==============================================================================

INSERT INTO users (email, password_hash, full_name, phone, role, is_active)
SELECT 'prakash.chakali@mysterystay.com',
       '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
       'Prakash Chakali',
       '+919876543210',
       'ROLE_HOTEL_MANAGER',
       TRUE
WHERE NOT EXISTS (SELECT 1 FROM users WHERE email = 'prakash.chakali@mysterystay.com');

SET @mgr_id = (SELECT id FROM users WHERE email = 'prakash.chakali@mysterystay.com' LIMIT 1);

INSERT INTO hotels (manager_id, name, brand_chain, star_rating, address, city, zone_area, postal_code, latitude, longitude, phone, email, image_url, is_verified, is_active)
SELECT @mgr_id, v.name, v.brand_chain, v.star_rating, v.address, v.city, v.zone_area, v.postal_code, v.latitude, v.longitude, v.phone, v.email, v.image_url, TRUE, TRUE
FROM (
  SELECT 'The Leela Palace Bengaluru' AS name, 'The Leela' AS brand_chain, 5 AS star_rating, '23 Old Airport Road, Indiranagar' AS address, 'Bangalore' AS city, 'Indiranagar' AS zone_area, '560008' AS postal_code, 12.9606000 AS latitude, 77.6484000 AS longitude, '+91 80 2521 1234' AS phone, 'concierge@leela-blr.example' AS email, 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop' AS image_url
  UNION ALL SELECT 'W Goa Vagator Cliffside Resort', 'W Hotels', 5, 'Vagator Beach Road, North Goa', 'Goa', 'Vagator Coast', '403509', 15.6033000, 73.7336000, '+91 832 671 8888', 'stay@wgoa.example', 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'Taj Lands End Mumbai', 'Taj Hotels', 5, 'Bandstand, Bandra West', 'Mumbai', 'Bandra West', '400050', 19.0434000, 72.8195000, '+91 22 6668 1234', 'landsend@taj.example', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'The Imperial New Delhi', 'Luxury Collection', 5, 'Janpath Lane, Connaught Place', 'Delhi', 'Connaught Place', '110001', 28.6257000, 77.2185000, '+91 11 2334 1234', 'imperial@delhi.example', 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'Taj Lake Palace Udaipur', 'Taj Hotels', 5, 'Pichola Lake Island', 'Udaipur', 'Lake Pichola', '313001', 24.5754000, 73.6808000, '+91 294 242 8800', 'lakepalace@taj.example', 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'Rambagh Palace Jaipur', 'Taj Hotels', 5, 'Bhawani Singh Road', 'Jaipur', 'C-Scheme', '302005', 26.8982000, 75.8082000, '+91 141 238 5700', 'rambagh@taj.example', 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'Taj Falaknuma Palace Hyderabad', 'Taj Hotels', 5, 'Engine Bowli, Falaknuma', 'Hyderabad', 'Falaknuma Hills', '500053', 17.3315000, 78.4675000, '+91 40 6629 8585', 'falaknuma@taj.example', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'Park Hyatt Chennai', 'Hyatt', 5, '39 Velachery Road, Guindy', 'Chennai', 'Guindy Reserve', '600032', 13.0116000, 80.2206000, '+91 44 7177 1234', 'chennai@hyatt.example', 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'Grand Hyatt Kochi Bolgatty', 'Hyatt', 5, 'Mulavukad, Bolgatty Island', 'Kochi', 'Bolgatty Waterfront', '682504', 9.9854000, 76.2665000, '+91 484 266 1234', 'kochi@hyatt.example', 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop'
  UNION ALL SELECT 'The Oberoi Sukhvilas Resort', 'The Oberoi', 5, 'Pallanpur, New Chandigarh', 'Chandigarh', 'Siswan Forest', '140110', 30.8240000, 76.7370000, '+91 160 272 0000', 'sukhvilas@oberoi.example', 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop'
) v
WHERE NOT EXISTS (SELECT 1 FROM hotels h WHERE h.name = v.name);

INSERT IGNORE INTO hotel_amenities (hotel_id, amenity_id)
SELECT h.id, a.id
FROM hotels h
JOIN amenities a ON a.name IN (
  'Free High-Speed WiFi',
  'Rooftop Infinity Pool',
  'Luxury Wellness Spa',
  'Fine Dining Restaurant',
  'Cocktail Lounge & Bar'
)
WHERE h.name IN (
  'The Leela Palace Bengaluru','W Goa Vagator Cliffside Resort','Taj Lands End Mumbai',
  'The Imperial New Delhi','Taj Lake Palace Udaipur','Rambagh Palace Jaipur',
  'Taj Falaknuma Palace Hyderabad','Park Hyatt Chennai','Grand Hyatt Kochi Bolgatty',
  'The Oberoi Sukhvilas Resort'
);

INSERT INTO room_types (hotel_id, name, category, description, max_adults, max_children, base_price, is_active)
SELECT h.id, v.room_name, v.category, v.descr, 2, 1, v.base_price, TRUE
FROM (
  SELECT 'The Leela Palace Bengaluru' AS hname, 'Maharaja Heritage Suite' AS room_name, 'EXECUTIVE_SUITE' AS category, 'Expansive palace-style suite overlooking lagoon gardens with butler service.' AS descr, 380.00 AS base_price
  UNION ALL SELECT 'W Goa Vagator Cliffside Resort', 'Oceanfront Cliff Villa', 'PRESIDENTIAL_SUITE', 'Private infinity plunge pool villa perched above North Goa cliffs.', 520.00
  UNION ALL SELECT 'Taj Lands End Mumbai', 'Sea View Premier Room', 'DELUXE', 'High-floor panoramic Arabian Sea views with Italian marble bath.', 320.00
  UNION ALL SELECT 'The Imperial New Delhi', 'Colonial Courtyard Suite', 'EXECUTIVE_SUITE', 'Art Deco sanctuary with antique Burma teak furnishings and veranda.', 290.00
  UNION ALL SELECT 'Taj Lake Palace Udaipur', 'Floating Marble Suite', 'PRESIDENTIAL_SUITE', 'Iconic white-marble lakefront suite surrounded by serene water views.', 640.00
  UNION ALL SELECT 'Rambagh Palace Jaipur', 'Royal Courtyard Chambers', 'EXECUTIVE_SUITE', 'Regal sandstone suite opening onto manicured Mughal gardens.', 560.00
  UNION ALL SELECT 'Taj Falaknuma Palace Hyderabad', 'Nizam Hilltop Suite', 'PRESIDENTIAL_SUITE', 'Grand hilltop suite with heritage chandeliers and city skyline panorama.', 490.00
  UNION ALL SELECT 'Park Hyatt Chennai', 'Reserve Forest Suite', 'DELUXE', 'Quiet contemporary sanctuary overlooking the lush Guindy reserve.', 260.00
  UNION ALL SELECT 'Grand Hyatt Kochi Bolgatty', 'Backwater Lagoon Suite', 'EXECUTIVE_SUITE', 'Waterfront island suite with private deck over Vembanad Lake.', 310.00
  UNION ALL SELECT 'The Oberoi Sukhvilas Resort', 'Forest Pavilion Villa', 'PRESIDENTIAL_SUITE', 'Secluded luxury pavilion villa with private heated pool and spa.', 580.00
) v
JOIN hotels h ON h.name = v.hname
WHERE NOT EXISTS (
  SELECT 1 FROM room_types rt WHERE rt.hotel_id = h.id AND rt.name = v.room_name
);

INSERT INTO mystery_deals (room_type_id, mystery_title, description_clues, discount_percent, mystery_price, valid_from, valid_to, is_active)
SELECT rt.id, v.title, v.clues, v.disc, ROUND(v.base_price * (100 - v.disc) / 100.0, 2), CURRENT_DATE, CAST(TIMESTAMPADD(DAY, 60, CURRENT_DATE) AS DATE), TRUE
FROM (
  SELECT 'The Leela Palace Bengaluru' AS hname, 380.00 AS base_price, 40 AS disc, 'Royal Palace Heritage Suite in Indiranagar' AS title, 'Palatial architecture with hand-carved pillars, lush gardens, lagoon swimming pool, and 24-hour butler service.' AS clues
  UNION ALL SELECT 'W Goa Vagator Cliffside Resort', 520.00, 50, 'Secluded Beachfront Cliff Villa with Plunge Pool', 'Perched above North Goa coast with private infinity plunge pool, sun deck, and direct cliff-path beach access.'
  UNION ALL SELECT 'Taj Lands End Mumbai', 320.00, 40, 'High-Floor Arabian Sea Vista Suite in Bandra', 'Floor-to-ceiling panoramic glass over the Arabian Sea, Italian marble bath, and members-only skyline lounge.'
  UNION ALL SELECT 'The Imperial New Delhi', 290.00, 35, 'Art Deco Sanctuary near Connaught Place', 'Colonial verandas, antique teak interiors, tranquil fountain courtyard, and acclaimed high-tea terrace.'
  UNION ALL SELECT 'Taj Lake Palace Udaipur', 640.00, 45, 'Floating White-Marble Island Palace Suite', 'Accessible only by private boat across Lake Pichola with royal courtyards, heritage frescoes, and sunset terraces.'
  UNION ALL SELECT 'Rambagh Palace Jaipur', 560.00, 42, 'Regal Pink City Garden Palace Chamber', 'Former royal residence surrounded by peacock gardens, sandstone archways, and gilded fine-dining salons.'
  UNION ALL SELECT 'Taj Falaknuma Palace Hyderabad', 490.00, 44, 'Hilltop Nizam Heritage Palace Suite', 'Perched 2,000 feet above the city with Venetian chandeliers, grand staircase, and horse-drawn carriage arrival.'
  UNION ALL SELECT 'Park Hyatt Chennai', 260.00, 38, 'Forest-Facing Designer Sanctuary in Guindy', 'Minimalist contemporary suite overlooking a protected deer reserve with rooftop lily pond and wellness spa.'
  UNION ALL SELECT 'Grand Hyatt Kochi Bolgatty', 310.00, 41, 'Private Island Backwater Lagoon Suite', 'Sprawling waterfront retreat on Bolgatty Island with infinity pool overlooking Vembanad Lake and marina.'
  UNION ALL SELECT 'The Oberoi Sukhvilas Resort', 580.00, 48, 'Secluded Forest Pavilion Villa with Heated Pool', 'Set across 8,000 acres of protected forest with private courtyard plunge pool, Ayurvedic spa, and butler service.'
) v
JOIN hotels h ON h.name = v.hname
JOIN room_types rt ON rt.hotel_id = h.id
WHERE NOT EXISTS (
  SELECT 1 FROM mystery_deals md WHERE md.room_type_id = rt.id
);

INSERT IGNORE INTO room_inventories (room_type_id, inventory_date, total_rooms, booked_rooms, available_rooms, price_override, version)
SELECT
  md.room_type_id,
  CAST(TIMESTAMPADD(DAY, n.d, CURRENT_DATE) AS DATE),
  8,
  2,
  6,
  ROUND(md.mystery_price * (CASE
    WHEN n.d IN (5,6,7) THEN 0.88
    WHEN n.d IN (2,3,10) THEN 1.12
    ELSE 1.00
  END), 2),
  0
FROM mystery_deals md
CROSS JOIN (
  SELECT 0 AS d UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3
  UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL SELECT 6 UNION ALL SELECT 7
  UNION ALL SELECT 8 UNION ALL SELECT 9 UNION ALL SELECT 10 UNION ALL SELECT 11
  UNION ALL SELECT 12 UNION ALL SELECT 13
) n;
