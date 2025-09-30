# Hexon Backend API

This is the backend API server for the Hexon AI Assistant functionality.

## Features

- AI Chat endpoint using Google Gemini API
- CORS enabled for frontend communication
- Health check endpoints
- Streaming response support
- Error handling and logging

## Environment Variables

Create a `.env` file in the backend directory with:

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3001
NODE_ENV=production
```

## Local Development

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. The server will run on `http://localhost:3001`

## Production Deployment (Render)

### Deploy to Render:

1. **Create a new Web Service on Render**
   - Connect your GitHub repository
   - Set the root directory to `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`

2. **Environment Variables on Render:**
   - `GEMINI_API_KEY`: Your Google Gemini API key
   - `NODE_ENV`: `production`
   - `PORT`: (Render will set this automatically)

3. **Auto-Deploy:**
   - Render will automatically deploy when you push to your main branch

## API Endpoints

### Health Check
- `GET /` - Basic server status
- `GET /health` - Detailed health information

### AI Chat
- `POST /api/chat` - Send message to AI assistant
  - Body: `{ "message": "Your message here" }`
  - Response: Streaming text response

## CORS Configuration

The server is configured to accept requests from:
- `http://localhost:3000` (local development)
- `https://hexon-platform.vercel.app` (production frontend)
- All `*.vercel.app` domains

## Error Handling

The API includes comprehensive error handling for:
- Missing API keys
- Invalid requests
- Gemini API errors
- Server errors

## Security

- Helmet.js for security headers
- CORS protection
- Request size limits
- Input validation