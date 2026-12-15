// site.config.mjs — Dancor Plumbing (Miramichi, NB)
// All copy + data for the custom "dancor" template. Every review below is a real Google review,
// quoted word for word (excerpts marked with an ellipsis). [[double brackets]] = highlighted phrase.
// Research snapshot: 15 Dec 2026 · Google: 5.0 from 45 reviews (every review five stars).

export default {
  slug: 'dancor',
  template: 'dancor',
  wm: 'DANCOR',
  concept: 'Plumbing',
  style: 'A',

  // ---- design (OKLCH; never #000/#fff; one committed accent = the logo's water-drop blue #1379FA) ----
  font: 'Archivo:ital,wdth,wght@0,62..125,100..900;1,62..125,100..900&family=Instrument+Serif:ital@0;1',
  bg: 'oklch(0.155 0.022 262)',
  bg2: 'oklch(0.19 0.026 262)',
  bg3: 'oklch(0.235 0.03 262)',
  ink: 'oklch(0.965 0.006 250)',
  ink2: 'oklch(0.86 0.014 252)',
  muted: 'oklch(0.69 0.022 255)',
  accent: 'oklch(0.6 0.21 258)',        // #1379FA, the "PLUMBING" blue in the logo
  accentText: 'oklch(0.72 0.15 254)',   // same hue, lifted for small text on navy
  accentDeep: 'oklch(0.54 0.2 259)',    // button fill (AA contrast with ink)

  // ---- business facts (from dancorplumbing.ca, Google Business Profile, Facebook) ----
  biz: {
    name: 'Dancor Plumbing',
    owner: 'Dan MacPherson',
    phone: '(506) 251-5574',
    tel: '+15062515574',
    email: 'dan@dancor-plumbing.com',
    street: '230 Duke Street',
    locality: 'Chatham, Miramichi',
    region: 'NB',
    postal: 'E1N 1J3',
    hours: 'Mon to Fri, 7:30am to 10pm',
    estimate: 'https://clienthub.getjobber.com/hubs/53f8b116-1ba6-4682-875a-d5162b2ee6a4/public/requests/1869874/new',
    clientHub: 'https://clienthub.getjobber.com/client_hubs/53f8b116-1ba6-4682-875a-d5162b2ee6a4/login/new?source=share_login',
    google: 'https://maps.google.com/?cid=4382385834847413666',
    facebook: 'https://www.facebook.com/61578068747946/',
    instagram: 'https://www.instagram.com/dancorplumbing/',
    rating: '5.0',
    reviewCount: 45,
  },

  seo: {
    url: 'https://dancor-plumbing.vercel.app/', // live address; change here if a custom domain is added
    title: 'Dancor Plumbing | The Miramichi Plumber Who Actually Picks Up',
    description: 'Licensed & insured plumber in Miramichi, NB. 45 five-star Google reviews. Upfront pricing, on-time arrivals, clean work, evenings and weekends. Call Dan: (506) 251-5574.',
  },

  // ---- hero ----
  hero: {
    eye: 'Licensed & insured · Miramichi, NB',
    h1: 'The plumber who <em>actually</em> picks up the phone.',
    lede: 'Burst pipe, plugged toilet, no hot water, or a whole new bathroom. Call Dancor and Dan answers, shows up when he says, gives you the price before he starts, and leaves your place spotless. Don’t take our word for it. Take 45 of your neighbours’.',
    chip: { q: 'He shows up, gets right to work, and gets the job done properly.', n: 'D Rolle', ctx: 'Local Guide' },
    tag: 'Recent Dancor job · Walk-in glass shower',
    img: 'shower-window',
    alt: 'Walk-in glass shower with stone-look tile, a window and matte black hardware, installed by Dancor Plumbing',
  },

  // real phrases lifted from the reviews (each appears in a review on this page)
  marquee: ['He answered right away', 'Arrived in less than 30 mins', 'Left no mess', 'No surprises', 'Done right the first time', 'Showed up Saturday evening', 'The work being done was explained', 'Very honest', 'Came same day'],

  problem: {
    k: 'Sound familiar?',
    text: 'Water’s where it shouldn’t be. You call one plumber: voicemail. The next says maybe Thursday. The third never calls back. Now you’re wondering who you can trust in your house, what it’ll cost, and whether it’ll be fixed right. <em>Good news.</em> Every one of those worries has already been answered. By your neighbours. On Google.',
  },

  // ---- the nine objections, each answered by up to 2 real Google reviews ----
  worries: {
    k: 'The nine worries',
    h: 'Your biggest worries about hiring a contractor. <em>Answered by people who had them.</em>',
    p: 'Every quote below is a real Google review from a Dancor customer, word for word. We simply matched them to the questions you’re already asking.',
  },
  objections: [
    {
      q: 'Will anyone actually pick up, or am I leaving voicemails all day?',
      lead: 'You call. Dan answers.',
      a: 'No call centre, no answering service, no “we’ll get back to you.” The number on this page rings the owner’s phone. When other plumbers let it go to voicemail, this is why people end up calling Dancor.',
      reviews: [
        { n: 'Maureen Stewart', ctx: 'Care home owner', t: 'I was in a real position with my care home having a leaky pipe… I called several plumbers and no one got back to me. [[When I called Dan he answered right away]], he was positive and more than willing to come over.' },
        { n: 'Robert Nash', ctx: 'Pipe repair · Great price', t: 'I can’t recommend Dancor Plumbing enough! [[They showed up quickly when no one else would]], which was a huge relief. Their pricing was more than fair, and the service was awesome!!' },
      ],
    },
    {
      q: 'How do I know I’m not getting ripped off?',
      lead: 'You get the price before the wrench comes out.',
      a: 'Clear, upfront pricing with no hidden fees, so you understand the cost before any work starts. You don’t have to take our word for it, either. Here’s how customers rated the price on Google:',
      price: true,
      reviews: [
        { n: 'Shari Kenny', ctx: 'Google review', t: 'Dan was friendly, professional, and arrived promptly… [[The pricing was very fair and reasonable, with no surprises.]]' },
        { n: 'Tony McCallum', ctx: 'Pipe & faucet repair · $200–400', t: 'Great service from Dancor Plumbing. [[Licensed, professional, and fair pricing with no surprises.]] They got the job done right the first time.' },
      ],
    },
    {
      q: 'Are they going to upsell me on stuff I don’t need?',
      lead: 'We’d rather save you money and keep you for life.',
      a: 'You get the fix you need and an honest opinion on the rest. If there’s a cheaper way to do it right, Dan will tell you. It’s why so many reviews end with “we’ll call him again.”',
      reviews: [
        { n: 'Anna & Terry Walker', ctx: 'Google review', t: 'Dan was very quick to attend to some plumbing issues that we had and fixed everything quickly and efficiently. He was very clean and [[offered some cost saving ideas which were appreciated.]]' },
        { n: 'Tyson Mallet', ctx: 'Google review', t: 'I highly recommand Dan, [[he was very honest and professional]] went above and beyond to help with a plumbing issue, THUMBS UP!' },
      ],
    },
    {
      q: 'Will they actually show up when they say they will?',
      lead: 'When we give you a time, we mean it.',
      a: 'A real date and a real time, not a four-hour window and a shrug. “Quick response” is the single most-mentioned topic in Dancor’s Google reviews.',
      reviews: [
        { n: 'Sylvie “Kittie” Theriault', ctx: 'Shower repair · $1–200', t: 'If you are looking for a plumber who actually shows up, communicates clearly and gets the job done right the first time, I highly recommend Dancor plumbing. [[He arrived at the time he said he would]] and provided a fast, hassle-free resolution to the shower tap issue.' },
        { n: 'Rick Matthews', ctx: 'Repeat customer · $400–600', t: 'This is the second time we had Dancor Plumbing and once again we were not disappointed. Returned my call promptly and set time and date for job. [[He was very punctual and very professional.]]' },
      ],
    },
    {
      q: 'Will it be fixed right, or will I be paying someone else to redo it?',
      lead: 'Done right the first time. And one call brings him back.',
      a: 'Licensed workmanship, proper materials, and an owner who puts his name on every job. Plenty of Dancor customers found us after someone else’s shortcut cost them. On the rare day something needs a second look, Dan comes back and makes it right. Fast.',
      reviews: [
        { n: 'vg', ctx: 'Cottage water turn-on · Local Guide', t: 'I have hired a few plumbers over the last few years, but was not pleased at all with their service (the last one did not drain the pump properly, it cracked over the winter and i had to buy a new one!). [[I will be using Dan for all my future plumbing work!]]' },
        { n: 'Derrick King', ctx: 'Copper-to-PEX repipe & well pump', t: 'Knows his stuff and got things done right! Full copper to PEX replacement, new well pump. Done right! One small leak popped up in the pex, [[a quick call and he was back to correct it super quick.]] Total pro!' },
      ],
    },
    {
      q: 'Are they going to leave a mess in my house?',
      lead: 'You’ll know we were there because it works. Not because of the mess.',
      a: 'The work area stays tidy while we work and gets cleaned up before we leave. In a town this size, our reputation walks out your front door with us. We treat your home accordingly.',
      reviews: [
        { n: 'Maggie Aube', ctx: 'Drain cleaning · Great price', t: 'I would highly recommend Dancor Plumbing. They were able to come to my home within a day of my call, punctual, fast, friendly and [[left no mess.]] 5 Stars!' },
        { n: 'francis marasigan', ctx: 'Drain cleaning · $200–400', t: 'The plumber arrived on time, quickly identified the problem, and completed the repair professionally. They were knowledgeable, courteous, and [[left the work area clean and tidy.]]' },
      ],
    },
    {
      q: 'Is my job too small for them to bother with?',
      lead: 'No job is too small. Seriously.',
      a: 'A dripping faucet. A shut-off valve. A toilet that won’t stop running. Small jobs are how most of our customers met us, and plenty of them called back for the bigger ones.',
      reviews: [
        { n: 'Bruce Morrison', ctx: 'Kitchen faucet · Local Guide', t: 'If you want fast and friendly service at a fair price, you can’t beat Dan MacPherson from Dancor Plumbing. [[I called Dan at 1pm for a leaking kitchen faucet.]] He called in on his way home and within 2 minutes had identified the issue and had it repaired.' },
        { n: 'Bade Skye', ctx: 'Shut-off valve · $1–200', t: 'Great plumber! [[He was in and out within 30 minutes to install a shutdown valve.]] He works quick and is very friendly!' },
      ],
    },
    {
      q: 'What if it breaks on a weekend, or over the holidays?',
      lead: 'Pipes don’t keep business hours. Neither does Dan’s phone.',
      a: 'Saturday nights. After hours. Right after a 12-hour shift. Dancor’s reviews are full of calls most plumbers wouldn’t take. If water is coming through your ceiling, don’t send an email. Call.',
      reviews: [
        { n: 'Ashley Macdonald', ctx: 'Clogged kitchen sink', t: 'Anyone looking for a plumber, I highly recommend Dan at Dancor Plumbing. [[I called him on a Saturday evening]] and he didn’t hesitate at all to come fix my clogged kitchen sink. [[He arrived in less than 30 mins!]]' },
        { n: 'Dr. Angela Barry', ctx: 'Toilet, drain & sewer · Great price', t: 'Amazing service! [[Called after hours and came promptly.]] Professional and courteous and fair pricing. Lovely person. Will definitely be using his services again!' },
      ],
    },
    {
      q: 'Will they explain it, or make me feel stupid for asking?',
      lead: 'Ask anything. You’ll get a straight answer.',
      a: 'What broke, why it broke, and what it’ll take to fix it, in plain English. No jargon, no eye-rolls, no pressure. Customers call Dan patient, easy to talk to and “genuinely human.” We’ll take it.',
      reviews: [
        { n: 'Lezlie Caoile', ctx: 'Clogged kitchen sink', t: 'Dan is professional, knowlegeable and [[very patient.]] He helped us with our clogged kitchen sink. The entire process was definitely stress free. [[He took the time to answer all our questions]], very accomodating.' },
        { n: 'Cate', ctx: 'Google review', t: 'Prompt service, arriving on time and when scheduled. Friendly, efficient and knowledgeable. [[The work being done was explained.]] Very satisfied' },
      ],
    },
  ],

  // Google "price assessment" tallies (19 reviewers rated price: 11 great, 8 reasonable, 0 expensive)
  priceStats: { great: 11, reasonable: 8, expensive: 0 },
  pricePaid: [
    { job: 'Shut-off valve install', p: '$1–200', who: 'Bade S.' },
    { job: 'Shower tap repair', p: '$1–200', who: 'Sylvie T.' },
    { job: 'Drain cleaning', p: '$1–200', who: 'Joleen M.' },
    { job: 'After-hours toilet, drain & sewer', p: '$200–400', who: 'Angela B.' },
    { job: 'Saturday-evening drain & sewer', p: '$200–400', who: 'Jason M.' },
  ],

  // ---- carousel: 22 more real Google reviews (none repeated from above) ----
  carousel: {
    k: 'Straight from Google',
    h: '45 reviews. <em>45 five-stars.</em>',
    p: 'Not one review below five stars. Drag them, swipe them, or just watch them roll.',
  },
  reviews: [
    { n: 'Lovely Jean Unabia', ctx: 'Clogged laundry sink', t: 'After coming home from a very busy 12-hour shift, I found our laundry sink completely clogged… I contacted Dan, and he came to our house without hesitation. He quickly diagnosed and fixed a long-standing pipe blockage caused by years of buildup and plaque… It’s hard to find someone this reliable and dedicated these days.' },
    { n: 'T S', ctx: 'Local Guide', t: 'We had a toilet plug up today and needed it taken care of the same day. We made the call, and he was incredibly quick to respond. He was very friendly, professional, and genuinely nice to deal with… He’ll most likely be our go-to guy from now on! Highly recommend!' },
    { n: 'Think Different Cleaning Services Inc.', ctx: 'Valve repair', t: 'Had an issue with a valve that needed fixing, and the service was absolute perfection. They did such an awesome job very professional, efficient and genuinely human to deal with. It’s hard to find trades people who are not only great at what they do but also kind and easy to talk to.' },
    { n: 'Jason McLaughlin', ctx: 'Drain & sewer · Great price', t: 'Great service! Showed up Saturday evening with all tools needed. Very knowledgeable and professional. Definitely recommend.' },
    { n: 'Kaitlin Manuel', ctx: 'Repeat customer', t: 'Dans done work for us a few times now! Upgraded our sink and our bathtub plumbing. Great service so we keep calling him back! :D Top notch quality, Clean - time efficient & fair pricing!' },
    { n: 'Jeanne Gagne', ctx: 'Bathroom addition', t: 'Excellent work. Very happy with work Dan did at my house. Renovated a room into a brand new bathroom with shower. Removed old vanity and toilet and installed new one in old bathroom. Very accommodating helpful and pleasant.' },
    { n: 'Joleen Matchett', ctx: 'Drain cleaning · Great price', t: 'So happy with the service provided by Dan this morning. Called this morning, he came in a timely manner and got to fixing the issue right away. Will certainly be our go to plumber from now on.' },
    { n: 'Brent Carter', ctx: 'Care home', t: 'Unbelievable stand up guy. Knowledgeable and patient with my requests. Work is top notch! If you need a plumber and he’s available, do yourself a favour and hire DANCOR.' },
    { n: 'Philippe Gervais', ctx: 'Toilet, flange & kitchen sink', t: 'Dan did excellent work. He changed a toilet and flange as well as a kitchen sink. He was timely and responsive when it came to setting the appointment and showing up. The price was right and I will be having some more work for him in the near future.' },
    { n: 'Sabian Macdonald', ctx: 'Water pump · Great price', t: 'Had my water pump stop working suddenly and Dan was able to come same day diagnose and fix the problem, all around great service!' },
    { n: 'Lawrence Knight', ctx: 'Bathroom repipe · Great price', t: 'Had to Repipe my bathroom, did an excellent job no leaks. Fixed an issue with my shower. And was very fair with pricing.' },
    { n: 'Pat Deredin', ctx: 'Google review', t: 'Highly recommend, Dan came right away, easy to talk to and deal with, very professional and did great work at a good price!' },
    { n: 'Randy Johnson', ctx: 'Tub water supply', t: 'Dan did a great job fixing my tub’s water supply. He was very responsive and professional, and I wouldn’t hesitate to call him the next time I need some plumbing done.' },
    { n: 'Allan Malley', ctx: 'Double vanity install · Great price', t: 'Dan did a great job, he changed the single sink vanity in the bathroom to a double sink vanity. Very friendly, good communication.' },
    { n: 'Albert Ian Narboada', ctx: 'Drain cleaning', t: 'Very professional and obviously knows what he was doing. Fixed my clogged sinks in no time! Friendly and nice too! 5-star service!' },
    { n: 'Willie Larocque', ctx: 'Saturday night call', t: 'he came here to fix our plumbing on a saturday night, thank you! Did a great job and very professonial.' },
    { n: 'Dennis Hache', ctx: 'Pipe repair · Great price', t: 'Daniel was very quick in response and very polite and professional. I will recommend him to anyone who requires a plumber' },
    { n: 'Matt Hamilton', ctx: 'Toilets, leaks & water heater', t: 'Great guy. Great work ethic and fair prices.' },
    { n: 'beth curtis', ctx: 'Toilet repair · Great price', t: 'Terrific service; fast & efficient; friendly. Would definitely recommend 🙂' },
    { n: 'Ethan Green', ctx: 'Google review', t: 'quick response and good friendly service, Definitely would recommend!' },
    { n: 'Francois Albert', ctx: 'Translated from French', t: 'Very satisfied with Dancor’s services. I recommend him; he’s also a nice guy!' },
    { n: 'Melanie Legaspi', ctx: 'Google review', t: 'Very kind and very satisfied with the work, Highly recommend' },
  ],

  // ---- real job photos (Dancor's Google Business Profile) ----
  gallery: {
    k: 'The work',
    h: 'Proof in the <em>pipes.</em>',
    p: 'Real Dancor jobs. Not a stock photo in sight.',
    items: [
      { img: 'shower-black', cap: 'Glass shower, matte black hardware' },
      { img: 'freestanding-tub', cap: 'Freestanding tub install' },
      { img: 'rough-in-site', cap: 'New build, underground drains' },
      { img: 'vanity', cap: 'Vanity & faucet install' },
      { img: 'shower-tub', cap: 'Glass shower & soaker tub' },
      { img: 'shower-marble', cap: 'Walk-in glass shower' },
      { img: 'sewer-trench', cap: 'Dug, laid and backfilled' },
      { img: 'new-build-truck', cap: 'New construction rough-in' },
    ],
  },

  services: {
    k: 'What we do',
    h: 'From a dripping tap to a <em>brand-new build.</em>',
    items: [
      { t: 'Repairs & leaks', img: 'granite-sink', p: 'Drips, leaks, low pressure, a tub that won’t fill. Found fast and fixed properly.', tags: ['Leak detection & repair', 'Faucet & shower valves', 'Toilet repair', 'Pipe repair', 'Well pumps & water tanks'] },
      { t: 'Drains & sewer', img: 'drain-joists', p: 'Clogs cleared and sewer lines inspected with professional camera equipment to find blockages, roots and damage.', tags: ['Drain cleaning', 'Clogged sinks & toilets', 'Sewer camera inspection', 'Sewer line repair', 'Laundry & utility sinks'] },
      { t: 'Installs', img: 'water-heater', p: 'Water heaters, toilets and fixtures, installed level, sealed and done with precision.', tags: ['Water heaters', 'Toilets & flanges', 'Sinks, faucets & vanities', 'Shut-off valves', 'Disposals & dishwashers'] },
      { t: 'Renovations & new construction', img: 'shower-glass', p: 'Bathroom renovations, full repipes and new-build plumbing systems built to last.', tags: ['Bathroom renovations', 'Bathroom additions', 'Copper-to-PEX repipes', 'New construction rough-in', 'Underground drain lines'] },
    ],
  },

  about: {
    k: 'Who you’re letting in',
    h: 'Meet Dan. <em>He’s the one who answers.</em>',
    img: 'dan-portrait',
    alt: 'Dan MacPherson, owner of Dancor Plumbing, standing in a sewer-line trench on a Miramichi job',
    p: [
      'Dancor Plumbing is owned and operated by Dan MacPherson, a licensed plumbing contractor based in Chatham, Miramichi. When you call, you talk to Dan. When the truck pulls in, it’s Dan. When the job’s done, Dan’s the one asking if there’s anything else.',
      'His very first job as a business was a full copper-to-PEX replacement and a new well pump. A small leak popped up afterward. One quick call, and he was back to fix it. That customer left five stars. So has every customer who has reviewed Dancor since.',
      'Honest pricing, clean work, done right the first time. Around here that isn’t a slogan. It’s the whole business plan.',
    ],
    creds: ['Licensed plumbing contractor', 'Fully insured', 'Locally owned & operated', '5.0 on Google'],
  },

  area: {
    k: 'Where we work',
    h: 'Miramichi and <em>the North Shore.</em>',
    towns: ['Miramichi', 'Chatham', 'Douglastown', 'Nelson', 'Neguac', 'Baie-Sainte-Anne', 'Tracadie', 'Shediac', 'Moncton'],
    note: 'Not sure if you’re in range? Call and ask. If we can get there, we will.',
  },

  faq: [
    { q: 'Are you licensed and insured?', a: 'Yes. Dancor Plumbing is a licensed plumbing contractor, fully licensed and insured to provide professional plumbing services in Miramichi and the surrounding areas.' },
    { q: 'Do you handle emergencies?', a: 'Yes. We provide timely emergency plumbing repairs to stop the damage fast, including evenings and weekends. Call (506) 251-5574 and talk to Dan directly.' },
    { q: 'How do you keep pricing fair?', a: 'Clear, upfront pricing with no hidden fees. You’ll understand the cost before we start any work, every time.' },
    { q: 'How fast can you get here?', a: 'Often the same day. Customers have had Dan at the door in under 30 minutes. Call and you’ll get a real arrival time, not a window.' },
    { q: 'Do you do renovations and new construction?', a: 'Yes. Bathroom renovations and additions, copper-to-PEX repipes, and full new-construction plumbing from underground rough-in to finished fixtures.' },
    { q: 'Is my job too small?', a: 'Never. Dripping faucets, shut-off valves and running toilets are some of our favourite calls.' },
  ],

  cta: {
    k: 'Your move',
    h: 'Water where it shouldn’t be? <em>Call Dan.</em>',
    p: 'Skip the voicemail roulette. Talk to the licensed plumber who will actually do the work, get a straight price, and get it fixed right the first time.',
    checks: ['A real person answers', 'Price before work starts', 'Licensed & insured', 'On time, as scheduled', 'Clean-up included', 'One call brings him back'],
    ps: '<b>P.S.</b> Every review on this page is real and public on Google. Look us up, read all 45, then call <a href="tel:+15062515574">(506) 251-5574</a>.',
  },

  // Google map band above the footer
  locate: {
    k: 'Find us',
    h: 'Right here in <em>Miramichi.</em>',
    p: 'Dancor is based at 230 Duke Street in Chatham and serves all of Miramichi and the North Shore. You don’t need to come to us. Call, and Dan comes to you.',
    mapQuery: 'Dancor Plumbing, 230 Duke Street, Miramichi, NB E1N 1J3',
  },
};
