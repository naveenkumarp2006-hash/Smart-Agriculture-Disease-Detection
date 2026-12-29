
from flask import Blueprint, request, jsonify, session
from functools import wraps

from crop_recommendation import recommend_crops

crop_bp = Blueprint("crop", __name__)


def login_required_route(function):
    @wraps(function)
    def wrapper(*args, **kwargs):
        if "user_id" not in session:
            return jsonify({
                "success": False,
                "message": "Please log in first."
            }), 401

        return function(*args, **kwargs)

    return wrapper


@crop_bp.route("/recommend-crops", methods=["POST"])
@login_required_route
def crop_recommendation():

    data = request.get_json(silent=True) or {}

    fields = [
        "temperature", "humidity", "rainfall", "ph",
        "nitrogen", "phosphorus", "potassium"
    ]

    try:
        values = {field: float(data[field]) for field in fields}
    except (KeyError, TypeError, ValueError):
        return jsonify({
            "success": False,
            "message": "Please enter valid values for all fields."
        }), 400

    limits = {
        "temperature": (-10, 60),
        "humidity": (0, 100),
        "rainfall": (0, 1000),
        "ph": (0, 14),
        "nitrogen": (0, 300),
        "phosphorus": (0, 300),
        "potassium": (0, 300)
    }

    for field, value in values.items():
        low, high = limits[field]
        if not low <= value <= high:
            return jsonify({
                "success": False,
                "message": f"Invalid value for {field}."
            }), 400

    recommendations = recommend_crops(values)

    return jsonify({
        "success": True,
        "recommendations": recommendations
    })
