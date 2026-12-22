# Contributing

Thank you for your interest in contributing to this project! Every bug report, intent improvement, UI fix, and documentation update is welcome.

## Development Setup

### Prerequisites
- Node.js `>= 20`
- npm

### Run Locally

```bash
# Fork and clone the repository
git clone https://github.com/mishrasomnath840/parimala-perfume-chatbot.git
cd parimala-perfume-chatbot

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Making Changes

1. Create a feature or fix branch from `main`:
   - `feat/<short-name>` for new features
   - `fix/<short-name>` for bug fixes
   - `docs/<short-name>` for documentation updates
2. Keep changes focused and minimal.
3. Follow the existing project structure:
   - UI components in `src/components/`
   - Policy data, intents, matching logic, and shipping rules in `src/data/chatbotKnowledge.js`
   - Shared styling, animations, and responsive rules in `src/index.css`

## Adding or Updating Chatbot Intents

To add a new customer support FAQ:
1. Add an entry to `CHATBOT_INTENTS` in `src/data/chatbotKnowledge.js` with a unique `id`, `category`, `shortChip`, `question`, `keywords`, and `answer`.
2. Add natural customer phrasing(s) in `USER_QUESTIONS` mapped to the same `intentId`.
3. Update `docs/CHATBOT_ARCHITECTURE.md` if you change matching thresholds or shipping rules.

## Before Opening a Pull Request

Run both checks locally (CI runs the same checks):

```bash
npm run lint
npm run build
```

Then open a pull request using the repository PR template and link any related issue.

## Code of Conduct

Please review and follow our [Code of Conduct](./CODE_OF_CONDUCT.md) in all interactions.
