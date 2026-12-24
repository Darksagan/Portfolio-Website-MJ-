export type Cue = { t: number; text: string };
export type Cut = { id: string; brand: string; hook: string; seconds: number; cues: Cue[]; alt: string; ad?: string };
export type Beat = { t: number; name: string; note: string };
export type Ad = {
  slug: string; brand: string; sector: string; title: string; summary: string; seconds: number; poster: string; cuts: string[]; film: string; reel: string;
  problem: string; angle: string; made: string[]; beats: Beat[]; change: string; test: string[]; concept?: { href: string; label: string };
};

const shared: Cue[] = [
  { t: 2.2, text: "Strap up. Both hands free." },
  { t: 3.8, text: "Water stays outside the laptop part." },
  { t: 5.1, text: "The LUMA bag. Yours by Friday." },
];

export const hooks = [
  { id: "problem", name: "Name the pain", line: "Your tote is wrecking your shoulder.", why: "Works on people who feel the problem but haven't gone looking for a fix." },
  { id: "callout", name: "Call them out", line: "If you commute with a laptop, watch this.", why: "Fewer people stay. The ones who do are the ones who buy." },
  { id: "result", name: "Show the result", line: "One bag. Laptop, bottle, gym clothes. Done.", why: "Best for warm audiences who already know what they want." },
  { id: "curiosity", name: "Open a loop", line: "There's a reason this pocket is on the outside.", why: "Buys attention cheaply, so the next line has to pay it off fast." },
].map((h) => ({ ...h, video: `luma-${h.id}`, cues: [{ t: 0, text: h.line }, ...shared] }));

export const cuts: Cut[] = [
  { id: "coat-rain", brand: "Harrow", hook: "Before and after, same bus stop", seconds: 5, ad: "long-coat", alt: "A soaked man at a bus stop, then the same man dry in a black wool coat", cues: [{ t: 0, text: "Your coat gave up before you did." }, { t: 3, text: "This one won't." }] },
  { id: "coat-water", brand: "Harrow", hook: "Pour first, explain later", seconds: 5, ad: "long-coat", alt: "A glass of water poured over a black wool coat, beading and rolling off", cues: [{ t: 0, text: "Go on then." }, { t: 2.9, text: "Still wool. Still dry." }] },
  { id: "dish", brand: "Restaurant sample", hook: "One dish, up close", seconds: 4, alt: "Two hands pull apart a grilled cheese sandwich and the melted cheese stretches", cues: [{ t: 0, text: "Order this if you only come once." }, { t: 2.1, text: "Wait for it." }] },
  { id: "leak", brand: "Plumber sample", hook: "What we found", seconds: 4, alt: "A flashlight sweeps an opened wall and stops on a dripping copper pipe", cues: [{ t: 0, text: "They heard a drip at 2am." }, { t: 1.9, text: "This is what we found." }] },
  { id: "salon", brand: "Salon sample", hook: "End on her face", seconds: 5, alt: "Glossy copper hair up close, then the client smiling at it in the mirror", cues: [{ t: 0, text: "She asked for 'just a trim'." }, { t: 2.9, text: "Look at that smile." }] },
  { id: "luma-callout", brand: "LUMA", hook: "Call out the commuter", seconds: 7, ad: "luma-bag", alt: "A tan LUMA bag carried by a man in a blazer, then on the street, in a store and in a studio", cues: hooks[1].cues },
  { id: "travel", brand: "Travel, You Deserve It", hook: "Follow her out", seconds: 5, ad: "travel", alt: "A traveler walks down a timber pier and the camera climbs until she is tiny above a reef", cues: [{ t: 0, text: "Your vacation days reset in January." }, { t: 2.4, text: "Just saying." }] },
  { id: "coat", brand: "Harrow", hook: "Five places, one coat", seconds: 9, ad: "long-coat", alt: "A man in a long black coat walks from desert to city to cliff to a sunset pool", cues: [{ t: 0, text: "Rain. Wind. Dinner at eight." }, { t: 4.2, text: "One coat." }] },
  { id: "nobeta", brand: "No Beta", hook: "Let the shirt talk", seconds: 4, alt: "A man in a white No Beta sweatshirt, cutting between full pose and fabric close-ups", cues: [{ t: 0, text: "Says it so you don't have to." }, { t: 2, text: "Heavyweight. Oversized." }] },
  { id: "camina", brand: "Camina Rivera Realty", hook: "Tour in eight seconds", seconds: 8, ad: "camina-rivera", alt: "Aerial of a pool, a modern house at dusk, a realtor talking to camera and a sold sign", cues: [{ t: 0, text: "Wait until you see the backyard." }, { t: 2.6, text: "Listed this morning." }, { t: 4.8, text: "Four beds, water on two sides." }, { t: 6.5, text: "Told you to call." }] },
  { id: "glow", brand: "Luxe Glow", hook: "A face before a bottle", seconds: 5, ad: "luxe-glow", alt: "A drop of serum slides down a woman's cheek and leads to a glass serum bottle", cues: [{ t: 0, text: "People keep asking what I changed." }, { t: 3.5, text: "One serum. Two drops." }] },
  { id: "course", brand: "AI course", hook: "Teacher to camera", seconds: 6, ad: "ai-course", alt: "An instructor speaks to camera in a classroom, cut with circuit-board graphics", cues: [{ t: 0, text: "You don't need to code for this." }, { t: 2.3, text: "Four weeks. Real work tasks." }, { t: 4.5, text: "First lesson's free." }] },
  { id: "hoodie", brand: "Hoodie launch", hook: "Front, back, done", seconds: 5, alt: "A woman in sunglasses and a black hoodie turns on a leather sofa", cues: [{ t: 0, text: "Heavy enough to hold its shape." }, { t: 2.8, text: "Restocked. Not for long." }] },
  { id: "cloudtee", brand: "Cloud Tee", hook: "Fit check", seconds: 4, alt: "A woman in a white graphic T-shirt in a sneaker store, front and back", cues: [{ t: 0, text: "The fit question, answered." }, { t: 2, text: "Boxy. Not cropped." }] },
  { id: "urban", brand: "Urban Style", hook: "Stare first, sell second", seconds: 7, ad: "urban-style", alt: "Fast cuts of streetwear models in pink coats, pastel hoodies and track jackets on neon city streets", cues: [{ t: 0, text: "You were about to wear black again." }, { t: 2.4, text: "Don't." }, { t: 5.4, text: "The pink drop is live." }] },
];

