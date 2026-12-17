// All copy harvested from sethupathy.com (Oct 2026), lightly edited for spelling and grammar.

const ADDRESS = 'No. 242, Sowma Complex, Ground Floor, Cross Cut Road, 2nd Street, Gandhipuram, Coimbatore 641012'

export const company = {
  name: 'Sethupathy Goldcorp',
  tagline: 'Gold · Finance · Jewellers',
  // Primary number, used for the header call button and WhatsApp.
  phone: '+91 96005 29999',
  phoneRaw: '+919600529999',
  phones: [
    { label: 'Landline', display: '0422 249 3434', raw: '+914222493434' },
    { label: 'Mobile', display: '+91 96005 29999', raw: '+919600529999' },
    { label: 'Mobile', display: '+91 99433 99352', raw: '+919943399352' },
  ],
  whatsapp: '919600529999',
  email: 'info@sethupathy.com',
  gstin: '33CHSPK9593H1ZK',
  address: ADDRESS,
  addressLines: ['No. 242, Sowma Complex, Ground Floor', 'Cross Cut Road, 2nd Street, Gandhipuram', 'Coimbatore 641012, Tamil Nadu'],
  area: 'Gandhipuram, Coimbatore',
  facebook: 'https://www.facebook.com/sethupathy.goldcorp.9',
  mapEmbed: 'https://maps.google.com/maps?q=' + encodeURIComponent('Sowma Complex, Cross Cut Road, Gandhipuram, Coimbatore 641012') + '&z=17&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Sowma Complex, Cross Cut Road, Gandhipuram, Coimbatore 641012'),
  about:
    'Sethupathy is a Coimbatore group with three divisions: Sethupathy Gold buys and sells gold, silver and diamonds, Sethupathy Finance offers gold loans and loan takeovers, and Sethupathy Jewellers is our gold jewellery showroom with monthly chits and Digi Gold.',
}

export const divisions = [
  {
    id: 'gold',
    name: 'Sethupathy Gold',
    path: '/sethupathy-gold',
    icon: 'Coins',
    tagline: 'Gold buying and selling',
    short: 'Buying and selling second-hand gold, gold buyback, and silver and diamond buying.',
    intro: [
      'Sethupathy Gold buys and sells second-hand gold at fair, transparent prices. Every piece is weighed on Mettler Toledo scales and tested by XRF spectrometer, and you are paid on the spot.',
      'We also buy silver and diamonds, and our EMI buyback option lets you sell today and take your jewellery back in monthly instalments.',
    ],
    image: '/img/hero-necklace.webp',
  },
  {
    id: 'finance',
    name: 'Sethupathy Finance',
    path: '/sethupathy-finance',
    icon: 'Landmark',
    tagline: 'Gold loans and takeovers',
    short: 'Gold loans against your jewellery, and takeover of gold loans from other lenders.',
    intro: [
      'Sethupathy Finance offers gold loans against your jewellery, with transparent XRF-tested valuation.',
      'Already have a gold loan elsewhere? We take over gold loans from banks and finance companies across Coimbatore, Tirupur, Pollachi and Mettupalayam.',
    ],
    image: '/img/release-bars.webp',
  },
  {
    id: 'jewellers',
    name: 'Sethupathy Jewellers',
    path: '/sethupathy-jewellers',
    icon: 'Gem',
    tagline: 'Gold jewellery showroom',
    short: 'Our gold jewellery showroom, monthly jewellery chits and the Digi Gold scheme.',
    intro: [
      'Sethupathy Jewellers is our gold jewellery showroom, with hallmarked gold jewellery for every occasion.',
      'Save towards your next piece with our monthly jewellery chits, or build your gold month by month with Digi Gold.',
    ],
    image: '/img/gal-temple.webp',
  },
]

export const services = [
  { slug: 'gold', division: 'gold', path: '/gold', title: 'Second-hand Gold Buying & Selling', nav: 'Gold Buying & Selling', short: 'Instant cash for jewellery, bars and coins, and quality second-hand gold to buy.', icon: 'Coins', image: '/img/gold-pendant.webp' },
  { slug: 'emi', division: 'gold', path: '/emi-buyback', title: 'Gold Buy Back', nav: 'Gold Buy Back', short: 'Sell today and buy your jewellery back in monthly instalments.', icon: 'CalendarClock', image: '/img/emi-bangles.webp' },
  { slug: 'silver', division: 'gold', path: '/silver', title: 'Silver Buying', nav: 'Silver Buying', short: 'Sell old silver articles, bars and coins at a fair, tested price.', icon: 'Gem', image: '/img/silver-bracelet.webp' },
  { slug: 'diamond', division: 'gold', path: '/diamond', title: 'Diamond Buying', nav: 'Diamond Buying', short: 'Diamond jewellery, loose stones and solitaires, bought on a conditional basis.', icon: 'Diamond', image: '/img/diamond-pear.webp' },
  { slug: 'loan', division: 'finance', path: '/gold-loan', title: 'Gold Loan', nav: 'Gold Loan', short: 'A loan against your gold jewellery, valued transparently by XRF testing.', icon: 'HandCoins', image: '/img/takeover-coins.webp' },
  { slug: 'takeover', division: 'finance', path: '/gold-loan-takeover', title: 'Gold Loan Takeover', nav: 'Gold Loan Takeover', short: 'We take over or release your gold loan from any bank or finance company.', icon: 'ArrowLeftRight', image: '/img/release-bars.webp' },
  { slug: 'jewellery', division: 'jewellers', path: '/jewellery', title: 'Gold Jewellery Showroom', nav: 'Jewellery Showroom', short: 'Hallmarked gold jewellery for every occasion.', icon: 'Gem', image: '/img/gal-choker.webp' },
  { slug: 'chits', division: 'jewellers', path: '/jewellery-chits', title: 'Monthly Jewellery Chits', nav: 'Monthly Jewellery Chits', short: 'Save a fixed amount every month towards your next piece of jewellery.', icon: 'CalendarRange', image: '/img/hero-jhumka.webp' },
  { slug: 'digigold', division: 'jewellers', path: '/digi-gold', title: 'Digi Gold Scheme', nav: 'Digi Gold', short: 'Build physical 24K 999 gold in your account, from as little as 1 gram.', icon: 'Layers', image: '/img/gold-bars.webp' },
]

