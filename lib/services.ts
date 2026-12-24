export const services = [
  {
    id: "ugc", name: "UGC videos", line: "Videos that look like a customer made them.",
    body: "UGC is the kind of video people make for their friends: someone holding a product, showing how it works, reacting to it. People scroll past adverts and stop for that. Send us photos of what you sell and we do the rest: the idea, the script, the video and the captions. You never have to go on camera.",
    gets: ["Ideas taken from your reviews and the questions customers ask", "Scripts that sound like talking, not reading", "Several openings for each video, so you can see which one works", "Captions and every size you need, ready to post or run as ads"],
    fit: "You need videos for your feed or ads, and nobody on your team wants to be in them.",
  },
  {
    id: "social", name: "Social media management", line: "Your accounts, run properly, every week.",
    body: "We plan the month, make the posts, publish them and answer the people who reply. You approve the plan and carry on running your business. At the end of each month you get one page that says what worked and what we're changing.",
    gets: ["A monthly plan you approve before anything goes out", "Videos, carousels, photos and stories, made and posted", "Comments and messages answered in your voice", "One page a month on what worked and why"],
    fit: "You post when you remember to, or messages go unanswered while you're busy with customers.",
  },
];

export const addOn = {
  id: "web", name: "Need a page for it to land on?", body: "If people click and then leave, the video isn't the problem. We can build a landing page or a full site to match, as an add-on to either service.",
};

export const packages = [
  { name: "UGC videos", cost: "Fixed price per batch", what: "A batch of short videos for your feed or ads, each with more than one opening.", points: ["Idea, script and edit", "Captions and every size you need", "Yours to post and run as ads"], cta: "Ask about UGC", href: "/contact?for=ugc" },
  { name: "Social media management", cost: "Monthly", what: "We plan, make, post and reply. You approve the plan and get your evenings back.", points: ["Monthly plan and all the posts", "Comments and messages answered", "One-page report each month"], cta: "Ask about management", href: "/contact?for=social" },
  { name: "Both together", cost: "Monthly", what: "UGC made every month and fed straight into your accounts. The best posts become your ads.", points: ["Everything in both", "What works one month shapes the next", "One person to talk to"], cta: "Ask about both", href: "/contact?for=both" },
];

export const faqs = [
  { q: "What's in the free audit?", a: "We look at your social accounts and your website the way a customer would, then send you what's wrong, what it's costing you and what to fix first. There's no charge and no obligation, and you can fix it all without us." },
  { q: "What is UGC, exactly?", a: "User-generated content: videos and photos in the style customers make themselves, because that's what people stop for. We plan and make them for you, so they feel natural and still do a job." },
  { q: "Do I have to be on camera?", a: "No, and neither does your team. Send photos of your product or place and tell us who you're trying to reach. That's all we need to start." },
  { q: "Do you post and reply for me?", a: "Yes, with social media management. You approve the plan for the month, then we post it and answer comments and messages in your voice. Anything we're not sure about comes to you first." },
  { q: "How do you charge?", a: "UGC is a fixed price per batch. Social media management is monthly. You get the price in writing after your audit, before anything starts." },
  { q: "Are the videos on this site for real clients?", a: "No. They're samples for invented brands, and many of the people in them are AI-generated. They show how we'd approach your kind of business, so we don't attach results to them." },
  { q: "Do you build websites too?", a: "Yes, as an add-on. If the audit shows your site is losing people, we'll tell you what to change and can fix it for you." },
];
