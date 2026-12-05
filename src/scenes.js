function escapeAttr(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export const SCENES = [
  {
    id: 'coffee_shop',
    title: 'Coffee Shop Counter',
    photoUrl: 'assets/photos/coffee_shop.jpg',
    imageDescription: 'A young barista in a white collared button-up shirt stands behind a glossy wooden coffee shop counter. On the wood-paneled wall behind her hang four framed coffee pictures flanked by warm yellow illuminated glass display shelves filled with cups and manual grinders. On the right side of the counter sit a vintage tabletop coffee grinder and a glass pour-over dripper resting on a dark red cloth.',
    sampleAnswer: 'In the photo, a barista wearing a crisp white shirt stands attentively behind a shiny wooden coffee counter. Framed coffee artwork hangs on the paneled wall behind her between brightly lit display cabinets holding cups and grinders. On the counter in the foreground, a tabletop grinder and glass coffee dripper are ready to prepare a fresh brew.'
  },
  {
    id: 'university_library',
    title: 'University Library Study',
    photoUrl: 'assets/photos/university_library.jpg',
    imageDescription: 'Two female university students sit at a round wooden study table inside a bright library. The student on the left leans forward taking notes in an open textbook while the second student sits across from her writing in a notebook beside a laptop. Tall wooden bookshelves packed with books stand on the left, and tall windows plus another student in a green hoodie appear in the background.',
    sampleAnswer: 'Two students are sitting together at a round wooden table in a sunny library. One woman in a light gray top focuses carefully as she writes notes in a thick textbook, while her classmate takes notes across from her next to an open laptop. Tall bookshelves and another student studying near bright windows fill the quiet background.'
  },
  {
    id: 'farmers_market',
    title: 'Street Market Produce',
    photoUrl: 'assets/photos/farmers_market.jpg',
    imageDescription: 'An outdoor street farmers market operating under a green-and-white striped canopy beside brick town shops and a white delivery truck. Shoppers wearing warm winter jackets browse green wooden tables overflowing with fresh Brussels sprouts on stalks, white cauliflowers, potatoes, and hanging mesh bags of onions on a damp asphalt street.',
    sampleAnswer: 'This outdoor street market shows shoppers in winter jackets browsing fresh produce under a striped green canopy. Tables lined with green cloths hold piles of Brussels sprouts, cauliflower, onions, and boxed fruits along the side of a wet road. Historic brick buildings and a large white delivery truck appear behind the busy market stalls.'
  },
  {
    id: 'science_lab',
    title: 'Laboratory Microscope Research',
    photoUrl: 'assets/photos/science_lab.jpg',
    imageDescription: 'A close-up of a male scientist wearing a navy, red, and white striped sweater and a pale blue glove working in a laboratory. He leans toward a large binocular research microscope, adjusting a small dial on a control box with his gloved hand while inspecting a glass slide mounted under the objective lenses.',
    sampleAnswer: 'In the laboratory, a researcher wearing a striped sweater and a blue protective glove bends forward to look closely through a large microscope. A glass slide rests directly beneath the metal lenses while his gloved hand adjusts the control unit beside it. The dimly lit background highlights the scientific equipment and pipettes arranged on the workbench.'
  },
  {
    id: 'coastal_bridge',
    title: 'Modern River Bridge',
    photoUrl: 'assets/photos/coastal_bridge.jpg',
    imageDescription: 'A wide view of a modern white vertical-lift bridge spanning a calm river under a pale blue sky streaked with light clouds. Two tall paired white concrete towers rise symmetrically from the water, casting crisp vertical reflections across the river surface while low trees and urban buildings line the distant riverbank.',
    sampleAnswer: 'A sleek modern bridge with two tall concrete towers stretches cleanly across a wide, calm river. The pale gray water beneath reflects the white roadway and soaring towers like a quiet mirror. In the distance, apartment buildings and trees stand along the opposite shore beneath a bright, lightly clouded sky.'
  },
  {
    id: 'family_kitchen',
    title: 'Commercial Kitchen Cooking',
    photoUrl: 'assets/photos/family_kitchen.jpg',
    imageDescription: 'A cook wearing a white paper chef cap, eyeglasses, and a black t-shirt standing over a large steaming stainless-steel pot in an industrial kitchen. Using a long-handled metal ladle, he carefully scoops thick red tomato sauce and meatballs into a rectangular steel serving pan as clouds of steam rise around him.',
    sampleAnswer: 'Inside a stainless-steel kitchen, a cook wearing glasses, a black shirt, and a white chef cap prepares a hot meal. He holds a metal serving tray in one hand while carefully ladling steaming red sauce and meatballs out of a deep cooking pot. Thick white steam rises toward the range hood overhead.'
  },
  {
    id: 'mountain_hike',
    title: 'Forest Trail Backpacks',
    photoUrl: 'assets/photos/mountain_hike.jpg',
    imageDescription: 'Three full hiking backpacks—one bright orange, one olive gray, and one lime green—rest side by side on a gravel forest trail. Behind them stands a rustic split-rail fence made of horizontal wooden logs, backed by tall pine trunks and sunlit green woodland foliage.',
    sampleAnswer: 'Three colorful hiking backpacks in orange, gray, and green sit side by side on a gravel trail. They lean upright against a sturdy wooden rail fence bordering a dense woodland filled with tall evergreen trees. Patches of sunlight filter through the leaves, suggesting that hikers have paused for a rest outdoors.'
  },
  {
    id: 'train_station',
    title: 'Railway Station Platform',
    photoUrl: 'assets/photos/train_station.jpg',
    imageDescription: 'A woman in a dark coat, blue jeans, and white sneakers stands beside a young child holding a small gray rolling suitcase near a faded yellow safety stripe on a covered railway platform. Other passengers wait further ahead under the dark station roof as two gravel train tracks stretch toward a distant green carriage under an overcast sky.',
    sampleAnswer: 'At an outdoor train station, a woman and a young child with a rolling suitcase wait near the yellow line along a concrete platform. Several other passengers stand further down the covered walkway overlooking the empty steel tracks. In the distance, a solitary green railway car sits under a pale overcast sky.'
  },
  {
    id: 'rooftop_city',
    title: 'Rooftop City Skyline',
    photoUrl: 'assets/photos/rooftop_city.jpg',
    imageDescription: 'A high-angle view from a tiled apartment rooftop garden decorated with potted green herbs, flowering shrubs, and rectangular planter boxes along a low tan wall. Beyond the terrace stretches a dense urban skyline featuring a distinctive angular pink high-rise, multi-lane tree-lined boulevards, and tall modern towers under a soft gray sky.',
    sampleAnswer: 'From a tiled rooftop terrace filled with potted flowers and green vegetables, a wide city skyline unfolds below. A striking pink apartment building rises just beyond the terrace wall, surrounded by dense neighborhoods, tall office towers, and a tree-lined avenue. The muted sky gives the entire urban panorama a calm, airy atmosphere.'
  },
  {
    id: 'park_dog',
    title: 'Dog on Park Lawn',
    photoUrl: 'assets/photos/park_dog.jpg',
    imageDescription: 'A red-and-cream Shiba Inu dog stands alert on a vibrant expanse of freshly mowed green grass in a park. Looking to the right with a happy open mouth and curled tail, the dog wears a dark collar and trailing leash while a person in turquoise shorts and purple shoes stands out of focus in the background.',
    sampleAnswer: 'In the photo, a bright tan Shiba Inu dog stands on a lush field of green grass in a park. The dog looks cheerfully to the side with its ears perked up and a dark leash resting loosely on the lawn. In the blurred background, a person in teal shorts stands nearby on a sunny day.'
  },
  {
    id: 'street_musician',
    title: 'Acoustic Stage Performance',
    photoUrl: 'assets/photos/street_musician.jpg',
    imageDescription: 'Two musicians perform live on a dark indoor stage in front of seated listeners. On the left, a bearded man wearing a brown blazer and rust-colored trousers plays an acoustic guitar beside a microphone stand; on the right, an older man in a light blue dress shirt and gray pants plays a violin, with spare guitars and violins racked behind them.',
    sampleAnswer: 'Two musicians are performing a live acoustic concert together on a dimly lit stage. One performer in a brown jacket strums an acoustic guitar, while his partner in a light blue shirt plays the violin with intense focus. Extra stringed instruments and microphones fill the stage, creating an intimate musical atmosphere.'
  },
  {
    id: 'office_meeting',
    title: 'Office Team Collaboration',
    photoUrl: 'assets/photos/office_meeting.jpg',
    imageDescription: 'Three coworkers work around a conference table crowded with silver and black laptops, printed spreadsheets, ring binders, and bottled water. In the right foreground, a man with gray hair and glasses wearing a navy polo types on a laptop while across the table a man in white and a woman in a coral blouse talk earnestly in front of a chalkboard.',
    sampleAnswer: 'Three colleagues are collaborating around a busy conference table covered with laptops, printed reports, and binders. In the foreground, a man wearing glasses and a dark blue polo shirt types intently on his computer. Across the table, two teammates hold a focused discussion near a chalkboard with handwritten notes.'
  },
  {
    id: 'harbor_boats',
    title: 'Sunset Harbor Pier',
    photoUrl: 'assets/photos/harbor_boats.jpg',
    imageDescription: 'A golden-orange sunset scene looking down a calm harbor channel. On the left, silhouettes of two people stroll along a long wooden pier lined with power poles casting rhythmic reflections across the amber water, while a small motorboat cruises toward wooded hills and tall marina pilings stand vertically on the right.',
    sampleAnswer: 'During a peaceful golden sunset, two people walk along a long pier extending into a calm harbor. Utility poles and boats cast dark reflections across the glowing orange water as a small boat heads toward distant forested hills. Tall wooden marina pilings frame the right side of the tranquil waterfront view.'
  },
  {
    id: 'pottery_workshop',
    title: 'Outdoor Pottery Craft',
    photoUrl: 'assets/photos/pottery_workshop.jpg',
    imageDescription: 'An open-air pottery workshop courtyard bathed in bright tropical sunlight. In the foreground, a woman wearing a bright red-and-green saree carries two stacks of freshly molded round clay bowls while two workers behind her bend over neat rows of hundreds of terracotta dishes drying on the earth beside leafy trees and rustic corrugated sheds.',
    sampleAnswer: 'Under bright daylight in a sunlit village courtyard, artisans are busy producing traditional clay pottery. A woman in a vibrant red-and-green saree walks forward carrying heavy stacks of molded round bowls in both hands. Behind her, hundreds of earthen dishes lie arranged in tidy rows to dry under lush trees.'
  },
  {
    id: 'snowy_street',
    title: 'Snowy Evening Street',
    photoUrl: 'assets/photos/snowy_street.jpg',
    imageDescription: 'A snowy night scene along a downtown city street. Two bundled pedestrians in dark winter coats walk along a wet tiled sidewalk under the bright red architectural lighting of an overhang on the right, while glowing car headlights move past traffic signals and illuminated high-rise office windows in the falling snow.',
    sampleAnswer: 'On a cold, snowy evening, two pedestrians walk side by side down a glistening city sidewalk illuminated by warm red storefront lights. Nearby, cars drive with bright headlights along the wet street past traffic signals and dark historic houses. Tall illuminated glass office buildings rise into the misty night sky behind them.'
  },
  {
    id: 'botanical_greenhouse',
    title: 'Botanical Garden Conservatory',
    photoUrl: 'assets/photos/botanical_greenhouse.jpg',
    imageDescription: 'Inside a grand arched glass conservatory, dense tropical foliage, wide-leaved banana plants, and small yellow and white blossoms fill garden beds framed by ivy-covered red brick walls. Green hanging baskets suspend from the white curved metal roof structure while a curving brick path invites visitors through the bright botanical garden.',
    sampleAnswer: 'Inside a bright glass conservatory, lush tropical plants and flowering shrubs grow along a curving red-brick walkway. Hanging baskets of trailing greenery are suspended from the arched white glass ceiling above ivy-draped brick walls. Abundant natural daylight pours through the roof, highlighting the peaceful indoor botanical garden.'
  },
  {
    id: 'beach_sunset',
    title: 'Sunset Ocean Shoreline',
    photoUrl: 'assets/photos/beach_sunset.jpg',
    imageDescription: 'Three silhouetted people walk casually along the wet sand at the water edge as rolling ocean waves break along the shore. Above the horizon, dark storm clouds glow bright orange and golden yellow from the setting sun.',
    sampleAnswer: 'In the photo, three silhouetted people walk along the damp shoreline beside rolling ocean waves at sunset. Warm orange light breaks through dark gray clouds along the horizon, illuminating the calm wet sand beneath their feet. A lone seabird rests near the water edge, adding to the peaceful coastal mood.'
  },
  {
    id: 'bakery_bread',
    title: 'Sesame Pastry Loaves',
    photoUrl: 'assets/photos/bakery_bread.jpg',
    imageDescription: 'A close-up of freshly baked golden pastry loaves topped with white sesame seeds and dark raisins, sliced in half and stacked on a round white porcelain plate resting on a striped café table.',
    sampleAnswer: 'Two halves of a freshly baked savory pastry sit stacked on a white ceramic plate at a café table. The golden crust is generously sprinkled with sesame seeds, revealing a soft porous interior dotted with raisins. In the blurred background, a customer wearing a blue sweater rests near the wooden table.'
  },
  {
    id: 'cycling_park',
    title: 'BMX Bicycle Jump',
    photoUrl: 'assets/photos/cycling_park.jpg',
    imageDescription: 'A male BMX cyclist wearing a black t-shirt, gray jeans, sneakers, and a dark skate helmet soars high in midair over green treetops during an outdoor bicycle jump against a pale dusk sky.',
    sampleAnswer: 'Against a clear evening sky, a BMX rider performs an athletic midair jump well above the green treetops. Wearing a black shirt, gray jeans, and a protective helmet, the cyclist grips the handlebars tightly with both knees bent over the frame. The corner of a red ramp sits near the bottom left edge.'
  },
  {
    id: 'classroom_lecture',
    title: 'Snowy University Campus',
    photoUrl: 'assets/photos/classroom_lecture.jpg',
    imageDescription: 'A snow-covered lawn with crisscrossing footprints stretches in front of a dark brown brick university lecture hall building and row of evergreen shrubs trimmed along the entrance under a pale winter sky.',
    sampleAnswer: 'Footprints wind across a fresh blanket of snow covering the open courtyard in front of a dark brick university building. Neatly trimmed evergreen bushes and bare winter trees frame the quiet lecture hall under a flat overcast sky. To the left, a small picnic table stands deserted in the cold weather.'
  },
  {
    id: 'soccer_match',
    title: 'Stadium Soccer Match',
    photoUrl: 'assets/photos/soccer_match.jpg',
    imageDescription: 'Two soccer teams wearing red and white uniforms compete across a wide grassy stadium pitch. Spectators watch from tiered concrete grandstands behind an orange perimeter wall framed by tall leafy trees and city apartments.',
    sampleAnswer: 'In an open-air stadium, soccer players in red and white jerseys spread out across a lush green field during an afternoon match. Small groups of spectators sit along the tiered concrete bleachers overlooking the running track and goal net. Tall trees and multi-story apartment buildings rise in the hazy background.'
  },
  {
    id: 'outdoor_cafe',
    title: 'Sidewalk Bistro Dinner',
    photoUrl: 'assets/photos/outdoor_cafe.jpg',
    imageDescription: 'A man in a dark jacket and a woman wearing glasses and a black sweater sit at a black outdoor bistro table at night looking down at their phones beside two white plates of fresh green salad, a wine bottle, and water glasses.',
    sampleAnswer: 'At an evening sidewalk table paved with stone tiles, a man and woman pause over dinner to check their smartphones. Two white plates filled with leafy green salads sit on the black table alongside water tumblers, wine glasses, and a dark glass bottle. Other patrons stand talking near the doorway behind them.'
  },
  {
    id: 'kayak_lake',
    title: 'Mountain Lake Canoe',
    photoUrl: 'assets/photos/kayak_lake.jpg',
    imageDescription: 'Viewed from inside a canoe carrying colorful waterproof gear bags, a paddler wearing a gray hoodie, khaki cap, and green life vest dips a striped wooden paddle into calm lake water facing a pine-lined shore and distant hills.',
    sampleAnswer: 'From inside a loaded canoe, a traveler wearing a beige cap and green life jacket paddles calmly across a vast mountain lake. Droplets of water trail from the striped wooden paddle, creating gentle ripples beside bright red and yellow dry bags packed in the boat. Dense pine forests and distant hills line the horizon.'
  },
  {
    id: 'bookstore_browse',
    title: 'Independent Wooden Bookstore',
    photoUrl: 'assets/photos/bookstore_browse.jpg',
    imageDescription: 'Three visitors browse books inside a brightly lit independent bookstore featuring natural wood floor-to-ceiling bookshelves, a trestle wooden display table covered with curated titles, and ceiling track spotlights.',
    sampleAnswer: 'Inside a cozy independent bookstore illuminated by overhead track spotlights, three customers examine books displayed on a wooden trestle table. Floor-to-ceiling timber shelves along the left wall hold rows of neatly organized volumes in varied colors. One visitor carrying a green backpack chats near the checkout area on the right.'
  },
  {
    id: 'autumn_park',
    title: 'Autumn Park Dog Walk',
    photoUrl: 'assets/photos/autumn_park.jpg',
    imageDescription: 'From behind, a man in a blue jacket and a woman in a dark coat walk side by side along a sunlit stone park path, holding a long red leash leading their black dog amid glowing golden autumn maple trees.',
    sampleAnswer: 'Bathed in warm late-afternoon sunlight, two people stroll side by side down a winding paved path in an autumn park. Wearing warm jackets, they cast long shadows across the brick walkway while guiding a small black dog ahead on a red leash. Vibrant golden and orange tree leaves glow against the sky.'
  },
  {
    id: 'art_gallery',
    title: 'Art Exhibition Entrance',
    photoUrl: 'assets/photos/art_gallery.jpg',
    imageDescription: 'Museum visitors gather near the entrance of an art exhibition gallery displaying a large red informational wall banner on the right and a framed portrait painting lit inside the sunlit room ahead while security staff stand nearby.',
    sampleAnswer: 'Several visitors gather near the doorway of a museum gallery during a popular art exhibition. Beyond a uniformed security guard and information desk on the right, guests walk toward an inner room displaying a framed painting under soft ceiling lights. A tall burgundy exhibition banner highlights the event title on the wall.'
  },
  {
    id: 'construction_site',
    title: 'Tower Crane Workers',
    photoUrl: 'assets/photos/construction_site.jpg',
    imageDescription: 'Two construction workers dressed in bright orange safety coveralls and white hard hats inspect machinery on the elevated deck of a tall blue tower crane overlooking urban apartment blocks and wooded hills.',
    sampleAnswer: 'High above a residential neighborhood, two construction workers wearing bright orange protective suits and white helmets work atop a massive blue tower crane. One stands near the central winch mechanism while another operates controls inside the glass cabin on the right. City rooftops and distant hills stretch behind the steel structure.'
  },
  {
    id: 'fisherman_shore',
    title: 'Bridge Lift-Net Fisherman',
    photoUrl: 'assets/photos/fisherman_shore.jpg',
    imageDescription: 'Leaning over a concrete bridge railing above calm turquoise river water, a fisherman in a striped shirt pulls ropes connected to a long bamboo pole holding a wide circular fishing net against a distant city skyline.',
    sampleAnswer: 'Standing along a concrete bridge railing, a fisherman leans forward to haul ropes attached to a large circular lift net suspended over green river water. A long bamboo pole extends outward over the surface to support the fine mesh cables. Across the wide river, mid-rise city buildings line the sunny waterfront.'
  },
  {
    id: 'airport_terminal',
    title: 'Airport Departure Hall',
    photoUrl: 'assets/photos/airport_terminal.jpg',
    imageDescription: 'Travelers wait near illuminated yellow Zone A and Zone B departure pillars beneath the sweeping curved white steel ceiling trusses of a spacious modern airport terminal, with passengers seated beside rolling suitcases on polished stone floors.',
    sampleAnswer: 'Inside a vast modern airport terminal, curving white steel roof beams frame glowing yellow gate and zone signs overhead. Several travelers sit on black benches in the right foreground beside green and dark luggage, while others walk across the glossy floor toward check-in counters. Natural light filters cleanly through skylights.'
  },
  {
    id: 'flower_shop',
    title: 'Neighborhood Florist Shop',
    photoUrl: 'assets/photos/flower_shop.jpg',
    imageDescription: 'Outside a cozy white storefront decorated with a colorful floral hand-painted banner reading Grow With Us Florist and bright red awnings, potted ferns, red urn planters, and a wooden bench sit along a sunny curb next to a parked white SUV.',
    sampleAnswer: 'A charming neighborhood flower shop features bright red awnings, hanging green ferns, and a colorful hand-painted signboard above glass doors. Two red planters filled with blooming flowers flank the entrance beside an empty wooden bench on the sidewalk. On the right, a white SUV parks neatly outside a neighboring small museum.'
  }
];

export function getSceneById(sceneId) {
  return SCENES.find((s) => s.id === sceneId) || SCENES[0];
}

export function renderSceneMedia(scene, extraClass = '') {
  const s = scene || SCENES[0];
  const cls = ['det-real-photo', extraClass].filter(Boolean).join(' ');
  return `<img class="${cls}" src="${escapeAttr(s.photoUrl)}" alt="${escapeAttr(s.title)}" loading="eager" decoding="async" onerror="this.dataset.broken='1'" />`;
}