export const servicesOf = (id) => services.filter((s) => s.division === id)
export const divisionOf = (path) => {
  const svc = services.find((s) => s.path === path)
  return divisions.find((d) => d.path === path || d.id === svc?.division)
}

/** Copy for the newer service pages. Details such as interest rates and chit terms are not
 *  published here on purpose: visitors are asked to contact the showroom for current terms. */
export const servicePages = {
  loan: {
    eyebrow: 'Sethupathy Finance · Gold Loan',
    title: 'A gold *loan*, done right.',
    lead: 'Get funds against your gold jewellery, with valuation you can see and trust.',
    intro: [
      'Sethupathy Finance offers loans against your gold jewellery. Your gold is weighed on Mettler Toledo scales and its purity measured by XRF spectrometer, so the value is clear before you sign anything.',
      'Your jewellery is held securely until the loan is repaid. For current rates and loan terms, call us or visit our Gandhipuram office.',
    ],
    highlights: [
      { icon: 'Scale', title: 'Transparent valuation', text: 'Weighed on Mettler Toledo scales and tested by XRF in front of you.' },
      { icon: 'ShieldCheck', title: 'Safe custody', text: 'Your jewellery is held securely until you repay.' },
      { icon: 'FileCheck2', title: 'Simple paperwork', text: 'One photo ID and one address proof to get started.' },
      { icon: 'Zap', title: 'Quick disbursal', text: 'Funds by cash*, IMPS, NEFT or RTGS once your loan is approved.' },
    ],
    steps: [
      { title: 'Bring your jewellery and KYC', body: 'Visit our office with your gold jewellery, one photo ID and one address proof.' },
      { title: 'Valuation in front of you', body: 'We weigh your jewellery and test its purity by XRF spectrometer, then explain the loan amount available.' },
      { title: 'Receive your funds', body: 'Once you accept the terms, the loan is disbursed and your jewellery is held in safe custody until repayment.' },
    ],
    image: '/img/takeover-coins.webp',
  },
  jewellery: {
    eyebrow: 'Sethupathy Jewellers · Showroom',
    title: 'Gold jewellery, *hallmarked* and honest.',
    lead: 'Visit our showroom for gold jewellery you can wear with confidence.',
    intro: [
      'Gold is precious, so its purity matters. At Sethupathy Jewellers we sell hallmarked gold jewellery, and we can verify its purity in-store by XRF spectrometer.',
      'We also offer 24-carat 999 gold coins in 1 gram and 2 gram sizes, and a buyback on jewellery bought from our store at the day’s market price*.',
    ],
    highlights: [
      { icon: 'BadgeCheck', title: 'Hallmarked gold', text: 'Only buy hallmarked gold, and know exactly what you are paying for.' },
      { icon: 'Microscope', title: 'Purity you can check', text: 'Every piece can be verified by XRF spectrometer in-store.' },
      { icon: 'Repeat', title: 'Buyback assured', text: 'Buyback on jewellery bought from us, at the day’s market price*.' },
      { icon: 'Coins', title: '24K gold coins', text: 'Pure 24-carat, 999 gold coins in 1 g and 2 g.' },
    ],
    image: '/img/gal-choker.webp',
  },
  chits: {
    eyebrow: 'Sethupathy Jewellers · Monthly Chits',
    title: 'Save monthly. *Shine* on the day.',
    lead: 'Plan your next piece of jewellery with a fixed monthly saving.',
    intro: [
      'Our monthly jewellery chits help you save a fixed amount every month towards gold jewellery from Sethupathy Jewellers.',
      'At the end of the plan, choose your jewellery at our showroom using your savings. For current plans, durations and benefits, please call us or visit the showroom.',
    ],
    highlights: [
      { icon: 'CalendarRange', title: 'Fixed monthly saving', text: 'Pay a set amount each month, at your own pace.' },
      { icon: 'Gem', title: 'Redeem for jewellery', text: 'Use your savings for jewellery at our showroom.' },
      { icon: 'BadgeCheck', title: 'Hallmarked pieces', text: 'Choose from hallmarked gold jewellery.' },
      { icon: 'Receipt', title: 'Clear records', text: 'Every instalment is receipted and recorded.' },
    ],
    steps: [
      { title: 'Enrol at the showroom', body: 'Visit Sethupathy Jewellers with your photo ID and address proof and choose a plan.' },
      { title: 'Pay every month', body: 'Pay your monthly instalment at the showroom or by bank transfer.' },
      { title: 'Choose your jewellery', body: 'At the end of the plan, pick your jewellery and redeem your savings.' },
    ],
    image: '/img/hero-jhumka.webp',
  },
  digigold: {
    eyebrow: 'Sethupathy Jewellers · Digi Gold',
    title: 'Build real *gold*, gram by gram.',
    lead: 'Accumulate physical 24K 999 gold in your account, from as little as 1 gram.',
    intro: [
      'Digi Gold is for anyone who wants to invest in physical gold bullion, in small or large quantities, as an investment or for their own use. Buy gold at your own pace and accumulate it over time.',
      'Simply transfer funds to our bank account and the equivalent amount of 24kt 999 gold is accumulated in your account. We are the custodians of your gold, and you can collect it whenever you want.',
    ],
    highlights: [
      { icon: 'Coins', title: 'Real, physical gold', text: 'Unlike an ETF, physical gold accumulates in your account.' },
      { icon: 'Layers', title: 'From 1 gram', text: 'The minimum is 1 gram, with no maximum.' },
      { icon: 'BadgeIndianRupee', title: 'No added charges', text: 'No wastage, making or die charges.' },
      { icon: 'HandCoins', title: 'Collect or cash out', text: 'Collect Suisse 24KT 999 gold, or take cash at the buying price.' },
    ],
    steps: [
      { title: 'Register once', body: 'Visit our office with your photo ID and address proof and register. You receive a customer ID.' },
      { title: 'Transfer any time', body: 'Transfer any amount to our bank account. The equivalent 24kt 999 gold is added to your account.' },
      { title: 'Collect when ready', body: 'Once you have accumulated enough, collect your gold or choose cash at the current buying price.' },
    ],
    faqGroup: 'investing',
    image: '/img/gold-bars.webp',
  },
}

