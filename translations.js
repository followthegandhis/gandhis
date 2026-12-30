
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

var GANDHIS_CONFIG = { edition: 7, date: "2026-12-30" };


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

/* ----- SECTION LABELS (static) ----- */
sectorlabel: { en: "Where the Money Went →", hi: "पैसा कहाँ गया →" },
gFII: { en: "FII", hi: "FII (विदेशी)" },
gDII: { en: "DII", hi: "DII (घरेलू)" },
gBreadth: { en: "Breadth", hi: "ब्रेड्थ" },

/* ----- CARD LABELS (static) ----- */
c1label: { en: "Where the Money Moved", hi: "पैसा कहाँ गया" },
c2label: { en: "The Signal", hi: "द सिग्नल" },
c3label: { en: "The Data Point", hi: "द डेटा पॉइंट" },
c4label: { en: "The Flow", hi: "द फ्लो" },
c5label: { en: "The Context", hi: "द कॉन्टेक्स्ट" },

/* ----- TOP MOVERS (static) ----- */
tmTitle: { en: "Top Movers by Index", hi: "इंडेक्स के टॉप मूवर्स" },
tmSub: { en: "3 Gainers · 3 Losers · Every Major Index", hi: "3 गेनर्स · 3 लूज़र्स · हर प्रमुख इंडेक्स" },
tmFooter: {
  en: "Data sourced from NSE · For educational purposes only · Not investment advice",
  hi: "डेटा NSE से · केवल शैक्षिक उद्देश्यों के लिए · निवेश सलाह नहीं"
},
ctaMovers: { en: "📈 SEE TOP MOVERS BY INDEX →", hi: "📈 इंडेक्स के टॉप मूवर्स देखें →" },


/* ═══════════════════════════════════════════════════════════════
   STEP 2: DAILY CONTENT — Update everything below every evening
   ═══════════════════════════════════════════════════════════════ */

/* ----- HEADLINE & DATE BAR ----- */
verdict: {
  en: "[UPDATE] Today's one-line market verdict in English.",
  hi: "[UPDATE] आज का एक-लाइन मार्केट वर्डिक्ट हिंदी में।"
},
date: {
  en: "Wednesday, 30 December 2026",
  hi: "बुधवार, 30 दिसंबर 2026"
},
edition: { en: "EDITION #7 · 8:00 PM IST", hi: "संस्करण #7 · रात 8:00 IST" },

/* ----- PULSE BOARD GAUGES (update tags daily) ----- */
gFIItag: { en: "[UPDATE] e.g. 14/16 DAYS SOLD", hi: "[UPDATE] e.g. 14/16 दिन बेचा" },
gDIItag: { en: "[UPDATE] e.g. ABSORBING 107%", hi: "[UPDATE] e.g. 107% सोख रहे हैं" },
gBreadthtag: { en: "[UPDATE] e.g. 69% STOCKS FELL", hi: "[UPDATE] e.g. 69% स्टॉक गिरे" },
gVIXtag: { en: "[UPDATE] e.g. FEAR RISING", hi: "[UPDATE] e.g. डर बढ़ रहा है" },

/* ----- CARD 1: WHERE THE MONEY MOVED ----- */
c1head: {
  en: "[UPDATE] Card 1 headline — which sectors led/lagged and why.",
  hi: "[UPDATE] कार्ड 1 हेडलाइन — कौन से सेक्टर आगे/पीछे और क्यों।"
},
c1body: {
  en: "[UPDATE] Card 1 body — what happened in 2-3 sentences with key data.",
  hi: "[UPDATE] कार्ड 1 बॉडी — 2-3 वाक्यों में क्या हुआ, मुख्य डेटा के साथ।"
},
c1insight: { en: "Educational Context", hi: "शैक्षिक संदर्भ" },
c1insightbody: {
  en: "[UPDATE] Card 1 insight — the educational takeaway.",
  hi: "[UPDATE] कार्ड 1 इनसाइट — शैक्षिक निष्कर्ष।"
},

