# Dino Runner - Forest Adventure

A pixelated side-scrolling game where you guide a T-Rex through a beautiful forest landscape, avoiding obstacles and trying to achieve the highest score.

## Features

- 🦖 Pixelated T-Rex character with smooth animations
- ⛰️ Parallax mountain background with clouds
- 🎮 Smooth physics-based jumping mechanics
- 📊 Score tracking with high score persistence
- 🚀 Progressive difficulty increase
- 🎨 Modern, clean UI design

## Project Structure

```
dino-runner/
├── backend/
│   ├── models/
│   │   └── GameState.js      # Game state management
│   ├── routes/
│   │   └── game.js           # API routes for game operations
│   ├── server.js             # Express server setup
│   └── package.json          # Backend dependencies
│
└── frontend/
    ├── css/
    │   └── style.css         # Game styling
    ├── js/
    │   ├── entities/
    │   │   ├── Dino.js       # Dino character logic
    │   │   ├── Obstacle.js   # Obstacle generation and rendering
    │   │   └── Background.js # Background and parallax effects
    │   ├── utils/
    │   │   ├── Physics.js    # Physics calculations
    │   │   └── Collision.js  # Collision detection
    │   └── game.js           # Main game engine
    ├── index.html            # Game HTML
    └── package.json          # Frontend dependencies (optional)
```

## Quick Start

### Option 1: Using the Startup Script (Easiest)

Simply run:
```bash
./start.sh
```

Or on Windows:
```bash
bash start.sh
```

### Option 2: Manual Setup

1. **Install dependencies:**
```bash
cd backend
npm install
```

2. **Start the server:**
```bash
npm start
```

The server will start on `http://localhost:3000`

3. **Open your browser and visit:**
```
http://localhost:3000
```

### Troubleshooting

If you get a "connection failed" error:
- Make sure the server is running (check terminal for "Server running on http://localhost:3000")
- Verify dependencies are installed: `cd backend && npm install`
- Check if port 3000 is already in use
- Try accessing `http://localhost:3000/health` to verify the server is responding

### Frontend Only (Offline Mode)

You can also open `frontend/index.html` directly in your browser for offline play (high scores will be saved to localStorage instead of the backend).

## How to Play

1. **Start the game**: Press SPACE to begin
2. **Jump**: Press SPACE or UP ARROW to make the dino jump
3. **Duck**: Hold DOWN ARROW to duck under obstacles (if implemented)
4. **Avoid obstacles**: Don't collide with cacti or rocks
5. **Score points**: Survive as long as possible to increase your score
6. **Restart**: After game over, press SPACE to restart

## Game Mechanics

- **Physics**: Gravity and jump mechanics for realistic movement
- **Collision Detection**: Precise rectangle-based collision detection
- **Progressive Difficulty**: Game speed increases as your score grows
- **Score System**: Points accumulate over time, with high score tracking

## API Endpoints

The backend provides the following endpoints:

- `POST /api/game/session` - Create or get game session
- `POST /api/game/score` - Submit score
- `GET /api/game/highscore/:sessionId` - Get high score
- `POST /api/game/reset` - Reset game session
- `GET /health` - Health check

## Technologies Used

- **Frontend**: HTML5 Canvas, Vanilla JavaScript
- **Backend**: Node.js, Express.js
- **Styling**: CSS3 with modern gradients and animations

## Browser Compatibility

Works best in modern browsers that support:
- HTML5 Canvas
- ES6+ JavaScript features
- CSS3 Flexbox and Gradients

## License

MIT

