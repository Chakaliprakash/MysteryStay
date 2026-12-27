-- ==============================================================================
-- Flyway Migration: V9__add_hotel_image_url.sql
-- Description: Store real hotel image URLs in DB (backend-first source of truth)
-- ==============================================================================

ALTER TABLE hotels
    ADD COLUMN image_url VARCHAR(500) NULL AFTER email;

-- Populate high-resolution realistic hotel photography for the 10 seeded hotels
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'bangalore' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'goa' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'mumbai' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'delhi' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'udaipur' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'jaipur' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'hyderabad' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'chennai' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'kochi' AND image_url IS NULL;
UPDATE hotels SET image_url = 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop' WHERE LOWER(city) = 'chandigarh' AND image_url IS NULL;
