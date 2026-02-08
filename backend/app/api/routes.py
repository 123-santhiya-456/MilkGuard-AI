from fastapi import APIRouter
import os
import requests
from google import genai
router = APIRouter()

@router.get("/health")
def health_check():
    return {"status": "API working ✅"}

@router.post("/analyze-milk")
def analyze_milk(data: dict):
    oxygen = data.get("oxygen")

    if oxygen is None:
        return {"error": "Oxygen level is required"}

    if oxygen >= 6.0:
        quality = "SAFE"
        confidence = 92
        explanation = "High oxygen level indicates low microbial activity."
    elif 4.0 <= oxygen < 6.0:
        quality = "MODERATE"
        confidence = 65
        explanation = "Oxygen level is decreasing, possible microbial growth."
    else:
        quality = "UNSAFE"
        confidence = 30
        explanation = "Low oxygen level suggests high microbial activity."

    return {
        "oxygen_level": oxygen,
        "milk_quality": quality,
        "confidence_score": confidence,
        "explanation": explanation
    }

@router.post("/chat")
def chat_with_ai(data: dict):
    print("DEBUG KEY:", os.getenv("GEMINI_API_KEY"))

    user_message = data.get("message")

    if not user_message:
        return {"reply": "Please ask a question about milk quality."}

    client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))


    response = client.models.generate_content(
        model="gemini-3-flash-preview",
        contents=f"""
        You are a milk quality assistant.
        Answer ONLY about milk safety, freshness, spoilage.
        User question: {user_message}
        """
    )

    return {"reply": response.text}
