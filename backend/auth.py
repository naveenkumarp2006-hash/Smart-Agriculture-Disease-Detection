
from werkzeug.security import generate_password_hash, check_password_hash
from database import get_connection


# Create users table
def create_users_table():
    connection = get_connection()

    connection.execute("""
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    """)

    connection.commit()
    connection.close()


# Register a new user
def register_user(username, email, password):

    username = username.strip()
    email = email.strip().lower()

    if not username or not email or not password:
        return False, "All fields are required."

    if len(username) > 50:
        return False, "Username must be 50 characters or fewer."

    if len(email) > 254 or "@" not in email:
        return False, "Please enter a valid email address."

    if len(password) < 8:
        return False, "Password must contain at least 8 characters."

    password_hash = generate_password_hash(password)

    connection = get_connection()

    try:
        connection.execute("""
            INSERT INTO users (username, email, password_hash)
            VALUES (?, ?, ?)
        """, (username, email, password_hash))

        connection.commit()

        return True, "Registration successful."

    except Exception as error:
        if "UNIQUE constraint failed" in str(error):
            return False, "This email is already registered."

        raise

    finally:
        connection.close()


# Verify login credentials
def authenticate_user(email, password):

    email = email.strip().lower()

    connection = get_connection()

    try:
        user = connection.execute("""
            SELECT * FROM users WHERE email = ?
        """, (email,)).fetchone()

        if user and check_password_hash(
            user["password_hash"], password
        ):
            return {
                "id": user["id"],
                "username": user["username"],
                "email": user["email"]
            }

        return None

    finally:
        connection.close()


# Get user information using ID
def get_user_by_id(user_id):

    connection = get_connection()

    try:
        user = connection.execute("""
            SELECT id, username, email
            FROM users
            WHERE id = ?
        """, (user_id,)).fetchone()

        return dict(user) if user else None

    finally:
        connection.close()