export const home = {
  welcome: {
    title: 'We buy your gold!',
    body: 'Sethupathy Goldcorp will buy your gold at the most advantageous conditions. As the only company in the region, we offer you a price up to 3% under the current world market price. In our purity guide we give you an overview of current prices for the most common purities.',
  },
  pillars: [
    {
      icon: 'TrendingUp',
      title: 'Up to 3% under the market price',
      body: 'We buy your gold at the most advantageous conditions, up to 3% under the current market price. When you sell 24-carat gold in volumes over 3 kg, we buy it from you even more favourably.',
    },
    {
      icon: 'Banknote',
      title: 'Money for gold, immediately',
      body: 'The price of gold changes constantly on the world market. We pay for your gold immediately and in cash, according to the current market rate at that moment.',
    },
    {
      icon: 'BadgeCheck',
      title: 'Any form, any purity',
      body: 'We buy gold in any of its forms or purities, such as investment bars, investment coins or fractional gold, for the best price in the region.',
    },
  ],
}

export const stats = [
  { value: 20, suffix: '+', label: 'Years of valuator experience' },
  { value: 3, suffix: '%', prefix: '≤', label: 'Under world market price' },
  { value: 1, suffix: ' min', label: 'Typical XRF test per article' },
  { value: 0, suffix: '', label: 'Making charges or wastage when you buy', display: 'Zero' },
]

export const why = [
  { icon: 'ScanSearch', text: 'Transparent evaluation' },
  { icon: 'TrendingUp', text: 'Highest price offered in the market' },
  { icon: 'Gem', text: 'All kinds of gold jewellery' },
  { icon: 'Cpu', text: 'Computerised testing' },
  { icon: 'ShieldCheck', text: 'Complete privacy for your transactions' },
  { icon: 'Wallet', text: 'Flexible payment methods and cash payout' },
]

export const about = {
  sections: [
    {
      icon: 'BadgeIndianRupee',
      title: 'What price will I get for my gold?',
      body: 'Sethupathy Goldcorp will buy your gold at the most advantageous conditions. As the only company in the region, we offer you a price 3% under the current world market price. In our purity guide we give you an overview of current prices for the most common purities.',
    },
    {
      icon: 'Banknote',
      title: 'Cash for gold, immediately',
      body: 'Sethupathy Goldcorp pays for your gold immediately and in cash. When we calculate the value of your gold, we start from the current world market price. We buy your gold at the most advantageous conditions in the region, at a price 3% under the world market.',
    },
    {
      icon: 'Microscope',
      title: 'Purity of gold',
      body: "Don't know how to determine the purity of your gold? Never mind. At Sethupathy Goldcorp we determine the purity of your gold with the most modern spectrometers, free of charge. Testing is free when it is followed by a transaction between you and Sethupathy Goldcorp. Otherwise, it is charged according to the current price list. Gold may be melted while determining purity, so a one-time change of shape is part of this process.",
    },
    {
      icon: 'Layers',
      title: 'Which gold will we buy from you?',
      body: 'We buy your gold at the most advantageous conditions in any of its forms. It can be fractional gold, gold coins, investment bars or any other form.',
    },
  ],
}