/* ----- CARD 2: THE SIGNAL ----- */
c2head: {
  en: "[UPDATE] Card 2 headline — the standout stock or earnings move.",
  hi: "[UPDATE] कार्ड 2 हेडलाइन — सबसे अलग स्टॉक या अर्निंग्स मूव।"
},
c2body: {
  en: "[UPDATE] Card 2 body — what happened and the numbers.",
  hi: "[UPDATE] कार्ड 2 बॉडी — क्या हुआ और नंबर्स।"
},
c2insight: { en: "What the Data Shows", hi: "डेटा क्या बताता है" },
c2insightbody: {
  en: "[UPDATE] Card 2 insight — why this signal matters.",
  hi: "[UPDATE] कार्ड 2 इनसाइट — यह सिग्नल क्यों मायने रखता है।"
},

/* ----- CARD 3: THE DATA POINT ----- */
c3head: {
  en: "[UPDATE] Card 3 headline — breadth, VIX, or key data point.",
  hi: "[UPDATE] कार्ड 3 हेडलाइन — ब्रेड्थ, VIX, या मुख्य डेटा पॉइंट।"
},
c3body: {
  en: "[UPDATE] Card 3 body — the numbers and what they mean.",
  hi: "[UPDATE] कार्ड 3 बॉडी — नंबर्स और उनका मतलब।"
},
c3insight: { en: "Why Breadth Matters", hi: "ब्रेड्थ क्यों मायने रखती है" },
c3insightbody: {
  en: "[UPDATE] Card 3 insight — deeper context on the data.",
  hi: "[UPDATE] कार्ड 3 इनसाइट — डेटा पर गहरा संदर्भ।"
},

/* ----- CARD 4: THE FLOW ----- */
c4head: {
  en: "[UPDATE] Card 4 headline — FII/DII numbers and the story.",
  hi: "[UPDATE] कार्ड 4 हेडलाइन — FII/DII नंबर्स और कहानी।"
},
c4body: {
  en: "[UPDATE] Card 4 body — flow details and context.",
  hi: "[UPDATE] कार्ड 4 बॉडी — फ्लो डिटेल्स और संदर्भ।"
},
c4insight: { en: "The Pattern", hi: "पैटर्न" },
c4insightbody: {
  en: "[UPDATE] Card 4 insight — the institutional pattern.",
  hi: "[UPDATE] कार्ड 4 इनसाइट — संस्थागत पैटर्न।"
},

/* ----- CARD 5: THE CONTEXT ----- */
c5head: {
  en: "[UPDATE] Card 5 headline — crude, rupee, yields, global picture.",
  hi: "[UPDATE] कार्ड 5 हेडलाइन — क्रूड, रुपया, यील्ड, वैश्विक तस्वीर।"
},
c5body: {
  en: "[UPDATE] Card 5 body — macro context in 2-3 sentences.",
  hi: "[UPDATE] कार्ड 5 बॉडी — 2-3 वाक्यों में मैक्रो संदर्भ।"
},
c5insight: { en: "Why These Numbers Matter", hi: "ये नंबर क्यों मायने रखते हैं" },
c5insightbody: {
  en: "[UPDATE] Card 5 insight — connecting the macro dots.",
  hi: "[UPDATE] कार्ड 5 इनसाइट — मैक्रो बिंदुओं को जोड़ना।"
},

/* ----- PAST WEEK (update weekly, usually on Friday/Monday) ----- */
wkTitle: { en: "Week of 22–30 December 2026", hi: "22–30 दिसंबर 2026 का हफ़्ता" },
wkSub: { en: "[UPDATE] X trading sessions · Here's what the data showed", hi: "[UPDATE] X ट्रेडिंग सत्र · डेटा ने क्या दिखाया" },
wkNifty: { en: "NIFTY WEEKLY", hi: "निफ्टी साप्ताहिक" },
wkSector: { en: "STRONGEST SECTOR", hi: "सबसे मज़बूत सेक्टर" },
wkSectorNote: { en: "[UPDATE] e.g. Only consistent green sector", hi: "[UPDATE] e.g. एकमात्र लगातार हरा सेक्टर" },
wkFII: { en: "FII WEEKLY", hi: "FII साप्ताहिक" },
wkFIInote: { en: "[UPDATE] e.g. Sold every single day", hi: "[UPDATE] e.g. हर दिन बेचा" },
wkDII: { en: "DII WEEKLY", hi: "DII साप्ताहिक" },
wkDIInote: { en: "[UPDATE] e.g. Bought every single day", hi: "[UPDATE] e.g. हर दिन खरीदा" },
wkRotation: { en: "Daily Rotation — Who Led, Who Lagged", hi: "दैनिक रोटेशन — कौन आगे, कौन पीछे" },
wkInsight: { en: "The Week in One Line", hi: "हफ़्ता एक लाइन में" },
wkInsightBody: {
  en: "[UPDATE] Weekly summary insight in English.",
  hi: "[UPDATE] साप्ताहिक सारांश इनसाइट हिंदी में।"
},


