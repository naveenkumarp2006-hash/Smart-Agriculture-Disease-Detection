
import os
import json
import uuid
from functools import wraps

import numpy as np
import tensorflow as tf

from flask import Flask, request, jsonify, session
from flask_cors import CORS
from werkzeug.utils import secure_filename
from PIL import Image

from config import MODEL_PATH, CLASS_PATH, UPLOAD_FOLDER, IMAGE_SIZE

from database import (
    create_table,
    save_prediction,
    get_all_predictions
)

from auth import (
    create_users_table,
    register_user,
    authenticate_user
)

from treatment_data import TREATMENT_DATA
from recommendations import get_detailed_recommendation

from crop_routes import crop_bp


app = Flask(__name__)

# Register crop recommendation routes
app.register_blueprint(crop_bp)

# Application configuration
app.secret_key = os.environ.get(
    "FLASK_SECRET_KEY",
    "development-secret-key-change-before-deployment"
)

# Detect Render deployment
IS_RENDER = bool(os.environ.get("RENDER_EXTERNAL_URL"))

app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = (
    "None" if IS_RENDER else "Lax"
)
app.config["SESSION_COOKIE_SECURE"] = IS_RENDER

# Allow local development and deployed GitHub Pages frontend
CORS(
    app,
    supports_credentials=True,
    origins=[
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "https://naveenkumarp2006-hash.github.io"
    ]
)

UPLOAD_FOLDER.mkdir(parents=True, exist_ok=True)

ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}


# Load AI model and class names
print("\nLoading AI model...")

model = tf.keras.models.load_model(MODEL_PATH)

with open(CLASS_PATH, "r") as file:
    class_names = json.load(file)

print("AI model loaded successfully!")
print("Model path:", MODEL_PATH)
print("Number of classes:", len(class_names))
print("Treatment records:", len(TREATMENT_DATA))


# Initialize databases
create_table()
create_users_table()

print("Prediction database initialized!")
print("User database initialized!")


# Authentication decorator
def login_required(function):

    @wraps(function)
    def wrapper(*args, **kwargs):

        if "user_id" not in session:
            return jsonify({
                "success": False,
                "message": "Please log in first."
            }), 401

        return function(*args, **kwargs)

    return wrapper


# Check allowed image formats
def allowed_file(filename):

    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
    )


# Home route
@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "Smart Agriculture Disease Detection API",
        "status": "running"
    })


# Health check
@app.route("/health", methods=["GET"])
def health():

    return jsonify({
        "status": "healthy",
        "model_loaded": model is not None,
        "number_of_classes": len(class_names),
        "treatment_records": len(TREATMENT_DATA)
    })


# User registration
@app.route("/register", methods=["POST"])
def register():

    data = request.get_json(silent=True) or {}

    username = data.get("username", "")
    email = data.get("email", "")
    password = data.get("password", "")

    if not all(
        isinstance(value, str)
        for value in [username, email, password]
    ):

        return jsonify({
            "success": False,
            "message": "Invalid input."
        }), 400

    success, message = register_user(
        username,
        email,
        password
    )

    status_code = 201 if success else 400

    return jsonify({
        "success": success,
        "message": message
    }), status_code


# User login
@app.route("/login", methods=["POST"])
def login():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "")
    password = data.get("password", "")

    if not isinstance(email, str) or not isinstance(password, str):

        return jsonify({
            "success": False,
            "message": "Invalid input."
        }), 400

    user = authenticate_user(email, password)

    if user is None:

        return jsonify({
            "success": False,
            "message": "Invalid email or password."
        }), 401

    session.clear()

    session["user_id"] = user["id"]
    session["username"] = user["username"]

    return jsonify({
        "success": True,
        "message": "Login successful!",
        "user": user
    })


# Check current logged-in user
@app.route("/me", methods=["GET"])
@login_required
def current_user():

    return jsonify({
        "success": True,
        "user": {
            "id": session["user_id"],
            "username": session["username"]
        }
    })


# User logout
@app.route("/logout", methods=["POST"])
def logout():

    session.clear()

    return jsonify({
        "success": True,
        "message": "Logged out successfully."
    })


