// src/services/aiConfig.js
// Client-side configuration for Portfolio Copilot.
// The browser talks to our own /api/chat endpoint (api/chat.js). The server holds the
// OpenRouter key, picks the model (OPENROUTER_MODEL, default a free Nemotron) and enforces limits.

export const AI_CONFIG = {
  baseUrl: '/api/chat',
  model: 'server-selected', // informational only, used in console diagnostics
  headers: { 'Content-Type': 'application/json' }
}
