#!/usr/bin/env python3
"""
REGILATOR TECH INDUSTRIES Backend API Test Suite
Comprehensive testing of all backend endpoints and functionality
"""

import requests
import json
import time
from datetime import datetime
import sys

# Backend URL from frontend .env
BACKEND_URL = "https://282c45f8-d0be-44ee-9b34-a91934ae1fca.preview.emergentagent.com/api"

class BackendTester:
    def __init__(self):
        self.session = requests.Session()
        self.test_results = {
            "total_tests": 0,
            "passed": 0,
            "failed": 0,
            "errors": []
        }
        self.user_session = None
        self.game_session = None
        self.games_data = []
        
    def log(self, message, level="INFO"):
        timestamp = datetime.now().strftime("%H:%M:%S")
        print(f"[{timestamp}] {level}: {message}")
        
    def assert_response(self, response, expected_status=200, test_name=""):
        self.test_results["total_tests"] += 1
        
        if response.status_code != expected_status:
            error_msg = f"{test_name} - Expected status {expected_status}, got {response.status_code}"
            if response.text:
                error_msg += f" - Response: {response.text[:200]}"
            self.test_results["errors"].append(error_msg)
            self.test_results["failed"] += 1
            self.log(f"FAIL: {error_msg}", "ERROR")
            return False
        else:
            self.test_results["passed"] += 1
            self.log(f"PASS: {test_name}")
            return True
            
    def test_root_endpoint(self):
        """Test the root API endpoint"""
        self.log("Testing root endpoint...")
        try:
            response = self.session.get(f"{BACKEND_URL}/")
            if self.assert_response(response, 200, "Root endpoint"):
                data = response.json()
                if "REGILATOR TECH INDUSTRIES" in data.get("message", ""):
                    self.log("Root endpoint message verified")
                else:
                    self.test_results["errors"].append("Root endpoint message incorrect")
        except Exception as e:
            self.test_results["errors"].append(f"Root endpoint error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_games_api(self):
        """Test Games API endpoints"""
        self.log("Testing Games API...")
        
        # Test GET /api/games
        try:
            response = self.session.get(f"{BACKEND_URL}/games")
            if self.assert_response(response, 200, "GET /api/games"):
                self.games_data = response.json()
                
                # Verify 6 games loaded
                if len(self.games_data) == 6:
                    self.log(f"✓ Database initialized with {len(self.games_data)} games")
                else:
                    self.test_results["errors"].append(f"Expected 6 games, found {len(self.games_data)}")
                
                # Verify game structure
                if self.games_data:
                    game = self.games_data[0]
                    required_fields = ["id", "name", "description", "category", "rating", "max_reward", "icon"]
                    missing_fields = [field for field in required_fields if field not in game]
                    if missing_fields:
                        self.test_results["errors"].append(f"Games missing fields: {missing_fields}")
                    else:
                        self.log("✓ Game data structure verified")
                        
                # Verify specific games exist
                game_names = [game["name"] for game in self.games_data]
                expected_games = ["Crypto Trader Simulator", "Investment Quiz Master", "Portfolio Builder"]
                for expected_game in expected_games:
                    if expected_game in game_names:
                        self.log(f"✓ Found expected game: {expected_game}")
                    else:
                        self.test_results["errors"].append(f"Missing expected game: {expected_game}")
                        
        except Exception as e:
            self.test_results["errors"].append(f"GET /api/games error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_user_session_api(self):
        """Test User Session Management"""
        self.log("Testing User Session API...")
        
        try:
            # Test POST /api/user/session with auto-generated username
            payload = {}  # Empty payload should generate username
            response = self.session.post(f"{BACKEND_URL}/user/session", json=payload)
            
            if self.assert_response(response, 200, "POST /api/user/session (auto-generated)"):
                self.user_session = response.json()
                
                # Verify session structure
                required_fields = ["session_id", "user_id", "username", "total_coins"]
                missing_fields = [field for field in required_fields if field not in self.user_session]
                if missing_fields:
                    self.test_results["errors"].append(f"User session missing fields: {missing_fields}")
                else:
                    self.log(f"✓ User session created: {self.user_session['username']}")
                    self.log(f"✓ Session ID: {self.user_session['session_id']}")
                    
                # Verify username format (should be auto-generated)
                username = self.user_session["username"]
                if any(word in username for word in ["Crypto", "Trading", "Finance", "Wealth", "Smart"]):
                    self.log("✓ Auto-generated username format verified")
                else:
                    self.test_results["errors"].append(f"Username format unexpected: {username}")
                    
        except Exception as e:
            self.test_results["errors"].append(f"User session API error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_games_play_complete_flow(self):
        """Test complete game play flow"""
        self.log("Testing Games Play/Complete Flow...")
        
        if not self.games_data or not self.user_session:
            self.test_results["errors"].append("Cannot test game flow - missing games or user session")
            return
            
        try:
            # Select first game for testing
            test_game = self.games_data[0]
            game_id = test_game["id"]
            user_id = self.user_session["user_id"]
            
            # Test POST /api/games/play
            play_payload = {
                "game_id": game_id,
                "user_id": user_id
            }
            
            response = self.session.post(f"{BACKEND_URL}/games/play", json=play_payload)
            if self.assert_response(response, 200, "POST /api/games/play"):
                play_data = response.json()
                
                # Verify play response structure
                if "session_id" in play_data and "game_data" in play_data:
                    self.game_session = play_data["session_id"]
                    self.log(f"✓ Game session created: {self.game_session}")
                    self.log(f"✓ Playing game: {play_data['game_data']['name']}")
                else:
                    self.test_results["errors"].append("Game play response missing required fields")
                    return
                    
                # Test POST /api/games/complete
                complete_payload = {
                    "session_id": self.game_session,
                    "score": 850,
                    "coins_earned": 100
                }
                
                response = self.session.post(f"{BACKEND_URL}/games/complete", json=complete_payload)
                if self.assert_response(response, 200, "POST /api/games/complete"):
                    complete_data = response.json()
                    
                    # Verify completion response
                    required_fields = ["success", "total_coins", "leaderboard_position"]
                    missing_fields = [field for field in required_fields if field not in complete_data]
                    if missing_fields:
                        self.test_results["errors"].append(f"Game complete response missing: {missing_fields}")
                    else:
                        self.log(f"✓ Game completed successfully")
                        self.log(f"✓ Total coins: {complete_data['total_coins']}")
                        self.log(f"✓ Leaderboard position: {complete_data['leaderboard_position']}")
                        
                        # Verify coins were awarded
                        if complete_data["total_coins"] >= 100:
                            self.log("✓ Coins properly awarded")
                        else:
                            self.test_results["errors"].append("Coins not properly awarded")
                            
        except Exception as e:
            self.test_results["errors"].append(f"Game play/complete flow error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_contact_form_api(self):
        """Test Contact Form API"""
        self.log("Testing Contact Form API...")
        
        try:
            # Test POST /api/contact
            contact_payload = {
                "name": "Alex Johnson",
                "email": "alex.johnson@investor.com",
                "subject": "Investment Opportunity Inquiry",
                "message": "I'm interested in learning more about your financial technology solutions and potential investment opportunities. Could we schedule a call to discuss?"
            }
            
            response = self.session.post(f"{BACKEND_URL}/contact", json=contact_payload)
            if self.assert_response(response, 200, "POST /api/contact"):
                contact_data = response.json()
                
                # Verify contact response structure
                required_fields = ["success", "message", "contact_id"]
                missing_fields = [field for field in required_fields if field not in contact_data]
                if missing_fields:
                    self.test_results["errors"].append(f"Contact response missing fields: {missing_fields}")
                else:
                    self.log(f"✓ Contact form submitted successfully")
                    self.log(f"✓ Contact ID: {contact_data['contact_id']}")
                    
                    # Verify success message
                    if "Thank you" in contact_data.get("message", ""):
                        self.log("✓ Contact success message verified")
                    else:
                        self.test_results["errors"].append("Contact success message incorrect")
                        
        except Exception as e:
            self.test_results["errors"].append(f"Contact form API error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_leaderboard_api(self):
        """Test Leaderboard API"""
        self.log("Testing Leaderboard API...")
        
        try:
            # Test GET /api/leaderboard
            response = self.session.get(f"{BACKEND_URL}/leaderboard")
            if self.assert_response(response, 200, "GET /api/leaderboard"):
                leaderboard_data = response.json()
                
                # Verify leaderboard structure
                if "leaderboard" in leaderboard_data:
                    leaderboard = leaderboard_data["leaderboard"]
                    self.log(f"✓ Leaderboard contains {len(leaderboard)} entries")
                    
                    if leaderboard:
                        # Verify leaderboard entry structure
                        entry = leaderboard[0]
                        required_fields = ["user_id", "username", "total_score", "total_coins", "games_played", "rank"]
                        missing_fields = [field for field in required_fields if field not in entry]
                        if missing_fields:
                            self.test_results["errors"].append(f"Leaderboard entry missing fields: {missing_fields}")
                        else:
                            self.log("✓ Leaderboard entry structure verified")
                            
                        # Verify ranking order (should be sorted by score descending)
                        if len(leaderboard) > 1:
                            if leaderboard[0]["total_score"] >= leaderboard[1]["total_score"]:
                                self.log("✓ Leaderboard properly sorted by score")
                            else:
                                self.test_results["errors"].append("Leaderboard not properly sorted")
                                
                        # Check if our test user appears in leaderboard
                        if self.user_session:
                            test_username = self.user_session["username"]
                            user_found = any(entry["username"] == test_username for entry in leaderboard)
                            if user_found:
                                self.log(f"✓ Test user {test_username} found in leaderboard")
                            else:
                                self.log(f"Note: Test user {test_username} not yet in leaderboard (may need more games)")
                                
                else:
                    self.test_results["errors"].append("Leaderboard response missing 'leaderboard' field")
                    
        except Exception as e:
            self.test_results["errors"].append(f"Leaderboard API error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_multiple_game_sessions(self):
        """Test multiple game sessions and leaderboard updates"""
        self.log("Testing multiple game sessions...")
        
        if not self.games_data or not self.user_session:
            self.log("Skipping multiple game sessions test - missing prerequisites")
            return
            
        try:
            # Play 2 more games to test leaderboard updates
            for i, game in enumerate(self.games_data[1:3], 1):  # Play games 2 and 3
                game_id = game["id"]
                user_id = self.user_session["user_id"]
                
                # Start game
                play_payload = {"game_id": game_id, "user_id": user_id}
                response = self.session.post(f"{BACKEND_URL}/games/play", json=play_payload)
                
                if response.status_code == 200:
                    play_data = response.json()
                    session_id = play_data["session_id"]
                    
                    # Complete game with varying scores
                    complete_payload = {
                        "session_id": session_id,
                        "score": 500 + (i * 200),  # Increasing scores
                        "coins_earned": 50 + (i * 25)
                    }
                    
                    response = self.session.post(f"{BACKEND_URL}/games/complete", json=complete_payload)
                    if response.status_code == 200:
                        complete_data = response.json()
                        self.log(f"✓ Game {i+1} completed - Total coins: {complete_data['total_coins']}")
                    else:
                        self.test_results["errors"].append(f"Failed to complete game {i+1}")
                else:
                    self.test_results["errors"].append(f"Failed to start game {i+1}")
                    
            # Verify leaderboard updates
            response = self.session.get(f"{BACKEND_URL}/leaderboard")
            if response.status_code == 200:
                leaderboard_data = response.json()
                test_username = self.user_session["username"]
                
                # Find our test user in updated leaderboard
                user_entry = None
                for entry in leaderboard_data["leaderboard"]:
                    if entry["username"] == test_username:
                        user_entry = entry
                        break
                        
                if user_entry:
                    self.log(f"✓ Test user in leaderboard - Rank: {user_entry['rank']}, Score: {user_entry['total_score']}")
                    if user_entry["games_played"] >= 3:
                        self.log("✓ Games played count updated correctly")
                    else:
                        self.test_results["errors"].append("Games played count not updated correctly")
                else:
                    self.test_results["errors"].append("Test user not found in updated leaderboard")
                    
        except Exception as e:
            self.test_results["errors"].append(f"Multiple game sessions error: {str(e)}")
            self.test_results["failed"] += 1
            
    def test_error_handling(self):
        """Test API error handling"""
        self.log("Testing error handling...")
        
        try:
            # Test invalid game ID
            invalid_play = {"game_id": "invalid-game-id", "user_id": "test-user"}
            response = self.session.post(f"{BACKEND_URL}/games/play", json=invalid_play)
            if response.status_code == 404:
                self.log("✓ Invalid game ID properly handled")
                self.test_results["passed"] += 1
            else:
                self.test_results["errors"].append(f"Invalid game ID should return 404, got {response.status_code}")
                self.test_results["failed"] += 1
            self.test_results["total_tests"] += 1
            
            # Test invalid session ID for game completion
            invalid_complete = {"session_id": "invalid-session", "score": 100, "coins_earned": 50}
            response = self.session.post(f"{BACKEND_URL}/games/complete", json=invalid_complete)
            if response.status_code == 404:
                self.log("✓ Invalid session ID properly handled")
                self.test_results["passed"] += 1
            else:
                self.test_results["errors"].append(f"Invalid session ID should return 404, got {response.status_code}")
                self.test_results["failed"] += 1
            self.test_results["total_tests"] += 1
            
        except Exception as e:
            self.test_results["errors"].append(f"Error handling test error: {str(e)}")
            self.test_results["failed"] += 1
            
    def run_all_tests(self):
        """Run all backend tests"""
        self.log("=" * 60)
        self.log("REGILATOR TECH INDUSTRIES Backend API Test Suite")
        self.log("=" * 60)
        
        # Test sequence
        self.test_root_endpoint()
        self.test_games_api()
        self.test_user_session_api()
        self.test_games_play_complete_flow()
        self.test_contact_form_api()
        self.test_leaderboard_api()
        self.test_multiple_game_sessions()
        self.test_error_handling()
        
        # Print results
        self.print_results()
        
    def print_results(self):
        """Print test results summary"""
        self.log("=" * 60)
        self.log("TEST RESULTS SUMMARY")
        self.log("=" * 60)
        
        total = self.test_results["total_tests"]
        passed = self.test_results["passed"]
        failed = self.test_results["failed"]
        
        self.log(f"Total Tests: {total}")
        self.log(f"Passed: {passed}")
        self.log(f"Failed: {failed}")
        self.log(f"Success Rate: {(passed/total*100):.1f}%" if total > 0 else "0%")
        
        if self.test_results["errors"]:
            self.log("\nERRORS FOUND:")
            for i, error in enumerate(self.test_results["errors"], 1):
                self.log(f"{i}. {error}")
        else:
            self.log("\n🎉 ALL TESTS PASSED!")
            
        return failed == 0

if __name__ == "__main__":
    tester = BackendTester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)