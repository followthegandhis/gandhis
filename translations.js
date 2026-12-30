
/* ===== GANDHIS.CO — Translations v4 (Edition #7 · 30 Dec 2026) ===== */

/*
 *  ╔══════════════════════════════════════════════════════════════╗
 *  ║  DAILY UPDATE GUIDE                                         ║
 *  ║  1. Update GANDHIS_CONFIG (edition # and date)              ║
 *  ║  2. Update the "DAILY CONTENT" section (verdict + 5 cards)  ║
 *  ║  3. Add yesterday's edition to the ARCHIVE section          ║
 *  ║  4. Commit & push — done                                    ║
 *  ╚══════════════════════════════════════════════════════════════╝
 */


/* ─────────────────────────────────────────────
   STEP 1: CONFIG — Change these every edition
   ───────────────────────────────────────────── */

var GANDHIS_CONFIG = { edition: 7, date: "2026-12-29", day: "Tuesday" };


/* ─────────────────────────────────────────────
   STATIC LABELS — You never need to edit these
   ───────────────────────────────────────────── */

var T = {

/* ----- TAGLINE & TABS ----- */
tagline: {
  en: "Your 8 PM Post-Market Guide · 90 Seconds · 5 Things",
  hi: "आपकी शाम 8 बजे की पोस्ट-मार्केट गाइड · 90 सेकंड · 5 बातें"
},
tab1: { en: "TODAY'S BRIEF", hi: "आज का ब्रीफ" },
tabM: { en: "TOP MOVERS", hi: "टॉप मूवर्स" },
tab2: { en: "PAST WEEK", hi: "पिछला हफ़्ता" },
tab3: { en: "ARCHIVE", hi: "आर्काइव" },
tab4: { en: "ABOUT", hi: "हमारे बारे में" },

/* ===== EDITION 7 — 29 DEC 2026 ===== */

verdict: {
  en: "Monthly expiry bloodbath — Sensex crashed 700 pts intraday before a late recovery. PSU Banks led the carnage (-1.5%), only Pharma survived. FIIs bought but DIIs sold — a rare role reversal.",
  hi: "मंथली एक्सपायरी में खून-खराबा — सेंसेक्स इंट्राडे 700 अंक गिरा, फिर लेट रिकवरी। PSU बैंक सबसे ज्यादा गिरे (-1.5%), सिर्फ फार्मा बचा। FII ने खरीदा लेकिन DII ने बेचा — एक दुर्लभ उलटफेर।"
},

date: {
  en: "Tuesday, 29 December 2026",
  hi: "मंगलवार, 29 दिसंबर 2026"
},
edition: { en: "EDITION #7 · 8:00 PM IST", hi: "संस्करण #7 · रात 8:00 IST" },

/* ----- PULSE BOARD ----- */
sectorlabel: { en: "Where the Money Went →", hi: "पैसा कहाँ गया →" },
gFII: { en: "FII", hi: "FII (विदेशी)" },
gDII: { en: "DII", hi: "DII (घरेलू)" },
gBreadth: { en: "Breadth", hi: "ब्रेड्थ" },
gFIItag: { en: "BOUGHT ₹4,731 CR", hi: "₹4,731 करोड़ खरीदे" },
gDIItag: { en: "SOLD ₹2,094 CR", hi: "₹2,094 करोड़ बेचे" },
gBreadthtag: { en: "56% STOCKS FELL", hi: "56% स्टॉक गिरे" },
gVIXtag: { en: "VIX 13.06", hi: "VIX 13.06" },

/* ----- CARD 1: WHERE THE MONEY MOVED ----- */
c1label: { en: "Where the Money Moved", hi: "पैसा कहाँ गया" },
c1head: {
  en: "Pharma Stood Alone — Everything Else Bled on Expiry Day",
  hi: "फार्मा अकेला खड़ा रहा — एक्सपायरी के दिन बाकी सब लाल"
},
c1body: {
  en: 'Monthly F&O expiry turned into a bloodbath. The Sensex crashed nearly 700 points from its intraday high before a late-hour recovery trimmed losses to 337 points. <strong>PSU Bank (-1.50%)</strong> was the worst-performing sector as SBI fell 1.55% and the entire public banking pack came under heavy selling pressure. <strong>IT (-1.19%)</strong>, <strong>Metal (-0.90%)</strong>, <strong>Realty (-0.86%)</strong>, and <strong>Bank Nifty (-0.86%)</strong> all closed deep in the red.<br><br><strong>Pharma (+0.54%)</strong> was the sole sectoral gainer — a classic defensive rotation when everything else is falling. Capital didn\'t leave the market entirely; it hid in the one sector insulated from crude oil, rupee weakness, and rate fears.',
  hi: 'मंथली F&O एक्सपायरी खून-खराबे में बदल गई। सेंसेक्स इंट्राडे हाई से करीब 700 अंक गिरा, फिर आखिरी घंटे में रिकवरी से नुकसान 337 अंक तक सीमित हुआ। <strong>PSU बैंक (-1.50%)</strong> सबसे खराब सेक्टर रहा — SBI 1.55% गिरा और पूरा सरकारी बैंकिंग पैक भारी बिकवाली में आया। <strong>IT (-1.19%)</strong>, <strong>मेटल (-0.90%)</strong>, <strong>रियल्टी (-0.86%)</strong>, और <strong>बैंक निफ्टी (-0.86%)</strong> सब गहरे लाल में बंद हुए।<br><br><strong>फार्मा (+0.54%)</strong> इकलौता सेक्टोरल गेनर रहा — जब सब गिरता है तो डिफेंसिव रोटेशन का क्लासिक पैटर्न। पैसा बाज़ार से पूरी तरह नहीं गया; वो उस एक सेक्टर में छिपा जो क्रूड, रुपये की कमज़ोरी और रेट के डर से बचा हुआ है।'
},
c1insight: { en: "Educational Context", hi: "शैक्षिक संदर्भ" },
c1insightbody: {
  en: 'Sector rotation is the market\'s way of repricing risk. When crude rises and yields spike, capital exits rate-sensitive sectors (banks, realty) and hides in sectors with pricing power or dollar earnings. Today, Pharma was that shelter. The pattern isn\'t random — it\'s the market telling you where the smart money sees the least risk.',
  hi: 'सेक्टर रोटेशन बाज़ार का रिस्क री-प्राइसिंग का तरीका है। जब क्रूड बढ़ता है और यील्ड उछलती है, तो पैसा रेट-सेंसिटिव सेक्टर्स (बैंक, रियल्टी) से निकलकर प्राइसिंग पावर वाले सेक्टर्स में जाता है। आज फार्मा वो शेल्टर था। ये पैटर्न रैंडम नहीं है — बाज़ार बता रहा है कि स्मार्ट मनी को सबसे कम रिस्क कहाँ दिखता है।'
},

/* ----- CARD 2: THE SIGNAL ----- */
c2label: { en: "The Signal", hi: "द सिग्नल" },
c2head: {
  en: "BEL Crashed 3.3% — Defence Darling Meets Profit Booking",
  hi: "BEL 3.3% गिरा — डिफेंस के लाडले को प्रॉफिट बुकिंग ने मारा"
},
c2body: {
  en: '<strong>Bharat Electronics (BEL)</strong> was the worst Nifty stock of the day, falling <strong>3.30%</strong>. The defence sector as a whole dropped 2%, making it the steepest sectoral fall after PSU Banks. <strong>Tata Consumer (-2.50%)</strong> continued its slide, while <strong>Hindalco (-1.70%)</strong> dragged metals lower. <strong>Cipla (~-2%)</strong> and <strong>Maruti (~-2%)</strong> also saw sharp selling.<br><br>On the other side, <strong>Trent (+1.33%)</strong> was the only Nifty stock with a meaningful gain — retail consumption holding up even as the broader market crumbled. <strong>Bajaj Auto (+0.51%)</strong> showed mild resilience.<br><br>The signal: when a momentum favourite like BEL falls 3.3% on no company-specific news, it\'s pure risk-off. Institutions are trimming positions ahead of year-end.',
  hi: '<strong>भारत इलेक्ट्रॉनिक्स (BEL)</strong> दिन का सबसे खराब निफ्टी स्टॉक रहा, <strong>3.30%</strong> गिरा। डिफेंस सेक्टर पूरा 2% गिरा — PSU बैंक के बाद सबसे तेज़ सेक्टोरल गिरावट। <strong>टाटा कंज्यूमर (-2.50%)</strong> की गिरावट जारी रही, <strong>हिंडाल्को (-1.70%)</strong> ने मेटल्स को नीचे खींचा। <strong>सिप्ला (~-2%)</strong> और <strong>मारुति (~-2%)</strong> में भी तेज़ बिकवाली दिखी।<br><br>दूसरी तरफ, <strong>ट्रेंट (+1.33%)</strong> इकलौता निफ्टी स्टॉक था जिसमें अच्छी तेज़ी आई — रिटेल कंजम्पशन टिका रहा जबकि बाकी बाज़ार टूट रहा था। <strong>बजाज ऑटो (+0.51%)</strong> में हल्की मज़बूती दिखी।<br><br>सिग्नल: जब BEL जैसा मोमेंटम फेवरिट बिना किसी कंपनी-स्पेसिफिक खबर के 3.3% गिरता है, तो ये प्योर रिस्क-ऑफ है। संस्थान साल के अंत से पहले पोज़ीशन काट रहे हैं।'
},
c2insight: { en: "What the Data Shows", hi: "डेटा क्या बताता है" },
c2insightbody: {
  en: '36 of 50 Nifty stocks closed in the red. When breadth is this weak and the biggest losers are momentum names (BEL, defence), it signals institutional de-risking — not panic, but deliberate year-end portfolio trimming. The gainers (Trent, Bajaj Auto) are consumption plays — the market is saying domestic demand stories still have buyers.',
  hi: 'निफ्टी के 50 में से 36 स्टॉक लाल में बंद हुए। जब ब्रेड्थ इतनी कमज़ोर हो और सबसे बड़े लूज़र मोमेंटम नाम (BEL, डिफेंस) हों, तो ये इंस्टीट्यूशनल डी-रिस्किंग का सिग्नल है — पैनिक नहीं, बल्कि साल के अंत में जानबूझकर पोर्टफोलियो ट्रिमिंग। गेनर्स (ट्रेंट, बजाज ऑटो) कंजम्पशन प्ले हैं — बाज़ार कह रहा है कि डोमेस्टिक डिमांड स्टोरीज़ में अभी भी खरीदार हैं।'
},

/* ----- CARD 3: THE DATA POINT ----- */
c3label: { en: "The Data Point", hi: "द डेटा पॉइंट" },
c3head: {
  en: "56% Stocks Fell, But the Index Only Dropped 0.46% — The Gap Is the Story",
  hi: "56% स्टॉक गिरे, लेकिन इंडेक्स सिर्फ 0.46% गिरा — ये गैप ही कहानी है"
},
c3body: {
  en: 'The headline number says Nifty fell 0.46%. The reality underneath was far worse.<br><br><strong>2,127 stocks declined</strong> against just 1,527 advances — a 2:3 advance-decline ratio. That\'s 56% of all traded stocks closing in the red. The Nifty Midcap 100 fell 0.48% and Nifty Smallcap 100 lost 0.25%, but the real damage was in individual names across the broader market.<br><br><strong>India VIX</strong> rose 0.89% to <strong>13.06</strong> — modest, but it reversed an early-morning dip. VIX opened lower at 12.86, then climbed through the afternoon as selling intensified. The intraday reversal in VIX mirrors the intraday reversal in the market — both started calm and ended nervous.<br><br>The market hit a <strong>1-month low</strong> today. The Sensex touched 82,007 intraday — down 700 points — before recovering 360 points in the final hour.',
  hi: 'हेडलाइन नंबर कहता है निफ्टी 0.46% गिरा। अंदर की हकीकत कहीं ज़्यादा खराब थी।<br><br><strong>2,127 स्टॉक गिरे</strong> जबकि सिर्फ 1,527 बढ़े — एडवांस-डिक्लाइन रेशियो 2:3। यानी 56% ट्रेडेड स्टॉक लाल में बंद हुए। निफ्टी मिडकैप 100 में 0.48% और निफ्टी स्मॉलकैप 100 में 0.25% गिरावट आई, लेकिन असली नुकसान ब्रॉडर मार्केट के इंडिविजुअल नामों में हुआ।<br><br><strong>इंडिया VIX</strong> 0.89% बढ़कर <strong>13.06</strong> पर पहुँचा — मामूली, लेकिन सुबह की गिरावट को पलट दिया। VIX 12.86 पर खुला, फिर दोपहर में बिकवाली तेज़ होने पर चढ़ता गया। VIX का इंट्राडे रिवर्सल बाज़ार के इंट्राडे रिवर्सल का आईना है — दोनों शांत शुरू हुए और नर्वस खत्म हुए।<br><br>बाज़ार ने आज <strong>1 महीने का लो</strong> बनाया। सेंसेक्स इंट्राडे 82,007 तक गिरा — 700 अंक नीचे — फिर आखिरी घंटे में 360 अंक रिकवर किया।'
},
c3insight: { en: "Why Breadth Matters", hi: "ब्रेड्थ क्यों मायने रखती है" },
c3insightbody: {
  en: 'A 0.46% Nifty fall sounds manageable. But when 56% of stocks are falling and the index recovers only because of a last-hour bounce in heavyweights, the headline masks the damage. Breadth tells you what the index can\'t — how many soldiers are actually standing. Today, more than half the army retreated.',
  hi: 'निफ्टी की 0.46% गिरावट सुनने में ठीक लगती है। लेकिन जब 56% स्टॉक गिर रहे हों और इंडेक्स सिर्फ इसलिए रिकवर करे क्योंकि आखिरी घंटे में हैवीवेट्स उछले, तो हेडलाइन नुकसान छिपा रही है। ब्रेड्थ वो बताती है जो इंडेक्स नहीं बता सकता — कितने सिपाही असल में खड़े हैं। आज आधी से ज़्यादा फ़ौज पीछे हट गई।'
},

/* ----- CARD 4: THE FLOW ----- */
c4label: { en: "The Flow", hi: "द फ्लो" },
c4head: {
  en: "FIIs Bought ₹4,731 Cr, DIIs Sold ₹2,094 Cr — The Roles Reversed",
  hi: "FII ने ₹4,731 Cr खरीदे, DII ने ₹2,094 Cr बेचे — भूमिकाएँ बदल गईं"
},
c4body: {
  en: 'In a rare twist, <strong>Foreign Institutional Investors were net buyers</strong> of ₹4,731 crore on a day the market fell 0.46%. FIIs bought ₹13,090 crore and sold ₹8,359 crore — their strongest buying day in weeks.<br><br>Meanwhile, <strong>Domestic Institutional Investors flipped to net sellers</strong> at ₹2,094 crore. DIIs bought ₹14,085 crore but sold ₹16,179 crore — unusual for a market that has relied on DII buying as its safety net all year.<br><br>Why the reversal? Monthly F&O expiry. FII buying was likely driven by futures rollover and short covering ahead of the new series, not a sudden change of heart on India. DII selling could reflect mutual fund redemptions as retail investors book profits before year-end.<br><br>The net institutional flow was positive (+₹2,637 crore), yet the market still fell — proof that today\'s selling was broad-based and retail-driven.',
  hi: 'एक दुर्लभ मोड़ में, <strong>विदेशी संस्थागत निवेशक (FII) नेट बायर्स</strong> रहे — ₹4,731 करोड़ की खरीदारी, उस दिन जब बाज़ार 0.46% गिरा। FII ने ₹13,090 करोड़ खरीदे और ₹8,359 करोड़ बेचे — हफ्तों में उनका सबसे मज़बूत खरीदारी का दिन।<br><br>वहीं, <strong>घरेलू संस्थागत निवेशक (DII) नेट सेलर्स</strong> बन गए — ₹2,094 करोड़ की बिकवाली। DII ने ₹14,085 करोड़ खरीदे लेकिन ₹16,179 करोड़ बेचे — असामान्य, उस बाज़ार के लिए जो पूरे साल DII की खरीदारी पर सेफ्टी नेट की तरह निर्भर रहा है।<br><br>रिवर्सल क्यों? मंथली F&O एक्सपायरी। FII की खरीदारी शायद फ्यूचर्स रोलओवर और शॉर्ट कवरिंग से थी, भारत पर अचानक भरोसा बढ़ने से नहीं। DII की बिकवाली म्यूचुअल फंड रिडेम्पशन हो सकती है — रिटेल निवेशक साल के अंत से पहले प्रॉफिट बुक कर रहे हैं।<br><br>नेट इंस्टीट्यूशनल फ्लो पॉज़िटिव था (+₹2,637 करोड़), फिर भी बाज़ार गिरा — सबूत कि आज की बिकवाली ब्रॉड-बेस्ड और रिटेल-ड्रिवन थी।'
},
c4insight: { en: "The Pattern", hi: "पैटर्न" },
c4insightbody: {
  en: 'Don\'t read too much into one day of FII buying on expiry day. F&O expiry distorts flow data — futures rollover, short covering, and options settlement create artificial buying/selling that doesn\'t reflect conviction. The real test is whether FII buying continues into the new January series. If it does, that\'s a genuine signal. If it was just expiry mechanics, flows will reverse within 2-3 sessions.',
  hi: 'एक्सपायरी के दिन FII की एक दिन की खरीदारी से ज़्यादा मत पढ़ो। F&O एक्सपायरी फ्लो डेटा को विकृत करती है — फ्यूचर्स रोलओवर, शॉर्ट कवरिंग, और ऑप्शंस सेटलमेंट आर्टिफिशियल खरीद/बिकवाली बनाते हैं जो कन्विक्शन नहीं दर्शाती। असली टेस्ट ये है कि FII की खरीदारी नई जनवरी सीरीज़ में जारी रहती है या नहीं। अगर रहती है, तो ये जेन्युइन सिग्नल है। अगर सिर्फ एक्सपायरी मैकेनिक्स था, तो फ्लो 2-3 सेशन में पलट जाएगा।'
},

/* ----- CARD 5: THE CONTEXT ----- */
c5label: { en: "The Context", hi: "द कॉन्टेक्स्ट" },
c5head: {
  en: "Hormuz, Havana, and 5% Yields — The Triple Threat Squeezing India",
  hi: "होर्मुज़, हवाना, और 5% यील्ड — भारत को निचोड़ रही तिहरी मार"
},
c5body: {
  en: 'Three global forces converged on Indian markets today:<br><br><strong>1. Strait of Hormuz attacks</strong> pushed Brent crude to ~$90-91/barrel. Fresh attacks on shipping vessels raised fears of supply disruption through the world\'s most critical oil chokepoint. India imports 85% of its crude — every $1 rise in Brent adds roughly ₹10,700 crore to the annual import bill.<br><br><strong>2. US strikes on Cuba</strong> (Dec 28) added a new geopolitical flashpoint. Cuba broke off diplomatic relations with Washington. The Straits of Florida carry 2,000-2,500 commercial vessels monthly — any disruption raises shipping insurance costs globally.<br><br><strong>3. US 10-Year yield at 5.07%</strong> — firmly above the psychological 5% level. Higher US yields make emerging markets less attractive for foreign capital. The dollar strengthened, pushing <strong>USD/INR to ₹93.57-93.77</strong> (weakened ~0.30%). <strong>Gold fell ~1.2%</strong> to ~$3,587-3,597 as the strong dollar crushed non-yielding assets.',
  hi: 'तीन वैश्विक ताकतें आज भारतीय बाज़ारों पर एक साथ टूट पड़ीं:<br><br><strong>1. स्ट्रेट ऑफ होर्मुज़ पर हमलों</strong> ने ब्रेंट क्रूड को ~$90-91/बैरल तक पहुँचाया। शिपिंग जहाज़ों पर ताज़ा हमलों ने दुनिया के सबसे अहम ऑयल चोकपॉइंट से सप्लाई बाधित होने का डर बढ़ाया। भारत अपना 85% क्रूड आयात करता है — ब्रेंट में हर $1 की बढ़ोतरी सालाना इम्पोर्ट बिल में ~₹10,700 करोड़ जोड़ती है।<br><br><strong>2. क्यूबा पर अमेरिकी हमले</strong> (28 दिसंबर) ने एक नया भू-राजनीतिक फ्लैशपॉइंट जोड़ा। क्यूबा ने वॉशिंगटन से कूटनीतिक संबंध तोड़ दिए। स्ट्रेट्स ऑफ फ्लोरिडा से हर महीने 2,000-2,500 कमर्शियल जहाज़ गुज़रते हैं — कोई भी बाधा वैश्विक शिपिंग इंश्योरेंस लागत बढ़ाती है।<br><br><strong>3. US 10-Year यील्ड 5.07% पर</strong> — मनोवैज्ञानिक 5% लेवल से ऊपर। ऊँची अमेरिकी यील्ड इमर्जिंग मार्केट्स को विदेशी पूँजी के लिए कम आकर्षक बनाती है। डॉलर मज़बूत हुआ, <strong>USD/INR ₹93.57-93.77</strong> तक कमज़ोर हुआ (~0.30%)। <strong>सोना ~1.2% गिरा</strong> ~$3,587-3,597 तक — मज़बूत डॉलर ने नॉन-यील्डिंग एसेट्स को कुचला।'
},
c5insight: { en: "Why This Matters", hi: "ये क्यों मायने रखता है" },
c5insightbody: {
  en: 'India is caught in a macro vice. Crude above $90 threatens the current account deficit and forces RBI into a difficult position — defend the rupee (sell dollars, tighten liquidity) or let it weaken (import inflation). With US yields above 5%, the cost of defending the rupee rises. Watch Brent and the 10Y yield this week — if both stay elevated, January could open under pressure.',
  hi: 'भारत एक मैक्रो शिकंजे में फँसा है। $90 से ऊपर क्रूड करंट अकाउंट डेफिसिट को खतरे में डालता है और RBI को मुश्किल स्थिति में डालता है — रुपये की रक्षा करो (डॉलर बेचो, लिक्विडिटी टाइट करो) या कमज़ोर होने दो (इम्पोर्टेड महँगाई)। US यील्ड 5% से ऊपर होने पर रुपये की रक्षा की लागत बढ़ जाती है। इस हफ्ते ब्रेंट और 10Y यील्ड पर नज़र रखो — अगर दोनों ऊँचे रहे, तो जनवरी दबाव में खुल सकता है।'
},

/* ----- TOP MOVERS ----- */
tmTitle: { en: "Top Movers by Index", hi: "इंडेक्स के टॉप मूवर्स" },
tmSub: { en: "3 Gainers · 3 Losers · Every Major Index", hi: "3 गेनर्स · 3 लूज़र्स · हर प्रमुख इंडेक्स" },
tmFooter: {
  en: "Data sourced from NSE · For educational purposes only · Not investment advice",
  hi: "डेटा NSE से · केवल शैक्षिक उद्देश्यों के लिए · निवेश सलाह नहीं"
},
ctaMovers: { en: "📈 SEE TOP MOVERS BY INDEX →", hi: "📈 इंडेक्स के टॉप मूवर्स देखें →" },

/* ----- PAST WEEK ----- */
wkTitle: { en: "Week of 29 December 2026", hi: "29 दिसंबर 2026 का हफ़्ता" },
wkSub: { en: "7 trading sessions · Here's what the data showed", hi: "7 ट्रेडिंग सत्र · डेटा ने क्या दिखाया" },
wkNifty: { en: "NIFTY WEEKLY", hi: "निफ्टी साप्ताहिक" },
wkSector: { en: "STRONGEST SECTOR", hi: "सबसे मज़बूत सेक्टर" },
wkSectorNote: { en: "Only consistent green sector", hi: "एकमात्र लगातार हरा सेक्टर" },
wkFII: { en: "FII WEEKLY", hi: "FII साप्ताहिक" },
wkFIInote: { en: "Sold every single day", hi: "हर दिन बेचा" },
wkDII: { en: "DII WEEKLY", hi: "DII साप्ताहिक" },
wkDIInote: { en: "Bought every single day", hi: "हर दिन खरीदा" },
wkRotation: { en: "Daily Rotation — Who Led, Who Lagged", hi: "दैनिक रोटेशन — कौन आगे, कौन पीछे" },
wkInsight: { en: "The Week in One Line", hi: "हफ़्ता एक लाइन में" },
wkInsightBody: {
  en: 'FIIs sold over ₹25,000 Cr this week. DIIs absorbed almost all of it. The strongest sector changed almost every day — except IT, which led twice. That\'s <strong>sector rotation with a defensive tilt</strong>.',
  hi: 'FII ने इस हफ़्ते ₹25,000 करोड़ से ज़्यादा बेचा। DII ने लगभग सब सोख लिया। सबसे मज़बूत सेक्टर लगभग हर दिन बदला — सिवाय IT के, जो दो बार आगे रहा। यह <strong>डिफेंसिव झुकाव के साथ सेक्टर रोटेशन</strong> है।'
},

/* ----- ARCHIVE ----- */
archTitle: { en: "Past Editions", hi: "पिछले संस्करण" },
arch29h: { en: "Monthly expiry bloodbath. PSU Banks crashed 1.5%. FIIs bought, DIIs sold — roles reversed.", hi: "मंथली एक्सपायरी में खून-खराबा। PSU बैंक 1.5% गिरे। FII ने खरीदा, DII ने बेचा — भूमिकाएँ बदलीं।" },
arch29p: { en: "FIIs bought ₹4,731 Cr · Breadth 56% negative · Sensex crashed 700 pts intraday", hi: "FII ने ₹4,731 करोड़ खरीदे · ब्रेड्थ 56% नेगेटिव · सेंसेक्स इंट्राडे 700 अंक गिरा" },
arch22h: { en: "Crude past $111 crushed sentiment. Only Pharma and PSU Bank survived.", hi: "क्रूड $111 के पार, धारणा टूटी। सिर्फ Pharma और PSU Bank बचे।" },
arch22p: { en: "FIIs sold ₹3,459 Cr · Breadth 69% negative · Third consecutive day of losses", hi: "FII ने ₹3,459 करोड़ बेचे · ब्रेड्थ 69% नेगेटिव · लगातार तीसरे दिन गिरावट" },
arch21h: { en: "Opened 1% up. Brent past $111 killed the rally. IT only survivor.", hi: "1% ऊपर खुला। ब्रेंट $111 ने रैली मारी। IT एकमात्र बचा।" },
arch21p: { en: "FIIs sold ₹413 Cr · Breadth 79% negative · VIX spiked 6.3%", hi: "FII ने ₹413 करोड़ बेचे · ब्रेड्थ 79% नेगेटिव · VIX 6.3% उछला" },
arch19h: { en: "Broad sell-off. Only PSU Banks survived.", hi: "व्यापक बिकवाली। सिर्फ PSU Banks बचे।" },
arch19p: { en: "FIIs dumped ₹5,285 Cr · Breadth 69% negative · VIX spiked 8.4%", hi: "FII ने ₹5,285 करोड़ बेचे · ब्रेड्थ 69% नेगेटिव · VIX 8.4% उछला" },
arch18h: { en: "IT rallied 1.8% as TCS beat estimates.", hi: "TCS के अनुमान से बेहतर नतीजों पर IT 1.8% चढ़ा।" },
arch18p: { en: "FIIs sold ₹4,200 Cr · Nifty flat · Rupee crossed 95", hi: "FII ने ₹4,200 करोड़ बेचे · निफ्टी फ्लैट · रुपया 95 पार" },
arch17h: { en: "Pharma led. Metal crashed. Rotation accelerated.", hi: "फार्मा आगे। मेटल धराशायी। रोटेशन तेज़।" },
arch17p: { en: "FIIs sold ₹5,100 Cr · DIIs bought ₹4,800 Cr · VIX at 14.2", hi: "FII ने ₹5,100 करोड़ बेचे · DII ने ₹4,800 करोड़ खरीदे · VIX 14.2" },
arch16h: { en: "Auto surprised. PSU Banks gave back gains.", hi: "ऑटो ने चौंकाया। PSU Banks ने बढ़त गँवाई।" },
arch16p: { en: "FIIs sold ₹3,800 Cr · Breadth improved to 45% · Brent hit $110", hi: "FII ने ₹3,800 करोड़ बेचे · ब्रेड्थ 45% सुधरी · ब्रेंट $110" },
arch14h: { en: "Week opened red. FIIs dumped ₹6,500 Cr on day one.", hi: "हफ़्ता लाल खुला। FII ने पहले दिन ₹6,500 करोड़ बेचे।" },
arch14p: { en: "Worst opening since June · All sectors red · VIX jumped 12%", hi: "जून के बाद सबसे खराब शुरुआत · सभी सेक्टर लाल · VIX 12% उछला" },

disc: {
  en: "For educational purposes only · Not SEBI registered · Not investment advice · ",
  hi: "केवल शैक्षिक उद्देश्यों के लिए · SEBI पंजीकृत नहीं · निवेश सलाह नहीं · "
},
disclink: { en: "Full disclaimer →", hi: "पूर्ण अस्वीकरण →" },

/* ----- ABOUT ----- */
aboutHead: {
  en: "We read the market so you don't have to. Then we tell you in 90 seconds.",
  hi: "हम बाज़ार पढ़ते हैं ताकि आपको न पढ़ना पड़े। फिर 90 सेकंड में बता देते हैं।"
},
aboutSub: { en: "Every trading day. 8 PM. No exceptions.", hi: "हर ट्रेडिंग डे। शाम 8 बजे। कोई अपवाद नहीं।" },
aboutWhat: { en: "What is Gandhis?", hi: "Gandhis क्या है?" },
aboutWhatP1: {
  en: "Gandhis is a daily post-market educational guide for the Indian stock market. Every trading day at 8 PM, we publish 5 cards — which sectors moved, what institutions did, and the macro picture.",
  hi: "Gandhis भारतीय शेयर बाज़ार के लिए एक दैनिक पोस्ट-मार्केट शैक्षिक गाइड है। हर ट्रेडिंग डे शाम 8 बजे, हम 5 कार्ड प्रकाशित करते हैं — कौन से सेक्टर चले, संस्थानों ने क्या किया, और मैक्रो तस्वीर।"
},
aboutWhatP2: {
  en: "We go through data from NSE, BSE, and official sources so you don't have to. Five cards. Ninety seconds. That's it.",
  hi: "हम NSE, BSE और आधिकारिक स्रोतों से डेटा देखते हैं ताकि आपको न देखना पड़े। पाँच कार्ड। नब्बे सेकंड। बस।"
},
aboutCards: { en: "The 5 Cards — Every Day", hi: "5 कार्ड — हर दिन" },
aboutC1: { en: "Where the Money Moved — which sectors saw capital flow in or out", hi: "पैसा कहाँ गया — किन सेक्टरों में पूंजी आई या गई" },
aboutC2: { en: "The Signal — the one earnings result or stock move that stood out", hi: "द सिग्नल — वो एक अर्निंग्स रिज़ल्ट या स्टॉक मूव जो अलग दिखा" },
aboutC3: { en: "The Data Point — market breadth, VIX, and numbers beneath the surface", hi: "द डेटा पॉइंट — मार्केट ब्रेड्थ, VIX, और सतह के नीचे के नंबर" },
aboutC4: { en: "The Flow — FII and DII activity, who's buying, who's selling", hi: "द फ्लो — FII और DII गतिविधि, कौन खरीद रहा, कौन बेच रहा" },
aboutC5: { en: "The Context — crude, rupee, US yields, and global forces", hi: "द कॉन्टेक्स्ट — क्रूड, रुपया, US यील्ड, और वैश्विक ताकतें" },
aboutNoPredict: {
  en: "We don't predict the market. We don't recommend stocks. We don't sell tips. We present publicly available data so patterns become visible.",
  hi: "हम बाज़ार की भविष्यवाणी नहीं करते। स्टॉक्स रेकमेंड नहीं करते। टिप्स नहीं बेचते। हम सार्वजनिक डेटा पेश करते हैं ताकि पैटर्न दिखें।"
},
aboutHow: { en: "How We Think", hi: "हम कैसे सोचते हैं" },
aboutHowP: {
  en: "We focus on sector rotation — money doesn't leave the market, it moves. Most people look at the Nifty and react. We look at where the money is actually going.",
  hi: "हम सेक्टर रोटेशन पर फोकस करते हैं — पैसा बाज़ार नहीं छोड़ता, वो चलता है। ज़्यादातर लोग निफ्टी देखते हैं और रिएक्ट करते हैं। हम देखते हैं पैसा असल में कहाँ जा रहा है।"
},
aboutWhy: { en: 'Why "Gandhis"?', hi: '"Gandhis" क्यों?' },
aboutWhyP: {
  en: "It's on every note in your wallet. Gandhis follow the cash.",
  hi: "यह आपके बटुए के हर नोट पर है। Gandhis कैश को फॉलो करते हैं।"
},
aboutQuote: {
  en: '"Everyone\'s watching the index. We\'re watching where the money goes."',
  hi: '"सब इंडेक्स देख रहे हैं। हम देख रहे हैं पैसा कहाँ जा रहा है।"'
},
aboutCome: { en: "Come Back Tomorrow", hi: "कल फिर आइए" },
aboutComeP: { en: "See you at 8 PM.", hi: "शाम 8 बजे मिलते हैं।" },
lgTitle: { en: "IMPORTANT DISCLAIMER", hi: "महत्वपूर्ण अस्वीकरण" },
lgP1: {
  en: "Gandhis is an educational initiative. We are not registered with SEBI as investment advisors, research analysts, or portfolio managers.",
  hi: "Gandhis एक शैक्षिक पहल है। हम SEBI के साथ निवेश सलाहकार, रिसर्च एनालिस्ट, या पोर्टफोलियो मैनेजर के रूप में पंजीकृत नहीं हैं।"
},
lgL1: { en: "We do not recommend buying, selling, or holding any securities", hi: "हम किसी भी सिक्योरिटी को खरीदने, बेचने या रखने की सिफारिश नहीं करते" },
lgL2: { en: "We do not provide personalized investment advice", hi: "हम व्यक्तिगत निवेश सलाह नहीं देते" },
lgL3: { en: "All data is sourced from publicly available NSE/BSE/NSDL/CDSL sources", hi: "सभी डेटा सार्वजनिक NSE/BSE/NSDL/CDSL स्रोतों से है" },
lgL4: { en: "Past patterns do not guarantee future results", hi: "पिछले पैटर्न भविष्य के परिणामों की गारंटी नहीं देते" },
lgL5: { en: "Always consult a SEBI-registered advisor before making investment decisions", hi: "निवेश निर्णय लेने से पहले हमेशा SEBI-पंजीकृत सलाहकार से परामर्श करें" },
lgP2: {
  en: "By using this website, you acknowledge that all content is for educational and informational purposes only.",
  hi: "इस वेबसाइट का उपयोग करके, आप स्वीकार करते हैं कि सभी सामग्री केवल शैक्षिक और सूचनात्मक उद्देश्यों के लिए है।"
},

/* ----- FOOTER ----- */
ftFollow: { en: "Follow the Gandhis", hi: "Gandhis को फॉलो करें" },
ftX:   { en: "Follow on X",  hi: "X पर फॉलो करें" },
ftLI:  { en: "Follow on LinkedIn",   hi: "लिंक्डइन पर फॉलो करें" },
ftIG: { en: "Follow on Instagram", hi: "इंस्टाग्राम पर फॉलो करें" },
ftWA: { en: "Share on WhatsApp", hi: "व्हाट्सएप पर शेयर करें" },
ftTagline: {
  en: "Deep research. Indian markets. Every trading day at 8 PM IST.",
  hi: "गहरी रिसर्च। भारतीय बाज़ार। हर ट्रेडिंग डे शाम 8 बजे IST।"
},
ftDisc: {
  en: "For educational purposes only. Not SEBI registered. Not investment advice. All data from NSE/BSE public sources.",
  hi: "केवल शैक्षिक उद्देश्यों के लिए। SEBI पंजीकृत नहीं। निवेश सलाह नहीं। सभी डेटा NSE/BSE सार्वजनिक स्रोतों से।"
}

};
