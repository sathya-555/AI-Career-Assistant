# AI Career Assistant

An AI-powered web application designed to help students and job seekers improve their career preparation using Generative AI.

## Live Demo
https://ai-career-assistant-wine.vercel.app

## GitHub Repository
https://github.com/sathya-555/AI-Career-Assistant

## Features

- **Resume Analyzer:** Analyze resume content and generate AI-based feedback.
- **Job Matcher:** Compare resume information with job descriptions.
- **Interview Prep:** Generate interview preparation questions using AI.
- **Application Tracker:** Track job applications and manage application statuses.

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts

**Backend**
- Node.js
- Express.js
- Google Gemini API

**Testing**
- Vitest
- React Testing Library

**Deployment**
- Frontend: Vercel
- Backend: Render
- Version Control: GitHub

## Project Architecture

1. User interacts with the React frontend.
2. Frontend sends requests to the Express backend.
3. Backend communicates with Google Gemini API.
4. AI-generated responses are returned to the frontend.
5. Results are displayed to the user.

## Installation and Setup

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

Keep API keys private. Never upload `.env` to GitHub.

### 4. Run the application

Start the backend:

```bash
npm run server
```

Start the frontend in another terminal:

```bash
npm run dev
```

## Testing

- Automated tests using Vitest and React Testing Library.
- 7 tests passed in the recorded test run.
- Recorded component coverage: 56.94% statements and 55.71% lines.

## Performance and Accessibility

Recorded Lighthouse production-preview results:

- Performance: 97/100
- Accessibility: 100/100

These are previous production-preview measurements, not a new audit of the deployed Vercel URL.

## Future Enhancements

- User authentication and profiles.
- Resume PDF export.
- More advanced job recommendation features.
- Additional interview question categories.
- Improved application analytics.

## Developer

**Sathya C**  
B.Tech (Hons.) Artificial Intelligence and Data Science  
St. Joseph's College of Engineering and Technology, Thanjavur

