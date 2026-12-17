// Everything a guest sees on samsolomon.co/condo lives here.
// Source of truth for wording: Figma, ss.co file, "/condo" page.
//
// Codes, wifi details and phone numbers are NOT stored here: this repo is public.
// They come from Cloudflare secrets (see README); locally from .dev.vars (gitignored).
//
// Anything still starting with "TBD" shows on the page as a highlighted gap.

export function content(env) {
  return {
    title: "Condo guide",
    intro:
      "Everything you need for your stay. Save this page to your home screen so it’s handy at the beach.",

    // Shown on two lines in the Address card; the full string is used for directions.
    addressLines: ["18 Terrace Circle", "Laguna Niguel, CA 92677"],
    // Town used to make the destination links search the right area in Google Maps.
    area: "Laguna Niguel, CA",
    // Google My Maps embed (free, no API key)
    mapEmbed: "https://www.google.com/maps/d/embed?mid=1XZspjenfq8__StNxtqi3wj3AfpK6HmCc&ehbc=2E312F",

    door: {
      // Keypad digits, then the key that finishes the code (a Lucide icon + its spoken name)
      code: env.DOOR_CODE || "TBD",
      endKey: { icon: "lock", label: "lock" },
    },

    wifi: {
      network: env.WIFI_NETWORK || "TBD",
      password: env.WIFI_PASSWORD || "TBD",
    },

    parking: {
      space: env.PARKING_SPACE || "TBD",
      note: "Additional cars can be parked in any unmarked space.",
    },

    dumpster: {
      code: env.DUMPSTER_CODE || "TBD",
      endKey: { icon: "corner-down-left", label: "enter" },
      note: "Use any available dumpster for trash, recycling, and compost.",
    },

    heat: {
      title: "Heat & AC",
      paragraphs: [
        "Thermostat is in the living room and controls heat and fan.",
        "AC is a portable unit in the bedroom closet. It must vent and drain outside.",
      ],
    },

    beach: {
      note:
        "Located in the outside closet near the front door (use the front door key) and in the hall closet. Please rinse boards before leaving.",
      items: ["Umbrella", "Surfboards", "Bodyboards", "Toys", "Wagon", "Towels", "Blanket"],
    },

    // Each place links to Google Maps (query, else "name, area"); desc is an optional
    // one-line recommendation shown above the address/distance note. fav: true adds a star. Card options: span (grid
    // columns, default 4), divider: false (no rule under the card title), bordered: false (Figma Card
    // "Bordered=False": no outline, edge-to-edge), listing (Figma Listing entries: whole entry clickable).
    destinations: [
      {
        group: "Grocery stores", icon: "shopping-cart",
        places: [
          { name: "Trader Joe’s", note: "Ocean Ranch Village, 32351 Golden Lantern · 2 mi",
            query: "Trader Joe's, 32351 Street of the Golden Lantern, Laguna Niguel, CA 92677" },
          { name: "Whole Foods Market", note: "23932 Aliso Creek Rd · 4.6 mi",
            query: "Whole Foods Market, 23932 Aliso Creek Rd, Laguna Niguel, CA 92677" },
        ],
      },
      {
        group: "Pharmacy", icon: "pill",
        places: [
          { name: "CVS Pharmacy", note: "32575 Golden Lantern, Dana Point · 2.2 mi", phone: "(949) 248-4803",
            query: "CVS Pharmacy, 32575 Golden Lantern, Dana Point, CA 92629" },
        ],
      },
      {
        group: "Hospital", icon: "hospital",
        places: [
          { name: "Providence Mission Hospital Laguna Beach",
            note: "24-hour ER, 2nd floor · 31872 Coast Hwy, Laguna Beach · 4.3 mi", phone: "(949) 499-1311",
            query: "Providence Mission Hospital Laguna Beach, 31872 Coast Hwy, Laguna Beach, CA 92651" },
        ],
      },
      {
        group: "Beaches", icon: "waves", span: 12, bordered: false, listing: true,
        // From the "Beaches" layer of the My Maps embed, order and notes as in Figma.
        places: [
          { name: "Salt Creek Beach", img: { src: "/assets/condo/beaches/salt-creek.jpg" }, desc: "Closest beach to the condo. Scenic stretch of beach and park. $1/hr parking but requires a hike down (and up) a long gradual hill. Lots of room to spread out, public restroom, restaurant with bar. Generally mellower water in the swim area.", note: "33333 S Pacific Coast Hwy, Dana Point · 2.7 mi",
            query: "Salt Creek Beach, 33333 S Pacific Coast Hwy, Dana Point, CA 92629" },
          { name: "Doheny State Beach", fav: true, img: { src: "/assets/condo/beaches/doheny.jpg" }, desc: "Our favorite beach — very local and fun vibe, with ample parking and easy access. Best spot for beginner surfing with long and mellow roller waves, but cobblestone throughout and can be rough underfoot. Horseshoes, volleyball, picnic area, beachside cafe and bar, restrooms, etc. $16/day weekday parking, but $1/hr at the secret parking spot.", note: "25300 Dana Point Harbor Dr, Dana Point · 4.9 mi",
            query: "Doheny State Beach, 25300 Dana Point Harbor Dr, Dana Point, CA 92629",
            link: { label: "Secret parking spot", query: "33.4627539,-117.6891548" } },
          { name: "Aliso Beach", img: { src: "/assets/condo/beaches/aliso.jpg" }, desc: "Easy but scenic beach off Hwy 1 with tidepools, restaurant/bar, restrooms and ample parking. Strong rip current at times. $1/hr", note: "2 Monterey St, Laguna Beach · 5.2 mi",
            query: "Aliso Beach, Laguna Beach, CA 92651" },
          { name: "Victoria Beach", img: { src: "/assets/condo/beaches/victoria.jpg" }, note: "2700 Victoria Dr, Laguna Beach · 6.2 mi",
            query: "Victoria Beach, 2700 Victoria Dr, Laguna Beach, CA 92651" },
          { name: "Thalia Street Beach", img: { src: "/assets/condo/beaches/thalia.jpg" }, desc: "Good beach for access to South Laguna restaurants and shops. No restrooms and street parking only.", note: "Thalia St & S Coast Hwy, Laguna Beach · 7.5 mi",
            query: "Thalia Street Beach, Laguna Beach, CA 92651" },
          { name: "Trestles Beach", img: { src: "/assets/condo/beaches/trestles.jpg" }, desc: "Epic, historic surf spot. Requires a 1.5 mile pilgrimage from the Carl’s Jr, but offers a remote experience with zero beachside development. Lowers is the break to watch some of the best surfers in the world.", note: "San Onofre State Beach, San Clemente · 12.8 mi",
            query: "Trestles Beach, San Clemente, CA" },
        ],
      },
      {
        group: "Restaurants", icon: "utensils", span: 12, bordered: false, listing: true,
        // From the "Restaurants" layer of the My Maps embed; order and notes as in Figma.
        // Photos are from each restaurant's own site, tourism listing, or Sam (no credit line).
        places: [
          { name: "Sancho’s Tacos", fav: true, img: { src: "/assets/condo/restaurants/sanchos.jpg" }, desc: "Fish tacos in a building that looks like a Sublime song", note: "31181 Niguel Rd, Laguna Niguel · 0.7 mi",
            query: "Sancho's Tacos, 31181 Niguel Rd, Laguna Niguel, CA 92677" },
          { name: "Copenhagen Corner", img: { src: "/assets/condo/restaurants/copenhagen.jpg" }, note: "31161 Niguel Rd, Laguna Niguel · 0.7 mi",
            query: "Copenhagen Corner, 31161 Niguel Rd, Laguna Niguel, CA 92677" },
          { name: "Brooklyn City Pizzeria & Market", img: { src: "/assets/condo/restaurants/brooklyn.jpg" }, note: "30012 Crown Valley Pkwy, Laguna Niguel · 2 mi",
            query: "Brooklyn City Pizzeria & Market, 30012 Crown Valley Pkwy, Laguna Niguel, CA 92677" },
          { name: "Baja Fish Tacos", img: { src: "/assets/condo/restaurants/baja.jpg" }, desc: "Simple but solid fish tacos", note: "30242 Crown Valley Pkwy, Laguna Niguel · 2.3 mi",
            query: "Baja Fish Tacos, 30242 Crown Valley Pkwy, Laguna Niguel, CA 92677" },
          { name: "Apizza Doho", img: { src: "/assets/condo/restaurants/apizza.jpg" }, note: "34255 Pacific Coast Hwy, Dana Point · 4.4 mi",
            query: "Apizza Doho, 34255 Pacific Coast Hwy, Dana Point, CA 92629" },
          { name: "Ramos House Cafe", fav: true, img: { src: "/assets/condo/restaurants/ramos.jpg" }, desc: "Great patio brunch spot in a scenic railyard in San Juan Capistrano. $40/person (adults and kids)", note: "31752 Los Rios St, San Juan Capistrano · 5.1 mi",
            query: "Ramos House Cafe, 31752 Los Rios St, San Juan Capistrano, CA 92675" },
          { name: "CoCo Ichibanya", img: { src: "/assets/condo/restaurants/coco.jpg" }, note: "26515 Aliso Creek Rd, Aliso Viejo · 6.2 mi",
            query: "CoCo Ichibanya, 26515 Aliso Creek Rd, Aliso Viejo, CA 92656" },
          { name: "Sapphire", img: { src: "/assets/condo/restaurants/sapphire.jpg" }, desc: "Solid sunset dinner option on Hwy 1. Free parking behind the building — requires a token from the restaurant.", note: "1200 S Coast Hwy, Laguna Beach · 7.3 mi",
            query: "Sapphire, 1200 S Coast Hwy, Laguna Beach, CA 92651" },
          { name: "Sergio’s Empanadas", img: { src: "/assets/condo/restaurants/sergios.jpg" }, desc: "Good spot for pre-beach take-out empanadas or post-beach gelato. Beef = beef + raisins + olives.", note: "977 S Coast Hwy, Laguna Beach · 7.4 mi",
            query: "Sergio's Empanadas, 977 S Coast Hwy, Laguna Beach, CA 92651" },
          { name: "The Picnic Cafe", fav: true, img: { src: "/assets/condo/restaurants/picnic.jpg" }, desc: "Excellent coffee, breakfast, and sandwiches. Also offers picnic boxes to take to the beach.", note: "174B Avenida Del Mar, San Clemente · 10.2 mi",
            query: "The Picnic Cafe, 174B Avenida Del Mar, San Clemente, CA 92672" },
          { name: "Dad’s Donut & Bakery Shop", img: { src: "/assets/condo/restaurants/dads.jpg" }, desc: "The ORIGINAL frozen banana stand", note: "318 Marine Ave, Balboa Island · 19.6 mi",
            query: "Dad's Donut & Bakery Shop, 318 Marine Ave, Newport Beach, CA 92662" },
          { name: "Sugar ’n Spice", img: { src: "/assets/condo/restaurants/sugar-n-spice.jpg" }, desc: "The ORIGINAL frozen banana stand", note: "310 Marine Ave, Balboa Island · 19.6 mi",
            query: "Sugar 'n Spice, 310 Marine Ave, Newport Beach, CA 92662" },
          { name: "Summerland Homemade Ice Cream & Patisserie", img: { src: "/assets/condo/restaurants/summerland.jpg" }, desc: "MINT", note: "705 E Balboa Blvd, Newport Beach · 26.9 mi",
            query: "Summerland Homemade Ice Cream & Patisserie, 705 E Balboa Blvd, Newport Beach, CA 92661" },
        ],
      },
    ],

    // phone becomes a tap-to-call link.
    contacts: [
      { role: "Local contact", name: "Jeff Berger", phone: env.POC_PHONE || "TBD" },
      { role: "Building / HOA", name: "Seabreeze Management", phone: "800.232.7517" },
    ],
  };
}
