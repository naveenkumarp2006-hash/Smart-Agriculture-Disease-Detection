
import tensorflow as tf
import numpy as np
from PIL import Image

MODEL_PATH = "models/plant_model.keras"

model = tf.keras.models.load_model(MODEL_PATH)

with open("models/class_names.txt") as f:
    class_names = f.read().splitlines()


def predict_disease(image_path):

    image = Image.open(image_path).convert("RGB")

    image = image.resize((224, 224))

    image_array = np.array(image, dtype=np.float32)

    image_array = np.expand_dims(image_array, axis=0)

    predictions = model.predict(
        image_array,
        verbose=0
    )

    predicted_index = np.argmax(predictions[0])

    disease = class_names[predicted_index]

    confidence = float(predictions[0][predicted_index])

    return {
        "disease": disease,
        "confidence": round(confidence * 100, 2)
    }