# Plant disease prediction
@app.route("/predict", methods=["POST"])
@login_required
def predict():

    if "file" not in request.files:

        return jsonify({
            "success": False,
            "message": "No image uploaded."
        }), 400

    uploaded_file = request.files["file"]

    if uploaded_file.filename == "":

        return jsonify({
            "success": False,
            "message": "No file selected."
        }), 400

    if not allowed_file(uploaded_file.filename):

        return jsonify({
            "success": False,
            "message": "Only PNG, JPG and JPEG images are allowed."
        }), 400

    safe_name = secure_filename(uploaded_file.filename)

    unique_name = f"{uuid.uuid4().hex}_{safe_name}"

    image_path = UPLOAD_FOLDER / unique_name

    try:

        # Save uploaded image
        uploaded_file.save(image_path)

        # Verify image
        with Image.open(image_path) as image:
            image.verify()

        # Image preprocessing
        with Image.open(image_path) as image:

            image = image.convert("RGB")
            image = image.resize(IMAGE_SIZE)

            image_array = np.array(
                image,
                dtype=np.float32
            )

        image_array = np.expand_dims(
            image_array,
            axis=0
        )

        # AI prediction
        predictions = model.predict(
            image_array,
            verbose=0
        )[0]

        # Debug information
        print("\n========== PREDICTION DEBUG ==========")

        print("Image:", safe_name)
        print("Input shape:", image_array.shape)
        print("Input minimum:", np.min(image_array))
        print("Input maximum:", np.max(image_array))
        print("Input mean:", np.mean(image_array))
        print("Input standard deviation:", np.std(image_array))
        print("Output shape:", predictions.shape)

        top_debug = np.argsort(predictions)[::-1][:5]

        print("\nTop 5 predictions:")

        for index in top_debug:

            print(
                class_names[int(index)],
                ":",
                round(float(predictions[index]) * 100, 2),
                "%"
            )

        print("======================================\n")

        # Get top 3 predictions
        top_indices = np.argsort(predictions)[::-1][:3]

        predicted_index = int(top_indices[0])

        predicted_disease = class_names[predicted_index]

        confidence = float(
            predictions[predicted_index]
        ) * 100

        # Get existing treatment information
        treatment_info = TREATMENT_DATA.get(
            predicted_disease,
            {
                "status": "Unknown",
                "symptoms": "No treatment information available.",
                "treatment": [
                    "Consult a qualified agricultural expert."
                ],
                "prevention": [
                    "Monitor the plant regularly."
                ]
            }
        )

        # Add detailed farmer recommendations
        detailed_info = get_detailed_recommendation(
            predicted_disease,
            treatment_info
        )

        # Build top 3 predictions
        top_predictions = []

        for index in top_indices:

            disease_name = class_names[int(index)]

            top_predictions.append({
                "disease": disease_name,
                "confidence": round(
                    float(predictions[index]) * 100,
                    2
                )
            })

        # Save prediction in database
        save_prediction(
            session["user_id"],
            safe_name,
            predicted_disease,
            round(confidence, 2)
        )

        return jsonify({
            "success": True,
            "result": {
                "predicted_disease": predicted_disease,
                "confidence": round(confidence, 2),
                "status": detailed_info["status"],
                "symptoms": detailed_info["symptoms"],
                "treatment": detailed_info["treatment"],
                "prevention": detailed_info["prevention"],
                "causes": detailed_info["causes"],
                "spread": detailed_info["spread"],
                "farmer_guidance": detailed_info["farmer_guidance"],
                "top_predictions": top_predictions
            }
        })

    except Exception as error:

        print("Prediction error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to process this image. Please try another image."
        }), 400

    finally:

        if image_path.exists():
            image_path.unlink()


# Logged-in user's prediction history
@app.route("/history", methods=["GET"])
@login_required
def history():

    user_id = session["user_id"]

    records = get_all_predictions(user_id)

    return jsonify({
        "success": True,
        "total_records": len(records),
        "history": records
    })


# Handle files larger than 5 MB
@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "success": False,
        "message": "Image size must not exceed 5 MB."
    }), 413


# Run Flask application
if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
