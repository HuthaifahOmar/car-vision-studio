# Car Vision Studio

An AI-powered car analysis web app that generates expert scorecards, brand history, and photorealistic AI images for any vehicle — built with React, Vite, and multiple public APIs.

---

## Features

- **Vehicle Selection** — Browse 43+ car makes with dynamically loaded models and years via the NHTSA vPIC API
- **AI Scorecard** — Google Gemini 2.5 Flash rates each vehicle across 5 categories (Comfort, Performance, Value for Money, Fuel Efficiency, Technology) and delivers a BUY / CONSIDER / SKIP verdict
- **Brand Story** — Wikipedia REST API pulls a live brand summary with description, thumbnail, and source link
- **AI Vision** — Pollinations.ai generates photorealistic images of the car in 5 distinct scenes: City Night, Desert Highway, Mountain Pass, Racetrack, and Showroom
- **API Explorer** — Built-in documentation table listing every external API used

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 |
| Build Tool | Vite 8 (with Oxc) |
| HTTP Client | Axios |
| Icons | Lucide React |
| Styling | Custom CSS (dark theme, glassmorphism) |
| Linting | ESLint 10 with React plugins |

---

## API Integrations

| API | Purpose | Auth |
|-----|---------|------|
| [NHTSA vPIC](https://vpic.nhtsa.dot.gov/api/) | Vehicle makes, models, and types | None (public) |
| [Wikipedia REST](https://en.wikipedia.org/api/rest_v1/) | Brand article summaries | None (public) |
| [Google Gemini 2.5 Flash](https://ai.google.dev/) | AI-generated expert scorecard | API key required |
| [Pollinations.ai](https://pollinations.ai/) | AI photorealistic car images | None (public) |

---

## Project Structure

```
car-vision-studio/
├── src/
│   ├── components/
│   │   ├── App.jsx               # Root component, orchestrates data flow
│   │   ├── CarSelector.jsx       # Make/model/year selection form
│   │   ├── CarIdentityCard.jsx   # Displays selected vehicle info
│   │   ├── BrandStoryCard.jsx    # Wikipedia brand summary card
│   │   ├── AiScorecardCard.jsx   # Gemini AI scores and verdict
│   │   ├── AiVisionCard.jsx      # AI-generated scene images
│   │   ├── ApiExplorer.jsx       # API documentation table
│   │   └── LoadingSkeleton.jsx   # Animated loading state
│   ├── services/
│   │   ├── nhtsaApi.js           # NHTSA vPIC API calls
│   │   ├── wikiApi.js            # Wikipedia REST API calls
│   │   └── geminiApi.js          # Google Gemini API calls
│   ├── utils/
│   │   └── carImagePrompt.js     # Builds image generation prompts
│   ├── index.css                 # Global styles and design tokens
│   └── main.jsx                  # React DOM entry point
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── index.html
├── vite.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [Google Gemini API key](https://aistudio.google.com/app/apikey)

### Installation

```bash
git clone <repo-url>
cd car-vision-studio
npm install
```

### Configuration

Open `src/services/geminiApi.js` and replace the API key with your own:

```js
const API_KEY = "YOUR_GEMINI_API_KEY";
```

### Running

```bash
npm run dev        # Start dev server at http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

---

## Data Flow

```
User selects Make / Model / Year
        ↓
[Parallel]
NHTSA API  →  Vehicle type info
Wiki API   →  Brand story + image
        ↓
[Sequential]
Gemini API →  AI scorecard (uses Wiki context)
        ↓
[On demand]
Pollinations.ai  →  Scene images (lazy loaded)
```

---

## License

MIT
