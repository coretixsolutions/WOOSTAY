#!/bin/bash
# Download all WOOSTAY imagery from Unsplash to local assets
# Each image is saved under public/images/<category>/<slug>-<n>.jpg
set -e

BASE="D:\Coretix Projects\WOOSTAY\public\images"

download() {
  local src_id="$1"
  local dest="$2"
  local url="https://images.unsplash.com/${src_id}?auto=format&fit=crop&w=1600&q=80"
  echo "Downloading: $src_id -> $dest"
  curl -fsSL --max-time 60 "$url" -o "$dest" || {
    echo "FAILED: $src_id -> $dest"
    return 1
  }
}

# --- HOTELS ---
# villa-serena-amalfi
download "photo-1566073771259-6a8506099945" "$BASE/hotels/villa-serena-amalfi-1.jpg"
download "photo-1582719478250-c89cae4dc85b" "$BASE/hotels/villa-serena-amalfi-2.jpg"
download "photo-1540555700478-4be289fbecef" "$BASE/hotels/villa-serena-amalfi-3.jpg"
download "photo-1414235077428-338989a2e8c0" "$BASE/hotels/villa-serena-amalfi-4.jpg"

# palazzo-mare
download "photo-1520250497591-112f2f40a3f4" "$BASE/hotels/palazzo-mare-1.jpg"
download "photo-1564501049412-61c2a3083791" "$BASE/hotels/palazzo-mare-2.jpg"
download "photo-1571896349842-33c89424de2d" "$BASE/hotels/palazzo-mare-3.jpg"
download "photo-1540189549336-e6e99c3679fe" "$BASE/hotels/palazzo-mare-4.jpg"

# ryokan-kaze
download "photo-1545569341-9eb8b30979d9" "$BASE/hotels/ryokan-kaze-1.jpg"
download "photo-1528360983277-13d401cdc186" "$BASE/hotels/ryokan-kaze-2.jpg"
download "photo-1507652313519-d4e9174996dd" "$BASE/hotels/ryokan-kaze-3.jpg"
download "photo-1553621042-f6e147245754" "$BASE/hotels/ryokan-kaze-4.jpg"

# garden-house-kyoto
download "photo-1531427186611-ecfd6d936c79" "$BASE/hotels/garden-house-kyoto-1.jpg"
download "photo-1493976040374-85c8e12f0c0e" "$BASE/hotels/garden-house-kyoto-2.jpg"
download "photo-1590490360182-c33d57733427" "$BASE/hotels/garden-house-kyoto-3.jpg"
download "photo-1528360983277-13d401cdc186" "$BASE/hotels/garden-house-kyoto-4.jpg"

# atoll-bliss
download "photo-1514282401047-d79a71a590e8" "$BASE/hotels/atoll-bliss-1.jpg"
download "photo-1573843981267-be1999ff37cd" "$BASE/hotels/atoll-bliss-2.jpg"
download "photo-1544161515-4ab6ce6db874" "$BASE/hotels/atoll-bliss-3.jpg"
download "photo-1504674900247-0877df9cc836" "$BASE/hotels/atoll-bliss-4.jpg"

# lagoon-villa-maldives
download "photo-1507525428034-b723cf961d3e" "$BASE/hotels/lagoon-villa-maldives-1.jpg"
download "photo-1544551763-46a013bb70d5" "$BASE/hotels/lagoon-villa-maldives-2.jpg"
download "photo-1506744038136-46273834b3fb" "$BASE/hotels/lagoon-villa-maldives-3.jpg"
download "photo-1495616811223-4d98c6e9c869" "$BASE/hotels/lagoon-villa-maldives-4.jpg"

# alpine-lodge-graubunden
download "photo-1506905925346-21bda4d32df4" "$BASE/hotels/alpine-lodge-graubunden-1.jpg"
download "photo-1470071459604-3b5ec3a7fe05" "$BASE/hotels/alpine-lodge-graubunden-2.jpg"
download "photo-1596178065887-1198b6148b2b" "$BASE/hotels/alpine-lodge-graubunden-3.jpg"
download "photo-1544025162-d76694265947" "$BASE/hotels/alpine-lodge-graubunden-4.jpg"

