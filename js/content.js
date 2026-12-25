/* ---------- Subscription plans (demo pricing) ---------- */

/* ---------- Subscription plans (demo pricing) ---------- */
const PLANS = [
  {
    id: "individual", name: "Individual", count: 1, price: 1,999, badge: "",
    tagline: "Get started with one carefully chosen regional creator",
    benefits: [
      "Full roster access for 12 months",
      "Book any 1 creator, anytime within 1 year",
      "CCC contract and payment protection on your booking",
      "Transparent creator rate cards",
      "Campaign summary report",
      "AI Marketing Consultant: 20-day access"
    ],
    aiDays: 20
  },
  {
    id: "starter", name: "Starter", count: 3, price: 4,999, badge: "",
    tagline: "Try regional creator marketing with low commitment",
    benefits: [
      "Full roster access for 12 months",
      "Book any 3 creators, anytime within 1 year",
      "CCC contract and payment protection on every booking",
      "Transparent creator rate cards",
      "Campaign summary report per booking",
      "AI Marketing Consultant: 30-day access"
    ],
    aiDays: 30
  },
  {
    id: "growth", name: "Growth", count: 5, price: 7,499, badge: "Most popular",
    tagline: "For brands running regular regional campaigns",
    benefits: [
      "Full roster access for 12 months",
      "Book any 5 creators, anytime within 1 year",
      "Priority matching on every brief",
      "CCC contract and payment protection on every booking",
      "Shortlist assistance from the CCC team",
      "Detailed performance report per booking",
      "AI Marketing Consultant: 60-day access"
    ],
    aiDays: 60
  },
  {
    id: "scale", name: "Scale", count: 10, price: 12,999, badge: "Best value",
    tagline: "Lowest cost per booking for multi-city and always-on campaigns",
    benefits: [
      "Full roster access for 12 months",
      "Book any 10 creators, anytime within 1 year",
      "Dedicated CCC campaign coordinator",
      "Priority matching and early access to new creators",
      "Quarterly strategy call with a CCC marketer",
      "Detailed performance report per booking",
      "AI Marketing Consultant: 120-day access"
    ],
    aiDays: 120
  }
];
/* ---------- AI Marketing Consultant: sample regional knowledge (demo data) ---------- */
const AI_REGIONS = {
  hubballi: {
    name: "Hubballi\u2013Dharwad",
    trends: [
      "Uttara Karnataka dialect storytelling beats polished, neutral narration. Viewers respond to \u201cour language, our humour\u201d.",
      "Local-food trails (mirchi bajji, girmit, Dharwad peda, jolada rotti meals) with a \u201c3 spots in one reel\u201d format.",
      "Price-reveal hooks such as \u201cfull meal under \u20b9150\u201d drive saves and shares.",
      "Festival tie-ins around Ugadi, Ganesh Chaturthi, Dasara and Diwali.",
      "Fast, face-to-camera hooks in the first two seconds, with on-screen Kannada captions."
    ],
    prompts: [
      {
        id: "h1", label: "What content is working for restaurants in Hubballi\u2013Dharwad right now?",
        title: "Restaurant content in Hubballi\u2013Dharwad",
        blocks: [
          "<p>Here is what is performing for food and restaurant content in <b>Hubballi\u2013Dharwad</b> (sample insights for this demo):</p>",
          "<h4>What is working</h4><ul><li><b>Dialect-first storytelling.</b> Uttara Karnataka Kannada voiceovers and punchlines outperform polished English narration.</li><li><b>Food-trail formats.</b> Creators visiting three spots in one reel (mirchi bajji, girmit, Dharwad peda) get strong saves.</li><li><b>Price-reveal hooks.</b> \u201cFull meal under \u20b9150\u201d style openers drive shares.</li><li><b>Festival tie-ins.</b> Ugadi, Ganesh Chaturthi and Dasara specials get 2\u20133x the usual engagement.</li></ul>",
          "<h4>3 ideas for your restaurant</h4><ol><li><b>The \u20b999 Challenge:</b> a creator tries to finish a signature thali under a time limit.</li><li><b>Behind the tawa:</b> a 20-second look at how your most-ordered dish is made.</li><li><b>Local vs. Famous:</b> your dish against a well-known regional favourite, decided by passers-by.</li></ol>",
          "<h4>Who to book</h4><p>Food and vlog micro-creators (10K\u201350K followers) with 70%+ local audience. They convert better for walk-ins than larger, more general creators. <a href=\"roster.html\">Browse food creators in the roster</a>.</p>"
        ]
      },
      {
        id: "h2", label: "Write a 30-second reel script for a clothing store opening in Hubballi",
        title: "Clothing store opening reel script",
        blocks: [
          "<p>Here is a 30-second reel script for a clothing store opening in <b>Hubballi</b>, built around the formats that are working locally.</p>",
          "<h4>Script</h4><blockquote><p><b>0\u20133s \u2014 Hook (to camera, high energy)</b><br>\u201cHubballi! Yeh new store matte nimma hattira bandide. First 50 customers get a surprise.\u201d <i>(Creator delivers this in Uttara Karnataka Kannada.)</i></p><p><b>3\u201312s \u2014 Walkthrough</b><br>Quick cuts: entrance, festive section, trial room, price tags. On-screen text: \u201cSarees from \u20b9799\u201d, \u201cKurtas from \u20b9499\u201d.</p><p><b>12\u201322s \u2014 Social proof</b><br>Creator asks two shoppers: \u201cWhat did you pick?\u201d Keep it natural and unscripted.</p><p><b>22\u201330s \u2014 CTA</b><br>\u201cOpening offer this weekend only. Location pin in the caption, see you there.\u201d</p></blockquote>",
          "<h4>Production notes</h4><ul><li>Shoot vertical, natural light, one continuous walkthrough plus 3 cutaways.</li><li>Pin the location, add a WhatsApp number in the first comment.</li><li>Post Thursday evening to build weekend footfall.</li></ul>"
        ]
      },
      {
        id: "h3", label: "Which festivals should I plan campaigns around in Hubballi\u2013Dharwad?",
        title: "Festival campaign calendar",
        blocks: [
          "<p>These are the festival windows that matter most for local brands in <b>Hubballi\u2013Dharwad</b>, with suggested planning lead times (sample guidance for this demo).</p>",
          "<h4>Calendar</h4><ul><li><b>Ugadi (Mar\u2013Apr):</b> new-beginning offers, home and gold purchases. Plan 3 weeks ahead.</li><li><b>Ganesh Chaturthi (Aug\u2013Sep):</b> sweets, decor, electronics, events. Plan 4 weeks ahead.</li><li><b>Dasara and Diwali (Oct\u2013Nov):</b> the biggest retail window for clothing, jewellery, vehicles and food. Plan 5\u20136 weeks ahead.</li><li><b>Sankranti (Jan):</b> food, gifting and family content.</li><li><b>Wedding season (Nov\u2013Feb, Apr\u2013May):</b> jewellery, salons, photographers, caterers.</li></ul>",
          "<h4>How to use it</h4><p>Book creators two to three weeks before each window so content is live when search and intent peak. Pair one hero reel with 3\u20134 smaller creators for local reach.</p>"
        ]
      }
    ]
  },
  belagavi: {
    name: "Belagavi",
    trends: [
      "Border-town identity: Kannada, Marathi and Hindi mixed in one video feels native to Belagavi.",
      "Local-pride food content around kunda, kardantu and Belagavi\u2019s street food.",
      "College-crowd formats: campus life, exam-season relatability, hostel humour.",
      "Short comedy sketches with recognisable local characters.",
      "Weekend-getaway content that positions Belagavi\u2019s weather and nearby spots."
    ],
    prompts: [
      {
        id: "b1", label: "What humour works for Belagavi audiences?",
        title: "Humour that works in Belagavi",
        blocks: [
          "<p>Humour in <b>Belagavi</b> is shaped by its border-town identity (sample insights for this demo).</p>",
          "<h4>What lands</h4><ul><li><b>Code-switching.</b> Kannada, Marathi and Hindi in the same sketch. It feels like how people really talk.</li><li><b>Relatable local characters.</b> The tight-budget shopper, the over-protective parent, the hostel friend.</li><li><b>Food pride.</b> Playful rivalry about kunda, kardantu and local snacks.</li><li><b>Understatement.</b> Dry, deadpan punchlines outperform loud slapstick.</li></ul>",
          "<h4>What to avoid</h4><p>Overly \u201cBengaluru-style\u201d jokes and metro references. They read as outsider content and get skipped.</p>",
          "<h4>Brand angle</h4><p>Let a comedy creator play a local character who \u201cdiscovers\u201d your product in a relatable situation. Aim for a soft sell in the last five seconds.</p>"
        ]
      },
      {
        id: "b2", label: "Plan a one-week content calendar for a gym in Belagavi",
        title: "One-week gym content calendar",
        blocks: [
          "<p>Here is a one-week content plan for a gym in <b>Belagavi</b>, aimed at college students and young professionals.</p>",
          "<h4>7-day plan</h4><ul><li><b>Mon:</b> \u201cMonday motivation\u201d reel with a trainer, 15-second form tip.</li><li><b>Tue:</b> Member transformation story (with permission), Kannada voiceover.</li><li><b>Wed:</b> \u201cGym myths in Belagavi\u201d, a comedy skit with a local creator.</li><li><b>Thu:</b> Budget-diet carousel: meals under \u20b9100 using local ingredients.</li><li><b>Fri:</b> Limited-time membership offer reel, with a WhatsApp CTA.</li><li><b>Sat:</b> Group workout live or reel, tag participants.</li><li><b>Sun:</b> Trainer Q&amp;A on Stories, polls and quizzes.</li></ul>",
          "<h4>Suggested creator support</h4><p>One fitness micro-creator for the hero reel and one comedy creator for the Wednesday skit.</p>"
        ]
      },
      {
        id: "b3", label: "How should a real estate developer use creators in Belagavi?",
        title: "Real estate with creators in Belagavi",
        blocks: [
          "<p>Real estate buying in <b>Belagavi</b> is trust-led, so creator content works best when it feels like local advice rather than advertising.</p>",
          "<h4>Content formats</h4><ul><li><b>Neighbourhood guides:</b> \u201cWhere to live in Belagavi\u201d with commute, schools and hospitals.</li><li><b>Site tour reels:</b> a creator walks through the site and asks the sales team three honest questions.</li><li><b>Home-buyer stories:</b> short testimonials from families, shot at the property.</li><li><b>Budget explainers:</b> \u201cWhat \u20b940 lakh buys in Belagavi\u201d.</li></ul>",
          "<h4>Conversion setup</h4><p>Use a single WhatsApp number or form as the call to action, and track enquiries by creator using unique links or codes.</p>"
        ]
      }
    ]
  },
  vijayapura: {
    name: "Vijayapura",
    trends: [
      "Heritage-backed storytelling that uses Vijayapura\u2019s monuments as backdrops.",
      "Wedding-season content: jewellery, bridal wear, photographers.",
      "Hindi\u2013Kannada\u2013Urdu influenced language mix feels natural.",
      "Value-led offers perform better than premium positioning."
    ],
    prompts: [
      {
        id: "v1", label: "Ideas to promote a local jewellery store in Vijayapura",
        title: "Jewellery promotion in Vijayapura",
        blocks: [
          "<p>For a jewellery store in <b>Vijayapura</b>, content works best when it combines trust with occasion (sample insights for this demo).</p>",
          "<h4>Ideas</h4><ol><li><b>Bridal try-on series:</b> a creator tries three bridal sets and explains the craftsmanship and price range.</li><li><b>Purity explained:</b> a 20-second explainer on hallmarking and making charges. It builds trust.</li><li><b>Wedding-season countdown:</b> weekly reels featuring a set per week, culminating in an offer weekend.</li><li><b>Heritage backdrop:</b> shoot festive lookbooks at a local landmark with the owner\u2019s family story.</li></ol>",
          "<h4>Who to book</h4><p>Fashion and lifestyle creators with strong local audiences and female followers aged 22\u201340.</p>"
        ]
      },
      {
        id: "v2", label: "What content formats work for local events in Vijayapura?",
        title: "Event promotion formats",
        blocks: [
          "<p>For events in <b>Vijayapura</b>, the formats that work are simple and local (sample insights for this demo).</p>",
          "<ul><li><b>Countdown Stories:</b> 5 days, 3 days, 1 day with a poll and location sticker.</li><li><b>Creator invite reels:</b> a local creator personally invites followers and names the entry offer.</li><li><b>Live or same-day coverage:</b> 3 vertical clips posted during the event for FOMO.</li><li><b>Recap reel:</b> a 30-second highlight within 24 hours to build the next event\u2019s audience.</li></ul>"
        ]
      }
    ]
  },
  kalaburagi: {
    name: "Kalaburagi",
    trends: [
      "Kannada\u2013Hindi\u2013Urdu mix reflects the region\u2019s everyday speech.",
      "Education and coaching content is strong, with student-success stories and exam tips.",
      "Local food pride around jowar rotti and Kalaburagi tur dal.",
      "Relatable regional humour that plays on stereotypes with affection."
    ],
    prompts: [
      {
        id: "k1", label: "Content ideas for a coaching institute in Kalaburagi",
        title: "Coaching institute content",
        blocks: [
          "<p>Coaching institutes in <b>Kalaburagi</b> win on trust and visible results (sample insights for this demo).</p>",
          "<h4>Ideas</h4><ol><li><b>Topper stories:</b> short Kannada interviews with past students, filmed at the institute.</li><li><b>\u201cStudy with me\u201d sessions:</b> a creator studies for an hour with a timer. It builds a habit audience.</li><li><b>Exam-week tips:</b> 5 reels in 5 days with one practical tip each.</li><li><b>Parent-focused explainer:</b> how the institute tracks progress, fees, and safety.</li></ol>",
          "<h4>Conversion</h4><p>Offer a free demo class through a WhatsApp link in every post and track sign-ups by creator code.</p>"
        ]
      },
      {
        id: "k2", label: "Best formats for a local restaurant in Kalaburagi",
        title: "Restaurant formats in Kalaburagi",
        blocks: [
          "<p>For restaurants in <b>Kalaburagi</b>, regional food pride is your strongest hook (sample insights for this demo).</p>",
          "<ul><li><b>Signature-dish spotlight:</b> jowar rotti meals and local specials shot close-up with sound.</li><li><b>Family-table reels:</b> a creator brings family for a weekend lunch and reacts honestly.</li><li><b>Price-and-portion reveal:</b> show the complete meal and the bill.</li><li><b>Chef-story shorts:</b> the person behind the recipe and the story of the dish.</li></ul>"
        ]
      }
    ]
  }
};

