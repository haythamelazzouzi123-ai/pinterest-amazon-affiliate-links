// 100 pin ideas. Each line: Amazon search | pin title | pin description
const PINS = Object.entries({
'Desk and gadgets': `
desk lamp|Desk lamp ideas for a cozy workspace|Compare brightness, arm length and color before you choose a lamp for late study nights.
monitor stand with drawer|Lift your screen and hide the clutter|A monitor stand raises the screen and gives pens and notes a place underneath.
wireless earbuds|Wireless earbuds for work, gym and travel|Check battery life, fit and water rating to find a pair that suits your day.
phone stand|A small phone stand for calls and recipes|Keep your phone upright for video calls, recipes or a second screen.
cable organizer|Tame messy desk cables|Clips and sleeves that keep chargers in place and off the floor.
large desk mat|Desk mat ideas for a cleaner setup|One large mat covers the desk and gives your keyboard and mouse a matching base.
mechanical keyboard|Mechanical keyboards for a better desk setup|Choose by size, switch sound and backlight color.
ergonomic mouse|Ergonomic mouse shapes to compare|Vertical, trackball or curved: see which shape suits your hand.
laptop stand|Laptop stand ideas for a home office|Bring the screen closer to eye level and free up desk space.
led strip lights|LED strip lights for a gaming room|Add color behind a desk, shelf or TV. Check the length before you order.
portable charger|Portable chargers for long days out|Compare capacity, size and ports before your next trip.
webcam with ring light|Look clearer on video calls|Webcams with built-in light for meetings, classes and streams.
bluetooth speaker|Small Bluetooth speakers for any room|Look at size, battery life and water rating for home or outdoors.
desk organizer|Desk organizers for pens, notes and paper|Trays and holders that give every small thing its own place.
wireless charging station|One charging station for all your devices|Charge a phone, watch and earbuds in one spot. Check it fits your models.
usb c hub|Add more ports to your laptop|USB-C hubs with HDMI, USB and card slots. Check which ports you need first.
monitor light bar|Light your desk without screen glare|A light bar sits on top of the monitor and saves desk space.
headphone stand|A neat home for your headphones|Stands and under-desk hooks that keep headphones off the table.
under desk drawer|Hidden storage under your desk|Slim drawers that attach below the desktop for small items.
smart plug|Smart plugs for lamps and fans|Set timers and control simple devices from your phone.`,
'Kitchen': `
pantry containers|Pantry containers for a tidy shelf|Clear, stackable boxes make it easy to see what is running low.
kitchen drawer organizer|Kitchen drawer organizer ideas|Give knives, spoons and tools their own section. Measure your drawer first.
spice rack organizer|Spice rack ideas for small kitchens|Wall, drawer and countertop racks that keep labels easy to read.
air fryer|How to choose an air fryer size|Compare basket size, counter space and cleaning before you pick one.
glass meal prep containers|Meal prep containers for the week|Glass boxes with lids for packed lunches and leftovers.
electric milk frother|Coffee shop style foam at home|Small frothers for lattes, matcha and hot chocolate.
vegetable chopper|Vegetable choppers for faster prep|Compare blade types, box size and how easy they are to wash.
over sink dish rack|Save counter space with an over-sink rack|Let dishes drain above the sink. Measure the sink width first.
cutting board set|Cutting board sets for everyday cooking|Separate boards for meat, fruit and bread, with neat storage.
silicone utensil set|Silicone utensils for nonstick pans|Soft-edged spoons and spatulas in colors to match your kitchen.
glass water bottle|Glass water bottles for home and work|Look for a protective sleeve and a lid that fits your bag.
electric kettle|Electric kettles that look good on the counter|Compare capacity, temperature settings and finish.
under sink organizer|Under-sink organizers that work around pipes|Pull-out shelves and baskets for sprays, sponges and bags.
lazy susan turntable|Turntable ideas for cupboards and fridges|Spin sauces and jars to the front in place of digging for them.
reusable food storage bags|Reusable bags for snacks and leftovers|Washable bags in several sizes for lunches and the freezer.
digital kitchen scale|Kitchen scales for easier baking|Weigh flour, coffee and portions. Check the units and maximum weight.
fridge organizer bins|Fridge organizer bins for a clear fridge|Group drinks, snacks and vegetables so nothing gets lost.
baking sheet set|Baking sheets for cookies and dinners|Compare sizes and materials, and check they fit your oven.
coffee mug set|Coffee mug sets for a cozy kitchen|Matching mugs in neutral, colorful and handmade looks.
magnetic knife strip|Free up a drawer with a knife strip|A wall strip keeps knives visible. Mount it away from children.`,
'Beauty': `
makeup organizer|Makeup organizer ideas for your vanity|Drawers and trays for lipstick, brushes and palettes.
makeup brush set|Makeup brush sets for beginners|Start with face, eye and blending brushes in one set.
makeup bag|Makeup bags for travel and everyday|Look for a wipeable lining, pockets and a size that fits your bag.
lighted makeup mirror|Lighted mirrors for easier makeup|Compare light settings, magnification and power type.
heatless curls set|Heatless curl sets to try overnight|Soft rods and ties for styling hair without a hot tool.
silk pillowcase|Silk pillowcase colors for your bedroom|Check the material and size, as some are satin and not silk.
hair claw clips|Claw clip ideas for quick hairstyles|Large, small and matte clips for thick or fine hair.
gel nail kit|Gel nail kits for a home manicure|Check the lamp, colors and instructions included in each kit.
press on nails|Press-on nail ideas for busy weeks|Short, almond and French styles. Check the sizes in the pack.
hair dryer brush|Hair dryer brushes for a home blowout|Compare barrel size, heat settings and weight.
skincare fridge|Mini fridges for a beauty corner|Small fridges for masks and mists. Check the size and noise level.
jade roller gua sha set|Gua sha and roller sets for your routine|Simple tools to pair with your usual face oil or cream.
perfume travel atomizer|Refillable perfume bottles for your bag|Small spray bottles for trips and evenings out.
bath towel wrap|Towel wraps for slow bath days|Wraps with straps or buttons that stay put while you get ready.
spa headband|Spa headbands for skincare time|Soft headbands that keep hair back while you wash your face.
nail polish organizer|Nail polish storage ideas|Cases and racks that keep every color easy to find.
shower caddy|Shower caddies for a tidier bathroom|Corner, hanging and wall styles for bottles and razors.
microfiber hair towel|Hair towels for after the shower|Light wraps that button in place while your hair dries.
eyelash curler|Eyelash curlers for everyday makeup|Compare shapes and look for spare pads in the box.
travel toiletry bottles|Travel bottles for carry-on bags|Refillable bottles for shampoo and lotion. Check your airline's size limit.`,
'Home decor': `
throw blanket|Throw blankets for a cozy sofa|Knit, fleece and waffle textures in colors for every season.
throw pillow covers|Refresh your sofa with pillow covers|Change the covers and keep the cushions. Measure them first.
wall art prints set|Wall art sets for an empty wall|Matching prints for a bedroom, hall or office. Check if frames are included.
floating shelves|Floating shelf ideas for small rooms|Show books and plants without using floor space.
table lamp for bedroom|Bedside lamp ideas for a warm glow|Compare height, shade and bulb type for your nightstand.
flameless candles|Flameless candles for a soft light|Battery candles with timers for shelves, tables and lanterns.
artificial plants indoor|Fake plants that need no watering|Add green to dark corners, shelves and offices.
ceramic vase|Ceramic vase ideas for simple styling|Use one alone or group three heights on a table.
woven storage baskets|Woven baskets for blankets and toys|Storage that looks good left out in the living room.
area rug living room|How to choose a living room rug|Measure your seating area, then compare size, pile and pattern.
blackout curtains|Blackout curtains for a darker bedroom|Check the drop, width and how the curtain hangs.
full length mirror|Full-length mirrors for a brighter room|Arched, standing and wall styles. Fix tall mirrors to the wall.
picture frames set|Picture frame sets for a gallery wall|Plan the layout on the floor before you hang anything.
essential oil diffuser|Diffusers that double as decor|Compare tank size, run time and lights. Check which oils are safe for pets.
string lights bedroom|String light ideas for a bedroom|Drape warm lights over a headboard, shelf or window.
entryway shoe rack|Shoe rack ideas for a small entryway|Benches, stands and slim racks to clear the floor by the door.
decorative tray|Style a coffee table with one tray|Group candles, books and remotes so the table looks tidy.
duvet cover set|Duvet cover sets for a new look|Compare fabric, closure and size before you change the bed.
wall clock|Wall clocks that finish a room|Wood, metal and minimal styles, with silent options for bedrooms.
bathroom shelf organizer|Bathroom shelves for small spaces|Over-toilet, corner and wall shelves for towels and jars.`,
'Travel and fitness': `
travel backpack|Travel backpacks for weekend trips|Compare laptop space, pockets and airline bag sizes.
packing cubes|Packing cubes for a neat suitcase|Sort outfits by day or by type and find things quickly.
insulated water bottle|Insulated bottles for hot and cold drinks|Compare size, lid style and whether it fits a cup holder.
neck pillow for travel|Neck pillows for long flights|Memory foam, inflatable and wrap styles to compare.
yoga mat|How to choose a yoga mat|Look at thickness, grip and length for your kind of practice.
resistance bands set|Resistance bands for home workouts|Light to heavy bands that fit in a drawer or suitcase.
adjustable dumbbells|Adjustable dumbbells for small spaces|One pair in place of a full rack. Compare weight range and size.
foam roller|Foam rollers for your workout corner|Compare length, firmness and surface before you choose.
gym bag with shoe compartment|Gym bags with a place for shoes|Keep shoes and damp clothes away from everything else.
running belt|Running belts for phone and keys|Slim belts that carry the basics on a run.
luggage tags|Luggage tags that are easy to spot|Bright tags with a cover for your details.
universal travel adapter|Travel adapters for more than one country|Check plug types, USB ports and voltage before you fly.
toiletry bag hanging|Hanging toiletry bags for hotel bathrooms|Hook it up and see everything at once.
digital luggage scale|Weigh your suitcase before the airport|Small scales that help you check your bag at home.
crossbody travel bag|Crossbody bags for sightseeing days|Compare pockets, zips and strap length.
jump rope|Jump ropes for quick workouts|Adjustable ropes for home, garden or gym.
compression socks travel|Travel socks for long journeys|Compare sizes and lengths. Ask a doctor first if you have a health condition.
picnic blanket waterproof|Waterproof picnic blankets for park days|Foldable blankets with a wipeable base and carry strap.
camping lantern|Camping lanterns for tents and power cuts|Compare brightness, battery type and run time.
cooling towel|Cooling towels for hot workout days|Wet it, wring it out and wear it on a run or hike.`
}).flatMap(([topic,t])=>t.trim().split('\n').map(l=>{const [q,title,desc]=l.split('|');return{topic,q,title,desc}}));
