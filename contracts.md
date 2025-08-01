# REGILATOR TECH INDUSTRIES - Backend Integration Contracts

## Overview
This document outlines the API contracts and integration plan to transform the frontend mock implementation into a full-stack application with MongoDB backend.

## Current Mock Data Analysis

### 1. Games Data (mockData.js)
**Current Mock:** 6 games with ratings, players, rewards
**Backend Implementation:** 
- Games collection in MongoDB
- Game statistics tracking
- User game progress and rewards

### 2. Contact Form
**Current Mock:** Frontend form with toast notifications
**Backend Implementation:**
- Contact submissions collection
- Email notification system (optional)
- Form validation and storage

### 3. User Game Progress
**Current Mock:** Static leaderboard display
**Backend Implementation:**
- User profiles and game sessions
- Real-time leaderboard calculations
- Reward tracking system

### 4. Services Data
**Current Mock:** Static services display
**Backend Implementation:**
- Services collection for dynamic content management

## API Contracts

### 1. Games API

#### GET /api/games
```json
Response: {
  "games": [
    {
      "id": "string",
      "name": "string",
      "description": "string", 
      "category": "string",
      "rating": "number",
      "playerCount": "number",
      "maxReward": "number",
      "featured": "boolean",
      "icon": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ]
}
```

#### POST /api/games/play
```json
Request: {
  "gameId": "string",
  "userId": "string" (optional for anonymous play)
}
Response: {
  "sessionId": "string",
  "gameData": "object"
}
```

#### POST /api/games/complete
```json
Request: {
  "sessionId": "string",
  "score": "number",
  "coinsEarned": "number"
}
Response: {
  "success": "boolean",
  "totalCoins": "number",
  "leaderboardPosition": "number"
}
```

### 2. Contact API

#### POST /api/contact
```json
Request: {
  "name": "string",
  "email": "string", 
  "subject": "string",
  "message": "string"
}
Response: {
  "success": "boolean",
  "message": "string",
  "contactId": "string"
}
```

#### GET /api/contact (Admin only - future)
```json
Response: {
  "contacts": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "subject": "string", 
      "message": "string",
      "status": "string",
      "createdAt": "date"
    }
  ]
}
```

### 3. Leaderboard API

#### GET /api/leaderboard
```json
Response: {
  "leaderboard": [
    {
      "userId": "string",
      "username": "string",
      "totalScore": "number",
      "totalCoins": "number",
      "gamesPlayed": "number",
      "rank": "number"
    }
  ]
}
```

### 4. User Sessions API (Simplified)

#### POST /api/user/session
```json
Request: {
  "username": "string" (optional - for anonymous users, generate random name)
}
Response: {
  "sessionId": "string",
  "userId": "string", 
  "username": "string",
  "totalCoins": "number"
}
```

## MongoDB Collections

### 1. games
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  category: String,
  rating: Number,
  playerCount: Number,
  maxReward: Number,
  featured: Boolean,
  icon: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. contacts
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String, // 'new', 'read', 'responded'
  createdAt: Date
}
```

### 3. users
```javascript
{
  _id: ObjectId,
  username: String,
  sessionId: String,
  totalCoins: Number,
  totalScore: Number,
  gamesPlayed: Number,
  createdAt: Date,
  lastActive: Date
}
```

### 4. game_sessions
```javascript
{
  _id: ObjectId,
  sessionId: String,
  userId: ObjectId,
  gameId: ObjectId,
  score: Number,
  coinsEarned: Number,
  completed: Boolean,
  createdAt: Date,
  completedAt: Date
}
```

## Frontend Integration Plan

### 1. Remove Mock Dependencies
- Replace `mockGames` import with API calls
- Update `GamesSection.jsx` to fetch from `/api/games`
- Update `ContactSection.jsx` to post to `/api/contact`
- Update leaderboard to fetch from `/api/leaderboard`

### 2. Add API Service Layer
- Create `src/services/api.js` for centralized API calls
- Implement error handling and loading states
- Add proper HTTP status code handling

### 3. State Management Updates
- Add loading states for API calls
- Add error states and user feedback
- Update components to handle async data

### 4. Real-time Features (Phase 2)
- WebSocket integration for live leaderboard updates
- Real-time player count updates
- Live game sessions

## Implementation Priority

### Phase 1 (Core Features)
1. Games CRUD operations
2. Contact form submission
3. Basic leaderboard functionality
4. User session management

### Phase 2 (Enhanced Features)  
1. Real-time leaderboard updates
2. Advanced game statistics
3. Admin dashboard for content management
4. Email notifications for contact forms

## Security Considerations
- Input validation on all endpoints
- Rate limiting for contact form submissions  
- CORS configuration for frontend integration
- Basic authentication for admin endpoints (future)

## Testing Strategy
- Unit tests for all API endpoints
- Integration tests for game flow
- Frontend integration testing
- Performance testing for leaderboard queries