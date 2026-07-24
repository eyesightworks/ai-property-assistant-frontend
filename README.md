# AI Property Assistant Frontend

Frontend application for an AI-powered real estate description generator.

This React application allows users to enter property details and generate professional, SEO-friendly property descriptions using an AI backend service.

## Features

- AI property description generation
- Clean and responsive user interface
- React + TypeScript frontend
- API integration with NestJS backend
- Real-time AI-generated property content
- Simple property information form

## Tech Stack

- React
- TypeScript
- Vite
- Axios
- CSS3
- OpenRouter AI API (through backend)

## Project Structure

```text
src
├── components
│   └── PropertyForm.tsx
├── services
│   └── aiService.ts
├── App.tsx
├── main.tsx
├── App.css
└── index.css
```

## How It Works

1. User enters property information:
   - Property title
   - Property type
   - Location
   - Features

2. Frontend sends the data to the backend API.

3. The AI service generates a professional property description.

4. The generated description is displayed to the user.

## API Integration

Backend endpoint:

```
POST http://localhost:3000/ai/generate-description
```

Example request:

```json
{
  "title": "Luxury Apartment",
  "type": "Apartment",
  "location": "Ibadan, Nigeria",
  "features": "3 Bedrooms, Swimming Pool, Modern Kitchen"
}
```

Example response:

```json
{
  "description": "Professional AI generated property description..."
}
```

## Installation

Clone repository:

```bash
git clone https://github.com/eyesightworks/ai-property-assistant-frontend.git
```

Install dependencies:

```bash
npm install
```

## Running Locally

Start development server:

```bash
npm run dev
```

Application runs on:

```
http://localhost:5173
```

## Backend Repository

The backend API is available here:

https://github.com/eyesightworks/ai-property-assistant-backend

## Author

**ALAWODE ADEWALE AFEEZ**

Full Stack Product Engineer

GitHub:

https://github.com/eyesightworks
