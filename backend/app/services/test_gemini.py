from google import genai

# The client gets the API key from the environment variable `GEMINI_API_KEY`.
client = genai.Client( api_key="AIzaSyAp2k1zVfpV7V8CSfecqH3ac5Bg_MjFppI")

response = client.models.generate_content(
    model="gemini-3-flash-preview", contents="Explain how AI works in a few words"
)
print(response.text)