# peak-resort-davos
download "photo-1464822759023-fed622ff2c3b" "$BASE/hotels/peak-resort-davos-1.jpg"
download "photo-1472214103451-9374bd1c798e" "$BASE/hotels/peak-resort-davos-2.jpg"
download "photo-1519501025264-65ba15a82390" "$BASE/hotels/peak-resort-davos-3.jpg"
download "photo-1463453091185-61582044d556" "$BASE/hotels/peak-resort-davos-4.jpg"

# caldera-house
download "photo-1570077188670-e3a8d69ac5ff" "$BASE/hotels/caldera-house-1.jpg"
download "photo-1613395877344-13d4a8e0d49e" "$BASE/hotels/caldera-house-2.jpg"
download "photo-1500648767791-00dcc994a43e" "$BASE/hotels/caldera-house-3.jpg"
download "photo-1540189549336-e6e99c3679fe" "$BASE/hotels/caldera-house-4.jpg"

# aegean-retreat
download "photo-1558655146-d09347e92766" "$BASE/hotels/aegean-retreat-1.jpg"
download "photo-1502685104226-ee32379fefbe" "$BASE/hotels/aegean-retreat-2.jpg"
download "photo-1510812431401-41d2bd2722f3" "$BASE/hotels/aegean-retreat-3.jpg"
download "photo-1534528741775-53994a69daeb" "$BASE/hotels/aegean-retreat-4.jpg"

# jungle-sanctuary-ubud
download "photo-1537996194471-e657df975ab4" "$BASE/hotels/jungle-sanctuary-ubud-1.jpg"
download "photo-1518548419970-58e3b4079ab2" "$BASE/hotels/jungle-sanctuary-ubud-2.jpg"
download "photo-1448375240586-882707db888b" "$BASE/hotels/jungle-sanctuary-ubud-3.jpg"
download "photo-1466978913421-dad2ebd01d17" "$BASE/hotels/jungle-sanctuary-ubud-4.jpg"

# rice-terrace-villa
download "photo-1552733407-5d5c46c3bb3b" "$BASE/hotels/rice-terrace-villa-1.jpg"
download "photo-1470225620780-dba8ba36b745" "$BASE/hotels/rice-terrace-villa-2.jpg"
download "photo-1487412720507-e7ab37603c6f" "$BASE/hotels/rice-terrace-villa-3.jpg"
download "photo-1507003211169-0a1dd7228f2d" "$BASE/hotels/rice-terrace-villa-4.jpg"

# --- ROOMS ---
download "photo-1582719478250-c89cae4dc85b" "$BASE/rooms/serena-sea-view-suite-1.jpg"
download "photo-1590490360182-c33d57733427" "$BASE/rooms/serena-sea-view-suite-2.jpg"
download "photo-1582719478250-c89cae4dc85b" "$BASE/rooms/serena-cliff-villa-1.jpg"
download "photo-1571896349842-33c89424de2d" "$BASE/rooms/serena-garden-room-1.jpg"
download "photo-1520250497591-112f2f40a3f4" "$BASE/rooms/palazzo-sea-suite-1.jpg"
download "photo-1564501049412-61c2a3083791" "$BASE/rooms/palazzo-garden-room-1.jpg"
download "photo-1545569341-9eb8b30979d9" "$BASE/rooms/kaze-tatami-suite-1.jpg"
download "photo-1528360983277-13d401cdc186" "$BASE/rooms/kaze-river-view-1.jpg"
download "photo-1531427186611-ecfd6d936c79" "$BASE/rooms/gh-kyoto-suite-1.jpg"
download "photo-1514282401047-d79a71a590e8" "$BASE/rooms/atoll-overwater-villa-1.jpg"
download "photo-1573843981267-be1999ff37cd" "$BASE/rooms/atoll-beach-villa-1.jpg"
download "photo-1507525428034-b723cf961d3e" "$BASE/rooms/lagoon-villa-1.jpg"
download "photo-1506905925346-21bda4d32df4" "$BASE/rooms/alpine-peak-suite-1.jpg"
download "photo-1470071459604-3b5ec3a7fe05" "$BASE/rooms/alpine-chalet-room-1.jpg"
download "photo-1464822759023-fed622ff2c3b" "$BASE/rooms/peak-panorama-suite-1.jpg"
download "photo-1570077188670-e3a8d69ac5ff" "$BASE/rooms/caldera-cliff-suite-1.jpg"
download "photo-1613395877344-13d4a8e0d49e" "$BASE/rooms/caldera-cave-suite-1.jpg"
download "photo-1558655146-d09347e92766" "$BASE/rooms/aegean-view-suite-1.jpg"
download "photo-1537996194471-e657df975ab4" "$BASE/rooms/jungle-river-villa-1.jpg"
download "photo-1518548419970-58e3b4079ab2" "$BASE/rooms/jungle-canopy-suite-1.jpg"
download "photo-1552733407-5d5c46c3bb3b" "$BASE/rooms/rice-terrace-villa-suite-1.jpg"