export const gold = {
  headline: 'Instant cash for your gold, and quality second-hand gold to buy',
  intro: [
    'We buy gold in the form of jewellery, bars and coins. If you want to convert your gold to cash, please visit our office. We have streamlined our trading procedure with a level of professionalism you will not find with pawn brokers and merchants.',
    'Gold is purchased based on its weight and purity, using the best valuation technology available. Our weighing scales are German-made Mettler Toledo, the best in the industry. We use state-of-the-art MXGT PXI XRF spectrometer gold testing machines, and our valuators have 20 years of experience in this industry.',
  ],
  steps: [
    {
      title: 'Gather your gold',
      body: 'Collect all the gold pieces you want to sell, along with any bills for the ornaments. Bills are not mandatory, but they act as a reference point for weights and purities.',
    },
    {
      title: 'Evaluation and XRF test',
      body: 'Visit our office and present your gold. Once the pieces and weights are recorded, we give you an initial estimate. On your approval we test the gold with our XRF spectrometer to find the exact purity. Stones, beads, enamel and wax have no value. Each article takes up to a minute to test.',
    },
    {
      title: 'Instant payment',
      body: 'The valuator logs the test results into our system and an auto-generated final valuation report is shown. On your acceptance, payment is made instantly by cash*, IMPS, NEFT or RTGS.',
    },
  ],
  priceText: [
    'Gold is a precious commodity traded on exchanges all over the world. Like any other commodity or equity, its price is subject to volatility. The London and New York markets play a major role in determining gold prices worldwide.',
    'At Sethupathy Goldcorp we fix our selling and buying price based on international and local markets.',
  ],
  whatsappCode: 'GOLD',
  instantCash: [
    'Gold is an integral part of our heritage and culture. Passed on as an heirloom and treasured as an investment, gold jewellery is often sold for financial reasons. There are many places to buy gold jewellery, but when it comes to selling it, your options are limited. All too often, people are misled by local jewellers and lose out on the value of their gold.',
    'Sethupathy Goldcorp is the first professional company in India to purchase gold at fair and transparent prices. We use internationally accepted standards and the latest technology to evaluate your precious ornaments. Many showrooms will buy your jewellery, but we provide the best rates, and we guarantee our price is the best and most honest.',
  ],
  beware: {
    title: 'Buyer beware',
    lead: "Gold is precious, so don't let yourself be fooled!",
    body: 'Many of us buy gold as an investment, so it is very important to be sure of its purity before you buy. Jewellers sometimes sell a lower caratage of gold as a higher one. You only find out you were cheated when you try to sell, and by then it is too late. Save yourself the hassle and only buy hallmarked gold.',
  },
  trusted: [
    "Don't sell your gold for less. Sethupathy Goldcorp offers a 100% satisfaction guarantee. We deal in all kinds of gold jewellery, whether yellow, white or rose, in every caratage, and assure the best price in the market.",
    'We also buy gold coins and other collector’s items. Our experts evaluate all kinds of gold products: fine jewellery, broken pieces, scrap gold, coins and bullion, offering the highest price in the market for all your valuables.',
    'Although we deal primarily in gold, we also deal in silver. Our prices benchmark us as the premium buyer of gold in Coimbatore. Whether you need instant cash, or want 1 gram or 2 gram gold coins in pure 24-carat gold, Sethupathy Goldcorp is your best bet.',
  ],
  payments: [
    { icon: 'Banknote', title: 'Cash payout', note: 'Charges applicable' },
    { icon: 'Zap', title: 'IMPS transfer', note: 'Charges applicable' },
    { icon: 'Landmark', title: 'NEFT transfer', note: 'Direct to your bank account' },
    { icon: 'Building2', title: 'RTGS transfer', note: 'For amounts of ₹2,00,000 or more' },
  ],
  paymentNote: 'Please provide a cancelled cheque for your bank account if you wish to receive payment by online transfer.',
}

export const silver = {
  headline: 'Sell your old silver articles, bars and coins',
  intro: [
    'We buy silver in the form of articles, bars and coins. If you want to convert your silver to cash, please visit our office. We have streamlined our trading procedure with a level of professionalism you will not find with pawn brokers and merchants.',
    'Silver is purchased based on its weight and purity, using the best valuation methods. Our valuators have more than 20 years of experience in this industry.',
  ],
  note: 'We do not buy silver leg chains or toe rings because of their low purity.',
  steps: [
    {
      title: 'Gather your silver',
      body: 'Collect all the silver articles you want to sell, along with any bills. Bills are not mandatory, but they act as a reference point for weights and purities.',
    },
    {
      title: 'Evaluation and acid test',
      body: 'Visit our office and present your silver. Once the pieces and weights are recorded, we give you an initial estimate. On your approval we use an acid test to find the purity. Stones, beads, enamel and wax have no value, and the acid test may discolour the tested area. Each article takes up to a minute.',
    },
    {
      title: 'Instant payment',
      body: 'The valuator logs the test results into our system and an auto-generated final valuation report is shown. On your acceptance, payment is made instantly by cash*, IMPS, NEFT or RTGS.',
    },
  ],
  priceText: [
    'Silver is a precious commodity traded on exchanges all over the world. Like any other commodity or equity, its price is subject to volatility. The London and New York markets play a major role in determining silver prices worldwide.',
    'At Sethupathy Goldcorp we fix our selling and buying price based on international and local markets.',
  ],
  whatsappCode: 'SILV',
}

