from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
import time
import uuid

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    message: str
    sender: str

class ChatResponse(BaseModel):
    id: int
    message: str
    sender: str
    timestamp: str

class SessionResponse(BaseModel):
    session_id: str
    status: str

session_messages = {}

# Health check endpoint
@app.get("/healthchecker")
def healthchecker():
    return {"status": "success", "message": "Server is running"}

# Session creation endpoint
@app.post("/session/create")
def create_session():
    session_id = str(uuid.uuid4())
    print(f"Created new session: {session_id}")
    
    return SessionResponse(
        session_id=session_id,
        status="success"
    )

# Chat endpoint
@app.post("/chat/{session_id}")
def send_chat_message(session_id: str, chat_message: ChatMessage):
    current_time = datetime.now().strftime("%H:%M")

    print(f"Received message for session {session_id}: {chat_message.message} from {chat_message.sender} at {current_time}")

    # Save the user's message to history
    user_message = ChatResponse(
        id=int(time.time() * 1000),
        message=chat_message.message,
        sender="user",
        timestamp=current_time
    )
    session_messages.setdefault(session_id, []).append(user_message)

    # Create and save the AI response
    response = ChatResponse(
        id=int(time.time() * 1000) + 1,
        message=f"Echo: {chat_message.message}",
        sender="betty",
        timestamp=current_time
    )
    session_messages[session_id].append(response)

    print(f"Sending response: {response}")

    return response
        
@app.get("/chat/{session_id}/history")
def get_chat_history(session_id: str):
    return session_messages.get(session_id, [])