
# ==========================================
# SMART AGRICULTURE
# DETAILED FARMER RECOMMENDATIONS
# ==========================================

DISEASE_DETAILS = {

    "Pepper__bell___Bacterial_spot": {
        "causes": "Bacterial infection, often associated with infected seeds, seedlings and contaminated plant material.",
        "spread": "Can spread through splashing water, contaminated tools and handling infected plants.",
        "farmer_guidance": [
            "Separate visibly infected plants when practical.",
            "Avoid working with plants when their leaves are wet.",
            "Use healthy seeds and seedlings.",
            "Seek local agricultural advice if the infection spreads."
        ]
    },

    "Potato___Early_blight": {
        "causes": "A fungal disease commonly associated with Alternaria species.",
        "spread": "Can spread through infected plant debris, spores and splashing rain or irrigation water.",
        "farmer_guidance": [
            "Remove badly infected leaves.",
            "Avoid leaving infected plant debris in the field.",
            "Maintain proper plant spacing.",
            "Monitor older leaves for new symptoms."
        ]
    },

    "Potato___Late_blight": {
        "causes": "Caused by the pathogen Phytophthora infestans.",
        "spread": "Can spread rapidly through airborne spores and water, especially in cool and humid conditions.",
        "farmer_guidance": [
            "Inspect the crop frequently.",
            "Remove infected plant material safely.",
            "Avoid moving infected plant material between fields.",
            "Seek immediate local agricultural advice."
        ]
    },

    "Tomato_Bacterial_spot": {
        "causes": "Bacterial infection associated with infected seeds, seedlings or plant material.",
        "spread": "Can spread through rain splash, irrigation water, contaminated tools and handling.",
        "farmer_guidance": [
            "Remove severely affected plant parts.",
            "Avoid overhead irrigation.",
            "Disinfect tools regularly.",
            "Use disease-free seeds and seedlings."
        ]
    },

    "Tomato_Early_blight": {
        "causes": "A fungal disease commonly caused by Alternaria species.",
        "spread": "Spores can spread through wind, rain splash and infected crop debris.",
        "farmer_guidance": [
            "Remove infected lower leaves.",
            "Keep foliage as dry as possible.",
            "Remove infected plant debris.",
            "Monitor nearby tomato and potato plants."
        ]
    },

    "Tomato_Late_blight": {
        "causes": "Caused by the pathogen Phytophthora infestans.",
        "spread": "Can spread through airborne spores and water under favorable humid conditions.",
        "farmer_guidance": [
            "Inspect plants regularly.",
            "Remove infected plant material safely.",
            "Avoid handling wet plants.",
            "Get prompt advice from an agricultural expert."
        ]
    },

    "Tomato_Leaf_Mold": {
        "causes": "A fungal disease associated with high humidity and poor air circulation.",
        "spread": "Spores can spread through air, water and infected plant material.",
        "farmer_guidance": [
            "Improve air circulation around plants.",
            "Avoid excessive humidity.",
            "Remove severely affected leaves.",
            "Water near the soil rather than over the leaves."
        ]
    },

    "Tomato_Septoria_leaf_spot": {
        "causes": "A fungal disease caused by Septoria lycopersici.",
        "spread": "Can spread through splashing water, infected debris and contaminated tools.",
        "farmer_guidance": [
            "Remove infected lower leaves.",
            "Avoid splashing soil onto foliage.",
            "Remove infected plant debris.",
            "Maintain sufficient spacing."
        ]
    },

    "Tomato_Spider_mites_Two_spotted_spider_mite": {
        "causes": "Infestation by two-spotted spider mites, which feed on plant cells.",
        "spread": "Mites can move between plants through contact, wind and infested plant material.",
        "farmer_guidance": [
            "Inspect the undersides of leaves.",
            "Check nearby plants for fine webbing.",
            "Protect beneficial insects.",
            "Seek advice before using pest-control products."
        ]
    },

    "Tomato__Target_Spot": {
        "causes": "A fungal disease commonly associated with Corynespora cassiicola.",
        "spread": "Can spread through spores, infected plant debris and splashing water.",
        "farmer_guidance": [
            "Remove affected leaves.",
            "Improve airflow around plants.",
            "Avoid overhead watering.",
            "Monitor nearby plants for symptoms."
        ]
    },

    "Tomato__Tomato_YellowLeaf__Curl_Virus": {
        "causes": "A viral disease transmitted mainly by infected whiteflies.",
        "spread": "Can spread when whiteflies carry the virus from infected plants to healthy plants.",
        "farmer_guidance": [
            "Monitor plants for whiteflies.",
            "Remove severely infected plants where locally recommended.",
            "Use resistant varieties when available.",
            "Follow integrated whitefly management practices."
        ]
    },

    "Tomato__Tomato_mosaic_virus": {
        "causes": "Infection by Tomato mosaic virus.",
        "spread": "Can spread through contaminated hands, tools, plant contact and infected seeds.",
        "farmer_guidance": [
            "Remove infected plants where appropriate.",
            "Clean tools after handling plants.",
            "Wash hands before handling healthy plants.",
            "Use certified virus-free seeds."
        ]
    }
}


HEALTHY_GUIDANCE = {
    "causes": "No visible disease symptoms were identified by the model.",
    "spread": "No disease spread is indicated by this prediction.",
    "farmer_guidance": [
        "Continue regular watering and balanced nutrition.",
        "Inspect leaves and stems regularly.",
        "Maintain good field hygiene.",
        "Continue monitoring the crop."
    ]
}


def get_detailed_recommendation(disease_name, treatment_info):

    """
    Combine existing treatment information with detailed
    farmer guidance.

    Existing treatment and prevention information is preserved.
    """

    result = dict(treatment_info)

    if treatment_info.get("status") == "Healthy":
        details = HEALTHY_GUIDANCE

    else:
        details = DISEASE_DETAILS.get(
            disease_name,
            {
                "causes": "The exact cause requires confirmation by an agricultural expert.",
                "spread": "Spread depends on the specific disease or pest.",
                "farmer_guidance": [
                    "Inspect the affected plant carefully.",
                    "Monitor nearby plants for similar symptoms.",
                    "Maintain proper field hygiene.",
                    "Consult a qualified agricultural expert."
                ]
            }
        )

    result.update(details)

    return result
