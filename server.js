const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://hexon-platform.vercel.app',
    'https://hexon-79ovd8u98-joohhnnyyys-projects.vercel.app',
    /\.vercel\.app$/
  ],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Health check endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Hexon AI Backend is running!',
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: 'Message is required'
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return res.status(500).json({
        error: 'Gemini API key not configured. Please add your API key to environment variables.'
      });
    }

    // Initialize Gemini AI
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // System prompt for HEX AI assistant
    const systemPrompt = `You are HEX, a helpful AI assistant for the Hexon learning platform. You help students with their coursework, answer questions about programming, web development, and provide educational guidance. Be concise, helpful, and encouraging.

User's message: ${message}`;

    // Generate content
    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();

    // Clean up the response text
    const cleanedText = text
      .replace(/\n\s*\n\s*\n+/g, '\n\n')
      .replace(/^\s+|\s+$/g, '')
      .replace(/[ \t]+/g, ' ')
      .replace(/\n /g, '\n')
      .replace(/ \n/g, '\n');

    // Set headers for streaming response
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Transfer-Encoding': 'chunked',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    });

    // Send the response in chunks to simulate streaming
    const chunks = cleanedText.split(' ');
    let currentChunk = '';
    
    for (let i = 0; i < chunks.length; i++) {
      currentChunk += chunks[i] + ' ';
      
      // Send chunk every few words or at the end
      if (i % 3 === 0 || i === chunks.length - 1) {
        const data = JSON.stringify({ content: currentChunk });
        res.write(`data: ${data}\n\n`);
        currentChunk = '';
        
        // Add small delay for streaming effect
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    }
    
    // Send completion signal
    res.write('data: [DONE]\n\n');
    res.end();

  } catch (error) {
    console.error('Gemini API Error:', error);
    
    // Handle specific error types
    if (error.status === 404) {
      return res.status(400).json({
        error: 'Invalid API key or model not found. Please check your Gemini API key.'
      });
    }
    
    if (error.status === 403) {
      return res.status(403).json({
        error: 'API key does not have permission to access Gemini. Please check your API key permissions.'
      });
    }

    return res.status(500).json({
      error: `Failed to generate response: ${error.message || 'Unknown error'}`
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    path: req.path
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Hexon Backend Server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/health`);
  console.log(`🤖 Chat API: http://localhost:${PORT}/api/chat`);
});

module.exports = app;