/* ═══════════════════════════════════════════════════════════════
   STEP 3: ARCHIVE — Add yesterday's edition at the top
   ═══════════════════════════════════════════════════════════════ */

archTitle: { en: "Past Editions", hi: "पिछले संस्करण" },

/* Edition #6 — 27 Oct 2026 */
arch27h: { en: "Nifty flat on expiry day. Breadth flipped positive — 69% stocks rose. Pharma, Realty, Auto led.", hi: "एक्सपायरी पर निफ्टी फ्लैट। ब्रेड्थ पॉज़िटिव — 69% स्टॉक बढ़े। Pharma, Realty, Auto आगे।" },
arch27p: { en: "FIIs sold ₹4,699 Cr · DIIs absorbed 110% · Smallcaps surged 2.7%", hi: "FII ने ₹4,699 करोड़ बेचे · DII ने 110% सोखा · स्मॉलकैप 2.7% उछले" },

/* Edition #5 — 26 Oct 2026 */
arch26h: { en: "Nifty snapped 4-day losing streak. Breadth turned positive — 65% stocks rose.", hi: "निफ्टी ने 4 दिन की गिरावट तोड़ी। ब्रेड्थ पॉज़िटिव — 65% स्टॉक बढ़े।" },
arch26p: { en: "Recovery led by beaten-down sectors · VIX eased", hi: "पिटे हुए सेक्टरों ने रिकवरी की · VIX में राहत" },

/* Edition #4 — 23 Oct 2026 */
arch23h: { en: "5th straight FII selling day. Breadth collapsed — 83% stocks fell.", hi: "FII की लगातार 5वीं बिकवाली। ब्रेड्थ धराशायी — 83% स्टॉक गिरे।" },
arch23p: { en: "Worst breadth day of the month · Panic selling in midcaps", hi: "महीने का सबसे खराब ब्रेड्थ दिन · मिडकैप में पैनिक सेलिंग" },

/* Edition #3 — 22 Oct 2026 */
arch22h: { en: "Crude past $111 crushed sentiment. Only Pharma and PSU Bank survived.", hi: "क्रूड $111 के पार, धारणा टूटी। सिर्फ Pharma और PSU Bank बचे।" },
arch22p: { en: "FIIs sold ₹3,459 Cr · Breadth 69% negative · Third consecutive day of losses", hi: "FII ने ₹3,459 करोड़ बेचे · ब्रेड्थ 69% नेगेटिव · लगातार तीसरे दिन गिरावट" },

/* Edition #2 — 21 Oct 2026 */
arch21h: { en: "Opened 1% up. Brent past $111 killed the rally. IT only survivor.", hi: "1% ऊपर खुला। ब्रेंट $111 ने रैली मारी। IT एकमात्र बचा।" },
arch21p: { en: "FIIs sold ₹413 Cr · Breadth 79% negative · VIX spiked 6.3%", hi: "FII ने ₹413 करोड़ बेचे · ब्रेड्थ 79% नेगेटिव · VIX 6.3% उछला" },

/* Edition #1 — 19 Oct 2026 */
arch19h: { en: "Broad sell-off. Only PSU Banks survived.", hi: "व्यापक बिकवाली। सिर्फ PSU Banks बचे।" },
arch19p: { en: "FIIs dumped ₹5,285 Cr · Breadth 69% negative · VIX spiked 8.4%", hi: "FII ने ₹5,285 करोड़ बेचे · ब्रेड्थ 69% नेगेटिव · VIX 8.4% उछला" },


/* ═══════════════════════════════════════════════════════════════
   STATIC SECTIONS — About, Disclaimer, Footer (never edit)
   ═══════════════════════════════════════════════════════════════ */

/* ----- DISCLAIMER BAR ----- */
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

/* ----- LEGAL DISCLAIMER ----- */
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
ftTG: { en: "Join Telegram", hi: "टेलीग्राम जॉइन करें" },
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

