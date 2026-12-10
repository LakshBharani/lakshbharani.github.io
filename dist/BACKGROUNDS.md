# Background photography

Three photographic alternatives, with the original mountain retained as a fourth option. Image files are stored locally for this preview.

- **Spires** — Marek Piwnicki, [Sunset over the Dolomites](https://unsplash.com/photos/jagged-mountain-peaks-bathed-in-warm-sunset-light-TB1IaqcYNyM). Default. Tall peaks frame the name.
- **Sunset** — Marek Piwnicki, [Red Mountains](https://unsplash.com/photos/AsSyn1d2RNs). Enlarged crop brings the main peak above the name.
- **Alpine** — Robert Rey, [Snowy mountain](https://unsplash.com/photos/a-mountain-covered-in-snow-gMqanWokp3c). Cropped to reduce empty sky.

Use `?background=spires`, `?background=sunset`, `?background=alpine`, or `?background=original` on the localhost URL to compare. Portrait is the user's original photograph with a background-removal mask, not generated imagery.

## Snowy sunset drafts

The Dolomite spires remain the default; these are additional comparison options.

- **Snowglow** (`?background=snowglow`) — Marek Piwnicki, [Sunset’s Tender Kiss](https://unsplash.com/photos/a-mountain-range-covered-in-snow-at-sunset-RwyHb8F9kOM). Snow-covered peaks with peach sky and pink light.
- **Snow & sun** (`?background=snow-sun`) — Janis Kloter, [Sun setting behind snow-covered mountains](https://unsplash.com/photos/sun-setting-behind-snow-covered-mountains-t58zQ9WtzEU). Cropped to put the sun and snowy ridge above the name.

- **Twilight** (`?background=twilight`) — same real snowy photograph as Snowglow, with a cool CSS sky grade, a diffused warm sun, and faint static stars. No generated portrait or landscape pixels. Dolomites remain the default.

## Four-layer experiment

`?background=layers` separates the dawn sky, transparent mountain panorama, name, and original portrait into four independently moving planes. The sky is generated. The mountain plate was extracted with Imagegen from the credited Dolomite photo. The portrait remains the exact original photograph cutout. The existing `?background=spires` draft is preserved.

## Scroll-driven sun experiment

The default layered hero uses `assets/layers/dawn-sky-sunless.png`, edited with the built-in image generation tool. The original `dawn-sky.png` remains available. CSS supplies a separate soft sun and halo behind the transparent mountain layer. Scroll moves the light faster than the ridge, allowing the mountain silhouette to hide it naturally. Reduced-motion preference keeps the scene static.

Final edit prompt: “Use case: precise-object-edit. Edit target: supplied dawn sky background for a layered website. Remove only the orange sun disk and the localized circular orange halo around it in the upper-right sky. Seamlessly fill that small region with surrounding blue-lavender sky and faint wispy cloud texture. Keep the exact framing, stars, all other cloud formations, twilight color gradient and warm lower horizon unchanged. No sun, moon, or localized glowing orb anywhere. Preserve landscape dimensions.”

Current production selection: separate sunless sky and Dolomite mountain layers. The sun is hidden; dusk and the original normal-flow parallax remain active.
