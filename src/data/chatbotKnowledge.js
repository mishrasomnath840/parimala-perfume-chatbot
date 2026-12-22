export const PARIMALA_POLICIES = {
  business: {
    name: "PARIMALA - The Art of Fragrance",
    location: "Yamuna Vihar, Delhi, India",
    email: "support@parimala.com",
    lastUpdated: "August 2026",
  },

  refundPolicy: {
    title: "PARIMALA Refund & Replacement Policy",
    summary: "Perfumes are personal-use items. Returns/exchanges are strictly limited to damaged, broken, leaking, defective, or unusable items upon delivery. Continuous unedited unboxing video is MANDATORY.",
    timeLimit: "2 Days from Delivery",
    mandatoryRequirement: "Continuous and unedited unboxing video recording showing package opening, outer box condition, packaging material, and received product.",
    eligibleReasons: [
      "Damaged product on delivery",
      "Broken glass bottle",
      "Leaking atomizer or bottle body",
      "Defective atomizer spray mechanism",
      "Unusable product upon delivery"
    ],
    ineligibleReasons: [
      "Products that have been opened, used, tested, or sprayed",
      "Products returned without original packaging or included accessories",
      "Products damaged due to misuse, mishandling, or improper storage",
      "Products altered, tampered with, or intentionally damaged",
      "Claims submitted without mandatory unedited unboxing video",
      "Claims submitted after 2 days from delivery date",
      "Returns for personal fragrance preference, change of mind, or performance expectation"
    ],
    returnShipping: "For approved delivery-related claims, return shipping instructions will be communicated and reasonable return shipping expenses will be reimbursed according to instructions.",
    cancellation: "Orders may be cancelled before dispatch (subject to processing charges). Once dispatched, cancellation is not possible.",
    refundProcessing: "Approved refunds are processed to the original payment method after completion of inspection/return process."
  },

  shippingPolicy: {
    title: "PARIMALA Shipping Policy",
    dispatchTime: "2 to 3 Working Days",
    rates: {
      standard: {
        zone: "Most locations across India",
        belowThreshold: "₹99 shipping fee for orders under ₹1,499",
        aboveThreshold: "FREE Shipping for orders ₹1,499 or more",
        threshold: 1499,
        feeBelow: 99,
        feeAbove: 0
      },
      specialZones: {
        zone: "Andaman & Nicobar Islands, Arunachal Pradesh, Assam, Jammu & Kashmir, Kerala, Ladakh, Lakshadweep, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, and Tripura",
        belowThreshold: "₹159 shipping fee for orders under ₹1,499",
        aboveThreshold: "₹59 shipping fee for orders ₹1,499 or more",
        threshold: 1499,
        feeBelow: 159,
        feeAbove: 59,
        states: [
          "andaman & nicobar", "andaman", "nicobar",
          "arunachal pradesh", "arunachal",
          "assam",
          "jammu & kashmir", "jammu", "kashmir", "j&k",
          "kerala",
          "ladakh",
          "lakshadweep",
          "manipur",
          "meghalaya",
          "mizoram",
          "nagaland",
          "sikkim",
          "tripura"
        ]
      }
    },
    guidelines: [
      "Provide complete address including house/floor number, street, locality & landmark",
      "Provide accurate city, state & correct 6-digit PIN code",
      "Provide reachable phone number for delivery partner contact",
      "Inspect package upon delivery. If severely damaged or tampered, report immediately to PARIMALA support."
    ]
  },

  privacyPolicy: {
    title: "PARIMALA Privacy Policy",
    location: "Yamuna Vihar, Delhi, India",
    keyPoints: [
      "We collect name, address, email, phone, and order details strictly to process orders and provide support.",
      "PARIMALA DOES NOT directly store complete payment card information; payments are processed securely by authorized payment service providers.",
      "Automated technical data (IP address, browser, device details) may be collected via cookies for performance.",
      "We do not sell your personal information to third parties.",
      "Data retention is kept only as long as necessary for fulfillment and legal obligations."
    ]
  },

  termsOfService: {
    title: "PARIMALA Terms of Service",
    governingLaw: "Laws of India",
    location: "Yamuna Vihar, Delhi, India",
    keyPoints: [
      "Applies to all visitors, account holders, and customers purchasing perfume decants and full bottles.",
      "Orders constitute an offer to purchase; PARIMALA reserves the right to cancel suspicious or fraudulent orders.",
      "Reviews and customer feedback must be truthful and lawful.",
      "Legal matters are governed by applicable Indian law."
    ]
  }
};

