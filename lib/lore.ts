export type Block = { h?: string; p?: string; list?: string[]; links?: [string, string][] };
export type Article = { slug: string; title: string; summary: string; minutes: number; img: string; date: string; body: Block[] };

export const articles: Article[] = [
  {
    slug: "how-much-does-social-media-management-cost", title: "How much does social media management cost?", minutes: 4, img: "/img/head-skyline.jpg", date: "2026-12-23",
    summary: "Real US price ranges for 2026, what moves them up or down, and how to tell if a quote is fair.",
    body: [
      { p: "For most small and mid-sized businesses, published 2026 estimates put social media management between about $500 and $5,000 a month. That's a wide range, because 'management' can mean three posts a week or an entire marketing team." },
      { h: "What agencies really charge" }, { p: "The most useful figures we found come from HeyOrca's October 2026 survey of almost 100 agencies, reported by ContentStudio:" },
      { list: ["Under $1,000 a month: 31% of agencies", "$1,000 to $2,499: 49%", "$2,500 to $4,999: 9%", "$5,000 or more: 3%"] },
      { p: "So if you're a local business, a quote somewhere between $1,000 and $2,500 a month is normal for an agency. Freelancers usually start lower." },
      { h: "What moves the price" },
      { list: ["How many platforms you want covered", "How much video is made, since video takes the most work", "Whether someone answers comments and messages, or only posts", "Whether paid ads are included. The ad budget itself is nearly always extra"] },
      { h: "What UGC videos cost" }, { p: "UGC is usually priced per video. Billo's 2026 guide puts newer creators at $75 to $150 a video and the standard rate at $200 to $400. Expect to pay more if you want to run the video as an ad for a long time." },
      { h: "How to judge a quote" }, { p: "Don't compare prices until you've compared what's in them. Ask how many posts, how many videos, who replies to customers and what happens if you want to stop. A cheap plan that ignores your messages can cost you more than an expensive one that doesn't." },
      { p: "And be careful with anyone who promises a number of followers. They can't control that, and followers don't pay your rent." },
      { h: "Sources" }, { p: "Most published prices come from companies that sell these services, so treat them as a guide and not a rule." },
      { links: [["ContentStudio: social media management cost", "https://contentstudio.io/blog/social-media-management-cost"], ["Sprout Social: social media management cost", "https://sproutsocial.com/insights/social-media-management-cost/"], ["Billo: UGC rates", "https://billo.app/blog/ugc-rates/"]] },
    ],
  },
  {
    slug: "what-is-ugc", title: "What is UGC, and does your business need it?", minutes: 3, img: "/img/serum-face.jpg", date: "2026-12-23",
    summary: "User-generated content in plain English: what counts, why it works, and when to spend your money on something else.",
    body: [
      { p: "UGC stands for user-generated content. It started out meaning exactly that: photos and videos your customers made and shared without being asked. Today, businesses also use the term for videos made on purpose in that same everyday style." },
      { p: "Someone holding the product. Someone showing how it works in a real kitchen. No studio, no slogan." },
      { h: "Why it works" }, { p: "People open their phones to see other people. A video that looks like a post gets a moment's attention that a polished commercial often doesn't. It also answers the practical questions: how big is it, how does it move, would someone like me use it?" },
      { h: "The two kinds" }, { list: ["Customer content: a real customer's own photo or video. Always ask before you use it.", "Made-to-order UGC: planned, scripted and made for you, in a natural style. This is what most agencies mean, including us."] },
      { p: "The line that matters is honesty. Made-to-order UGC can show and explain a product. It can't pretend to be a real customer's review." },
      { h: "When you need it" }, { list: ["You sell something people want to see in use", "You run ads and the same one has been going for months", "Your page is all graphics and no people", "Customers keep asking the same three questions"] },
      { h: "When you don't" }, { p: "If your messages go unanswered or your link is broken, fix that first. A great video sends people to your door. It doesn't help if nobody opens it." },
      { p: "Not sure which one you are? That's what our free audit is for." },
    ],
  },
  {
    slug: "four-hooks-one-ad", title: "Write four hooks before you film one ad", minutes: 4, img: "/img/head-road.jpg", date: "2026-12-23",
    summary: "The cheapest test in marketing is a new first sentence. Here are the four we always write.",
    body: [
      { p: "Most ads are made backwards. Someone writes a full script, films it, edits it, argues about the music, and launches one version. If nobody watches past the opening, all of that work was invisible." },
      { p: "We plan the body once and the opening four times. The body is the expensive part and it rarely needs to change. The opening is a sentence and a shot, and it decides whether the rest gets seen." },
      { h: "Name the pain" }, { p: "'Your tote is wrecking your shoulder.' Say the annoying thing out loud, in the words a customer would use to a friend. Go to your one-star reviews of competitors for these. People are very specific when they're cross." },
      { h: "Call them out" }, { p: "'If you commute with a laptop, watch this.' You'll lose most viewers on purpose. The platform learns faster when the people who stay look like the people who buy." },
      { h: "Show the result" }, { p: "'One bag. Laptop, bottle, gym clothes. Done.' Start at the end. This suits people who already know the category and only need to see that yours works." },
      { h: "Open a loop" }, { p: "'There's a reason this pocket is on the outside.' Curiosity is the easiest hook to write and the easiest to abuse. If the answer isn't worth the wait, you've taught people not to trust your next one." },
      { h: "Then hold everything else still" }, { p: "Same body, same offer, same page, same audience. If you change two things at once and the numbers move, you've learned that something happened. That isn't a lesson you can use on Monday." },
    ],
  },
  {
    slug: "find-the-broken-part", title: "Your ad isn't failing. One part of it is.", minutes: 4, img: "/img/serum-bottle.jpg", date: "2026-12-23",
    summary: "Four numbers, read in order, tell you what to fix. Most people start with the wrong one.",
    body: [
      { p: "'The ad isn't working' is not a diagnosis. An ad is a chain: stop, stay, click, buy. When it fails, it usually fails at one link, and the fix for each link is different." },
      { h: "Hook rate: did they stop?" }, { p: "Three-second plays divided by impressions. If this is low, nothing after it matters yet. Don't touch the offer or the page. Change the first two seconds." },
      { h: "Hold rate: did they stay?" }, { p: "Fifteen-second plays divided by three-second plays. A strong hook with a weak hold means the opening made a promise the middle didn't keep. Pay it off sooner." },
      { h: "Click rate: did they want more?" }, { p: "Link clicks divided by impressions. If people watch and don't click, the ad is entertaining and the ask is vague. Tell them what's on the other side of the tap." },
      { h: "Page rate: did the page finish the job?" }, { p: "Sales or leads divided by clicks. This is where good ads get blamed for bad pages. If the first three numbers are healthy, leave the ad alone." },
      { h: "Read them left to right" }, { p: "Always fix the earliest weak link first. A better page can't help people who never stopped, and a better hook only sends more people to a page that leaks." },
      { p: "One caution: compare against your own past ads before you compare against anyone's benchmark. Platform, price and audience move these numbers more than most articles admit." },
    ],
  },
  {
    slug: "finish-the-sentence", title: "The landing page should finish the ad's sentence", minutes: 3, img: "/img/head-house.jpg", date: "2026-12-23",
    summary: "Someone tapped because of nine words. Then the page greeted them with a different nine.",
    body: [
      { p: "A person taps an ad about sore shoulders and lands on a headline that says 'Crafted for modern living'. They don't think 'this is a mismatch'. They think 'wrong place', and they're gone." },
      { p: "Marketers call it message match. We think of it as finishing a sentence. The ad says the first half. The top of the page has to say the second." },
      { h: "The five-second check" }, { p: "Open the ad on your phone, tap it, and stop at the first screen. Without scrolling, you should be able to see:" },
      { list: ["The same promise, in nearly the same words", "The same product, looking the same way it did in the ad", "The price, or an honest hint of it", "One obvious thing to tap"] },
      { h: "One ad angle, one page top" }, { p: "You don't need a new site for every ad. You need a new top third. Keep the page, swap the headline, first image and first line, and send each angle to its own version." },
      { h: "Speed is part of the message" }, { p: "A slow page breaks the sentence with a pause. Large videos and pop-ups before the first paragraph do the same. People arrive mid-scroll, on a train, with one thumb." },
    ],
  },
  {
    slug: "real-ugc", title: "UGC works because it looks like someone meant it", minutes: 4, img: "/img/serum-face.jpg", date: "2026-12-23",
    summary: "Shaky footage isn't the point. A person with a reason to talk is. Plus the honesty rules worth knowing.",
    body: [
      { p: "Brands copied the surface of UGC: the selfie angle, the kitchen, the 'okay so'. Then they handed the creator a script written by a committee, and everyone could tell." },
      { h: "What makes it feel real" }, { list: ["One specific detail nobody would invent", "A small complaint before the praise", "Words that sound spoken, with a sentence left unfinished", "A setting that has a reason to be there"] },
      { h: "When polished wins" }, { p: "UGC isn't always the answer. If you sell luxury, a trip or a look, people want to see the dream lit properly. Mix them: polished to make people want it, plain to make people believe it." },
      { h: "Don't fake the person" }, { p: "In the US, the Federal Trade Commission bans fake reviews and testimonials, including ones written by AI for people who don't exist. Paid creators need to say they're paid, clearly, where people will see it. Rules differ by country, so check yours." },
      { p: "It's also just better marketing. An invented customer can only tell you what you already wanted to hear." },
      { h: "Where AI footage fits" }, { p: "We're happy to generate a street, a set, a product shot or a model in a coat. We won't generate someone saying they bought it and loved it. A scene is a picture. A testimonial is a claim." },
    ],
  },
];

export const glossary = [
  ["Hook rate", "The share of people who watched at least three seconds. Your opening's report card."],
  ["Hold rate", "Of the people you stopped, how many stayed. Tells you if the middle paid off the hook."],
  ["Angle", "The reason to buy that an ad is built around. One product has dozens. An ad should have one."],
  ["Creative fatigue", "When a winning ad slows down because the same people keep seeing it. Usually cured by a new opening, not a new ad."],
  ["Message match", "When the page repeats the promise the ad made. The cheapest conversion fix there is."],
  ["Partnership ad", "A paid ad that runs from the creator's handle instead of yours. Also called whitelisting, or Spark Ads on TikTok."],
  ["B-roll", "Everything that isn't someone talking. It hides cuts, shows proof and keeps thumbs still."],
  ["Pattern break", "A sudden change of shot, sound or shape that resets attention. Best used just before people drift."],
  ["Social proof", "Evidence that other people chose this. Only works if it's specific, and only allowed if it's true."],
  ["Call to action", "The one thing you want next. If there are two, there are none."],
];
