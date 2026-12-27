
from pathlib import Path

# Main project directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Model directory
MODEL_PATH = BASE_DIR / "models" / "plant_disease_model_finetuned.keras"

# Class names file
CLASS_PATH = BASE_DIR / "models" / "class_names.json"

# Uploaded images directory
UPLOAD_FOLDER = Path(__file__).resolve().parent / "uploads"

# Image settings
IMAGE_SIZE = (224, 224)

# Upload settings
MAX_CONTENT_LENGTH = 5 * 1024 * 1024  # 5 MB

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}
