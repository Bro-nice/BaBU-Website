# BaBU Website



<p align="center">
</p>
<p align="center"><img width="155" height="155" alt="Futuristic Orbital Emblem in Space siulittaas" src="https://github.com/user-attachments/assets/b8bfde5a-5099-4cbb-97cd-bf6729228d12" />
</p>

**A different perspective on every day.**

BaBU is the official landing page for **[BaBU.DayScore](https://dayscore.ai.studio)** — an intelligent daily reflection companion that helps people understand their entire day, recognize their efforts, and make meaningful improvements. Rather than treating life as a checklist, DayScore considers the bigger picture: productivity, rest, personal circumstances, and consistency.

This website is designed to turn that idea into an interactive digital experience, helping visitors discover the philosophy, explore the features, and experience DayScore.

## Features

- **Interactive Experience:** Explore the website through engaging, carefully designed sections.
- **Dynamic Hero Showcase:** Switch between different daily reflection examples and scores.
- **Context Lens:** Discover why understanding the context of a day matters.
- **Interactive Constellation:** Explore the ideas and philosophy behind DayScore.
- **Feature Dioramas:** Discover the platform's core capabilities through interactive presentations.
- **Responsive Design:** Optimized for desktop and mobile devices.
- **Interactive Background:** Animated visual elements create an immersive experience.
- **Sound Effects:** Optional audio interactions throughout the experience.
- **Philosophy Modal:** Learn about the principles behind DayScore.
- **Direct App Access:** Navigate directly to the DayScore application.

## Tech Stack

- **Frontend:** React 19, TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS 4
- **Animations:** Motion
- **Icons:** Lucide React
- **Backend:** Node.js, Express
- **AI Integration:** Google Gemini API

## Getting Started

### Prerequisites

- Node.js
- npm or Bun
- Git

### Installation

```bash
git clone https://github.com/Bro-nice/BaBU-Website.git
cd BaBU-Website
npm install
```

### Environment Configuration

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=http://localhost:3000
```

These variables are provided for the AI Studio environment. The website's public-facing functionality does not require manually exposing API credentials in frontend code.

### Run Locally

```bash
npm run dev
```

### Production Build

```bash
npm run lint
npm run build
npm run start
```

## Project Structure

```text
BaBU-Website/
├── public/                 # Static assets
├── src/
│   ├── components/         # Website sections and UI components
│   ├── utils/              # Sound and clipboard utilities
│   ├── App.tsx             # Main application
│   └── main.tsx            # Application entry point
├── .github/workflows/      # GitHub Actions workflows
├── dayscore.html           # Standalone HTML build
├── index.html              # Main HTML entry point
├── server.ts               # Express server
├── package.json            # Dependencies and scripts
├── vite.config.ts          # Vite configuration
├── tsconfig.json           # TypeScript configuration
└── README.md
```

## Available Commands

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run preview` | Preview production build |
| `npm run lint` | Run TypeScript type checking |
| `npm run clean` | Remove build artifacts |

## Live Project

- **Website:** [BaBU Website](https://babudayscore.ai.studio/)
- **Application:** [BaBU.DayScore](https://dayscore.ai.studio)
- **Source Code:** [GitHub Repository](https://github.com/Bro-nice/BaBU-Website)

## Contributing

Suggestions, improvements, and bug reports are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Run `npm run lint` and `npm run build`.
5. Submit a pull request.

## License

No license file is currently provided. All rights remain with the respective copyright holder unless a license is added.

---

**Designed & developed by [Aarogya Parajuli](https://github.com/Bro-nice).**

*Your day is more than a checklist. Understand the whole story.*