export const diamond = {
  headline: 'Sell diamond jewellery and solitaires',
  caution:
    'Unlike gold and silver, selling diamonds or diamond-studded jewellery may not be a good proposition. Diamonds generally depreciate based on their cut, colour and clarity. Please check with your jeweller before making any transaction.',
  criteria: [
    { label: 'Clarity', values: ['FL', 'IF', 'VVS', 'VS'] },
    { label: 'Colour', values: ['D', 'E', 'F', 'G', 'H'] },
    { label: 'Cut', values: ['Excellent', 'Very Good'] },
  ],
  intro: [
    'We buy diamond jewellery, loose stones and solitaires on a conditional basis. We make an offer only if we are satisfied with the cut, colour, clarity and design.',
    'Diamond certification should be provided for valuation. If you do not have a certificate, we evaluate based on our experience, and you may be asked to get it certified if the need arises.',
    'If you have a certificate, send a picture of the jewellery, certificate and bill on WhatsApp to +91 96005 29999 or email it to info@sethupathy.com. We will confirm whether we can make you an offer.',
  ],
  steps: [
    {
      title: 'Gather pieces and certificates',
      body: 'Collect all the diamond pieces you want to sell, along with their bills and certificates. These are not mandatory, but they act as a reference point for weights and purities.',
    },
    {
      title: 'In-store evaluation',
      body: 'Visit our office and present your diamond jewellery. Once the pieces and weights are recorded, we give you an initial estimate. On your approval we test the gold with our XRF spectrometer. Evaluation time varies with the number of diamonds in each article.',
    },
    {
      title: 'Instant payment',
      body: 'The valuator logs the data into our system and an auto-generated final valuation report is shown. On your acceptance, payment is made instantly by cash*, IMPS, NEFT or RTGS.',
    },
  ],
  prices: [
    'Diamonds are measured in carats. One carat equals 100 cents, or 200 milligrams. The price per carat varies with cut, colour and clarity.',
    'Diamonds are generally set in 14 or 18 karat gold. The value of the gold is considered separately in the valuation.',
  ],
}

export const emi = {
  headline: 'Sell today. Buy it back, month by month.',
  intro:
    'Preserve sentimental value by choosing the buyback option when you sell your gold jewellery. Sell your jewellery today and buy it back by repaying monthly. Once you repay the entire amount, you take back your jewellery without any hassle.',
  note: 'You must enrol for this option at the time of selling. Please check the terms and conditions to use this facility.',
  steps: [
    {
      title: 'Gather your gold',
      body: 'Collect all the gold pieces you want to sell, along with any bills. Bills are not mandatory, but they act as a reference point for weights and purities.',
    },
    {
      title: 'Evaluation and XRF test',
      body: 'Visit our office and present your gold. Once the pieces and weights are recorded, we give you an initial estimate. On your approval we test the gold with our XRF spectrometer to find the exact purity. Stones, beads, enamel and wax have no value.',
    },
    {
      title: 'Convert to buyback',
      body: 'The valuator logs the results and an auto-generated final valuation report is shown. Tell the valuator you want to convert this to a buyback, and it will be arranged.',
    },
  ],
  terms: [
    { icon: 'Gem', text: 'Applies to gold and diamond jewellery only' },
    { icon: 'IndianRupee', text: 'For valuations above ₹1 lakh' },
    { icon: 'CalendarRange', text: 'Tenure of 3 or 6 months' },
    { icon: 'Repeat', text: 'Payments in monthly instalments' },
    { icon: 'Receipt', text: 'Service charges and GST apply' },
    { icon: 'AlertTriangle', text: 'Missed due dates mean the gold will be liquidated' },
  ],
}

