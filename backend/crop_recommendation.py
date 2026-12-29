
CROPS = {
    "Rice": {
        "temperature": (20, 35), "humidity": (60, 90),
        "rainfall": (100, 300), "ph": (5.0, 7.0),
        "n": (60, 100), "p": (30, 60), "k": (30, 60)
    },
    "Wheat": {
        "temperature": (10, 25), "humidity": (40, 70),
        "rainfall": (30, 100), "ph": (6.0, 7.5),
        "n": (50, 100), "p": (30, 60), "k": (30, 60)
    },
    "Maize": {
        "temperature": (18, 32), "humidity": (40, 80),
        "rainfall": (50, 150), "ph": (5.5, 7.5),
        "n": (60, 120), "p": (40, 80), "k": (30, 70)
    },
    "Cotton": {
        "temperature": (21, 35), "humidity": (40, 80),
        "rainfall": (50, 120), "ph": (5.5, 8.0),
        "n": (40, 100), "p": (20, 60), "k": (30, 80)
    },
    "Sugarcane": {
        "temperature": (20, 35), "humidity": (50, 85),
        "rainfall": (100, 250), "ph": (6.0, 8.0),
        "n": (80, 150), "p": (40, 80), "k": (40, 100)
    },
    "Groundnut": {
        "temperature": (20, 32), "humidity": (40, 75),
        "rainfall": (50, 120), "ph": (5.5, 7.0),
        "n": (10, 40), "p": (20, 60), "k": (20, 60)
    },
    "Ragi": {
        "temperature": (20, 35), "humidity": (30, 70),
        "rainfall": (30, 100), "ph": (5.0, 7.5),
        "n": (20, 60), "p": (20, 50), "k": (20, 50)
    },
    "Soybean": {
        "temperature": (20, 32), "humidity": (50, 80),
        "rainfall": (60, 150), "ph": (6.0, 7.5),
        "n": (20, 60), "p": (30, 70), "k": (30, 70)
    },
    "Tomato": {
        "temperature": (18, 30), "humidity": (40, 70),
        "rainfall": (40, 100), "ph": (5.5, 7.0),
        "n": (50, 100), "p": (40, 80), "k": (40, 100)
    },
    "Potato": {
        "temperature": (15, 25), "humidity": (50, 80),
        "rainfall": (50, 120), "ph": (5.0, 6.5),
        "n": (50, 100), "p": (40, 80), "k": (50, 100)
    }
}


def calculate_score(value, suitable_range):
    low, high = suitable_range

    if low <= value <= high:
        return 100

    distance = low - value if value < low else value - high
    allowed_distance = max((high - low) * 0.5, 1)

    return max(0, 100 - (distance / allowed_distance) * 100)


def recommend_crops(data):
    factors = {
        "temperature": data["temperature"],
        "humidity": data["humidity"],
        "rainfall": data["rainfall"],
        "ph": data["ph"],
        "n": data["nitrogen"],
        "p": data["phosphorus"],
        "k": data["potassium"]
    }

    results = []

    for crop_name, requirements in CROPS.items():
        scores = [
            calculate_score(factors[key], requirements[key])
            for key in factors
        ]

        score = round(sum(scores) / len(scores), 1)

        results.append({
            "crop": crop_name,
            "suitability": score,
            "message": (
                "Good suitability" if score >= 80
                else "Moderate suitability" if score >= 60
                else "Low suitability"
            )
        })

    results.sort(
        key=lambda item: item["suitability"],
        reverse=True
    )

    return results[:5]
