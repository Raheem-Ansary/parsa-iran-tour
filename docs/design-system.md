# Design system

The following starting points come from the master specification, the PDF and the GoTrip Sass review. The preview uses the local photographs and awaits client approval in all four locales.

## Palette from the master specification

| Role | Value | Application |
|---|---|---|
| Persian teal | `#103D3F` | Headings, action text, footer and hero shading |
| Antique gold | `#C6A15B` | Ornament and starting point for the CTA |
| Ivory | `#FAF7F0` | Header and reading surface |
| Sand | `#EDE5D6` | Section separation |
| Turquoise | `#D9EBE7` | Visa guidance |
| Charcoal | `#222B2B` | Body text |

## Implemented preview

The selected gold action fill is `#DBB563` with `#182D2C` text. The header uses `#FFFCF5` and the hero background uses `#0E3031`. The complete token set is in [the Sass partial](../frontend/styles/_tokens.scss). The preview uses Playfair Display and Inter, Vazirmatn for Persian, and IBM Plex Sans Arabic for Arabic. All fonts are local. Bootstrap grid breakpoints and the Sass media queries set the column and menu changes.

## Design guidance

- Use the GoTrip Home 10 layout with Parsa's existing typefaces, color tokens, wordmark and geometric pattern. Keep the italic Latin slogan and avoid letter spacing in connected scripts.
- Keep the heading and controls beside a larger main photo and a narrow preview. Position the inquiry row over the bottom edge of the photos at 768px and above. On smaller screens, stack the photo pair, text and inquiry controls in reading order. Reverse the layout for Persian and Arabic.
- Share the GoTrip 1500px maximum content width, 30px desktop gutters and Sass breakpoints at 480, 576, 768, 992, 1200 and 1400px. Allow intermediate widths to breathe. Stack cards when readable text no longer fits.
- Use a common 4px spacing increment, 48–88px section padding, 4–8px corner radii and light shadows for raised navigation. Use a gold primary button, teal secondary action and inline text links with directional arrows.
- Preserve foreground text as HTML. Provide separate focal points by slide and screen size. Do not mirror shrine photographs or inscriptions. Prefer manual image changes. Reserve space for hero controls and load the first image eagerly.
- Use wide landscape crops for travel methods, taller images with layered captions for cultural visits and a two-column editorial treatment for tour types. Test 16:9, 4:5 and 3:2 crops respectively.
- Keep hover and focus changes short, around 200ms. Disable movement for reduced motion. Use visible keyboard focus, localized control names and comfortable touch targets. Test contrast over every image.
- Use logical inline spacing and text alignment, mirror directional control icons, and isolate phone, email and domain strings from surrounding RTL text.

## Contrast check

Calculated from the provisional sRGB values using relative luminance. These results apply only to flat fills at full opacity.

| Foreground | Background | Ratio |
|---|---|---|
| Charcoal | Gold | 5.97:1 |
| Teal | Gold | 4.91:1 |
| Ivory | Gold | 2.27:1 |
| Teal | Ivory | 11.14:1 |
| Teal | Turquoise | 9.64:1 |
| Charcoal | Ivory | 13.55:1 |

Use charcoal text on gold calls to action. Reserve gold on ivory for decoration. Use teal for links and focus indicators on light backgrounds. Test real images, hover states and overlay opacity separately.
