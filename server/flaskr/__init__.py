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

    if not username or not password:
        return {'error': 'Username and password are required'}, 400

    conn = db_connection()
    if conn is None:
        return {'error': 'Database connection failed'}, 500

    try:
        cursor = conn.cursor()
        sql = """
            INSERT INTO users (username, password)
            VALUES (?, ?)
        """
        cursor.execute(sql, (username, password))
        conn.commit()
        return f"User: {cursor.lastrowid} created successfully!", 201
    except sqlite3.IntegrityError:
        return {'error': 'Username already exists'}, 409
    finally:
        conn.close()

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    print(username, password)

    return {'message': 'Login success!', 'username': username}

@app.route('/users', methods=['POST'])
def users():
    return