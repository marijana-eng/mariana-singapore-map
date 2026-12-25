# Bangkok, my TikTok map

A travel map of 125 places in and around Bangkok: 120 saved from TikTok and 5 extra tips.

Live: https://mariana-bangkok-map.vercel.app

## What it does

- Vector map with photo pins, clusters, 3D buildings, dark mode and live location
- Places grouped by area, by time of day or by distance
- Eight ready-made day routes, plus your own days that you can share as a link
- Ask: a built-in guide, no AI account needed. Visitors can also continue in their own Claude or ChatGPT, or use their own Claude API key, which stays in their browser
- Add a place (+ next to search): from a screenshot with AI, or by hand. AI needs a free Google Gemini key, which stays in the browser. The pin comes from OpenStreetMap search (Photon, Nominatim), the AI's guess, a Google Maps link, your location, or dragging the map
- Share into the map: paste a Google Maps link, open `/#add=<link>` (iPhone Shortcut), or use the Android share menu once installed
- Reserve: prepares the date, time, people and message. The place confirms the booking

## Run it

Plain HTML, CSS and JavaScript, no build step:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

| File | What it is |
| --- | --- |
| `places.json` | All places, areas and day routes. Edit this to add or change a place |
| `app.js` | Map, lists, days, chat screen and reservations |
| `guide.js` | The built-in guide and the prompts for the visitor's own AI |
| `app.css` | Styles |
| `basemap.json` | Simple map shown until the detailed one loads |
| `sw.js` | Offline cache |
| `api/maps.js` | Vercel function: opens a shared Google Maps link, fetches photos of a place (found with Tavily's keyless search from the browser, Bing thumbnails as a spare), and searches OpenStreetMap when the browser cannot |
| `covers/`, `thumb/`, `pin/` | Each place's photo in three sizes, named by place id |
| `lib/` | MapLibre GL JS, Supercluster and the Onest font |

Saved places, days and places you add yourself are kept in the browser, separately for each web address. Saved > Back up exports your own places to a file.

## Credits

Map: [OpenFreeMap](https://openfreemap.org), [OpenMapTiles](https://www.openmaptiles.org/), data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. The credit on the map has to stay. Photos are covers of the linked TikTok videos and belong to their creators.
