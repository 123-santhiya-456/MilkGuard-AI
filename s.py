import os

# Base directory
BASE_DIR = "backend"

# Folder & file structure
structure = {
    "app": {
        "main.py": "",
        "config.py": "",
        "api": {
            "routes.py": ""
        },
        "services": {
            "ai_service.py": "",
            "rag_service.py": "",
            "news_service.py": ""
        },
        "models": {
            "milk_model.py": "",
            "vendor_model.py": ""
        },
        "db": {
            "database.py": "",
            "crud.py": ""
        },
        "utils": {
            "embeddings.py": "",
            "helpers.py": ""
        },
        "data": {
            "dairy_docs.txt": "",
            "vector_store": {}
        }
    },
    "requirements.txt": "",
    ".env": "",
    "README.md": ""
}


def create_structure(base_path, struct):
    for name, content in struct.items():
        path = os.path.join(base_path, name)

        if isinstance(content, dict):
            os.makedirs(path, exist_ok=True)
            create_structure(path, content)
        else:
            with open(path, "w") as f:
                f.write(content)


if __name__ == "__main__":
    os.makedirs(BASE_DIR, exist_ok=True)
    create_structure(BASE_DIR, structure)
    print("✅ Backend folder structure created successfully!")
