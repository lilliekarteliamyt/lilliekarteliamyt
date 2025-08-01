from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Game Models
class Game(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    category: str
    rating: float
    player_count: int = Field(default=0)
    max_reward: int
    featured: bool = Field(default=False)
    icon: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class GameCreate(BaseModel):
    name: str
    description: str
    category: str
    rating: float
    max_reward: int
    featured: bool = Field(default=False)
    icon: str

# Contact Models  
class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    status: str = Field(default="new")  # new, read, responded
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str

# User Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    session_id: str
    total_coins: int = Field(default=0)
    total_score: int = Field(default=0)
    games_played: int = Field(default=0)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    last_active: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    username: Optional[str] = None

class UserSession(BaseModel):
    session_id: str
    user_id: str
    username: str
    total_coins: int

# Game Session Models
class GameSession(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    user_id: str
    game_id: str
    score: Optional[int] = None
    coins_earned: Optional[int] = None
    completed: bool = Field(default=False)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed_at: Optional[datetime] = None

class GamePlay(BaseModel):
    game_id: str
    user_id: Optional[str] = None

class GameComplete(BaseModel):
    session_id: str
    score: int
    coins_earned: int

# Leaderboard Models
class LeaderboardEntry(BaseModel):
    user_id: str
    username: str
    total_score: int
    total_coins: int
    games_played: int
    rank: int

class LeaderboardResponse(BaseModel):
    leaderboard: List[LeaderboardEntry]