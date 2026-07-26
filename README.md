# AI Property Assistant Frontend

A React and TypeScript frontend application for generating professional real estate property descriptions through a NestJS backend API.

Users can enter property details and receive structured, marketing-ready descriptions generated through an AI-powered backend workflow.

## Live Demo

🚀 https://ai-property-assistant-frontend.vercel.app

## Screenshot

![AI Property Assistant Screenshot](./screenshots/ai-property-assistant.png)

## Features

- AI-powered real estate description generation
- Responsive and mobile-friendly user interface
- Modern property information form
- Real-time API communication with backend services
- Copy generated descriptions to clipboard
- Clear form functionality
- Loading states during AI generation
- Clean component-based React architecture

## Tech Stack

- React
- TypeScript
- Vite
- Axios
- CSS3
- REST API Integration
- OpenRouter API integration through NestJS backend service

## How It Works

1. Users enter property details:

   - Property title
   - Property type
   - Location
   - Property features

2. The frontend sends the information to the backend API.

3. The backend processes the request and uses an AI model to generate a professional property description.

4. The generated content is displayed and can be copied by the user.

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

## API Integration

Backend endpoint:
```
https://ai-property-assistant-backend.onrender.com
```
Endpoint:
```
POST /ai/generate-description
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

## Deployment

Frontend:
- Vercel

Backend:
- Render

## Author

**ALAWODE ADEWALE AFEEZ**

Full Stack Product Engineer

GitHub:

https://github.com/eyesightworks