export const CHATBOT_INTENTS = [
  {
    id: 1,
    question: "When will my order be delivered?",
    category: "Shipping & Delivery",
    shortChip: "Delivery timeline?",
    keywords: ["delivery time", "when delivered", "when will it arrive", "delivery date", "how long to deliver", "arrival time"],
    answer: `📦 **PARIMALA Delivery Timeline:**\n\n- **Order Processing & Dispatch:** 2 to 3 working days from order placement.\n- **Transit Time:** 4 to 7 business days after dispatch across India (depending on your location).\n\nOnce your order is dispatched from our Yamuna Vihar facility, you will receive a tracking link via SMS/Email to track your courier in real-time!`
  },
  {
    id: 2,
    question: "I received a damaged item. What should I do?",
    category: "Damaged / Defective",
    shortChip: "Damaged item received?",
    keywords: ["damaged", "broken bottle", "leaking", "shattered", "damaged item", "received broken"],
    answer: `⚠️ **Damaged Product Protocol at PARIMALA:**\n\nWe apologize for any trouble! If your perfume or decant arrived damaged, broken, or leaking, please follow these steps:\n\n1. **Time Window:** You MUST inform us within **2 days of delivery**.\n2. **Mandatory Unboxing Video:** Provide a **continuous, unedited video recording** showing:\n   - Outer shipping box & label condition.\n   - Unboxing process.\n   - The exact damage/leakage on the bottle.\n\nSend your video and order ID to **support@parimala.com**. Once verified by our team, a free replacement will be dispatched!`
  },
  {
    id: 3,
    question: "I received a used/opened item. What should I do?",
    category: "Damaged / Defective",
    shortChip: "Used or opened item?",
    keywords: ["used item", "opened bottle", "sprayed perfume", "already opened", "seal broken"],
    answer: `🔍 **Opened / Used Item Verification:**\n\nAt PARIMALA, all perfume decants and bottles are 100% fresh, brand new, and sealed before dispatch.\n\nIf you believe your bottle arrived with a broken seal or pre-opened:\n1. Report the issue within **2 days of delivery**.\n2. Submit your **continuous unedited unboxing video** showing the package seal being opened for the first time.\n\n*Note: Under Section 5 of our policy, items that have been tested, sprayed, or used by the customer after delivery cannot be returned.*`
  },
  {
    id: 4,
    question: "I received the wrong brand/product. Can you replace it?",
    category: "Order Issues",
    shortChip: "Wrong item received?",
    keywords: ["wrong item", "wrong brand", "incorrect perfume", "received wrong product", "different fragrance"],
    answer: `🔄 **Wrong Product Replacement:**\n\nIf we sent you the wrong perfume or decant size by mistake, we will rectify it immediately at no extra cost!\n\n1. Contact PARIMALA support within **2 days of delivery**.\n2. Provide your order number along with a continuous unedited unboxing video or clear photos of the unopened product.\n3. Upon verification, we will arrange a return pickup and dispatch your correct item.`
  },
  {
    id: 5,
    question: "Can I cancel my order after placing it?",
    category: "Cancellations",
    shortChip: "Cancel my order?",
    keywords: ["cancel order", "cancellation", "abort purchase", "stop order"],
    answer: `🚫 **PARIMALA Cancellation Policy:**\n\n- **Before Dispatch:** Yes! You can cancel your order before it has been dispatched from our facility, subject to standard processing/cancellation charges.\n- **After Dispatch:** Once dispatched, an order cannot be cancelled.\n\nApproved cancellation refunds will be issued to your original payment method within 3–5 business days.`
  },
  {
    id: 6,
    question: "Can I exchange my perfume for another fragrance?",
    category: "Exchanges",
    shortChip: "Exchange fragrance?",
    keywords: ["exchange perfume", "swap fragrance", "change fragrance", "return because don't like scent", "change mind"],
    answer: `🌸 **Fragrance Exchange Policy:**\n\nBecause perfumes and decants are **personal-use products**, PARIMALA **does not accept returns or exchanges for personal scent preferences or change of mind**.\n\nWe recommend trying our **5ml or 10ml Decant Discovery Sets** before buying a full bottle so you can test scents on your skin risk-free!`
  },
  {
    id: 7,
    question: "I was charged extra for my order. Can you explain the charge?",
    category: "Billing & Charges",
    shortChip: "Extra charge explanation?",
    keywords: ["extra charge", "higher shipping", "why charged extra", "delivery cost breakdown", "price difference"],
    answer: `💳 **Shipping Charge Breakdown:**\n\nPARIMALA shipping charges are strictly based on delivery zones:\n\n- **Standard India Locations:**\n  - Orders under ₹1,499: ₹99 shipping fee\n  - Orders ₹1,499 or more: **FREE Shipping**\n\n- **Special Shipping Zones** *(Kerala, J&K, Ladakh, Assam, NE States, Islands)*:\n  - Orders under ₹1,499: ₹159 shipping fee\n  - Orders ₹1,499 or more: ₹59 shipping fee\n\nNo hidden taxes or fees are added beyond our published rates!`
  },
  {
    id: 8,
    question: "I ordered multiple products but one item is missing.",
    category: "Order Issues",
    shortChip: "Missing item in box?",
    keywords: ["missing item", "item incomplete", "short delivery", "one item missing", "partial parcel"],
    answer: `📦 **Missing Item Claims:**\n\nWe carefully pack all items together under camera inspection. If an item is missing from your shipment:\n\n1. Check if your order was split into two shipments (tracking will confirm).\n2. If shipped in one package, submit a claim within **2 days of delivery**.\n3. Send your continuous unedited unboxing video showing the sealed box opening and contents.\n\nOnce verified, the missing item will be dispatched immediately!`
  },
  {
    id: 9,
    question: "My delivery has not arrived. What should I do?",
    category: "Shipping & Delivery",
    shortChip: "Order delayed / not arrived?",
    keywords: ["delivery delayed", "not arrived", "where is parcel", "package late", "delivery status"],
    answer: `📍 **Tracking Delayed Deliveries:**\n\nIf your order has passed the standard 4-7 day transit window:\n1. Check your tracking link sent via SMS/Email.\n2. Ensure your delivery address and phone number are correct.\n\nIf courier tracking shows no update for >48 hours, reach out to PARIMALA Support with your Order ID, and we will escalate with courier operations immediately.`
  },
  {
    id: 10,
    question: "The payment name/details are different from the order details. Can I get a refund?",
    category: "Payments & Refunds",
    shortChip: "Payment name mismatch?",
    keywords: ["payment name different", "third party payment", "upi name mismatch", "refund to different account"],
    answer: `🔒 **Payment Verification & Refunds:**\n\nTo prevent unauthorized or fraudulent transactions:\n- All approved refunds are issued **strictly to the original payment method / source account** used during checkout.\n- Refunds cannot be transferred to third-party bank accounts.\n- Payments processed via third-party financing services follow their respective refund terms.`
  },
  {
    id: 11,
    question: "My parcel arrived empty. Can I get a replacement or refund?",
    category: "Damaged / Defective",
    shortChip: "Empty parcel arrived?",
    keywords: ["empty box", "parcel empty", "stolen product", "tampered box", "empty package"],
    answer: `🚨 **Empty Parcel Emergency Protocol:**\n\n1. **Do not accept** the parcel if it appears opened, cut, or tampered with by transit staff.\n2. If accepted, submit your claim within **2 days of delivery**.\n3. Mandatory Requirement: A continuous, unedited unboxing video clearly capturing outer tamper tape condition and opening.\n\nUpon verification with courier weight logs, a replacement or refund will be processed.`
  },
  {
    id: 12,
    question: "The product packaging/seal was already open.",
    category: "Damaged / Defective",
    shortChip: "Packaging seal open?",
    keywords: ["seal open", "box seal broken", "tampered seal", "packaging open"],
    answer: `📦 **Open Seal Protocol:**\n\nIf the outer courier bag or product box seal is tampered upon arrival:\n- Avoid accepting the delivery if severely tampered.\n- If accepted, record an unboxing video immediately before opening further.\n- Submit the video to PARIMALA support within 2 days of delivery for inspection.`
  },
  {
    id: 13,
    question: "Why was my return request rejected?",
    category: "Exchanges",
    shortChip: "Why return rejected?",
    keywords: ["return rejected", "claim rejected", "replacement denied", "why request declined"],
    answer: `❌ **Common Reasons for Claim Rejection:**\n\nUnder PARIMALA Policy, replacement claims are declined if:\n1. **No unboxing video** provided (or video is edited/cut/cropped).\n2. Claim submitted **after 2 days** from delivery.\n3. Product has been **opened, sprayed, or tested**.\n4. Reason is scent preference or change of mind.\n5. Damage caused by improper storage or mishandling after delivery.`
  },
  {
    id: 14,
    question: "How can I track my replacement?",
    category: "Shipping & Delivery",
    shortChip: "Track my replacement?",
    keywords: ["track replacement", "replacement status", "new tracking number", "replacement dispatch"],
    answer: `🚚 **Tracking Replacement Shipment:**\n\nOnce your return claim is approved and inspected:\n1. We dispatch your replacement item within 2 working days.\n2. A new courier tracking link will be sent directly to your registered email and WhatsApp/SMS.\n3. Standard delivery takes 4-7 business days.`
  },
  {
    id: 15,
    question: "My payment was successful but my order was not created.",
    category: "Payments & Refunds",
    shortChip: "Payment done but no order?",
    keywords: ["payment successful order failed", "money deducted no order", "paid but no confirmation", "transaction successful"],
    answer: `💰 **Payment Deduction without Order Confirmation:**\n\nDon't worry! This happens occasionally when internet connectivity drops during payment gateway redirect.\n\n1. Check your email (including spam) after 10 minutes.\n2. If no order confirmation arrives, message us with your **Payment Reference ID / UPI UTR Number**.\n3. Our finance team will verify the payment and manually generate your PARIMALA order or initiate a full refund.`
  },
  {
    id: 16,
    question: "How long does dispatch take?",
    category: "Shipping & Delivery",
    shortChip: "Dispatch time?",
    keywords: ["dispatch time", "processing time", "how long to dispatch", "when ship"],
    answer: `⚡ **PARIMALA Dispatch Timeline:**\n\nOrders are processed and dispatched within **2 to 3 working days** from our main facility in **Yamuna Vihar, Delhi**. Deliveries do not process on public holidays.`
  },
  {
    id: 17,
    question: "What are the shipping charges?",
    category: "Shipping & Delivery",
    shortChip: "Shipping charges?",
    keywords: ["shipping charges", "delivery fee", "free shipping threshold", "courier charges"],
    answer: `✨ **PARIMALA Shipping Rate Sheet:**\n\n- 🚚 **Standard India:**\n  - Orders under ₹1,499: **₹99**\n  - Orders ₹1,499 & above: **FREE Shipping**\n\n- 🏝️ **Special Shipping Zones:** *(Andaman & Nicobar, Arunachal, Assam, J&K, Kerala, Ladakh, Lakshadweep, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura)*\n  - Orders under ₹1,499: **₹159**\n  - Orders ₹1,499 & above: **₹59**`
  },
  {
    id: 18,
    question: "Which courier partners do you use?",
    category: "Shipping & Delivery",
    shortChip: "Courier partners?",
    keywords: ["courier partner", "delivery service", "delhivery", "bluedart", "expressbees", "which courier"],
    answer: `✈️ **Delivery Partners:**\n\nPARIMALA partners with India's leading national logistics services to ensure safe, temperature-protected delivery of perfume decants:\n- Delhivery\n- BlueDart Express\n- Xpressbees\n- India Post Speed Post (for remote zones)`
  }
];

