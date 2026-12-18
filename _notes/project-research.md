# Project research notes (internal, do not upload)

Compiled 18 Dec 2026 for the 28 projects on the website. The facts on each `project-*.html` page come from developer sites and property listings. Many listings disagree with each other, so check every RERA number on the portal before launch:
- UP RERA: https://www.up-rera.in
- Haryana RERA: https://haryanarera.gov.in
- Uttarakhand RERA: https://ukrera.uk.gov.in

## Needs client confirmation
| Project | What to confirm |
|---|---|
| Smartworld Residences by Elie Saab | Configurations (one listing says 1 to 4 BHK); possession date |
| Smartworld Le Courtyard (Elie Saab commercial) | RERA number, possession date. The client's list says "Smartworld Ellie Saab" commercial; it is assumed to be the Le Courtyard retail, Sector 98 |
| M3M Jacob & Co, Trump Towers, SOBHA Rivana, Estate 361, M3M Golf Hills | Possession dates (none published) |
| Prateek The Deco Veridian | RERA UPRERAPRJ530680 and Sep 2031 possession came from a single source |
| Fairfox EON | Phase 2 RERA UPRERAPRJ716606 came from a single source |
| Legacy by Gaurs | Listings disagree on location: Sector 137 Noida or Jaypee Greens. The developer's own banner says Jaypee Greens, Greater Noida, so the site uses that |
| Pacific Eiffel Homes | Listed possession is Nov 2026 and the photos look complete. Shown as "Nearing completion" |
| Sikka Kimaya Greens | No reliable RERA number found (UKREP09170000018 is unverified). Shown as "On enquiry"; listed as ready to move |
| Windlass River Valley | Only Phase 1 RERA is shown (UKREP09170000038). Confirm the phases on offer |
| Excentia Tatva | The site says Rajpur Road, from launch material. Confirm the exact address and the RERA number for later phases |
| Max Estates Estate 360 | Possession: listings say about Jul/Aug 2030. The site shows "Expected 2030" |
| All projects | Overview text was written from developer material. The client should review the wording, amenities and price positioning |

## Image sources
The user confirmed rights to developer photos as a RERA-registered agent. Files are in `assets/projects/<slug>-N.webp` (re-encoded, max 1600px).
- Official developer websites: Eldeco (7 Peaks, Echoes of Eden), Gaurs (The Islands, Trecento, Legacy, Chrysalis), M3M (Cullinan, Jacob & Co, Golf Hills, The Line), Smartworld (Elie Saab Residences, Le Courtyard), Max Estates (105, 360, 361), Prateek, ACE (Arte, Terra), CRC, SOBHA, Tribeca (Trump Towers), Fairfox EON.
- **From listing portals (no official developer site found), so replace these with the developer's own renders when the client has them:**
  - whitehat.realty: Excentia Tatva, Pacific Eiffel Homes, Windlass River Valley, Mist at Mayfair Highlands, Doon Anandam. Some carry a faint "W" watermark.
  - squareyards.com: Sikka Kimaya Greens.
- Projects with fewer than 3 photos (the detail page shows a blank tile): Legacy by Gaurs (2), M3M The Line (2), Doon Anandam (2), Trump Towers (1), Smartworld Le Courtyard (1), Mist at Mayfair Highlands (1), Sikka Kimaya Greens (1).

