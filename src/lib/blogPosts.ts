// Blog posts for the /blog page.
//
// To add a post: copy one of the objects below, paste it at the TOP of the
// list (newest first), and change the slug, title, date, excerpt and body.
// - slug: the web address, e.g. "my-new-post" -> /blog/my-new-post
//   (lowercase letters, numbers and dashes only; must be unique)
// - date: YYYY-MM-DD
// - body: one string per paragraph

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "brandons-watches-of-the-year-2026",
    title: "Brandon's Watches of the Year 2026: Tudor, Kurono, Moser, Serica and echo/neutra",
    date: "2026-12-31",
    category: "Guide",
    excerpt:
      "Five watches that defined my 2026, from the Tudor Black Bay 58 Burgundy to the H. Moser Off-Grid, with specs, prices and my pick of the year.",
    body: [
      "2026 was the year this blog started, and it was a big year of watches for me. I filmed reels, went to Windup and FounderFest, road-tripped to Lancaster and talked to founders I really admire. In this post you'll get the five watches that stuck with me most, what makes each one special, what they cost, and my pick for watch of the year.",
      "[BRANDON: one or two lines on what 2026 meant to you as a collector — a favorite moment, or how The Watch Collective of NJ grew this year]",
      "## Tudor Black Bay 58 Burgundy",
      "This is the watch from my very first review, and it set the tone for the year. It's a 39mm steel diver with 200 meters of water resistance, a 65-hour power reserve and METAS Master Chronometer certification. Bucherer's US site lists it at $5,350 on the five-link steel bracelet with Tudor's T-fit clasp. The all-burgundy look comes from a 1990s Submariner prototype that never made production. More in my [Black Bay 58 Burgundy review](/blog/tudor-black-bay-58-burgundy-review).",
      "[BRANDON: why it made your list — how it wears, or a moment with it this year]",
      "## Kurono Tokyo 2026 Anniversary Malachite",
      "The most beautiful dial I held all year. Kurono, the brand from Hajime Asaoka, cut the center from natural malachite and ringed it with a hand-mixed rokusho green pigment. Kurono says only 2 out of 10 malachite dials make the final selection. It's a 37mm steel dress watch, 7mm thick before the box crystal, with a Miyota 90S5 automatic. It sold for $1,850 before VAT and duties in two order windows on May 28, 2026, and Kurono says it won't be repeated. Here's [my unboxing](/blog/kurono-tokyo-malachite-anniversary-unboxing).",
      "[BRANDON: what it felt like to open this one on camera]",
      "## H. Moser Off-Grid",
      "The surprise of the year. Moser, a brand famous for fumé dials and serious mechanical watches, made a digital watch. The Off-Grid runs on the Calibre D10, built with Sequent, and packs a perpetual calendar, a second time zone, a split-seconds chronograph and a travel dictionary in 21 languages, but no notifications. The case is 42.6mm with 120 meters of water resistance, and each of the two colors was limited to 1,000 pieces. It was $4,900, which Gear Patrol said makes it far more affordable than anything else Moser sells. See [my Off-Grid post](/blog/h-moser-off-grid-first-look).",
      "[BRANDON: is a digital Moser a yes or a no for you?]",
      "## Serica Ref. 7505 Sunburst",
      "My favorite FounderFest watch on paper. Time+Tide says the two-tone brown and black enamel dial was inspired by the classic sunburst finish on vintage guitars. It's a compact 35mm steel field watch, 9.6mm thick, with 200 meters of water resistance and a chronometer-certified Soprod M100 automatic. It was US$1,625, sold at FounderFest and online for 24 hours, and then only in Time+Tide's studios. Meet the brand in [my Serica post](/blog/meet-jerome-founder-of-serica).",
      "## echo/neutra Rivanera Piccolo Rosa d'Epoca",
      "The smallest watch on my list. Nicola's FounderFest edition is a 26mm-wide, 6.9mm-thin titanium dress watch with a grey grained dial and antique-rose details, and Monochrome lists it at 1,495 euros before VAT. Small watches had a big year, and this one shows why. More in [my FounderFest recap](/blog/founderfest-2026-nyc-recap).",
      "## My watch of the year",
      "[BRANDON: your pick for watch of the year, and why in two or three sentences]",
      "Prices and availability change fast, and several of these were limited releases, so check the brand or an authorized dealer before you buy.",
      "What was your watch of the year? Tell me in the comments on my year-end reel on Instagram at @brandonsbrands17. Brands and collectors who want to be part of 2027 can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "road-trip-to-lancaster-pa",
    title: "Road Trip to Lancaster, PA: Where Hamilton Watches Were Born",
    date: "2026-12-23",
    category: "Collector story",
    excerpt:
      "Lancaster, PA is where Hamilton watches were born. Here's the history behind it and the watch museum nearby.",
    body: [
      "Is a road trip to Lancaster, Pennsylvania worth it for a watch collector? If you love American watch history, I think so. Lancaster is where the Hamilton Watch Company started in 1892, and one of the biggest timepiece collections in North America is a short drive away. In this post you'll get the history behind the town and what you need to know if you want to go.",
      "## Why Lancaster matters",
      "Watches were being made in Lancaster before Hamilton even existed. The National Watch and Clock Museum says that in 1874 the Adams & Perry Watch Manufacturing Co. built a factory in Lancaster just for making watches. A few companies came and went in that same building, and in 1892 the Hamilton Watch Co. was formed when Keystone Watch Co. merged with Aurora Watch Co. from Illinois.",
      "Why Hamilton? According to Wikipedia, the company was named after Andrew Hamilton, a Scottish-born lawyer who laid out Lancaster and originally owned the land where the factory stood.",
      "## The watches that came out of that factory",
      "Hamilton made its name on the railroads. Its Broadway Limited pocket watch was sold as the 'Watch of Railroad Accuracy', and in 1920 the US government picked Hamilton's 992 pocket watch as the timekeeper for American-built railroads in France.",
      "During World War II, Hamilton stopped making watches for regular customers. The brand says it made over one million timepieces between 1942 and 1945, including wristwatches and marine chronometers for the military.",
      "Then came the one I think is coolest. In 1957, Hamilton released the Ventura, which the brand calls the world's first electric watch. It was designed by Richard Arbib, and four years later Elvis Presley wore one in the movie Blue Hawaii. You can still buy a Ventura from Hamilton today.",
      "Hamilton didn't stay in Lancaster forever. Wikipedia says the company ended American manufacturing in 1969, when it closed the Lancaster factory and moved production to Switzerland. Today Hamilton is part of the Swatch Group, based in Bienne.",
      "## The National Watch and Clock Museum",
      "In nearby Columbia, PA, is the National Watch and Clock Museum, run by the National Association of Watch and Clock Collectors. It says it has the largest collection of timepieces in North America, more than 13,000 from around the world, including a German table clock from about 1570. The museum says it also has pieces from the Lancaster Hamilton factory and working period factory machinery.",
      "## If you want to go",
      "The museum is at 514 Poplar Street in Columbia. Adult admission is $15, kids 6 to 17 are $9, and kids under 6 get in free. Hours change with the seasons and it's closed on some holidays, including Christmas, so call ahead at 717-684-8261 or check the museum's website before you drive out.",
      "Watch my Lancaster post on Instagram at @brandonsbrands17. Brands and collectors who want to connect can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "founderfest-2026-nyc-recap",
    title: "FounderFest 2026: Inside Time+Tide's NYC Watch Weekend",
    date: "2026-12-22",
    category: "Collector story",
    excerpt:
      "FounderFest 2026 put seven independent watch brands and their founders in one New York studio. Here's what happened, plus all seven watches and prices.",
    body: [
      "What happens when you put seven independent watch brands, their founders and a live jazz band in one New York studio? You get FounderFest, the first watch festival from the watch site Time+Tide. In this post you'll get what it is, what happened at the New York weekend, and the seven watches made for it, with prices.",
      "## What FounderFest is",
      "FounderFest ran on September 19 and 20, 2026, at Time+Tide's Watch Discovery Studios in New York, London and Melbourne. The idea is simple: the people who make the watches talk to the people who wear them. Tickets were $20 in New York, so it was a pretty easy yes for anyone curious about independent brands.",
      "New York was the main event. Awake, Furlan Marri, Beaucroft and Baltic were scheduled for Saturday, with echo/neutra, Serica and Dennison on Sunday. Time+Tide says more than 320 people came through over the two days.",
      "## Founders on stage, jazz in the room",
      "Time+Tide founder Andrew McUtchen hosted the talks with Zach Blass. Andrea Furlan of Furlan Marri, Lilian Thibault of Awake and Nicola Callegaro of echo/neutra each got up to explain the watch their brand made for the event. Between talks, Brooklyn jazz band Wayne Tucker and the Bad Mothas played.",
      "If Nicola's name sounds familiar, he's the founder from [my echo/neutra interview](/blog/meet-nicola-founder-of-echo-neutra). He told Time+Tide, 'FounderFest is cool because you can have a direct connection with your customers, along with an opportunity to get together with the other founders.'",
      "## The seven watches",
      "Each brand made a special edition inspired by music. These are the US prices listed on Time+Tide's shop in October 2026, from lowest to highest:",
      "Beaucroft The Punk ($800): a 38mm black watch with a see-through pink sapphire dial.",
      "Dennison ALD Dual Time Carnaby Blue ($1,090): a slim two-time-zone quartz watch with a blue mother-of-pearl mosaic dial inspired by the Union Jack.",
      "Serica Ref. 7505 Sunburst ($1,625): a 35mm field watch with an enamel dial that fades from tobacco brown to almost black. More on the brand in [my Serica post](/blog/meet-jerome-founder-of-serica).",
      "Baltic Heures du Monde Horizon Line ($1,795): a 37mm world timer with the brand's first forged-carbon dial.",
      "echo/neutra Rivanera Piccolo Rosa d'Epoca ($1,995): a tiny 26mm-wide titanium dress watch with rose accents and an automatic movement.",
      "Furlan Marri Songlines ($2,750): a 39mm automatic with a chocolate-brown lacquer dial that shifts to bronze.",
      "Awake Sơn Mài Frosted Leaf Ultraviolet ($3,650): a 38mm watch with black and violet Sơn Mài lacquer applied by hand over silver leaf.",
      "## Can you still get one?",
      "There was a 24-hour online sale on September 22. After that, Time+Tide says the watches are sold only through its studios in New York, London and Melbourne. The New York studio is at 460 Broome Street, 2nd floor. Check with them before you go, because I can't promise every piece is still available.",
      "Why does an event like this matter? Zach Blass of Time+Tide put it well: 'Where else can you find a moment in which 7 distinct editions are launched by microbrands/indies all at once?' If you're new to small brands, my [microbrand watches guide](/learn/microbrand-watches-guide) is a good place to start.",
      "Watch my Founders Fest reel on Instagram at @brandonsbrands17. Founders and brands who want to be featured can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "watch-terms-every-new-collector-should-know",
    title: "Watch Terms Every New Collector Should Know: GMT, Chronograph, Flyback and Microbrand",
    date: "2026-12-10",
    category: "Guide",
    excerpt:
      "GMT, chronograph, flyback and microbrand explained in plain English, so watch reviews and reels finally make sense.",
    body: [
      "New to watches? You've probably heard people throw around words like GMT, chronograph, flyback and microbrand like everyone already knows what they mean. I didn't when I started, either. In this post you'll get a plain-English explanation of each one, where it came from, and why collectors care, so the next review you read (or reel you watch) makes a lot more sense.",
      "## GMT: two time zones on one dial",
      "GMT stands for Greenwich Mean Time, which Rolex notes was the international standard time until 1972. A GMT watch adds a fourth hand to the usual hour, minute and seconds hands. That extra hand goes around the dial once every 24 hours instead of every 12, so it can show the hour in a second time zone. Many GMT watches pair it with a rotating bezel marked with 24 hours.",
      "The most famous one is the Rolex GMT-Master, which came out in 1955. According to Rolex and Sotheby's, Pan Am challenged Rolex to make a watch that could show two time zones, and Pan Am pilots wore it. Pilots set the fourth hand to Greenwich Mean Time and turned the bezel to match where they were. Sotheby's gives a great example: flying from New York to London, you turn the bezel clockwise five clicks. The classic red and blue bezel even shows daytime hours in red and nighttime hours in blue.",
      "## Chronograph: a stopwatch on your wrist",
      "A chronograph is a watch with a built-in stopwatch. You start, stop and reset it with pushers on the side of the case, usually one for start and stop and another for reset. MR PORTER points out the word comes from Greek and roughly means 'time writer.' It's one of the most popular extra features, or complications, you'll find on a watch.",
      "## Flyback: the pilot's shortcut",
      "A flyback is a special kind of chronograph. On a regular chronograph, if you're timing something and want to start timing the next thing, you have to stop it, reset it, then start it again. Gear Patrol counts that as 'four button pushes total, three of them simply to start timing the second event.' On a flyback, you just press reset while it's running, and the hands snap back to zero and start timing again right away.",
      "This was made for pilots. Wikipedia says the idea came from the needs of pilots in the early 20th century, and Longines CEO Matthias Breschan told Gear Patrol that pilots 'often needed to time various segments of their flights,' like the time between waypoints. Gear Patrol credits Longines with pioneering the flyback in 1925 and getting a patent for it in 1936.",
      "## Microbrand: small brands, big ideas",
      "A microbrand is a small, independent watch company. Wikipedia describes them as often started by enthusiasts, with limited production and small teams. Most have their watches made by outside factories and sell directly to you online instead of through stores. Wikipedia says the number of microbrands grew fast thanks to crowdfunding, social media and online shopping, and many focus on watches under $2,000.",
      "What I love about microbrands is the community. Time+Tide notes that many of them ask their customers to vote on design choices and build a 'tight knit sense of community.' You may also hear the word 'independent.' Time+Tide's textbook definition of an independent is a brand with no parent company that's privately funded, so 'every microbrand is also an independent.' The difference is fuzzy, and even Time+Tide says there's no definitive line. Its rule of thumb made me laugh: 'If it was founded by a watch enthusiast during the pandemic, it's probably a microbrand.'",
      "Which watch term should I explain next? Let me know on Instagram at @brandonsbrands17, where you'll also find my reels. Brands who want to be featured can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "h-moser-off-grid-first-look",
    title: "H. Moser Off-Grid: What Makes It Different",
    date: "2026-12-07",
    category: "First look",
    excerpt:
      "The H. Moser Off-Grid is a $4,900 digital watch from a brand known for mechanical fumé dials. Here's what it does, what it skips, and who it's for.",
    body: [
      "H. Moser & Cie. is the Swiss brand I think of for gorgeous fumé dials and serious mechanical watchmaking, so when it released a digital watch called the Off-Grid in September 2026, I had to film a reel. In this post you'll get what the Off-Grid is, what makes it different from a smartwatch, the specs and price, and what reviewers made of the price.",
      "## A Moser you charge instead of wind",
      "The Off-Grid is a hybrid. There's a small analog dial with hours and minutes at 12 o'clock, and a digital display at 6 o'clock, set into a dial that's partly open so you can see the electronics underneath. Inside is the Calibre D10, developed with the Swiss smartwatch maker Sequent. Fratello reports it has 186 components and an accuracy of ±0.3 seconds per day. The battery is rechargeable and sits under a closed case back.",
      "Moser says it picked the name as 'a deliberate departure from the established approach, leaving the well-trodden paths behind' (quoted by aBlogtoWatch).",
      "## What it does, and what it skips",
      "The features read like a collector's wish list: a perpetual calendar, a moon phase programmed for the next 100 years, sunrise and sunset times, a second time zone you set by choosing a country, a split-seconds chronograph to 1/100th of a second, a timer and a vibrating alarm. The fun one is Off-Grid mode, a travel button that brings up a quick country selector and a dictionary of 10 words, like 'hello' and 'thank you', in 21 languages.",
      "What it skips is the point. There are no notifications and no health or fitness tracking. It has Bluetooth and works with iPhone and Android, but SJX says the app is only meant for rare jobs like setting a time zone with an unusual half-hour offset, and the watch keeps working without it. As aBlogtoWatch put it, there are 'no notifications, no inbound messages from someone else.'",
      "## Specs and the two versions",
      "The steel case is 42.6mm wide and 14.4mm thick, with Moser's cushion-shaped, lugless Streamliner look, a domed sapphire crystal and 120 meters of water resistance. Fratello lists battery life at about 12 months showing only the time, 6 months with the second time zone and some alarm use, and about 3 months if you also use the chronograph. There are two references, each limited to 1,000 pieces: blue PVD steel with a black fumé dial on a white rubber strap (6DI0-1202), and black PVD steel with a deep red fumé dial on a black rubber strap (6DI0-1205).",
      "## Price, and is it worth it?",
      "The Off-Grid is $4,900 in the US (CHF 3,900 in Switzerland). Gear Patrol called it Moser's most affordable watch by far, saying the next-cheapest costs about $15,000. Reviewers were split on the value. SJX pointed out that Citizen and Seiko make high-end quartz watches with GPS and solar charging for about half the price, and called the closed case back 'unavoidably disappointing.' Gear Patrol's writer, on the other hand, called it the coolest ana-digi watch he'd ever seen.",
      "One heads-up: Moser sold it for a short window, with the public sale running September 24 to October 5, 2026, so if you want one now, check Moser's site and trusted dealers first.",
      "Watch my Off-Grid reel on Instagram at @brandonsbrands17. Brands who want to be featured can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "meet-jerome-founder-of-serica",
    title: "Meet Jérôme, Founder of Serica",
    date: "2026-11-26",
    category: "Founder interview",
    excerpt:
      "Meet Jérôme Burgert, co-founder of the Paris watch brand Serica: who he is, the idea behind the brand, and the watches it makes today.",
    body: [
      "My Q&A reel with Jérôme Burgert, co-founder of Serica, has passed 3,600 views, so here's the longer story. You'll learn how a watch writer ended up running his own brand, what Serica is all about, and a simple guide to the watches. If you like tool watches that skip the flashy logo and focus on doing the job well, Serica is a brand worth knowing.",
      "## Who is Jérôme?",
      "Serica was founded in Paris in 2019 by Jérôme Burgert and Gabriel Vachette. In a 2026 interview with The Calibrated Wrist, Jérôme described it as 'a brand we founded back in 2019 with my associate Gabriel Vachette to share our vision of contemporary watchmaking.' Before Serica, the two were behind Les Rhabilleurs, a French watch blog and online magazine that Teddy Baldassarre calls one of the most respected French horology blogs around. Jérôme is the brand's designer, so he went from writing about watches to drawing them.",
      "## The idea behind the brand",
      "Serica describes its watches as instruments: 'precise, robust, and refined.' Each collection is built around a specific purpose. Watch Advice, which visited the brand in Paris in 2026, says the goal was to make mechanical watches useful again, and quotes Jérôme saying, 'Any time instrument is framed by specifications.' One detail I love: the watches go by reference numbers, and there's no logo on the dial. The name comes from an ancient word for East Asia, according to Watch Advice.",
      "Jérôme also told The Calibrated Wrist something every collector can relate to: 'Time makes objects more beautiful.' That's the whole point of a watch you plan to wear for years.",
      "## The watches",
      "Serica's watches are designed in Paris and made in Switzerland. The lineup on its site today has field chronometers (Ref. 6190 and the new 35mm Ref. 7505), dive chronometers (Ref. 5303 and 5330), a GMT chronometer (Ref. 8315) and a dress watch (Ref. 1174, called Parade). Teddy Baldassarre's review lists the 6190 at 38mm and the 5303 at 39mm, and notes the brand uses COSC-certified chronometer movements. The slim Parade dress watch still has 100 meters of water resistance.",
      "## What they cost",
      "Serica's own site lists prices in euros. When I checked, the 6190 field watch started at about €1,190 and the 1174 Parade was €1,490. Check Serica's site for today's prices and shipping to the US.",
      "Want to hear Jérôme in his own words? The Q&A reel is on Instagram at @brandonsbrands17. Founders and brands who want to do a quick-questions reel of their own can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "holiday-watch-gift-guide-2026",
    title: "Holiday Watch Gift Guide 2026: Great Watches at Every Budget",
    date: "2026-11-19",
    category: "Guide",
    excerpt:
      "Seven watch gift ideas from $77 to about $5,300, from a Timex Weekender to a Tudor Black Bay 58, plus tips for buying a watch as a gift.",
    body: [
      "Buying a watch for someone this holiday season? Good news: you don't need to spend a fortune to give a great one. Here are seven watches I'd be happy to unwrap, from a stocking stuffer to a once-in-a-lifetime gift, with each brand's US price when I checked in November 2026.",
      "## Under $200: stocking stuffers",
      "Timex Weekender 38mm ($77): a simple 38mm quartz watch on a fabric strap, with Timex's INDIGLO light-up dial and 30 meters of water resistance. It's an easy first watch, and the straps are cheap to swap so they can make it their own.",
      "Casio G-Shock GA-2100 ($110 at Long Island Watch): the slim, eight-sided G-Shock. It mixes hands with a digital display, has 200 meters of water resistance, and is about as tough as watches get. Great for a teenager, an athlete or anyone who's hard on their stuff.",
      "## Under $500: a first mechanical watch",
      "Orient Bambino Version 7 ($430 list, on sale for $295 when I checked): a 38.4mm dress watch with a domed crystal and Orient's own F6724 automatic movement, which you can also wind by hand. It looks way more expensive than it is.",
      "Seiko 5 Sports SRPD55 ($350): a 42.5mm automatic sports watch with Seiko's 4R36 movement, about 41 hours of power reserve, 100 meters of water resistance and a rotating bezel. This line has introduced a lot of people to mechanical watches.",
      "## Under $1,000: a watch to keep for years",
      "Hamilton Khaki Field Mechanical 38mm ($675): a hand-wound field watch with the H-50 movement and up to 80 hours of power reserve. Winding it every couple of days is part of the fun.",
      "Tissot PRX Powermatic 80, 40mm ($850): the integrated-bracelet watch everyone seems to want right now. It has a Swiss automatic movement with an 80-hour power reserve and 100 meters of water resistance.",
      "If they already know the big names, a microbrand watch is a thoughtful surprise. My [best microbrand watches under $1,000](/learn/best-microbrand-watches-under-1000) guide has divers, GMTs and field watches from small independent brands.",
      "## The milestone gift",
      "Tudor Black Bay 58 (39mm steel versions listed at about $5,225 to $5,350 on Tudor's US site): for a graduation, a wedding or a big birthday, this is a classic-sized dive watch that can be worn for decades. I went deep on the burgundy version in my [Black Bay 58 Burgundy review](/blog/tudor-black-bay-58-burgundy-review).",
      "## Tips before you buy",
      "Order early, because popular models and small-batch microbrands can sell out before the holidays, and engraving or bracelet sizing adds a few days. Check their wrist size quietly first, and include a gift receipt so the size or color can be swapped. Prices and sales change fast, so check the brand's site before you order. My guide to [buying a watch as a gift](/learn/buying-a-watch-as-a-gift) has more tips.",
      "Follow @brandonsbrands17 on Instagram for the gift guide reel, and brands that want to be part of next year's guide can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "meet-nicola-founder-of-echo-neutra",
    title: "Meet Nicola, Founder of Echo/Neutra",
    date: "2026-10-29",
    category: "Founder interview",
    excerpt:
      "Meet Nicola Callegaro, co-founder of the Italian brand echo/neutra: who he is, why the Dolomites matter, and the watches the brand makes today.",
    body: [
      "My Q&A reel with Nicola Callegaro, co-founder and designer of echo/neutra, is one of the most-watched things I've posted, so here's the longer story. You'll learn who Nicola is, where the brand's ideas come from, and a quick guide to the watches if you've never heard of it. If you like Swiss-made mechanical watches with a real design point of view, this is a brand worth knowing.",
      "## Who is Nicola?",
      "Nicola started echo/neutra in 2018 with his partner Cristiano Quaglia. The brand's own page says Nicola has worked in object design and brand creation for nearly 20 years, has a background in architecture, and founded a communication agency called Zeppelin Studio in 2008. He's into watches and Hi-Fi, and he says he built echo/neutra to make a watch brand that would satisfy him first.",
      "Cristiano is the engineering half: an aerospace engineer with a master's in propulsion systems, who grew up hiking in the Dolomites with the Italian Alpine Club. The brand describes the Dolomites as still being a testing ground for his ambitions, and you can see those mountains all over the watches.",
      "## The idea behind the brand",
      "The name is a nod to the architect Richard Neutra, who designed homes meant to be 'ready for anything.' Nicola describes the goal as 'to create an object to withstand the test of Time, with a timeless design.' The brand's word for that is 'Timeproof.' The idea is that a watch should last, both in how it's built and in how much you still want to wear it years later. Echo/neutra says it isn't trying to please everyone, and I respect that.",
      "## The watches",
      "Echo/neutra watches are designed in Italy and Swiss made. The first collection, Averau, is named after Mount Averau in the Dolomites and launched on Kickstarter in 2019. Back then it was a 42mm steel field watch with 100 meters of water resistance and a Swiss automatic movement. Today the Averau is a 39mm contemporary field watch, with versions that add a moon phase.",
      "The rest of the lineup has grown fast. The 1956 collection takes its look and colors from the 1950s and 1960s, and its name points to the 1956 Winter Olympics held in Cortina, in the Dolomites. Cristallo is a 42mm dive watch rated to 500 meters with a ceramic bezel and a helium escape valve. Rivanera is a rectangular dress watch in sandblasted titanium, just 5.9mm thick. There are also one-of-a-kind pieces that are never repeated.",
      "## What they cost",
      "European retailer Ocarat lists the watches from about €690 to €1,970 including VAT, and Teddy Baldassarre's brand review describes the field watches as under $1,500. Check echo/neutra's own site for today's US prices.",
      "Want to hear Nicola in his own voice? The Q&A reel is on Instagram at @brandonsbrands17. Founders and brands who want to do a quick-questions reel of their own can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "kurono-tokyo-malachite-anniversary-unboxing",
    title: "Unboxing the Kurono Tokyo Malachite Anniversary Watch",
    date: "2026-10-22",
    category: "Collector story",
    excerpt:
      "Unboxing Kurono Tokyo's 2026 anniversary Malachite: a 37mm steel dress watch with a real stone dial. What's inside and how that dial gets made.",
    body: [
      "Kurono Tokyo's 2026 anniversary watch is a slim 37mm steel dress watch with a dial cut from real malachite, and I got to open one up on camera. Here's what this watch is, why that green dial is so hard to make, and who I think it's for.",
      "## What it is",
      "Kurono Tokyo is the brand from Japanese watchmaker Hajime Asaoka, and the brand calls this piece the Special Projects Malachite, or 'Kujaku-ishi' in Japanese. Kujaku-ishi means 'peacock stone,' because the bands in malachite look like the eye pattern on a peacock's feathers. Kurono describes the watch as a personal study by Asaoka exploring the beauty of natural stone.",
      "It went on sale online on May 28, 2026, in just two order windows, with a strict limit of one watch per customer. The price was $1,850 before VAT and duties, and Kurono's page notes US buyers also owe a baseline tariff of about 10% when the package arrives. Deliveries were expected from July 2026. Both windows are now closed, and Kurono says it's a one-off release that won't be repeated.",
      "## That malachite dial",
      "The dial is the whole story here. The center is natural malachite, and it's surrounded by a brass outer ring finished in a hand-mixed green copper pigment called rokusho (verdigris in English). Together they form a domed, convex dial. Kurono's point is that the pigment and the stone share the same copper roots, so the two greens belong together.",
      "Making it isn't easy. Malachite grows in round clusters called nodules, so Kurono says each nodule is X-rayed to find its 'eye' before a single cut is made. Only about 2 out of every 10 dials make it through, and the ones Asaoka picks himself carry his vermillion seal on the dial as proof. In his words: 'I did not want to simply use a raw fragment as is. Instead, I wanted to imbue it with my own perspective as a watchmaker.' Every stone is different, so no two dials look the same.",
      "A couple of small details I love: the hour markers are Kanji Eto characters from the Japanese zodiac, and the tips of the minute and seconds hands are bent by hand to follow the curve of the dial and the glass.",
      "## The specs",
      "The case is 37mm of high-polished 316L stainless steel, just 7mm thick on its own and about 11.5mm with the domed sapphire box crystal. Water resistance is 5 ATM, so think splashes, not swimming. Inside is a Miyota 90S5 automatic movement with 24 jewels, beating at 28,800 vibrations per hour with about 40 hours of power reserve. It comes on a calf leather strap with a 20mm lug width that tapers to 16mm at the buckle, and it's made in Japan.",
      "Those are classic dress-watch proportions. And because every piece of malachite has its own pattern of bands, the dial in my reel is one of a kind: no other watch from this release looks exactly like it.",
      "## Who it's for",
      "If you love natural materials and hand-finished details, this was a rare chance to get a real stone dial from a respected Japanese watchmaker for $1,850. If you want something for the pool or the gym, the 5 ATM rating and leather strap say look elsewhere. Since the order windows are closed and Kurono won't make it again, the secondhand market is the only way to get one now.",
      "Want to see the stone up close? The unboxing reel is on Instagram at @brandonsbrands17. Brands and collectors who want to collaborate can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "windup-nyc-2026-recap-what-brandon-saw",
    title: "Windup Watch Fair NYC 2026: The Recap",
    date: "2026-10-19",
    category: "Event recap",
    excerpt:
      "Windup NYC 2026 filled Center415 with independent and microbrand watches. Here's what the fair was like and the new releases people talked about.",
    body: [
      "Windup Watch Fair took over Center415 on Fifth Avenue from October 16 to 18, right in the middle of New York Watch Week. It's free and open to everyone, and it's built for trying watches on: dozens of brands, mostly independents and microbrands, often with the founders standing right behind the table. If you missed it, here's the quick version.",
      "## What the fair is like",
      "Windup is all about handling the watches, not looking at them through glass. Alongside the brand tables there are panel talks with journalists and designers, watchmaking demonstrations, strap-change bars and meetups after hours. Brands on the list this year included Bremont, Christopher Ward, Oris, Baltic, Farer, Formex, Lorier, Nezumi, Serica, Spinnaker, Squale and Yema, plus a separate area for everyday-carry gear.",
      "## New watches that made news",
      "A few releases had people talking all week. MING showed the Donut Jelly, a playful watch with a pink-and-red center dial, priced at $649 and debuted at Windup. Brew's Metric Chrono Taxi brings New York taxi yellow and a checkerboard pattern to its chronograph for $495, launching October 19. And Grandeur USA brought its TorQ Mechanical, a skeletonized 35mm tonneau watch in forged carbon or tantalum with a bracelet inspired by tire treads.",
      "The big theme: color and personality. From pink dials to taxi yellow, independent brands are having fun, and that is exactly what makes a fair like Windup worth the trip.",
      "If you went, I'd love to see what was on your wrist: post it on the [Wrist Check wall](/wrist-check) and you might be the Wrist Check of the Week. Planning ahead for next year? The [Windup guide](/blog/windup-watch-fair-2026-nyc-guide-to-oct-16-18-at-center415) covers how the fair works.",
      "Want to see the watches move? Follow along on Instagram at @brandonsbrands17. Brands and collectors who want to collaborate can reach me at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "tudor-black-bay-58-burgundy-review",
    title: "Tudor Black Bay 58 Burgundy: The 15-Second Review, Expanded",
    date: "2026-10-15",
    category: "Hands-on review",
    excerpt:
      "My 15-second reel on the Tudor Black Bay 58 Burgundy only scratched the surface. Here's the full story: the specs, the history and what's new inside.",
    body: [
      "If you caught my 15-second reel on the Tudor Black Bay 58 Burgundy, you already know I'm a fan. Fifteen seconds isn't a lot of time, though, so here's the longer version: what this watch is, where the color comes from, what changed under the hood, and whether I think it's worth it. Short answer: if you want a classic-sized Tudor diver with a color you won't see on every wrist, this one deserves a look.",
      "First, the basics. The Black Bay 58 Burgundy (reference M7939A1A0RU) was introduced at Watches & Wonders 2025. It's a 39mm stainless steel dive watch with 200 meters of water resistance, a sapphire crystal, a screw-down crown and a 20mm lug width. The dial is a sunburst burgundy, and the bezel insert is burgundy aluminum to match. The hands are Tudor's signature 'Snowflake' style, and the markers are filled with Super-LumiNova.",
      "That all-burgundy look isn't just a fun color choice. Tudor based it on a prototype Submariner, reference 79190, that the brand worked on in the 1990s but never put into production. So this is a design that sat in a drawer for about thirty years before finally getting its moment. I love that kind of backstory — it's the stuff that makes collecting fun.",
      "The bigger news is inside. This Black Bay 58 runs on Tudor's manufacture calibre MT5400, an automatic movement with a silicon hairspring and a power reserve of about 65 hours. It's also certified as a Master Chronometer by METAS, the Swiss Federal Institute of Metrology. That certification is tougher than a standard chronometer test: METAS asks for a daily rate of 0 to +5 seconds and resistance to magnetic fields of up to 15,000 gauss. In plain English, it should keep excellent time and shrug off the magnets in your phone, laptop and bag.",
      "You can get it three ways: a five-link bracelet, a riveted three-link bracelet that nods to vintage Tudor, or a black rubber strap. All three use Tudor's T-fit clasp, which lets you adjust the fit on the fly without tools. At launch, US list prices were about $4,300 on rubber and about $4,500 on the riveted bracelet, with the five-link bracelet a bit higher. Prices can move, so check with an authorized dealer for today's number. Tudor also backs it with a five-year transferable guarantee.",
      "Want to see it move? Watch the reel on Instagram at @brandonsbrands17. And if you're a brand or collector with a watch you'd like us to feature, reach out at collab@brandonsbrands17.com.",
    ],
  },
  {
    slug: "welcome-to-the-brandons-brands-blog",
    title: "Welcome to the Brandon's Brands Blog",
    date: "2026-10-07",
    category: "News",
    excerpt:
      "Watch stories, collecting tips, and behind-the-scenes looks at the pieces in the collection — all in one place.",
    body: [
      "Welcome to the Brandon's Brands blog. This is where we'll share the stories behind the watches — what makes a piece special, how it fits into the collection, and what caught our eye this month.",
      "Expect collector insights, styling ideas, new arrivals, and the occasional deep dive into a classic movement. If you've been following along on Instagram, think of this as the long-form companion to the reels.",
      "Have a watch you'd like us to write about? Reach out at collab@brandonsbrands17.com — we'd love to hear from you.",
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