# --- DINING ---
download "photo-1414235077428-338989a2e8c0" "$BASE/dining/serena-ristorante.jpg"
download "photo-1553621042-f6e147245754" "$BASE/dining/kaze-kaiseki.jpg"
download "photo-1504674900247-0877df9cc836" "$BASE/dining/atoll-blue.jpg"
download "photo-1544025162-d76694265947" "$BASE/dining/alpine-stube.jpg"
download "photo-1540189549336-e6e99c3679fe" "$BASE/dining/caldera-sunset.jpg"
download "photo-1466978913421-dad2ebd01d17" "$BASE/dining/jungle-table.jpg"

# --- SPA ---
download "photo-1540555700478-4be289fbecef" "$BASE/spa/serena-spa.jpg"
download "photo-1507652313519-d4e9174996dd" "$BASE/spa/kaze-onsen.jpg"
download "photo-1544161515-4ab6ce6db874" "$BASE/spa/atoll-spa.jpg"
download "photo-1596178065887-1198b6148b2b" "$BASE/spa/alpine-spa.jpg"

# --- DESTINATIONS ---
download "photo-1500375592092-40eb2168fd21" "$BASE/destinations/amalfi-coast.jpg"
download "photo-1491002052546-bf38f186af56" "$BASE/destinations/kyoto.jpg"
download "photo-1573843981267-be1999ff37cd" "$BASE/destinations/maldives.jpg"
download "photo-1464822759023-fed622ff2c3b" "$BASE/destinations/swiss-alps.jpg"
download "photo-1613395877344-13d4a8e0d49e" "$BASE/destinations/santorini.jpg"
download "photo-1518548419970-58e3b4079ab2" "$BASE/destinations/bali.jpg"

# --- EXPERIENCES ---
download "photo-1500375592092-40eb2168fd21" "$BASE/experiences/amalfi-boat-tour.jpg"
download "photo-1519681393784-d120267933ba" "$BASE/experiences/lemon-grove-tour.jpg"
download "photo-1531427186611-ecfd6d936c79" "$BASE/experiences/tea-ceremony.jpg"
download "photo-1528360983277-13d401cdc186" "$BASE/experiences/bamboo-grove-walk.jpg"
download "photo-1544551763-46a013bb70d5" "$BASE/experiences/reef-snorkel.jpg"
download "photo-1514282401047-d79a71a590e8" "$BASE/experiences/sunset-dhoni.jpg"
download "photo-1464822759023-fed622ff2c3b" "$BASE/experiences/heli-ski.jpg"
download "photo-1510812431401-41d2bd2722f3" "$BASE/experiences/wine-tasting.jpg"
download "photo-1552733407-5d5c46c3bb3b" "$BASE/experiences/rice-terrace-walk.jpg"
download "photo-1518548419970-58e3b4079ab2" "$BASE/experiences/balinese-healing.jpg"

# --- JOURNAL ---
download "photo-1545569341-9eb8b30979d9" "$BASE/journal/art-of-omotenashi.jpg"
download "photo-1519681393784-d120267933ba" "$BASE/journal/amalfi-lemon.jpg"
download "photo-1544551763-46a013bb70d5" "$BASE/journal/maldives-reef.jpg"
download "photo-1596178065887-1198b6148b2b" "$BASE/journal/alpine-wellness.jpg"

# --- OFFERS ---
download "photo-1566073771259-6a8506099945" "$BASE/offers/early-booking.jpg"
download "photo-1514282401047-d79a71a590e8" "$BASE/offers/honeymoon.jpg"
download "photo-1506905925346-21bda4d32df4" "$BASE/offers/alpine-winter.jpg"
download "photo-1545569341-9eb8b30979d9" "$BASE/offers/kyoto-spring.jpg"

echo "All downloads complete."
ls -la "$BASE/hotels/" | head -5
echo "..."
ls "$BASE/hotels/" | wc -l