export const ads: Ad[] = [
  {
    slug: "long-coat", brand: "Harrow", sector: "Outerwear", title: "One coat. No cuts.", summary: "A 25-second film that walks one man from desert to sunset without a single cut, plus the vertical ads that came from it.", seconds: 25, poster: "/img/head-road.jpg", cuts: ["coat-rain", "coat-water", "coat"], film: "coat-full", reel: "coat",
    problem: "Coat ads show weather or they show style. The buyer wants one coat that survives the first and passes for the second, and doesn't believe it exists.",
    angle: "Change everything except the coat. Desert, city, cliff, house, pool: if it looks right in all of them, the point is made and nobody had to say 'versatile'.",
    made: ["25-second unbroken film", "Three vertical ads", "The film you scrolled through on our home page"],
    beats: [
      { t: 0, name: "Walk away", note: "We follow a stranger. Curiosity does the work of a headline." },
      { t: 5, name: "Turn", note: "Desert becomes city around him, and he finally looks at you. That's the hook, held for the full stare." },
      { t: 10, name: "Daylight", note: "Same coat, opposite weather. The first proof, and nobody says a word." },
      { t: 15, name: "Way in", note: "The camera leaves him and goes indoors. The coat is waiting on the chair." },
      { t: 20, name: "Stillness", note: "The pace drops, so the last frame has room for a name and a price." },
    ],
    change: "The stare arrives at second nine. On a website that's a reward. In a feed it's too late, so the vertical ads open on his face or on the water.",
    test: ["Rain hook against water-test hook", "Price on the last frame against no price", "The stare as frame one"],
  },
  {
    slug: "travel", brand: "Travel, You Deserve It", sector: "Travel", title: "Five seconds from here", summary: "From walking right behind a traveler to seeing how far away she's got.", seconds: 5, poster: "/img/atoll-walk.jpg", cuts: ["travel"], film: "travel-full", reel: "travel",
    problem: "Travel ads list places. People don't book lists, they book the picture of themselves standing there.",
    angle: "We never see her face, so the viewer can climb in. Start close enough to hear the boards, then pull up until the whole escape fits in one frame.",
    made: ["5-second widescreen spot", "Vertical cut", "Six-slide destination carousel"],
    beats: [
      { t: 0, name: "Follow", note: "At walking height, right behind her. You're already on the trip." },
      { t: 2.1, name: "Jump", note: "One hard cut to her shoulder, then the camera leaves the ground. That's the pattern break." },
      { t: 3, name: "Scale", note: "She gets small, the water gets big. The feeling is the product." },
      { t: 3.9, name: "Hold", note: "Boat, reef, island, quiet. Room for a price or a place name." },
    ],
    change: "Five seconds is enough to want it and not enough to know where it is. We'd put the place name on screen at second four, because people save what they can search for.",
    test: ["Vacation-days hook against escape hook", "Place name against no place name", "Price per night on the winner"],
  },
  {
    slug: "luxe-glow", brand: "Luxe Glow", sector: "Skincare", title: "Skin first, bottle second", summary: "A five-second skincare spot that travels from a woman's cheek to the bottle through a single drop.", seconds: 5, poster: "/img/serum-face.jpg", cuts: ["glow"], film: "glow-full", reel: "glow",
    problem: "Skincare feeds are wall-to-wall droppers. Texture shots are lovely, but no one stops for a stranger's serum.",
    angle: "Open on skin that still looks like skin: pores, freckles, all of it. Then let one drop carry the viewer to the product, so the bottle feels like the answer and not the interruption.",
    made: ["5-second widescreen spot", "Vertical cut", "Launch page"],
    beats: [
      { t: 0, name: "Face", note: "Real texture in frame one. Retouched skin would sell the retoucher." },
      { t: 1.4, name: "The drop", note: "The only thing moving. Eyes go where you want them." },
      { t: 2.9, name: "Through it", note: "The drop becomes the way to the product, so there's no cut to skip on." },
      { t: 4.1, name: "Bottle", note: "Last, lit the same way as the skin, with nothing beside it." },
    ],
    change: "It's a beautiful answer to a question nobody's asked yet. For cold audiences we'd open on a line of text first, something a friend would say.",
    test: ["Face first against drop first", "Creator voiceover against captions only", "Routine angle against ingredient angle"],
    concept: { href: "/concepts/luxe-glow", label: "Open the Luxe Glow page" },
  },
  {
    slug: "luma-bag", brand: "LUMA", sector: "Accessories", title: "One bag, four reasons to stop", summary: "A 16-second product film, recut into four vertical ads that differ only in how they open.", seconds: 16, poster: "/img/luma-side.jpg", cuts: ["luma-problem", "luma-callout", "luma-result", "luma-curiosity"], film: "luma-full", reel: "luma",
    problem: "Every bag ad shows a bag. A beige one on a dark background gets scrolled past by the same people who complain about their tote every morning.",
    angle: "Sell the commute, not the leather. Show the bag on a body, in a street, doing a job, and let the studio shots prove the finish afterwards.",
    made: ["16-second widescreen film", "Four 7-second vertical ads", "Five-slide feed carousel", "Matching product page"],
    beats: [
      { t: 0, name: "Tease", note: "A slit of light on the zipper. You know it's a product before you know which one." },
      { t: 4.2, name: "On a person", note: "Straight to someone wearing it. Scale and use, answered in one shot." },
      { t: 6.3, name: "Pattern break", note: "The frame splits into phone screens. New shape, attention resets." },
      { t: 10.4, name: "Second setting", note: "A shop rail, a new wearer. It isn't only a work bag." },
      { t: 14, name: "Ask", note: "Clean background, one instruction: order now." },
    ],
    change: "The widescreen film spends four seconds on its title. That's fine on a product page and fatal in a feed, so every vertical cut starts on the bag being carried.",
    test: ["Pain hook against callout hook, same body", "Bottle pocket demo as the opening shot", "Price on screen at second five"],
    concept: { href: "/concepts/luma", label: "Open the LUMA product page" },
  },
  {
    slug: "camina-rivera", brand: "Camina Rivera Realty", sector: "Real estate", title: "The agent is the brand", summary: "A 35-second realtor film with an eight-second listing cut for Reels and TikTok.", seconds: 35, poster: "/img/cam-pool.jpg", cuts: ["camina"], film: "camina-full", reel: "camina",
    problem: "Listings expire. If every post is a house, the audience forgets who was selling it the week it's gone.",
    angle: "Houses earn the stop, the agent earns the follow. Cut between the two so her face is attached to every good room.",
    made: ["35-second widescreen film", "8-second vertical listing ad", "Four-slide listing carousel", "Agent website with valuation form"],
    beats: [
      { t: 0, name: "Place", note: "Coastline and a name. Local, in one shot." },
      { t: 2.4, name: "Phone to pool", note: "The house opens out of a phone screen, where buyers will really see it." },
      { t: 8, name: "Just listed", note: "The post inside the film. It shows sellers how their home will be marketed." },
      { t: 10.3, name: "Agent to camera", note: "Eye contact and plain talk. This is the shot that gets saved." },
      { t: 17.5, name: "Rooms", note: "Height, light, view. Three rooms are enough to want a fourth." },
      { t: 32.5, name: "Sold", note: "Proof for the next seller, not the last buyer." },
    ],
    change: "The to-camera section runs seven seconds without a cutaway. We'd lay rooms over her voice and split it into three separate posts.",
    test: ["Backyard reveal against street arrival", "Seller-facing cut that opens on the sold sign", "Price on screen against 'message for price'"],
    concept: { href: "/concepts/camina", label: "Open the Camina Rivera site" },
  },
  {
    slug: "urban-style", brand: "Urban Style", sector: "Fashion", title: "Loud on purpose", summary: "A 32-second streetwear film built on fast cuts, color and one very pink coat.", seconds: 32, poster: "/img/ur-street.jpg", cuts: ["urban"], film: "urban-full", reel: "urban",
    problem: "Streetwear buyers skip anything that looks like a catalog. They're buying who wears it as much as what it is.",
    angle: "Cast it like a music video. New face, new color, new street every beat, with the pink coat returning as the thing you remember.",
    made: ["32-second widescreen film", "7-second vertical ad"],
    beats: [
      { t: 0, name: "Title slam", note: "Type first, at full size, on a red street." },
      { t: 6.9, name: "Stare", note: "Dead-on eye contact. The hardest thing in the film to scroll past." },
      { t: 12, name: "Rapid run", note: "Six looks in six seconds. You catch the range without seeing a rail." },
      { t: 18.9, name: "Slow down", note: "One character held longer, so the speed around her means something." },
      { t: 24.8, name: "Hero walk", note: "The coat comes back, now walking at you." },
      { t: 30.5, name: "Glass break", note: "A hard full stop that also hides the loop point." },
    ],
    change: "The stare arrives at second seven. In the vertical cut it's frame one, and the title is gone.",
    test: ["Stare hook against walk hook", "Single-look cut for retargeting", "Creator try-on using the same music"],
  },
  {
    slug: "ai-course", brand: "AI course", sector: "Education", title: "Teach something in the ad", summary: "A 64-second course launch film led by an instructor, with a vertical cut built around one objection.", seconds: 64, poster: "/img/co-host.jpg", cuts: ["course"], film: "course-full", reel: "course",
    problem: "Anyone can promise to teach AI. The buyer's real question is quieter: am I going to feel stupid?",
    angle: "Put a calm teacher on screen and answer the fear first. No code, four weeks, real tasks. Then show the syllabus as fast type.",
    made: ["64-second widescreen film", "6-second vertical ad"],
    beats: [
      { t: 0, name: "Urgency", note: "The time is now, on black. Simple, a little familiar." },
      { t: 9.9, name: "Teacher", note: "A person, a classroom, a name on screen. Trust starts here." },
      { t: 17, name: "Objections", note: "No coding, real use cases. The doubts, answered in type." },
      { t: 31.5, name: "Syllabus run", note: "Modules thrown at the camera, ending on 'in 4 weeks'." },
      { t: 49, name: "Career", note: "What the skill is for: work." },
      { t: 63, name: "Ask", note: "Sign up now, nothing else on screen." },
    ],
    change: "'No coding' is the strongest line in the film and it's buried at second 21. The vertical cut opens with it.",
    test: ["Objection hook against free-lesson hook", "Thirty-second lesson as the whole ad", "Separate cuts for marketers and shop owners"],
  },
];