export const faq = [
  {
    id: 'selling',
    label: 'Selling',
    items: [
      ['What are the benefits of selling through Sethupathy Goldcorp?', 'We give you the highest commodity price, professional and computerised valuation, and instant payment.'],
      ['How is valuation done and how long does it take?', 'Valuation is no longer a complex procedure. We use the latest computerised XRF testing, and an acid test for silver articles. A basic test takes up to a minute per article.'],
      ['Do you charge for testing and valuation?', "Estimation is free. If you only want a valuation and don't want to sell, the charge is ₹100 per test, or ₹200 per test with a report."],
      ['How do you determine the value of a commodity?', 'It is very simple: weight × purity percentage × buying rate = value. Value minus charges = net value.'],
      ['What else will be deducted?', 'The weight of stones, beads and enamel, and melt charges, are deducted in the valuation.'],
      ['Will my ornaments get damaged by testing?', 'No. Your ornaments are not damaged by a computerised XRF test. Only if we feel a melt test is required will the ornament be melted and tested.'],
      ['How will I be paid?', 'All payments follow our company guidelines, by cash*, NEFT, IMPS or RTGS. *Subject to statutory guidelines.'],
      ['What documents are required to sell gold ornaments?', 'One photo ID and one address proof from the following: driving licence, passport, ration card, election ID, work ID, telephone bill, mobile bill, property sale deed, etc.'],
      ["I'm not a local resident. Can I sell ornaments, and what documents are required?", 'Yes, by providing one photo ID, one local address proof and one native address proof.'],
      ['Once sold, can I buy back my ornaments later?', 'No. We melt gold for purification immediately, so we cannot resell it. If you opted for the EMI buyback scheme, you can retrieve your jewellery.'],
      ['Some buyers charge zero or low service charges. Why does Sethupathy Goldcorp charge more?', 'Many gold buyers attract customers with very attractive offers, but no business can run without a profit. These buyers lower the stated purity of the gold to cover their charges, which we feel is a corrupt practice. At Sethupathy Goldcorp we follow ethical procedures, and service charges are levied fairly and separately.'],
      ['Can I sell gold or silver belonging to a relative, neighbour or friend?', 'No. You can sell gold, silver or diamonds that belong to you, your spouse or your parents, with their consent.'],
      ['I am 18 to 21 years old. Can I sell my jewellery?', 'If you are between 18 and 21, you need consent from your parents or legal guardian. We require a written letter plus their photo ID and address proof. We have a strict no-minors policy and do not purchase from anyone under 18.'],
      ['What quantities can I sell? Can I sell broken or damaged jewellery?', 'No quantity is too small or too big for us. Yes, we purchase broken and damaged gold jewellery.'],
      ['Do you purchase white gold?', 'Yes. We purchase white, rose, pink and yellow gold, as long as it is gold.'],
      ['Can I get paid by NEFT or RTGS?', 'Yes. Below ₹2 lakhs by NEFT and above ₹2 lakhs by RTGS. We need the name as per bank records, account number and type, IFSC code, bank name and branch. Your cheque book contains all of this.'],
    ],
  },
  {
    id: 'buying',
    label: 'Buying',
    items: [
      ['What are the benefits of buying through Sethupathy Goldcorp?', 'The lowest price for 24kt 999 Suisse gold, with no wastage, making charges or added premium.'],
      ['Do you buy back or exchange jewellery bought from your store?', "Definitely yes. We provide a buyback based on the day's market price*."],
      ['What are your making charges and wastage?', 'Zero making charges and zero wastage.'],
      ['Do I need to submit ID and address proof to purchase?', 'Yes. As per the latest central government mandate, all cash purchases above ₹2 lakhs for bullion and ₹5 lakhs for jewellery require PAN. TCS applies, but can be avoided by paying via cheque, NEFT, RTGS or IMPS.'],
      ['How can I find the prices of gold and silver?', 'Just message GOLD or SILVER to 96005 29999 to get the latest spot price.'],
      ['What is the tax on purchases?', 'GST on gold jewellery and bullion is currently 3%, subject to change by government notification.'],
    ],
  },
  {
    id: 'release',
    label: 'Gold release',
    items: [
      ['Can you release gold already pledged with a bank or finance company?', 'Yes. We release gold pledged with banks, Muthoot, Manappuram, IIFL, Kosamattam Finance, Popular Finance, pawn brokers and others.'],
      ['How does this work, and how do I proceed?', 'First get the release amount (principal plus interest) from your banker or financier. Then visit us with your pledge receipts, ID, address proof and cheque book. Our evaluation team verifies the details and advises whether releasing is worthwhile. If there is a benefit, we arrange the release immediately.'],
      ['How long will this take, and will I be paid instantly?', 'Once we release the gold, it is brought to our office and final settlement is made after evaluation.'],
      ['What is the minimum quantity for a gold release?', 'The minimum quantity is 30 grams.'],
      ['Can I keep part of the gold that has been released?', 'Yes, but you need to inform us before the transaction.'],
      ['What if I am not satisfied with the valuation after release?', 'Before releasing, we give you an estimate based on the details you provide. If you are not satisfied with the valuation after release, you repay the amount we advanced plus 5% of the released value.'],
      ['What if the gold is worth less than the released value?', 'This can happen. Make sure you give correct information on weight, purity, and stone, bead and wax content before release, as these facts determine the value. If the value turns out lower than the released value, you pay the difference.'],
      ['Can you release my gold loan from multiple locations?', 'Yes. We release gold from multiple locations within Coimbatore, Tirupur, Pollachi and Mettupalayam limits.'],
      ['Are there additional service charges for this service?', 'No, this service is free. Only if you choose not to sell after the release is 5% of the release amount charged as a service charge.'],
      ['Will your representative accompany me to the bank or finance company?', 'Yes. You authorise our representative to release the gold on your behalf. They deposit the cash with the financier and collect the gold in your presence, then accompany you to our office for final valuation and settlement.'],
    ],
  },
  {
    id: 'buyback',
    label: 'Gold buyback',
    items: [
      ['What is the buyback option?', 'A simple option to buy back your gold. Normally Sethupathy Goldcorp refines the gold it collects day to day. If you opt for buyback, your gold is not melted and is put on hold.'],
      ['Who is eligible?', 'Gold and diamond jewellery with a valuation above ₹1 lakh. Enrol at the time of selling.'],
      ['What tenure can I choose?', 'Three or six months, repaid in monthly instalments. Service charges and GST apply.'],
      ['What if I miss a due date?', 'Payments must be made on the respective due dates, or the gold will be liquidated.'],
    ],
  },
  {
    id: 'investing',
    label: 'Investing',
    items: [
      ['Who is eligible, and how does this investment work?', 'Anyone who wants to invest in physical gold bullion in small or large quantities, as an investment or for their own use. You buy gold at your own pace and accumulate it periodically. We offer no schemes or benefits, as these are barred by the RBI. Simply transfer funds to our bank account and the equivalent amount of 24kt 999 gold is accumulated in your account.'],
      ['What are the benefits of this investment?', 'You get gold at the lowest price, with no wastage, making or die charges. Our rates are much lower than banks, retailers and e-tailers, and you also get a buyback facility.'],
      ['How is this different from an ETF?', 'Very different. An ETF is paper only, with no physical gold. Here, physical gold accumulates in your account.'],
      ['When can I collect the accumulated gold?', 'Whenever you want. We are only the custodians of your gold. Once you have accumulated a fair quantity, let us know and collect it.'],
      ['How do I enrol?', 'Visit our office with your photo ID and address proof and register the first time. After that, you transact by transferring the amount to our bank account.'],
      ['What is the minimum and maximum I can invest at one time?', 'The minimum is 1 gram. There is no maximum.'],
      ['What type of gold will I get when I collect?', 'Suisse gold, 24KT, 999 purity.'],
      ["How do I check Sethupathy Goldcorp's selling price?", 'Once registered, you get a customer ID, and your registered mobile number can be used to request gold rates by SMS.'],
      ['What if I want to withdraw?', 'This is not a scheme. We only accumulate and hold gold on your behalf. Once you take your gold, the transaction is complete.'],
      ['Can I get cash instead of the gold I have accumulated?', 'Yes, at the current market buying price.'],
      ['Is GST involved?', 'Yes. GST, currently 3%, applies to the total value.'],
    ],
  },
  {
    id: 'other',
    label: 'Other',
    items: [
      ['Why do you collect my ID and address proof?', 'Our company policy requires KYC because transactions involve high values. Most customers have not kept their bills, so KYC helps us confirm the ornaments or bullion are a legitimate possession.'],
      ['What are the grounds for rejecting a transaction?', 'Incorrect KYC, being under age, an unclear explanation of ownership, and selling on behalf of others are some of the grounds for rejection.'],
      ['Will my data be shared with anyone?', 'Your data is stored confidentially. No one else gets access to it and it will not be misused. However, we comply with requests from government authorities.'],
    ],
  },
]

