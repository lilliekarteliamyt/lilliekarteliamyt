from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List
import random
from datetime import datetime

# Import models
from models import (
    Game, GameCreate, Contact, ContactCreate, User, UserCreate, 
    UserSession, GameSession, GamePlay, GameComplete, 
    LeaderboardEntry, LeaderboardResponse
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI(title="REGILATOR TECH INDUSTRIES API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Helper function to generate random username
def generate_username():
    adjectives = ["Crypto", "Trading", "Finance", "Wealth", "Smart", "Pro", "Elite", "Master", "Golden", "Diamond"]
    nouns = ["Trader", "Investor", "Guru", "Expert", "Wizard", "Champion", "Hero", "Legend", "Star", "Boss"]
    return f"{random.choice(adjectives)}{random.choice(nouns)}{random.randint(100, 999)}"

# Initialize database with sample games
async def init_games():
    games_count = await db.games.count_documents({})
    if games_count == 0:
        sample_games = [
            {
                "name": "Crypto Trader Simulator",
                "description": "Learn cryptocurrency trading in a risk-free environment with real market data.",
                "category": "Trading",
                "rating": 4.8,
                "player_count": 15200,
                "max_reward": 1000,
                "featured": True,
                "icon": "💰",
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "name": "Investment Quiz Master",
                "description": "Test your financial knowledge and compete with other investors.",
                "category": "Educational", 
                "rating": 4.6,
                "player_count": 8700,
                "max_reward": 500,
                "featured": False,
                "icon": "🧠",
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "name": "Portfolio Builder",
                "description": "Build and manage virtual investment portfolios with real-time tracking.",
                "category": "Strategy",
                "rating": 4.9,
                "player_count": 12100,
                "max_reward": 800,
                "featured": True,
                "icon": "📈",
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "name": "Market Predictor",
                "description": "Predict market movements and earn rewards for accurate predictions.",
                "category": "Prediction",
                "rating": 4.5,
                "player_count": 6300,
                "max_reward": 1200,
                "featured": False,
                "icon": "🔮",
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "name": "Budgeting Champion",
                "description": "Master personal budgeting through fun challenges and scenarios.",
                "category": "Personal Finance",
                "rating": 4.7,
                "player_count": 9800,
                "max_reward": 600,
                "featured": False,
                "icon": "💳",
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            },
            {
                "name": "Risk Assessment Pro",
                "description": "Learn to evaluate investment risks through interactive scenarios.",
                "category": "Risk Management",
                "rating": 4.8,
                "player_count": 7400,
                "max_reward": 900,
                "featured": True,
                "icon": "🛡️",
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            }
        ]
        
        for game_data in sample_games:
            game = Game(**game_data)
            await db.games.insert_one(game.dict())

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "REGILATOR TECH INDUSTRIES API - WE ALL RISE"}

# Games endpoints
@api_router.get("/games", response_model=List[Game])
async def get_games():
    """Get all games"""
    games = await db.games.find().to_list(1000)
    return [Game(**game) for game in games]

@api_router.post("/games", response_model=Game)
async def create_game(game: GameCreate):
    """Create a new game"""
    game_obj = Game(**game.dict())
    await db.games.insert_one(game_obj.dict())
    return game_obj

@api_router.post("/games/play")
async def play_game(game_play: GamePlay):
    """Start a game session"""
    # Get or create user
    user_id = game_play.user_id
    if not user_id:
        # Create anonymous user
        username = generate_username()
        user = User(username=username, session_id=str(random.randint(100000, 999999)))
        await db.users.insert_one(user.dict())
        user_id = user.id
    else:
        # Update user's last active time
        await db.users.update_one(
            {"id": user_id},
            {"$set": {"last_active": datetime.utcnow()}}
        )
    
    # Create game session
    session = GameSession(
        session_id=str(random.randint(100000, 999999)),
        user_id=user_id,
        game_id=game_play.game_id
    )
    await db.game_sessions.insert_one(session.dict())
    
    # Get game data
    game = await db.games.find_one({"id": game_play.game_id})
    if not game:
        raise HTTPException(status_code=404, detail="Game not found")
    
    return {
        "session_id": session.session_id,
        "game_data": Game(**game)
    }

@api_router.post("/games/complete")
async def complete_game(game_complete: GameComplete):
    """Complete a game session"""
    # Find game session
    session = await db.game_sessions.find_one({"session_id": game_complete.session_id})
    if not session:
        raise HTTPException(status_code=404, detail="Game session not found")
    
    # Update session
    await db.game_sessions.update_one(
        {"session_id": game_complete.session_id},
        {
            "$set": {
                "score": game_complete.score,
                "coins_earned": game_complete.coins_earned,
                "completed": True,
                "completed_at": datetime.utcnow()
            }
        }
    )
    
    # Update user stats
    await db.users.update_one(
        {"id": session["user_id"]},
        {
            "$inc": {
                "total_coins": game_complete.coins_earned,
                "total_score": game_complete.score,
                "games_played": 1
            },
            "$set": {"last_active": datetime.utcnow()}
        }
    )
    
    # Get updated user data
    user = await db.users.find_one({"id": session["user_id"]})
    
    # Calculate leaderboard position (simplified)
    higher_scores = await db.users.count_documents({
        "total_score": {"$gt": user["total_score"]}
    })
    
    return {
        "success": True,
        "total_coins": user["total_coins"],
        "leaderboard_position": higher_scores + 1
    }

# Contact endpoints
@api_router.post("/contact", response_model=dict)
async def create_contact(contact: ContactCreate):
    """Submit a contact form"""
    contact_obj = Contact(**contact.dict())
    await db.contacts.insert_one(contact_obj.dict())
    
    return {
        "success": True,
        "message": "Thank you for your message! We'll get back to you soon.",
        "contact_id": contact_obj.id
    }

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    """Get all contacts (admin endpoint)"""
    contacts = await db.contacts.find().sort("created_at", -1).to_list(1000)
    return [Contact(**contact) for contact in contacts]

# User session endpoints
@api_router.post("/user/session", response_model=UserSession)
async def create_user_session(user_create: UserCreate):
    """Create or get user session"""
    username = user_create.username or generate_username()
    
    # Check if user exists
    existing_user = await db.users.find_one({"username": username})
    if existing_user:
        user = User(**existing_user)
        await db.users.update_one(
            {"id": user.id},
            {"$set": {"last_active": datetime.utcnow()}}
        )
    else:
        # Create new user
        user = User(
            username=username,
            session_id=str(random.randint(100000, 999999))
        )
        await db.users.insert_one(user.dict())
    
    return UserSession(
        session_id=user.session_id,
        user_id=user.id,
        username=user.username,
        total_coins=user.total_coins
    )

# Leaderboard endpoints
@api_router.get("/leaderboard", response_model=LeaderboardResponse)
async def get_leaderboard():
    """Get leaderboard data"""
    # Get top users by total score
    users = await db.users.find().sort("total_score", -1).limit(50).to_list(50)
    
    leaderboard = []
    for rank, user in enumerate(users, 1):
        leaderboard.append(LeaderboardEntry(
            user_id=user["id"],
            username=user["username"],
            total_score=user["total_score"],
            total_coins=user["total_coins"],
            games_played=user["games_played"],
            rank=rank
        ))
    
    return LeaderboardResponse(leaderboard=leaderboard)

# Include the router in the main app
app.include_router(api_router)

# Initialize games on startup
@app.on_event("startup")
async def startup_event():
    await init_games()
    logging.info("REGILATOR TECH INDUSTRIES API started successfully")

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)