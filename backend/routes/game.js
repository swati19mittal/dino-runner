const express = require('express');
const router = express.Router();
const GameState = require('../models/GameState');

// Store active game sessions
const gameSessions = new Map();

// Create or get game session
router.post('/session', (req, res) => {
  const sessionId = req.body.sessionId || `session_${Date.now()}`;
  
  if (!gameSessions.has(sessionId)) {
    gameSessions.set(sessionId, new GameState());
  }
  
  res.json({ 
    sessionId,
    gameState: gameSessions.get(sessionId).getState()
  });
});

// Submit score
router.post('/score', (req, res) => {
  const { sessionId, score } = req.body;
  
  if (!sessionId || typeof score !== 'number') {
    return res.status(400).json({ error: 'Invalid sessionId or score' });
  }
  
  const gameState = gameSessions.get(sessionId);
  if (!gameState) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  gameState.updateHighScore(score);
  
  res.json({ 
    highScore: gameState.getHighScore(),
    currentScore: score
  });
});

// Get high score
router.get('/highscore/:sessionId?', (req, res) => {
  const sessionId = req.params.sessionId || 'default';
  const gameState = gameSessions.get(sessionId);
  
  res.json({ 
    highScore: gameState ? gameState.getHighScore() : 0
  });
});

// Reset session
router.post('/reset', (req, res) => {
  const { sessionId } = req.body;
  
  if (sessionId && gameSessions.has(sessionId)) {
    gameSessions.set(sessionId, new GameState());
  }
  
  res.json({ success: true });
});

module.exports = router;