export const adBySlug = (slug: string) => ads.find((a) => a.slug === slug);

export type Slide = { img: string; head: string; sub?: string; pos?: string; tone?: "photo" | "coat" | "ox" | "white" };
export const carousels: { id: string; brand: string; job: string; why: string; slides: Slide[] }[] = [
  {
    id: "luma", brand: "LUMA", job: "Built to be swiped", why: "Slide one names a pain. Each slide after it removes one reason not to buy.",
    slides: [
      { img: "/img/luma-rack.jpg", head: "Your tote has one strap and a grudge.", pos: "45% 50%" },
      { img: "/img/luma-side.jpg", head: "This one spreads the weight.", sub: "Wide crossbody strap, both hands free.", pos: "40% 50%" },
      { img: "/img/luma-studio.jpg", head: "Bottle outside. Laptop inside.", sub: "They should never have met.", pos: "60% 50%" },
      { img: "/img/luma-suit.jpg", head: "Smart enough for the 9am.", pos: "50% 50%" },
      { img: "", head: "Tap to see all three colors.", sub: "Free returns for 30 days.", tone: "coat" },
    ],
  },
  {
    id: "travel", brand: "Travel, You Deserve It", job: "Built to be saved", why: "Places people save get seen again when they plan. Saves are the metric here, not likes.",
    slides: [
      { img: "/img/tr-santorini.jpg", head: "5 views worth a vacation day", pos: "72% 50%" },
      { img: "/img/tr-amalfi.jpg", head: "Amalfi, before 9am", sub: "The boats are out. The crowds aren't.", pos: "78% 50%" },
      { img: "/img/tr-wadi.jpg", head: "Wadi Rum at golden hour", sub: "Bring layers. Deserts get cold fast.", pos: "50% 50%" },
      { img: "/img/tr-coast.jpg", head: "Highway 1, roof down", sub: "Drive north to south for the ocean side.", pos: "62% 50%" },
      { img: "/img/tr-kayak.jpg", head: "Bora Bora by kayak", sub: "Go early, while the lagoon is flat.", pos: "28% 50%" },
      { img: "", head: "Save this for January.", sub: "Then send it to whoever's coming.", tone: "ox" },
    ],
  },
  {
    id: "camina", brand: "Camina Rivera Realty", job: "Built to be shared", why: "One home, four slides, one question at the end that's easy to forward to a partner.",
    slides: [
      { img: "/img/cam-dusk.jpg", head: "Just listed. Come see the backyard.", pos: "62% 50%" },
      { img: "/img/cam-pool.jpg", head: "Yes, the pool stays.", pos: "50% 50%" },
      { img: "/img/cam-living.jpg", head: "Double-height, water view.", sub: "The light does most of the selling.", pos: "45% 50%" },
      { img: "/img/cam-agent.jpg", head: "Showings start Saturday.", sub: "Who are you bringing?", pos: "62% 50%" },
    ],
  },
];

