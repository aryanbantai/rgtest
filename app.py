from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from database import db, User, Subject, Topic, Question, Result
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__, static_url_path='', static_folder='.')
CORS(app)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///online_test.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/initialize', methods=['POST'])
def init_db():
    # Helper to create tables and seed demo data
    db.create_all()
    
    if not Subject.query.first():
        python = Subject(name="Python", description="Learn Python programming.")
        web = Subject(name="Web Development", description="HTML, CSS, JS.")
        db.session.add(python)
        db.session.add(web)
        db.session.commit()
        
        loops = Topic(subject_id=python.id, name="Loops")
        oop = Topic(subject_id=python.id, name="OOP")
        html = Topic(subject_id=web.id, name="HTML Basics")
        db.session.add(loops)
        db.session.add(oop)
        db.session.add(html)
        db.session.commit()
        
        q1 = Question(topic_id=loops.id, type='mcq', difficulty='Easy', text='Which keyword is used for a loop in Python?', options=["for", "loop", "foreach", "do"], correct_answer="for")
        q2 = Question(topic_id=oop.id, type='coding', difficulty='Medium', text='Write a function add(a, b) that returns the sum of two numbers.', test_cases=[{"input": "1\n2", "expected_output": "3\n"}, {"input": "5\n-1", "expected_output": "4\n"}])
        db.session.add(q1)
        db.session.add(q2)
        db.session.commit()
        
    return jsonify({"message": "Database initialized with seed data."}), 201

@app.route('/api/signup', methods=['POST'])
def signup():
    data = request.json
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    
    if not username or not email or not password:
        return jsonify({"error": "Missing required fields"}), 400
        
    if User.query.filter_by(email=email).first() or User.query.filter_by(username=username).first():
        return jsonify({"error": "User already exists"}), 409
        
    hashed_pw = generate_password_hash(password)
    new_user = User(username=username, email=email, password_hash=hashed_pw)
    db.session.add(new_user)
    db.session.commit()
    
    return jsonify({"message": "User created successfully", "user": {"id": new_user.id, "username": new_user.username}}), 201

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    user = User.query.filter_by(email=email).first()
    
    if not user or not check_password_hash(user.password_hash, password):
        return jsonify({"error": "Invalid email or password"}), 401
        
    return jsonify({"message": "Login successful", "user": {"id": user.id, "username": user.username}}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
