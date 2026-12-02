from flask import Flask, request
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__)
CORS(app)

def db_connection():
    conn = None

    try:
        conn = sqlite3.connect(os.path.join(os.path.dirname(__file__), '..', 'users.sqlite'))
    except sqlite3.Error as e:
        print(e)
    
    return conn

@app.route('/')
def home():
    return 'Hello from Server!'

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = db_connection()
    try:
        cursor = conn.cursor()
        sql = """
            INSERT INTO users (username, password)
            VALUES (?, ?)
        """
        cursor.execute(sql, (username, password))
        conn.commit()
        return {'message': f"User: {cursor.lastrowid} created successfully!", 'success': True}
    except sqlite3.IntegrityError:
        return {'error': 'Username already exists', 'success': False}
    finally:
        conn.close()

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    conn = db_connection()
    try:
        cursor = conn.cursor()
        sql = """
            SELECT id FROM users WHERE username = ? AND password = ?
            LIMIT 1;
        """
        cursor.execute(sql, (username, password))

        user = cursor.fetchone()
        if user:
            return {'message': f"User: {user[0]} logged in successfully!", 'success': True}
        else:
            return {'message': f"Invalid username or password.", 'success': False}
    except sqlite3.Error as e:
        return {'error': str(e), 'success': False}
    finally:
        conn.close()