# Chatbot & Shipping Engine Architecture

All customer support intelligence lives in [`src/data/chatbotKnowledge.js`](../src/data/chatbotKnowledge.js), designed to run deterministically in the browser with zero API latency or hallucination risk on policy terms.

## 1. Data Model

- **`PARIMALA_POLICIES`**: Structured source-of-truth metadata covering Refund & Replacement, Shipping Policy (standard vs. special zones), Privacy Policy, and Terms of Service.
- **`CHATBOT_INTENTS` (18 entries)**: Each intent contains:
  - `id`: Numeric identifier (`1–18`)
  - `category`: Topic grouping (`Shipping & Delivery`, `Damaged / Defective`, `Order Issues`, `Cancellations`, `Exchanges`, `Billing & Charges`, `Payments & Refunds`)
  - `shortChip`: Compact label for quick-reply buttons
  - `question`: Canonical phrasing
  - `keywords`: Synonym/keyphrase triggers for fallback scoring
  - `answer`: Policy-accurate markdown response
- **`USER_QUESTIONS` (18 entries)**: Natural user-written phrasings mapped directly to `intentId` values for high-precision first-pass matching.

## 2. Two-Stage Matching Pipeline

When a user sends a message (via the chat input, quick-reply chip, or header search bar), `ChatbotWidget` calls `searchKnowledgeBaseEnhanced(userText)`:

```text
User Query
   │
   ▼
[Stage 1] Normalize & Token-Ratio Match against USER_QUESTIONS
   ├── Strips punctuation, lowercases, filters tokens length > 3
   ├── Computes matched_tokens / total_tokens for each phrase
   └── If best ratio >= 0.45  ──▶  Return mapped CHATBOT_INTENTS[intentId].answer
   │
   ▼ (no strong phrase match)
[Stage 2] Weighted Keyword Scoring (searchKnowledgeBase)
   ├── +3 per matched keyword substring
   ├── +10 for full canonical question match
   └── If best score >= 3     ──▶  Return best intent answer
   │
   ▼ (no strong intent match)
[Stage 3] Policy Topic Fallback
   ├── video / unboxing  ──▶ Unboxing requirement summary
   ├── location / address ─▶ Yamuna Vihar, Delhi store hub
   ├── decant / size     ──▶ Decant explanation
   ├── shipping / rate   ──▶ Shipping rate sheet (Intent #17)
   └── refund / return   ──▶ Damaged/return protocol (Intent #2)
   │
   ▼
[Default] Helpful guided fallback listing supported topics
```

## 3. Shipping Zone Calculator

`calculateShipping(stateOrCity, cartTotal)` performs case-insensitive substring matching against the 13 special shipping zone regions:

- **Special Zones**: Andaman & Nicobar Islands, Arunachal Pradesh, Assam, Jammu & Kashmir, Kerala, Ladakh, Lakshadweep, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura.
  - Cart `< ₹1,499` → `₹159`
  - Cart `>= ₹1,499` → `₹59`
- **Standard India**: All other locations.
  - Cart `< ₹1,499` → `₹99`
  - Cart `>= ₹1,499` → `₹0` (Free)

The same function powers both the **Chatbot Shipping Rate tab** and the **Cart Drawer** shipping estimator so pricing rules stay in a single source of truth.

## 4. Safe Rich Text Rendering

`ChatbotWidget.jsx` includes a small tokenizer (`renderFormattedLine`) that converts `**bold**` and `*italic*` markers into React `<strong>` and `<em>` elements instead of injecting raw HTML, avoiding XSS exposure.
