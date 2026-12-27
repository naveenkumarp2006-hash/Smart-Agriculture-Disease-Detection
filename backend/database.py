
import sqlite3
from pathlib import Path
from datetime import datetime

BASE_DIR = Path(__file__).resolve().parent
DATABASE_DIR = BASE_DIR / "database"
DATABASE_PATH = DATABASE_DIR / "history.db"


def get_connection():
    DATABASE_DIR.mkdir(parents=True, exist_ok=True)

    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row

    return connection


def create_table():
    connection = get_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS prediction_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            image_name TEXT NOT NULL,
            predicted_disease TEXT NOT NULL,
            confidence REAL NOT NULL,
            prediction_date TEXT NOT NULL
        )
    """)

    # Safely update an existing database if user_id is missing.
    columns = connection.execute(
        "PRAGMA table_info(prediction_history)"
    ).fetchall()

    column_names = [column["name"] for column in columns]

    if "user_id" not in column_names:
        connection.execute(
            "ALTER TABLE prediction_history ADD COLUMN user_id INTEGER"
        )

    connection.commit()
    connection.close()


def save_prediction(user_id, image_name, disease, confidence):
    connection = get_connection()

    connection.execute("""
        INSERT INTO prediction_history
        (user_id, image_name, predicted_disease, confidence, prediction_date)
        VALUES (?, ?, ?, ?, ?)
    """, (
        user_id,
        image_name,
        disease,
        confidence,
        datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    ))

    connection.commit()
    connection.close()


def get_all_predictions(user_id):
    connection = get_connection()

    records = connection.execute("""
        SELECT * FROM prediction_history
        WHERE user_id = ?
        ORDER BY id DESC
    """, (user_id,)).fetchall()

    connection.close()

    return [dict(record) for record in records]
