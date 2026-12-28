# CareerAI – AI-Powered Career Assistant

CareerAI is an AI-powered web application designed to help students and job seekers with resume improvement, job matching, interview preparation, and job application tracking.

## Features

- **AI Resume Analyzer:** Reviews resume content and provides suggestions for improvement.
- **AI Job Matcher:** Compares resume skills with job descriptions and estimates a match percentage.
- **Interview Preparation:** Generates interview questions, sample answers, and preparation tips.
- **Application Tracker:** Helps users add, update, and delete job applications. Application data is saved in browser local storage.

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Node.js and Express
- Google Gemini API
- Recharts
- React Markdown
- Vitest
- React Testing Library

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/sathya-555/AI-Career-Assistant.git
cd AI-Career-Assistant
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Keep API keys private. Do not commit `.env` to GitHub.

### 4. Start the backend

```bash
npm run server
```

### 5. Start the frontend

Open another terminal:

```bash
npm run dev
```

Open the local URL shown in the terminal.

## AI Integration

CareerAI uses the Google Gemini API through an Express backend.

The frontend sends user input to the `/api/ai` endpoint. The backend processes the request using Gemini and returns the generated response.

The API key is stored in an environment variable and is not exposed in frontend code.

## Testing

Run the test suite:

```bash
npm run test
```

Run coverage:

```bash
npm run test:coverage
```

### Current Test Coverage

| Metric | Coverage |
|---|---:|
| Statements | 56.94% |
| Branches | 51.06% |
| Functions | 66.66% |
| Lines | 55.71% |

Seven component tests cover dashboard rendering, navigation, and application tracking.

## Performance and Accessibility

Production Lighthouse results:

- Performance: 97/100
- Accessibility: 100/100

The application was tested using the production preview build.

## Limitations

- AI responses depend on Gemini API availability.
- AI features require a valid API key and a running backend.
- Application tracking data is stored locally in the browser.
- Job matching percentages are estimates, not guaranteed hiring outcomes.

## Future Improvements

- User authentication and cloud-based application storage.
- Resume PDF upload and parsing.
- More advanced job recommendations.
- Additional automated integration and end-to-end tests.

## Author

Sathya C  
B.Tech Artificial Intelligence and Data Science