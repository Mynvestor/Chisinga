# Image asset inventory

Inventory of image assets in `public/` and their use in the website, checked 30 November 2026.

## Photography sources and use

All listed Pexels photographs are stored locally as WebP files; the site does not load these
photos from Pexels at runtime. Pexels' [license](https://www.pexels.com/license/) permits
commercial use without required attribution. It prohibits implying endorsement and selling or
redistributing an image on its own. Individual photo pages were marked Free when checked.

These are illustrative stock photographs, not evidence of Chisinga Trading Limited's facilities,
staff, vehicles, suppliers, customers, or completed operations. Use them only with neutral captions
and alt text; do not imply that a pictured person, site, port, or warehouse is affiliated with CTL.

| Website use | Local asset family | Source |
| --- | --- | --- |
| Hero slide 1 — warehouse shelves | `images/hero/warehouse-supplies-*` | Maor Attias, [Boxes on shelves inside a warehouse](https://www.pexels.com/photo/boxes-on-shelves-inside-a-warehouse-5156696/) |
| Hero slide 2 — port silhouette | `images/hero/port-silhouette-*` | Engin Akyurt, [Silhouette of sea freight and container port during evening](https://www.pexels.com/photo/silhouette-of-sea-freight-and-container-port-during-evening-13409734/) |
| Hero slide 3 — warehouse workers | `images/hero/warehouse-workers-*` | Tiger Lily, [Workers walking along aisle in warehouse](https://www.pexels.com/photo/workers-walking-along-aisle-in-warehouse-4487383/) |
| Hero slide 4 and Imports & Exports activity | `images/hero/port-cranes-*` | George Zografidis, [Cargo port during sunset](https://www.pexels.com/photo/cargo-port-during-sunset-14126934/) |
| About section supporting image — port silhouette | `images/hero/port-silhouette-*` | Engin Akyurt, [Silhouette of sea freight and container port during evening](https://www.pexels.com/photo/silhouette-of-sea-freight-and-container-port-during-evening-13409734/) |
| General Trading activity | `images/activities/general-trading-*` | ALHawraa, [Warehouse storage with stacked cardboard boxes](https://www.pexels.com/photo/warehouse-storage-with-stacked-cardboard-boxes-38195854/) |
| About section main image and Procurement & Sourcing activity | `images/activities/procurement-sourcing-*` | Tiger Lily, [Men working in a warehouse](https://www.pexels.com/photo/men-working-in-a-warehouse-4481256/) |
| Supply & Distribution activity | `images/activities/supply-distribution-*` | Tima Miroshnichenko, [Man checking boxes for delivery](https://www.pexels.com/photo/man-checking-boxes-for-delivery-6169643/) |
| Maize commodity and Agricultural Commodity Trading activity | `commodities/photos/maize-*` | Gilmer Diaz Estela, [Corn cob](https://www.pexels.com/photo/corn-cob-5313887/) |
| Soybeans commodity | `commodities/photos/soybeans-*` | Somesh Singh, [Close-up of soybeans in bountiful harvest](https://www.pexels.com/photo/close-up-of-soybeans-in-bountiful-harvest-36063252/) |
| Groundnuts commodity | `commodities/photos/groundnuts-*` | L. Lum, [Close-up of unshelled peanuts in abundance](https://www.pexels.com/photo/close-up-of-unshelled-peanuts-in-abundance-35614009/) |

## Active local image files

Dimensions are intrinsic pixel dimensions; sizes are bytes. Responsive families are listed as
`width×height / bytes`.

| Files | Dimensions / sizes | Notes |
| --- | --- | --- |
| `images/hero/warehouse-supplies-640.webp`, `-1280.webp`, `-1920.webp` | 640×960 / 161,340; 1280×1920 / 478,488; 1920×2880 / 735,812 | Hero slide 1; large variant re-encoded at WebP quality 80. |
| `images/hero/port-silhouette-640.webp`, `-1280.webp`, `-1600.webp` | 640×360 / 16,814; 1280×720 / 51,586; 1600×900 / 77,356 | Hero slide 2. |
| `images/hero/warehouse-workers-640.webp`, `-1280.webp`, `-1920.webp` | 640×427 / 66,840; 1280×853 / 182,022; 1920×1280 / 322,802 | Hero slide 3. |
| `images/hero/port-cranes-640.webp`, `-1280.webp`, `-1600.webp` | 640×480 / 26,638; 1280×960 / 89,222; 1600×1200 / 133,574 | Hero slide 4 and Imports & Exports card. |
| `images/hero/splash2-640.webp`, `-1280.webp`, `-1920.webp` | 640×333 / 42,988; 1280×665 / 111,652; 1920×998 / 196,448 | Procurement-process background. Source and usage rights need confirmation. |
| `images/activities/general-trading-640.webp`, `-1280.webp` | 640×960 / 131,380; 1280×1920 / 341,256 | General Trading card; portrait crop. |
| `images/activities/procurement-sourcing-640.webp`, `-1280.webp` | 640×427 / 41,310; 1280×853 / 126,114 | Procurement & Sourcing card. |
| `images/activities/supply-distribution-640.webp`, `-1280.webp` | 640×427 / 25,562; 1280×853 / 59,134 | Supply & Distribution card. |
| `commodities/photos/maize-480.webp`, `-640.webp`, `-960.webp`, `-1280.webp` | 480×320 / 16,302; 640×427 / 23,742; 960×640 / 38,810; 1280×853 / 64,876 | Maize catalogue and activity card. |
| `commodities/photos/soybeans-480.webp`, `-960.webp` | 480×615 / 68,142; 960×1231 / 299,032 | Soybeans catalogue. |
| `commodities/photos/groundnuts-480.webp`, `-960.webp` | 480×640 / 90,412; 960×1280 / 268,494 | Groundnuts catalogue. |
| `commodities/photos/pigeon-peas.webp` | 334×173 / 15,736 | Existing image retained; exact provenance and rights need confirmation. |
| `commodities/photos/rice-638.webp` | 638×480 / 43,154 | Existing image retained; exact provenance and rights need confirmation. |
| `brand-mark.svg`, `noise.svg` | Vector / 1,171; 343 | Active brand mark and decorative texture. |

The hero carousel and below-the-fold content use lazy image loading, responsive `srcset`/`sizes`,
and asynchronous decoding. The initial hero image is in the viewport and was verified to load at
desktop and mobile widths. Card images reserve space with intrinsic dimensions and their layout
styles. Commodity catalogue photos use consistent 1.65:1 landscape frames with `object-fit: cover`;
the detail dialog reuses the selected photo.

## Unused or unverified assets

| File | Dimensions / size | Status |
| --- | --- | --- |
| `seedlings.svg` | Vector / 2,977 B | Unreferenced by the application. |
| `images/hero/splash-640.webp`, `-1280.webp`, `-1920.webp` | 640×427 / 29,506; 1280×853 / 91,004; 1920×1280 / 177,458 | Unused after the About section image update; source and usage rights need confirmation before reuse. |
| `logos/ahl-group.png` | 2560×1603 / 76,588 B | Unused legacy logo. |
| `logos/illovo.webp` | 1846×684 / 35,328 B | Unused legacy logo. |
| `logos/mbs.png` | 1024×211 / 47,916 B | Unused legacy logo. |
| `logos/mra.png` | 180×138 / 26,583 B | Unused legacy logo. |
| `logos/ppda.png` | 13328×8006 / 926,180 B | Unused legacy logo; unusually large raster dimensions. |
| `logos/press-corp.png` | 1310×1101 / 98,763 B | Unused legacy logo. |

`TrustStrip.tsx` is not mounted; do not display these logos or imply partnerships, approval, or
endorsement.
- The source and rights for the `splash2` photograph, pigeon-pea image, and rice image are not
  documented in the project. Confirm provenance and usage rights before relying on them for
  production; replace them with cleared photography if confirmation is unavailable.
- Authentic CTL photography would better represent the company. If supplied, obtain permission
  from identifiable people and confirm location, ownership, and usage rights before publishing.