/* Generic answer fragments for free-typed questions in the demo */
const AI_GENERIC = {
  script: function (region, topic) {
    return [
      "<p>Here is a starter script for <b>" + region + "</b>" + (topic ? " about \u201c" + topic + "\u201d" : "") + " (demo response).</p>",
      "<blockquote><p><b>Hook (0\u20133s):</b> A question your audience asks themselves, in local dialect.</p><p><b>Problem (3\u201310s):</b> Show the everyday frustration in one relatable scene.</p><p><b>Solution (10\u201322s):</b> Show your product or service in use, with one clear benefit and one price point.</p><p><b>CTA (22\u201330s):</b> Offer, location, and a WhatsApp number.</p></blockquote>",
      "<p>In the live product, this script is adapted to the region\u2019s current trends, humour and language mix.</p>"
    ];
  },
  festival: function (region) {
    return [
      "<p>Key festival windows to plan around in <b>" + region + "</b> (demo response):</p>",
      "<ul><li><b>Ugadi:</b> new-beginning offers, plan 3 weeks ahead.</li><li><b>Ganesh Chaturthi:</b> sweets, decor, events, plan 4 weeks ahead.</li><li><b>Dasara and Diwali:</b> the largest retail window, plan 5\u20136 weeks ahead.</li><li><b>Sankranti and wedding season:</b> gifting, jewellery, salons, caterers.</li></ul>"
    ];
  },
  general: function (region, trends, topic) {
    return [
      "<p>Here is a starting point for <b>" + region + "</b>" + (topic ? " on \u201c" + topic + "\u201d" : "") + " (demo response).</p>",
      "<h4>What is working in " + region + "</h4><ul>" + trends.slice(0, 3).map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>",
      "<h4>3 ideas to try</h4><ol><li>A creator-led \u201cday in the life\u201d featuring your business in a local setting.</li><li>A price or offer reveal with a clear, time-limited call to action.</li><li>A customer-story short filmed on-site in the local language.</li></ol>",
      "<p>In the live product, answers are built from current regional trend data and tailored to your business. Try one of the suggested questions to see a full sample.</p>"
    ];
  }
};

/* Sidebar history (demo): opens the matching sample conversation */
const AI_HISTORY = [
  { region: "hubballi", prompt: "h1", label: "Restaurant content, Hubballi" },
  { region: "belagavi", prompt: "b2", label: "Gym calendar, Belagavi" },
  { region: "vijayapura", prompt: "v1", label: "Jewellery promo, Vijayapura" },
  { region: "kalaburagi", prompt: "k1", label: "Coaching ideas, Kalaburagi" }
];
