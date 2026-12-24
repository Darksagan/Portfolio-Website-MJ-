export type Finding = { where: string; what: string; cost: string; fix: string; first: boolean };

export type Industry = {
  slug: string; biz: string; name: string; plural: string; img: string; pos: string; cut: string;
  headline: string; lede: string; description: string;
  stop: { title: string; body: string }[];
  mistakes: { wrong: string; better: string }[];
  audit: Finding[];
  faqs: { q: string; a: string }[];
};

export const industries: Industry[] = [
  {
    slug: "restaurants", biz: "restaurant", name: "Restaurants", plural: "restaurants", img: "/img/head-city.jpg", pos: "50% 35%", cut: "coat",
    headline: "Social media that fills tables.", lede: "People decide where to eat with their phone in their hand. We keep your restaurant in front of them, make the food look the way it tastes, and answer before they pick somewhere else.",
    description: "Social media management and UGC videos for restaurants across the US. Food videos, weekly posts and fast replies that turn hungry scrollers into bookings.",
    stop: [
      { title: "One dish, up close", body: "Pick the plate people talk about and show the ten seconds that matter: the pour, the pull, the crack. One dish beats a tour of the menu." },
      { title: "The thing before opening", body: "Dough at 5am, the fish coming in, the first pan on. It shows care without you having to say you care." },
      { title: "A reason to come tonight", body: "Two tables left, one special, a patio that just opened. Specific beats 'come visit us'." },
    ],
    mistakes: [
      { wrong: "Posting the menu as a photo", better: "Show one item from it, and put the menu link where a thumb can find it." },
      { wrong: "Going quiet when you're busy", better: "Busy is the post. A full room sells better than an empty one, well lit." },
      { wrong: "Leaving 'are you open?' unanswered", better: "Set hours in every app and reply to the rest the same day." },
    ],
    audit: [
      { where: "Instagram", what: "The link in your bio opens last year's menu.", cost: "People who were ready to order give up here.", fix: "Swap the link today. Five minutes.", first: true },
      { where: "Instagram", what: "Nine messages with no reply, two asking to book.", cost: "Those tables went to whoever answered.", fix: "Set up quick replies, then answer daily.", first: true },
      { where: "TikTok", what: "No video since August.", cost: "New people nearby aren't being shown you.", fix: "Three short videos a week, starting with your best dish.", first: false },
      { where: "Facebook", what: "Opening hours don't match your website.", cost: "Someone drove over on a Monday.", fix: "Correct them everywhere at once.", first: true },
      { where: "Website", what: "On a phone, the booking button is four scrolls down.", cost: "Most visitors never see it.", fix: "Move it to the top and keep it there.", first: false },
    ],
    faqs: [
      { q: "What should a restaurant post on social media?", a: "Close-up videos of single dishes, short looks behind the kitchen door, the people who work there, and one clear offer a week, such as a special or open tables. Video of food being made usually does more than a finished plate." },
      { q: "How often should a restaurant post?", a: "Three good posts a week that you can keep up are better than daily posts that stop after a month. Add stories on the days you have tables to fill." },
      { q: "Can you make food videos without visiting?", a: "Yes. Send photos or phone clips of your dishes and your space, and we'll build the videos from there. You never have to be on camera." },
    ],
  },
  {
    slug: "salons", biz: "salon", name: "Salons", plural: "salons", img: "/img/serum-face.jpg", pos: "60% 30%", cut: "glow",
    headline: "Social media that fills the chair.", lede: "Clients pick a stylist by scrolling through their work. We show yours properly, week after week, and turn 'how much for this?' into an appointment.",
    description: "Social media management and UGC videos for hair, nail and beauty salons across the US. Before-and-afters, weekly posts and replies that turn followers into appointments.",
    stop: [
      { title: "The turn", body: "Back of the head, slow spin, done. The before gives it meaning, so show that first and keep it short." },
      { title: "Honest advice", body: "Why you said no to bleach today. What to ask for if you hate your bangs. Advice is what gets saved and sent to a friend." },
      { title: "The gap in the book", body: "Thursday at two just opened up. A real slot at a real time gets booked faster than 'appointments available'." },
    ],
    mistakes: [
      { wrong: "Only posting finished hair", better: "Show where it started. Without the before, it's just a nice photo." },
      { wrong: "Answering price questions with 'DM us'", better: "Give a starting price and say what changes it. People respect a straight answer." },
      { wrong: "Every post from the same angle", better: "Mix the turn, the detail and the client's face when they see it, with their permission." },
    ],
    audit: [
      { where: "Instagram", what: "No way to book from your profile.", cost: "They have to call, so they wait, then forget.", fix: "Add a booking button. It's a setting.", first: true },
      { where: "Instagram", what: "Eleven comments asking the price, no answers.", cost: "Each one was a person ready to come in.", fix: "Reply with a starting price and a link.", first: true },
      { where: "TikTok", what: "Your best transformation is saved as a photo.", cost: "Your strongest work isn't being shown to anyone new.", fix: "Turn it into a ten-second video.", first: false },
      { where: "Google", what: "Your last four reviews have no reply.", cost: "New clients read those before they book.", fix: "Thank each one by name this week.", first: true },
      { where: "Website", what: "Stylists' names and work aren't shown.", cost: "People book a person, not a building.", fix: "Give each stylist a photo and three pieces of work.", first: false },
    ],
    faqs: [
      { q: "What should a salon post on social media?", a: "Before-and-after videos, honest hair or skin advice, your stylists at work and openings in the book. Aim for a mix so your page isn't only finished looks." },
      { q: "Do I need clients' permission to post them?", a: "Yes. Ask every time, in writing if you can, and make it easy to say no. A quick line on the booking form or a text works." },
      { q: "Which platform is best for a salon?", a: "Instagram is usually where people check your work before booking, and short video on Instagram and TikTok is how new people find you. If you only have time for one, start with Instagram." },
    ],
  },
  {
    slug: "home-services", biz: "trades", name: "Home services", plural: "home service companies", img: "/img/head-house.jpg", pos: "50% 50%", cut: "coat-rain",
    headline: "Be the name they already know when it breaks.", lede: "Nobody follows a plumber for fun. They remember the one who showed them which valve to turn. We make you that company, so you're the first call and not the third quote.",
    description: "Social media management and UGC videos for plumbers, HVAC, electricians, roofers and contractors across the US. Helpful videos and fast replies that bring in local jobs.",
    stop: [
      { title: "What we found", body: "The wall comes off, and there it is. Problems are fascinating when they're in someone else's house." },
      { title: "Do this before you call", body: "Give away the five-minute fix. The people it doesn't work for now trust you with the rest." },
      { title: "How you leave a home", body: "Drop cloths, clean floors, truck packed. People hiring for their house are really asking if you'll respect it." },
    ],
    mistakes: [
      { wrong: "A feed full of logos and stock photos", better: "A phone photo of a real job beats a stock photo of a smiling man with a wrench." },
      { wrong: "Saying 'quality work at fair prices'", better: "Show what a fair quote includes, line by line. That's proof." },
      { wrong: "Replying the next day", better: "With an urgent job, the first helpful answer usually wins. Reply in minutes, even if it's just a question." },
    ],
    audit: [
      { where: "Facebook", what: "Messages take a day to get an answer.", cost: "With a leak, they've hired someone by then.", fix: "Set an instant reply that asks for a photo.", first: true },
      { where: "Google", what: "Service area is missing two towns you cover.", cost: "You don't show up when they search.", fix: "Add them to your Business Profile. Ten minutes.", first: true },
      { where: "Instagram", what: "Six of the last nine posts are stock photos.", cost: "It looks like nobody's home.", fix: "Swap in photos from this week's jobs.", first: false },
      { where: "Website", what: "The phone number can't be tapped on a phone.", cost: "People in a hurry won't copy and paste.", fix: "Make it a call button on every page.", first: true },
      { where: "Facebook", what: "License and insurance aren't mentioned anywhere.", cost: "Careful customers move on without asking.", fix: "Pin a post that shows both.", first: false },
    ],
    faqs: [
      { q: "Does social media work for plumbers, HVAC and contractors?", a: "It works best as memory and proof. People rarely hire from one post, but they do check your page before calling and remember a company that helped them. Quick replies and real job photos matter more than follower counts." },
      { q: "What should a contractor post?", a: "Problems you found, before and after, quick fixes people can do themselves, and what a fair quote looks like. Take photos on every job, and ask the homeowner first." },
      { q: "My team is too busy to film. Is that a problem?", a: "No. A few phone photos from a job are enough for us to work with, and nobody has to talk to a camera." },
    ],
  },
  {
    slug: "online-stores", biz: "shop", name: "Online stores", plural: "online stores", img: "/img/luma-mint.jpg", pos: "50% 50%", cut: "luma-callout",
    headline: "Videos that show it, so they buy it.", lede: "Online, nobody can pick it up. UGC does it for them: the size of it, the sound of it, the way it fits in a normal day. We make those videos in batches, so you always have the next ad ready.",
    description: "UGC videos and social media management for online stores and e-commerce brands across the US. Product videos with several openings each, ready for Reels, TikTok and ads.",
    stop: [
      { title: "Use it, don't show it", body: "A bag on a table is a photo. A bag going over a shoulder on a rainy platform is a reason." },
      { title: "The doubt, first", body: "'I didn't think I'd use it this much.' Start with the thing that stops people buying and answer it on screen." },
      { title: "Several openings, one video", body: "Nobody knows which first line will win. Make a few, run them all and keep the one that sells." },
    ],
    mistakes: [
      { wrong: "One expensive video for the whole year", better: "Smaller batches, more openings. Ads tire out, and the replacement should be ready." },
      { wrong: "Sending every ad to the home page", better: "Send it to the product, with the same words at the top that made them tap." },
      { wrong: "Listing features", better: "Show the moment the feature matters. 'Outside pocket' means less than a bottle not leaking on a laptop." },
    ],
    audit: [
      { where: "Ads", what: "The same video has been running for five months.", cost: "The people seeing it have already said no.", fix: "Make three new openings for it this week.", first: true },
      { where: "Website", what: "Shipping cost only appears at checkout.", cost: "It's where a lot of carts get abandoned.", fix: "Say it on the product page.", first: true },
      { where: "Instagram", what: "No post shows the size next to a person.", cost: "People guess, and guessing leads to returns.", fix: "Film it on someone, at three heights.", first: false },
      { where: "TikTok", what: "Comments ask where to buy, with no answer.", cost: "They wanted it and couldn't find it.", fix: "Pin a reply with the link.", first: true },
      { where: "Email", what: "Customers' own photos sit unused in your inbox.", cost: "It's the best proof you have.", fix: "Ask permission and post one a week.", first: false },
    ],
    faqs: [
      { q: "What is UGC for e-commerce?", a: "Short videos in the style customers make themselves: unboxing it, using it, showing how big it is. Stores use them in ads, on social media and on product pages because they answer the questions photos can't." },
      { q: "How many videos do I need to start?", a: "One product and a small batch with a few different openings is enough to learn what works. Make more of the winner before you move to the next product." },
      { q: "Do I have to ship you my product?", a: "Usually not. Clear photos from a few angles are normally enough. If something needs a sample to look right, we'll tell you before you pay for anything." },
    ],
  },
  {
    slug: "real-estate", biz: "realty", name: "Real estate", plural: "realtors", img: "/img/head-dusk.jpg", pos: "60% 50%", cut: "camina",
    headline: "Listings sell once. You sell every time.", lede: "Homes come and go from your feed. The agent is what people remember. We make sure every tour, tip and closing day points back to you, so you're the name that comes up when they're ready.",
    description: "Social media management and UGC videos for realtors and real estate teams across the US. Listing tours, local tips and replies that bring in buyers and sellers.",
    stop: [
      { title: "Start at the best room", body: "Skip the front door. Open on the kitchen, the view or the backyard, then show how you get there." },
      { title: "Say the quiet part", body: "'I told my client not to buy it.' One honest story earns more trust than ten sold signs." },
      { title: "Sell the street", body: "Coffee, school run, Saturday morning. People buy the week they imagine having there." },
    ],
    mistakes: [
      { wrong: "Only posting 'Just listed' and 'Just sold'", better: "Between the two is the story: what you noticed, what you negotiated, what nearly went wrong." },
      { wrong: "A slideshow set to music", better: "Walk it. Movement tells people how rooms connect, and that's what they can't get from photos." },
      { wrong: "Only talking to buyers", better: "Sellers are watching how you treat other people's homes. Show them your marketing as well as the house." },
    ],
    audit: [
      { where: "Instagram", what: "Your last ten posts are all listings.", cost: "Followers know your homes, not you.", fix: "Make every third post advice or a story.", first: true },
      { where: "Facebook", what: "Two people asked about a home. No reply for a week.", cost: "They've toured with someone else.", fix: "Answer today, then set an instant reply.", first: true },
      { where: "Website", what: "No page for people who want to sell.", cost: "Sellers can't raise their hand.", fix: "Add a home value form.", first: false },
      { where: "Instagram", what: "Your city isn't in your name or bio.", cost: "Local searches skip you.", fix: "Add it to the name field. One minute.", first: true },
      { where: "TikTok", what: "Tours start at the front door.", cost: "Most viewers leave before the good part.", fix: "Open on the best room.", first: false },
    ],
    faqs: [
      { q: "What should realtors post on social media?", a: "Short listing tours that open on the best room, local tips, honest buying and selling advice, and client stories shared with permission. Keep listings to about a third of your posts." },
      { q: "Do I have to be on camera?", a: "No. Tours, neighborhood clips, captions and voiceover all work without your face, and we can build videos from your listing photos." },
      { q: "Are there rules about real estate posts?", a: "Yes. Fair housing law covers advertising, including social media, and most states and brokerages require your license or brokerage name. We write with that in mind, but you or your broker should approve every listing post." },
    ],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
