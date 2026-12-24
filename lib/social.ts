export type Goal = "reach" | "trust" | "sale";
export type Post = { format: "Video" | "Carousel" | "Story" | "Photo"; goal: Goal; hook: string };

export const goals: Record<Goal, { name: string; why: string }> = {
  reach: { name: "Get seen", why: "Made for people who've never heard of you. Short, quick to get, easy to share." },
  trust: { name: "Get trusted", why: "Made for people who are watching but not sure yet. Shows the work, the people and the care." },
  sale: { name: "Get booked", why: "Made for people who are nearly there. One offer, one thing to do next." },
};

const v = (goal: Goal, hook: string): Post => ({ format: "Video", goal, hook });
const c = (goal: Goal, hook: string): Post => ({ format: "Carousel", goal, hook });
const s = (goal: Goal, hook: string): Post => ({ format: "Story", goal, hook });
const p = (goal: Goal, hook: string): Post => ({ format: "Photo", goal, hook });

/** Sample month: four weeks, three posts a week. Ideas only, not client work. */
export const businesses: { id: string; name: string; plan: Post[]; replies: { from: string; ask: string; reply: string }[] }[] = [
  {
    id: "restaurant", name: "Restaurant",
    plan: [
      v("reach", "The dish people cross town for"), c("trust", "What's in the kitchen before you wake up"), s("sale", "Two tables left for Friday"),
      v("reach", "Order this if you only come once"), v("trust", "Our chef does this 80 times a night"), p("sale", "Lunch, done in 40 minutes"),
      v("reach", "Wait for the cheese pull"), c("trust", "Five regulars, five usual orders"), s("sale", "Pick tonight's special: A or B"),
      v("reach", "You've been eating this wrong"), v("trust", "Meet the person who makes your bread"), c("sale", "Book Sunday before it goes"),
    ],
    replies: [{ from: "Comment", ask: "Do you do gluten free?", reply: "We do! Half the menu, and the kitchen keeps it separate. Want us to send it over?" }, { from: "Message", ask: "table for 6 friday??", reply: "Friday at 7:30 is open for six. Shall I hold it under your name?" }],
  },
  {
    id: "salon", name: "Salon",
    plan: [
      v("reach", "She asked for 'just a trim'"), c("trust", "What to say so you get the cut you want"), s("sale", "Thursday, 2pm just opened up"),
      v("reach", "Box dye, corrected. Watch the back"), v("trust", "Why we said no to bleach today"), p("sale", "First visit? Start with this"),
      v("reach", "The bangs test, in ten seconds"), c("trust", "Three things ruining your color"), s("sale", "Ask us anything about your hair"),
      v("reach", "Six weeks later. Still good"), v("trust", "A day on the chair with Dee"), c("sale", "Book your holiday hair now"),
    ],
    replies: [{ from: "Comment", ask: "How much for this color?", reply: "It depends on your starting point, so we do a free ten-minute look first. Want a time this week?" }, { from: "Message", ask: "can u fix a bad balayage", reply: "Almost always, yes. Send us a photo in daylight and we'll tell you honestly." }],
  },
  {
    id: "trades", name: "Home services",
    plan: [
      v("reach", "Turn this valve before you call anyone"), c("trust", "What a fair quote looks like"), s("sale", "Two slots left this week"),
      v("reach", "We opened the wall and found this"), v("trust", "Shoes off, drop cloths down. Every time"), p("sale", "AC tune-up, one visit, one price"),
      v("reach", "The noise your pipes shouldn't make"), c("trust", "Before, during and after"), s("sale", "Send a photo, get a rough price"),
      v("reach", "Don't pour this down your sink"), v("trust", "Meet Sam, 14 years on the job"), c("sale", "Book before the cold snap"),
    ],
    replies: [{ from: "Comment", ask: "Do you cover the north side?", reply: "We do, no extra trip fee. What's going on, and is there any water where it shouldn't be?" }, { from: "Message", ask: "how much roughly?", reply: "Send me a photo and I'll give you a range now, then a fixed price once we've seen it." }],
  },
  {
    id: "shop", name: "Online shop",
    plan: [
      v("reach", "I didn't think I'd use it this much"), c("trust", "What fits inside, item by item"), s("sale", "Back in stock at 6pm"),
      v("reach", "Stop buying the cheap one"), v("trust", "Packing order 212"), p("sale", "The one gift that isn't socks"),
      v("reach", "Three ways to wear it, one minute"), c("trust", "Sizing, explained by three heights"), s("sale", "Which color should we make next?"),
      v("reach", "We tried to break it"), v("trust", "Why we changed the zipper"), c("sale", "Order by Thursday, there by Monday"),
    ],
    replies: [{ from: "Comment", ask: "Does it run small?", reply: "A little. If you're between sizes, go up. What do you usually wear?" }, { from: "Message", ask: "wheres my order", reply: "Sorry for the wait! What's your order number? I'll chase it now and message you today." }],
  },
  {
    id: "realty", name: "Real estate",
    plan: [
      v("reach", "Wait until you see the backyard"), c("trust", "Five questions to ask at a showing"), s("sale", "Open house, Saturday at 11"),
      v("reach", "What this money gets you here"), v("trust", "I told my client not to buy it"), p("sale", "What's your home worth now?"),
      v("reach", "One minute walk around the block"), c("trust", "The costs nobody mentions"), s("sale", "Coming soon. Want first look?"),
      v("reach", "Guess the price before the end"), v("trust", "Closing day with a first-time buyer"), c("sale", "Selling this spring? Start here"),
    ],
    replies: [{ from: "Comment", ask: "Is this still available?", reply: "It is, with showings this Saturday. Would morning or afternoon suit you?" }, { from: "Message", ask: "thinking of selling next yr", reply: "Good time to plan. I can send you three things worth fixing first, and one to leave alone." }],
  },
];
