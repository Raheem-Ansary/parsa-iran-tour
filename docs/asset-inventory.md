# Reference and asset inventory

## Client material

The master specification was supplied as `Pasted text.txt`. The Persian client brief was provided in the next attachment and read in full. The one-page `parsa-english-homepage-final.pdf` was inspected in Downloads as rendered artwork, extracted text and embedded images. Its bottom note explicitly identifies the card illustrations and contact labels as layout references.

| PDF asset | Evidence | Decision |
|---|---|---|
| Gold PARSA IRAN TOURS wordmark | Embedded 580 × 265 raster with separate transparency mask, reused in footer | Usable for a local preview. Public spelling matches the Persian brief. Obtain the source vector and approved variants. |
| Imam Reza Shrine | 546 × 462 JPEG, no attribution found in PDF | Composition reference. Obtain a wide, licensed original and alternatives with safe mobile crops. |
| Aircraft | 806 × 316 crop. PDF credits Steve Lynes, [Airbus A300](https://commons.wikimedia.org/wiki/File:Airbus_A300_-_Iran_Air_-_EP-IBB.jpg), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | Local preview uses the PDF crop with credit. Verify the original before distribution. No implied carrier availability. |
| Railway | 806 × 316 crop. PDF credits Kabelleger / David Gubler, [Veresk railway](https://commons.wikimedia.org/wiki/File:RAI_60-878_Veresk.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | The PDF crop retains its attribution and share-alike license. Do not identify this as a confirmed Mashhad route. |
| Road and cultural cards | Flat illustrations | Replaced for preview with the photographs listed below. Confirm Torqabeh and Shandiz inclusion. |
| Tour types | Text cards in PDF | Obtain approved private and group imagery. |

No verified office address, email, phone number, messaging accounts, social profiles or sample itinerary details have been identified in the available references. Keep contacts inactive until the client supplies verified details.

## GoTrip implementation inventory

Read-only source root is `/home/bigzent/Projects/gotrip`. The entry is `app/(homes)/home_10/page.jsx`. Paths below are relative to that source. The TypeScript adaptation uses these structures and Sass conventions. No template distribution rights were verified. Check the original purchase license and asset permissions before distribution.

| Source | Useful implementation | Parsa adaptation |
|---|---|---|
| `components/header/header-10/index.jsx`, `header/MainMenu.jsx`, `header/MobileMenu.jsx` | Sticky header, constrained logo/menu row, separate controls, mobile breakpoint | Use localized disclosures with keyboard dismissal. Remove account links, demo navigation tree, Bootstrap offcanvas JS and react-pro-sidebar. |
| `components/hero/hero-10/index.jsx`, `public/sass/components/masthead.scss` | Type 10 relative masthead, container-1500, foreground content above absolute image layer | Keep the two unequal photo frames and fixed copy. The narrow frame previews the next slide. Adapt the raised search row for optional inquiry choices. |
| `components/home/home-10/PopularRoutes.jsx`, `components/blog/Blog3.jsx` | Data-driven image, content and link structure, Next Image, responsive columns | Three travel methods without rates or schedules. |
| `components/home/home-10/TopDestinations.jsx`, `public/sass/components/citiesCard.scss` | Type 3 cropped photo, layered caption, hover zoom, previous and next controls | Optional cultural visits. Use the navigation pattern for hero images. |
| `components/home/home-10/Testimonial.jsx`, `AppBanner.jsx` | Numbered progress strip and inset section background | Hero progress and visa banner only. Exclude all testimonial, rating and app content. |
| `components/footer/footer-8/index.jsx`, `FooterContent.jsx`, `Copyright.jsx` | Brand column, grouped links, language and copyright row | Remove subscription, currency, app stores and demo contacts. |
| `styles/index.scss`, `public/sass/main.scss` | Bootstrap grid, Sass partials, 30px gutters, sectionTitle, cardImage, button and spacing utilities | Extract only needed rules. Use logical spacing and preserve focus outlines. |

The revised homepage retains Parsa’s local fonts, wordmark, motif and palette. The image pair cycles through `shrine.webp`, `tiles.webp` and `courtyard.webp`. The revision adds no media or font packages.

The demo declares Next 15.1.8, React 19.1.0, Bootstrap ^5.3.6, Sass ^1.89.0, Swiper ^11.2.8 and AOS ^2.3.4. Its client root loads Redux, AOS, Bootstrap JS, slider CSS and Google-hosted Jost. Other homes share Slick, date pickers, charting, map and gallery packages. Avoid copying this dependency graph. Home 10 uses Swiper for the destination, route and testimonial sections. Its hero has no built-in carousel. The demo's IcoMoon font and masthead PNGs are not approved Parsa assets.

## Photography research

The [railway original](https://commons.wikimedia.org/wiki/File:RAI_60-878_Veresk.jpg) credits David Gubler under CC BY-SA 4.0 and identifies a Sari–Tehran train. A different photo would avoid suggesting that this is the journey to Mashhad. The air photo credit above comes from the PDF and still needs independent verification.

## Files used in the development preview

The PDF wordmark and its alpha mask are stored together in `frontend/public/images/parsa.png`. All photos are local files. Wikimedia originals were resized and encoded as WebP. Air and rail are the supplied JPEG crops. The original licenses apply to the corresponding photo adaptations. The footer lists source links, authors, licenses and the display changes using [credits.json](../frontend/lib/credits.json).

| File | Photographer and source | License |
|---|---|---|
| shrine.webp | [Mehdi.r](https://commons.wikimedia.org/wiki/File:%D8%AD%D8%B1%D9%85_%D8%A7%D9%85%D8%A7%D9%85_%D8%B1%D8%B6%D8%A7_%28%D8%B9%29_08.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| courtyard.webp | [Alirjn79](https://commons.wikimedia.org/wiki/File:Alireza79.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| tiles.webp | [Erfan Mdzh](https://commons.wikimedia.org/wiki/File:%28%D9%85%D8%B4%D9%87%D8%AF_%D9%85%D9%82%D8%AF%D8%B3%D8%8C_%D8%AD%D8%B1%D9%85_%D9%85%D8%B7%D9%87%D8%B1_%D8%A7%D9%85%D8%A7%D9%85_%D8%B1%D8%B6%D8%A7_%28%D8%B9%D9%84%DB%8C%D9%87_%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%29%D8%8C_%D8%AD%D8%B1%D9%85_%D9%85%D8%B7%D9%87%D8%B1_%D8%B1%D8%B6%D9%88%DB%8C%D8%8C_%D8%B3%D9%82%D9%81_%D8%B1%D9%88%D8%A7%D9%82_%D8%A7%D9%85%D8%A7%D9%85_%D8%AE%D9%85%DB%8C%D9%86%DB%8C%28%D8%B1%D9%87.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| private.webp | [Mohammad Javad Mashhadi / Fars](https://commons.wikimedia.org/wiki/File:Rainy_May_day_in_Mashhad%2C_Imam_Reza_shrine_-_16_May_2018_15.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| group.webp | [Freshman404](https://commons.wikimedia.org/wiki/File:%D9%85%D8%AD%D9%88%D8%B7%D9%87_%D8%AD%D8%B1%D9%85_%D8%B1%D8%B6%D9%88%DB%8C_10.JPG) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| tus.webp | [Darafsh](https://commons.wikimedia.org/wiki/File:Ferdowsi_tomb_by_Darafsh_1.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| ney.webp | [Ninara](https://commons.wikimedia.org/wiki/File:Mausoleum_of_Omar_Khayy%C3%A1m.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| shandiz.webp | [Sara Ahmadi / Mehr](https://commons.wikimedia.org/wiki/File:Autumn_Shandiz_13_%28Mehr%2C_2025%29.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| road.webp | [Iman Jannati / Fars](https://commons.wikimedia.org/wiki/File:Shilgan_Darreh_20190423_05.jpg) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| air.jpg | [Steve Lynes](https://commons.wikimedia.org/wiki/File:Airbus_A300_-_Iran_Air_-_EP-IBB.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| rail.jpg | [Kabelleger / David Gubler](https://commons.wikimedia.org/wiki/File:RAI_60-878_Veresk.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

All photos, translations, countryside suggestions and palette choices await Parsa review. No permission to distribute the template has been assumed. Fontsource packages supply Inter, Playfair Display, Vazirmatn and IBM Plex Sans Arabic. Their SIL open font licenses are included under [public/licenses](../frontend/public/licenses/). Icons use Lucide and inline SVG. The geometric pattern is in [motif.svg](../frontend/public/motif.svg).

## Migration map

- `frontend/components/layout/Header10.tsx` adapts the two-ended navigation row. `Hero10.tsx` separates the type 10 content and image layers and adds manual controls.
- [InquiryBar.tsx](../frontend/components/home/InquiryBar.tsx) uses the MainFilterSearchBox layout. Three native selectors use localized Parsa content. [The Home 10 styles](../frontend/styles/_home10.scss) place the row over the lower edge of the photos on larger screens.
- `frontend/components/home/Sections.tsx` adapts the route cards, destination overlays and inset banner. `Footer8.tsx` preserves the grouped links and copyright layout.
- `frontend/styles/` holds scoped Sass rules and tokens. Only Bootstrap's grid stylesheet is loaded. No original demo assets, runtime imports or node_modules were copied.

## Private Linux preview review on 2026-12-29

- The standalone archive contains the existing twelve local images including the wordmark, the motif, the four font license files and built static assets. No GoTrip demo files or additional brand assets were introduced. Both photo frames now request the same responsive width for each slide to avoid a blurry narrow crop and a second image size.
- Tested the extracted archive in Chromium and Firefox. Images decoded across the four languages. The checks saw only same-origin page resources. External photo credit links were retained. Browser checks did not verify the legal status or availability of external destinations.
- The [eight previews](progress.md#visual-previews) were refreshed from the final Chromium run. Distribution rights, the supplied air and rail crops, the original logo, optional destinations and translated copy remain subject to approval.