### Image URLs
- eldeco-7-peaks-1 https://api.eldecogroup.com/api/v1/website/files/1772097602889-7_Peaks_Desktop.webp
- eldeco-7-peaks-2 https://api.eldecogroup.com/api/v1/website/files/1771839072856-Jacuzzi_Pool.webp
- eldeco-7-peaks-3 https://api.eldecogroup.com/api/v1/website/files/1771839103611-Banquet_hall.webp
- gaur-the-islands-1 https://theislandsbygaurs.com/images/anim-5.jpg
- gaur-the-islands-2 https://theislandsbygaurs.com/images/anim-2.jpg
- gaur-the-islands-3 https://theislandsbygaurs.com/images/anim-4.jpg
- gaur-trecento-1 https://trecentoresidencesbygaurs.com/images/trecentoresidencesbygaurs.webp
- gaur-trecento-2 https://trecentoresidencesbygaurs.com/images/slide1.webp
- gaur-trecento-3 https://trecentoresidencesbygaurs.com/images/gallery/exterior/balcony-th.jpg
- gaur-legacy-1 https://legacybygaurs.com/assets/images/exterior-1.webp
- gaur-legacy-2 https://legacybygaurs.com/assets/images/exterior-2.webp
- m3m-the-cullinan-1 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/PremierOfferings/four_-_d37VdMFvPEaZ.webp
- m3m-the-cullinan-2 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/glimp-2_-_paszZxhu548M.webp
- m3m-the-cullinan-3 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/glimp-4_-_R4AoZAmcGypz.webp
- m3m-jacob-and-co-1 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/Glimpeses_2nd_-_HNiy4DqSCm06.jpg
- m3m-jacob-and-co-2 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/Glimpeses_3_-_D3zEeHQvOfQG.jpg
- m3m-jacob-and-co-3 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/Glimpeses_4_-_HHLZJ03Lh1TH.jpg
- smartworld-elie-saab-1 https://smartworlddevelopers.com/projects/assets/images/gallery/ext/gallery-desk5-min.webp
- smartworld-elie-saab-2 https://smartworlddevelopers.com/projects/assets/images/eliedesk-min.webp
- smartworld-elie-saab-3 https://smartworlddevelopers.com/projects/assets/images/gallery/inte/gallery1-desk-min.webp
- prateek-the-deco-veridian-1 https://prateekgroup.com/wp-content/uploads/2026/11/hd-art-deco-towers-greenery-prateek-the-deco-veridian.webp
- prateek-the-deco-veridian-2 https://prateekgroup.com/wp-content/uploads/2026/11/hd-art-deco-grand-lobby-prateek-the-deco-veridian.webp
- prateek-the-deco-veridian-3 https://prateekgroup.com/wp-content/uploads/2026/11/hd-art-deco-master-bedroom-prateek-the-deco-veridian.webp
- ace-arte-1 https://acearte.in/images/gallery-n1.webp
- ace-arte-2 https://acearte.in/images/overview.webp
- ace-arte-3 https://acearte.in/images/gallery-n3.webp
- m3m-the-line-1 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/retail/GlimpsesOfMasterpiece/glimp-1_-_zyVNAxGmUyxJ.webp
- m3m-the-line-2 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/retail/GlimpsesOfMasterpiece/glimp-2_-_WBOevLKFTUIL.webp
- fairfox-eon-1 https://www.fairfoxeon.com/assets/images/aboutus-img.jpg
- fairfox-eon-2 https://www.fairfoxeon.com/assets/images/highlight/high-img-1.jpg
- fairfox-eon-3 https://www.fairfoxeon.com/assets/images/highlight/high-img-2.jpg
- ace-terra-1 https://acegroupindia.com/img/slider/ace-terra-banner.webp
- ace-terra-2 https://acegroupindia.com/images/ace-terra/gallery-1.webp
- ace-terra-3 https://acegroupindia.com/images/ace-terra/gallery-2.webp
- eldeco-echoes-of-eden-1 https://api.eldecogroup.com/api/v1/website/files/1777458865394-EOE.webp
- eldeco-echoes-of-eden-2 https://api.eldecogroup.com/api/v1/website/files/1777459149842-1771916570940-Entrance_Lobby.webp
- eldeco-echoes-of-eden-3 https://api.eldecogroup.com/api/v1/website/files/1777459161139-1771916585931-Game_Room.webp
- gaur-chrysalis-1 https://gaurchrysalis.com/images/banner.jpg
- gaur-chrysalis-2 https://gaurchrysalis.com/images/banner2.jpg
- gaur-chrysalis-3 https://gaurchrysalis.com/images/club/1.jpg
- max-estate-360-1 https://maxestates.in/wp-content/uploads/2024/07/estate-360-spotlight-1.jpg
- max-estate-360-2 https://maxestates.in/wp-content/uploads/2024/07/estate-360-spotlight-2.jpg
- max-estate-360-3 https://maxestates.in/wp-content/uploads/2024/07/estate-360-spotlight-3.jpg
- m3m-golf-hills-1 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/Artboard_3_(4)_-_U0Zv3O1GwQem_-_eiZa2DHoQePK.webp
- m3m-golf-hills-2 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/Artboard_4_-_jouwwIQkID3s_-_YF5iZSoJXkYF.webp
- m3m-golf-hills-3 https://d2dy9w7mmecm6m.cloudfront.net/dy-images/residential/GlimpsesOfMasterpiece/Artboard_7_-_BMWPp7uDGOYQ_-_qVzz0x437gtM.webp
- excentia-tatva-1 https://whitehatrealty.in/storage/uploads/projects/excentia-tatva/white-hat-realty-4ttldemzvq-tatva-dehradun.webp
- excentia-tatva-2 https://whitehatrealty.in/storage/uploads/projects/galleries/excentia-tatva/white-hat-realty-oejtoozbt3-13.jpg
- excentia-tatva-3 https://whitehatrealty.in/storage/uploads/projects/galleries/excentia-tatva/white-hat-realty-dv5kuhjulp-21.jpg
- pacific-eiffel-homes-1 https://whitehatrealty.in/storage/uploads/projects/pacific-eiffel-homes/white-hat-realty-somqknlde3-85.webp
- pacific-eiffel-homes-2 https://whitehatrealty.in/storage/uploads/projects/galleries/pacific-eiffel-homes/white-hat-realty-xiaastgq9v-82.webp
- pacific-eiffel-homes-3 https://whitehatrealty.in/storage/uploads/projects/galleries/pacific-eiffel-homes/white-hat-realty-qon7ch6ap6-84.webp
- windlass-river-valley-1 https://whitehatrealty.in/storage/uploads/projects/windlass-river-valley/white-hat-realty-bdcxyyigp7-34.jpg
- windlass-river-valley-2 https://whitehatrealty.in/storage/uploads/projects/windlass-river-valley/white-hat-realty-vbzs7c62je-32.jpg
- windlass-river-valley-3 https://whitehatrealty.in/storage/uploads/projects/windlass-river-valley/white-hat-realty-08a18nj89q-35.jpg
- mist-at-mayfair-highlands-1 https://whitehatrealty.in/storage/uploads/projects/galleries/mist-at-mayfair-highlands/white-hat-realty-gftwddokfj-17.jpg
- sikka-kimaya-greens-1 https://static.squareyards.com/resources/images/dehradun/project-image/sikka-kimaya-greens-dehradun-project-project-large-image1-1577.jpg
- doon-anandam-1 https://whitehatrealty.in/storage/uploads/projects/galleries/doon-anandam/white-hat-realty-jlbqogl2rs-15.jpg
- doon-anandam-2 https://whitehatrealty.in/storage/uploads/projects/galleries/doon-anandam/white-hat-realty-j7355xcqzn-9.jpg- max-estate-105: maxestates.in/wp-content/uploads/2026/03/key-usp-8.jpg, /2026/01/key-usp-1.jpg, /2026/03/key-usp-5.jpg
- max-estate-361: maxestates.in/wp-content/uploads/2025/11/project-estate-361-thumbnail-1.jpg, 361-small-1.jpg, 361-small-3.jpg
- sobha-rivana: sobha.com/wp-content/uploads/2026/03/Elevation-Evening-View.webp, Elevation-Night-View.webp, 50m-Lap-and-25m-Leisure-Pools-1.webp
- trump-towers-noida: tribecadevelopers.com/images/ttdncr.jpg
- crc-maesta: crcgroup.co.in/images/Image-2.jpg, Image-1.jpg, Image-3.jpg
- smartworld-elie-saab-commercial: smartworlddevelopers.com/projects/lecourtyard/assets/images/header/le-desk-banner-230926.webp
