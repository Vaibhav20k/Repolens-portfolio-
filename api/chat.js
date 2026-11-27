// Vercel serverless function: POST /api/chat  ->  OpenRouter, with the key kept server-side.
import { handleChat } from './_proxy.js'

export default function handler(req, res) {
  return handleChat(req, res, process.env)
}