export function calculateShipping(stateOrCity, cartTotal) {
  const query = typeof stateOrCity === 'string' ? stateOrCity.toLowerCase().trim() : "";
  const total = Number(cartTotal) || 0;
  
  const isSpecial = PARIMALA_POLICIES.shippingPolicy.rates.specialZones.states.some(s => query.includes(s));
  
  if (isSpecial) {
    const fee = total >= 1499 ? 59 : 159;
    return {
      zoneType: "Special Shipping Zone",
      fee: fee,
      isFree: false,
      message: total >= 1499 
        ? `Special Zone rate: ₹59 (Order total ₹${total} ≥ ₹1,499 threshold).` 
        : `Special Zone rate: ₹159. Add ₹${1499 - total} more for ₹59 rate!`
    };
  } else {
    const fee = total >= 1499 ? 0 : 99;
    return {
      zoneType: "Standard India Shipping",
      fee: fee,
      isFree: fee === 0,
      message: fee === 0 
        ? `✨ FREE Shipping unlocked! (Order total ₹${total} ≥ ₹1,499 threshold).` 
        : `Standard Shipping rate: ₹99. Add ₹${1499 - total} more for FREE Shipping!`
    };
  }
}

export function searchKnowledgeBase(userText) {
  if (!userText || userText.trim().length === 0) return null;
  
  const query = userText.toLowerCase();
  
  // 1. Direct intent keyword matching
  let bestMatch = null;
  let highestScore = 0;
  
  CHATBOT_INTENTS.forEach(intent => {
    let score = 0;
    intent.keywords.forEach(kw => {
      if (query.includes(kw)) score += 3;
    });
    if (query.includes(intent.question.toLowerCase())) score += 10;
    
    if (score > highestScore) {
      highestScore = score;
      bestMatch = intent;
    }
  });
  
  if (bestMatch && highestScore >= 3) {
    return bestMatch.answer;
  }
  
  // 2. Policy Keyword Matching
  if (query.includes("video") || query.includes("unboxing")) {
    return `📹 **Unboxing Video Requirement:**\n\nUnder PARIMALA Refund & Replacement Policy, a **continuous and unedited unboxing video** is mandatory for all damage, leakage, or missing item claims. It must clearly show the unopened outer courier packaging and seal breaking. Submit claims within 2 days of delivery!`;
  }
  
  if (query.includes("location") || query.includes("address") || query.includes("where are you")) {
    return `📍 **PARIMALA Location:**\n\nPARIMALA (The Art of Fragrance) is located in **Yamuna Vihar, Delhi, India**. All perfume decants and full bottles are inspected and dispatched directly from our Delhi hub.`;
  }
  
  if (query.includes("decant") || query.includes("what is decant") || query.includes("size")) {
    return `🧪 **About PARIMALA Decants:**\n\nA decant is a smaller glass atomizer vial (5ml or 10ml) filled directly from 100% authentic original brand perfume bottles. Decants allow you to test luxury perfumes on your skin for several weeks at a fraction of full-bottle prices!`;
  }

  if (query.includes("shipping") || query.includes("rate") || query.includes("cost")) {
    return CHATBOT_INTENTS.find(i => i.id === 17).answer;
  }

  if (query.includes("refund") || query.includes("return")) {
    return CHATBOT_INTENTS.find(i => i.id === 2).answer;
  }
  
  // Fallback intelligent response
  return `✨ **PARIMALA Assistant:**\n\nI can help you with:\n1. Delivery timelines & shipping rates across India.\n2. Damage/leakage replacement claims (within 2 days with unboxing video).\n3. Order cancellation rules before dispatch.\n4. Fragrance decant selection & authenticity.\n\nPlease pick one of the quick questions below or rephrase your request!`;
}