export const purities = [
  { karat: '24K', purity: 99.9, label: 'Fine gold, bullion and coins' },
  { karat: '22K', purity: 91.6, label: 'Most Indian jewellery (916)' },
  { karat: '18K', purity: 75.0, label: 'Diamond and studded jewellery' },
  { karat: '14K', purity: 58.5, label: 'Diamond settings' },
]

/** Central indicative rates used as defaults across all site calculators. Update here when refreshing rates. */
export const rates = {
  gold24k: 10000,
  gold22k: 9160,
  silver: 110,
  city: 'Coimbatore',
  note: 'Indicative reference · WhatsApp “GOLD” or “SILV” for today’s live counter price',
}

export const huidMarks = [
  {
    code: 'BIS',
    title: 'BIS Standard Mark',
    badge: 'Hallmark triangle',
    summary: 'Certifies the piece was assayed at a Bureau of Indian Standards (BIS) recognized centre.',
  },
  {
    code: '916',
    title: '22K · 91.6% Purity',
    badge: 'Purity grade',
    summary: '916 means 91.6 parts pure gold per 100 (22 Karat). 750 indicates 18K (75%), and 585 indicates 14K (58.5%).',
  },
  {
    code: 'HUID',
    title: '6-Digit HUID Code',
    badge: 'Traceable laser ID',
    summary: 'A unique 6-character alphanumeric laser-etched ID assigned to every hallmarked piece for authenticity.',
  },
  {
    code: 'XRF',
    title: 'In-Store XRF Verification',
    badge: '60-sec counter check',
    summary: 'At Sethupathy, we double-verify every ornament with our non-destructive MXGT PXI XRF spectrometer in front of you.',
  },
]

export const trustAssurances = [
  { icon: 'Cpu', title: 'MXGT PXI XRF Spectrometer', body: 'Non-destructive elemental purity readout in 60 seconds.' },
  { icon: 'Scale', title: 'Mettler Toledo 0.01 g', body: 'Calibrated laboratory-grade weighing in your presence.' },
  { icon: 'ShieldCheck', title: 'Insured Safe Custody', body: 'Pledged ornaments & Digi Gold held securely under strict KYC.' },
  { icon: 'Zap', title: 'Instant Bank Settlement', body: 'Cash*, IMPS, NEFT or RTGS settled before you leave.' },
]

export const scenarios = [
  {
    city: 'Gandhipuram, Coimbatore',
    service: 'Gold Buying · 22K Necklace',
    title: 'Transparent weight & zero guesswork',
    quote: 'Every stone and bead is weighed separately, XRF purity is shown on screen, and payout is settled via IMPS on the spot.',
    metric: '~15 min counter visit',
  },
  {
    city: 'Tirupur & Pollachi',
    service: 'Gold Loan Release · 50 g+',
    title: 'Cleared bank pledge & unlocked surplus',
    quote: 'Our representative settles the lender principal + interest in your presence, brings the gold to our office, and pays out the net surplus.',
    metric: '0% service fee when sold*',
  },
  {
    city: 'Mettupalayam & Coimbatore',
    service: 'EMI Buyback · Heirloom Jewellery',
    title: 'Immediate cash without losing heirlooms',
    quote: 'Available on valuations above ₹1 lakh—get funds today and reclaim your jewellery across 3 or 6 monthly instalments.',
    metric: '3 or 6 month tenure',
  },
]

