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