// ─────────────────────────────────────────────────────────────
// USER'S OWN HANDWRITTEN QUESTIONS (from the ChatGPT chat)
// These are the exact phrasings the customer wrote in the notebook.
// The chatbot is trained to recognise ALL of these variations.
// ─────────────────────────────────────────────────────────────
export const USER_QUESTIONS = [
  {
    userPhrase: "When will my order get delivered?",
    intentId: 1
  },
  {
    userPhrase: "I received a damaged product. What should I do?",
    intentId: 2
  },
  {
    userPhrase: "I received a used or opened product. What to do?",
    intentId: 3
  },
  {
    userPhrase: "I received a wrong brand or wrong product. Can I get a replacement?",
    intentId: 4
  },
  {
    userPhrase: "Can I cancel my order after placing it?",
    intentId: 5
  },
  {
    userPhrase: "Can I exchange my perfume for a different fragrance?",
    intentId: 6
  },
  {
    userPhrase: "I was charged extra. Can you explain the charge?",
    intentId: 7
  },
  {
    userPhrase: "I ordered multiple products but received only some of them. One item is missing.",
    intentId: 8
  },
  {
    userPhrase: "My delivery has not arrived yet. What should I do?",
    intentId: 9
  },
  {
    userPhrase: "The payment was made from a different name. Can I get a refund?",
    intentId: 10
  },
  {
    userPhrase: "My parcel arrived empty. Can I get a replacement?",
    intentId: 11
  },
  {
    userPhrase: "The product seal or packaging was already open when delivered.",
    intentId: 12
  },
  {
    userPhrase: "Why was my return request rejected or declined?",
    intentId: 13
  },
  {
    userPhrase: "How do I track my replacement shipment?",
    intentId: 14
  },
  {
    userPhrase: "Payment was successful but my order was not created. What happened?",
    intentId: 15
  },
  {
    userPhrase: "How many days does it take to dispatch my order?",
    intentId: 16
  },
  {
    userPhrase: "What are the shipping charges for my location?",
    intentId: 17
  },
  {
    userPhrase: "Which courier service do you use for delivery?",
    intentId: 18
  }
];

