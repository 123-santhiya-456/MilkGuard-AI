'''from fastapi import APIRouter
from pydantic import BaseModel
import os
import google.generativeai as genai

router = APIRouter(prefix="/chat", tags=["Chatbot"])

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.0-pro")

class ChatRequest(BaseModel):
    message: str

@router.post("")
def chat_with_ai(data: ChatRequest):
    response = model.generate_content(
        f"You are a milk quality expert. Answer clearly and briefly.\n\nUser: {data.message}"
    )
    return {"reply": response.text}'''