export const posts = [
  { src: "/social/titan.jpg", alt: "Titan Construction story ad in black and orange with a trust badge and phone number", label: "Contractor story ad" },
  { src: "/social/poke-build.jpg", alt: "Build your own poke bowl post with a phone photographing a bowl", label: "Restaurant post" },
  { src: "/social/coffee-morning.jpg", alt: "Good morning coffee story with latte art being poured", label: "Café daily story" },
  { src: "/social/cafe-open.jpg", alt: "Café opening hours story with a customer at the counter", label: "Café hours story" },
];

export const sites = [
  { slug: "luma", name: "LUMA", kind: "Product page", img: "/img/site-luma.jpg", mobile: "/img/site-luma-m.jpg", why: "Repeats the winning hook as its headline, so the click lands where the ad left off. The buy button never leaves the screen." },
  { slug: "luxe-glow", name: "Luxe Glow", kind: "Launch page", img: "/img/site-luxe-glow.jpg", mobile: "/img/site-luxe-glow-m.jpg", why: "One product, one routine, one decision. The questions people hesitate over come before the price, not after it." },
  { slug: "camina", name: "Camina Rivera Realty", kind: "Agent website", img: "/img/site-camina.jpg", mobile: "/img/site-camina-m.jpg", why: "Two visitors, two doors. Buyers get listings, sellers get a valuation form, and nobody has to hunt." },
];

/** Openings the visitor can swap over the city shot. */
export const filmHooks = [
  { name: "Name the pain", line: "Your coat gave up before you did.", why: "For people who feel the problem but haven't gone looking for a fix." },
  { name: "Call them out", line: "If you walk to work, watch this.", why: "Fewer people stay. The ones who do are the ones who buy." },
  { name: "Show the result", line: "Rain. Wind. Dinner at eight. One coat.", why: "Best for people who already know what they want." },
  { name: "Open a loop", line: "There's a reason this collar stands up.", why: "Cheap attention, so the next line has to pay it off fast." },
];