// Build a fast lookup: normalised user phrase → intentId
const _userPhraseMap = USER_QUESTIONS.map(q => ({
  normalised: q.userPhrase.toLowerCase().replace(/[^a-z0-9 ]/g, ''),
  intentId: q.intentId
}));

// Enhanced search that also matches user's own phrasing first
export function searchKnowledgeBaseEnhanced(userText) {
  if (!userText || userText.trim().length === 0) return null;

  const query = userText.toLowerCase().replace(/[^a-z0-9 ]/g, '');

  // 1. Exact user-phrase match (highest priority)
  let bestPhrase = null;
  let bestScore = 0;
  for (const entry of _userPhraseMap) {
    const words = entry.normalised.split(' ').filter(w => w.length > 3);
    let score = 0;
    words.forEach(w => { if (query.includes(w)) score++; });
    const matchRatio = score / Math.max(words.length, 1);
    if (matchRatio > bestScore) {
      bestScore = matchRatio;
      bestPhrase = entry;
    }
  }

  if (bestPhrase && bestScore >= 0.45) {
    const matchedIntent = CHATBOT_INTENTS.find(i => i.id === bestPhrase.intentId);
    if (matchedIntent) return matchedIntent.answer;
  }

  // 2. Fall through to original keyword-based search
  return searchKnowledgeBase(userText);
}