export const showroomItems = [
  { id: 'temple-haram', cat: 'bridal', purity: '22K · 916 BIS', title: 'Temple Heritage Necklace', desc: 'Classic South Indian bridal harams verified by XRF in-store.', image: '/img/gal-temple.webp' },
  { id: 'bridal-choker', cat: 'bridal', purity: '22K · 916 BIS', title: 'Antique Bridal Choker', desc: 'Handcrafted wedding sets eligible under Monthly Jewellery Chits.', image: '/img/gal-choker.webp' },
  { id: 'kasu-mala', cat: 'bridal', purity: '22K · 916 BIS', title: 'Heritage Kasu Mala', desc: 'Traditional South Indian Lakshmi coin necklace with stamped HUID hallmark.', image: '/img/kasu-mala.webp' },
  { id: 'gold-bangles', cat: 'bangles', purity: '22K · 916 BIS', title: 'Carved Gold Bangles', desc: 'Everyday and festive kada & bangle pairs with hallmark assurance.', image: '/img/gold-bangles.webp' },
  { id: 'gold-jhumkas', cat: 'bangles', purity: '22K · 916 BIS', title: 'Traditional Gold Jhumkas', desc: 'Detailed drop earrings tested for exact 916 purity.', image: '/img/hero-jhumka.webp' },
  { id: 'nakshi-studs', cat: 'bangles', purity: '22K · 916 BIS', title: 'Filigree Gold Ear Studs', desc: 'Lightweight everyday and festive studs checked to 0.01 g precision.', image: '/img/gal-studs.webp' },
  { id: 'diamond-halo', cat: 'diamonds', purity: '18K · VVS / VS', title: 'Diamond Halo Setting', desc: 'Certified fine diamond settings in 18K yellow & white gold.', image: '/img/gal-halo.webp' },
  { id: 'diamond-ring', cat: 'diamonds', purity: '18K · 750 BIS', title: 'Solitaire & Cluster Rings', desc: 'Precision-cut rings with transparent carat & gold breakdown.', image: '/img/gal-ring.webp' },
  { id: 'diamond-cluster', cat: 'diamonds', purity: '18K · VVS / EF', title: 'Bridal Diamond Cluster', desc: 'Fine faceted clusters with transparent diamond & 18K gold valuation.', image: '/img/diamond-cluster.webp' },
  { id: 'gold-coins', cat: 'coins', purity: '24K · 999 (1g / 2g)', title: '24K 999 Gold Coins', desc: 'Pure 24-carat coins available in 1 gram and 2 gram denominations.', image: '/img/takeover-coins.webp' },
  { id: 'lakshmi-mint', cat: 'coins', purity: '24K · 999 Mint', title: '24K Minted Sovereign Coins', desc: 'Mirror-finish 999.9 bullion sovereign coins with sealed purity assay.', image: '/img/lakshmi-coins.webp' },
  { id: 'gold-bars', cat: 'coins', purity: '24K · 999.9', title: '24K Bullion & Digi Gold', desc: 'Physical 24K bullion redeemable directly via our Digi Gold account.', image: '/img/gold-bars.webp' },
]

export const privacy = [
  {
    h: 'Overview',
    p: [
      "This privacy policy explains how we use 'personally identifiable information' (PII) online. PII is information that can be used on its own or with other information to identify, contact or locate a single person, or to identify an individual in context. Please read it carefully to understand how we collect, use, protect or otherwise handle your personally identifiable information on our website.",
    ],
  },
  {
    h: 'What personal information do we collect?',
    p: ['When you contact us or register on our site, you may be asked for your name, email address, phone number or other details to help with your experience. We collect this when you fill out a form or enter information on our site.'],
  },
  {
    h: 'How do we use your information?',
    list: [
      'To serve you better when responding to customer service requests.',
      'To ask for ratings and reviews of our services.',
      'To follow up after correspondence by live chat, email or phone.',
    ],
  },
  {
    h: 'How do we protect your information?',
    list: [
      'We use regular malware scanning.',
      'We only provide articles and information. We never ask for personal or private information such as credit card numbers online.',
    ],
  },
  {
    h: 'Do we use cookies?',
    p: ['We do not use cookies for tracking purposes. You can set your browser to warn you each time a cookie is sent, or turn off all cookies through your browser settings. If you turn cookies off, some features may not work properly.'],
  },
  {
    h: 'Third-party disclosure',
    p: [
      'We do not sell, trade or otherwise transfer your personally identifiable information to outside parties unless we give you advance notice. This does not include website hosting partners and others who help us operate our website, conduct our business or serve you, as long as they agree to keep this information confidential. We may also release information when required to comply with the law, enforce our site policies, or protect our or others’ rights, property or safety.',
      'We do not include or offer third-party products or services on our website.',
    ],
  },
  {
    h: 'Google',
    p: [
      "Google's advertising requirements are summed up by Google's advertising principles. We, along with third-party vendors such as Google, may use first-party cookies (such as Google Analytics cookies) and third-party cookies (such as the DoubleClick cookie) to compile data on user interactions with ad impressions and other ad service functions on our website.",
      'You can set preferences for how Google advertises to you on the Google Ad Settings page, or opt out through the Network Advertising Initiative opt-out page or the Google Analytics opt-out browser add-on.',
    ],
  },
  {
    h: "Children's privacy",
    p: ['We do not specifically market to children under the age of 13.'],
  },
  {
    h: 'Fair information practices',
    p: [
      'Should a data breach occur, we will notify users by in-site notification within 7 business days.',
      'We also agree to the individual redress principle: individuals have the right to legally pursue enforceable rights against data collectors and processors who fail to follow the law.',
    ],
  },
  {
    h: 'Email',
    p: [
      'We collect your email address to send information and respond to enquiries and other requests. We will not use false or misleading subjects or email addresses. If at any time you want to stop receiving emails, write to us and we will promptly remove you from all correspondence.',
    ],
  },
]
