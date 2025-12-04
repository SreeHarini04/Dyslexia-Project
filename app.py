from flask import Flask, render_template, redirect, url_for, request, flash
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required
from sklearn.preprocessing import LabelEncoder
from werkzeug.security import check_password_hash
import pandas as pd
import joblib


# Initialize Flask app
app = Flask(__name__)
app.config['SECRET_KEY'] = 'your_secret_key'  # Change this in production
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///database.db'  # SQLite database file
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Initialize database
db = SQLAlchemy(app)
bcrypt = Bcrypt(app)
login_manager = LoginManager(app)
login_manager.login_view = "login"

# User model
class User(db.Model, UserMixin):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(150), unique=True, nullable=False)
    email = db.Column(db.String(150), unique=True, nullable=False)
    password = db.Column(db.String(150), nullable=False)

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

@app.route("/")
def index():
    return render_template("index.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form["email"]
        password = request.form["password"]
        
        # Find user by email
        user = User.query.filter_by(email=email).first()
        
        if user and bcrypt.check_password_hash(user.password, password):
            login_user(user)
            flash("Login successful!", "success")
            return redirect(url_for("login1"))  # Redirect to dashboard or home page
        else:
            flash("Invalid email or password!", "danger")

    return render_template("login.html")

@app.route('/signup', methods=['GET', 'POST'])
def signup():
    if request.method == 'POST':
        username = request.form.get('username')
        email = request.form.get('email')
        password = request.form.get('password')

        # Check if user already exists
        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            flash("User already exists! Please log in.", "warning")
            return redirect(url_for('login'))

        if not username or not email or not password:
            flash("All fields are required!", "danger")
            return redirect(url_for('signup'))

        # Hash the password before storing it
        hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')

        # Create new user object
        new_user = User(username=username, email=email, password=hashed_password)

        # Add user to database
        db.session.add(new_user)
        db.session.commit()

        flash("Signup successful! Please log in.", "success")
        return redirect(url_for('login'))

    return render_template('signup.html')

@app.route("/login1")
def login1():
    return render_template("login1.html")


@app.route("/test", methods=["GET", "POST"])
def test():
    questions = [
        "Does your child often skip words or lose their place while reading?",
        "Does your child confuse between similar words such as 'dog' and 'god'?",
        "Does your child struggle with identifying certain objects?",
        "Is your child frequently lost or significantly late for appointments?",
        "Does your child have difficulty distinguishing between left and right?",
        "Does your child struggle to follow multiple instructions simultaneously?",
        "Does he/she need to read a page several times for comprehension?",
        "Does your child make errors when taking down phone messages?",
        "Does he/she have trouble finding the right word to express themselves?",
        "How often does your child come up with inventive solutions to problems?",
        "Does your child struggle to express their ideas in writing?",
        "How does your child feel when reading aloud?",
        "How does she/he cope with sounding out lengthy words?",
        "Does your child have difficulty recalling the alphabet in sequence?",
        "How does your child manage when working on their multiplication tables?"
    ]

    if request.method == "POST":
        # 🔹 Step 1: Collect user responses
        answers = [request.form.get(f"q{i+1}") for i in range(len(questions))]

        # 🔹 Step 2: Debugging - Print raw inputs
        print("🔹 Raw User Inputs:", answers)

        # 🔹 Step 3: Convert categorical responses ("Easy" → 0, "Difficult" → 1)
        answers_numeric = [0 if ans and ans.lower() == "easy" else 1 for ans in answers]

        # 🔹 Step 4: Load trained model before using it
        model_filename = "dyslexia_xgboost_model.pkl"  # Ensure the correct path
        try:
            model = joblib.load(model_filename)
        except FileNotFoundError:
            print(f"❌ Error: Model file '{model_filename}' not found!")
            return "Model file not found. Please train the model first.", 500

        # 🔹 Step 5: Convert to DataFrame after loading the model
        df = pd.DataFrame([answers_numeric], columns=model.feature_names_in_)

        # 🔹 Step 6: Debugging - Print processed input before prediction
        print("✅ Processed Input Features (Before Prediction):")
        print(df.dtypes)
        print(df)

        # 🔹 Step 7: Ensure feature names match the model's input
        df = df.reindex(columns=model.feature_names_in_, fill_value=0)

        # 🔹 Step 8: Make Prediction
        probability = model.predict_proba(df)[0][1]  # Probability of "High Risk"

        # 🔹 Step 9: Debugging - Print model probability output
        print(f"🔹 Full Probability Output: {model.predict_proba(df)[0]}")
        print(f"🎯 Model Probability for High Risk: {probability:.4f}")

        # 🔹 Step 10: Apply threshold logic for final decision
        threshold = 0.55  # 🔥 Tune this value (try 0.55 or 0.6)
        prediction = 1 if probability >= threshold else 0  # High Risk (1) or Low Risk (0)

        # 🔹 Step 11: Debugging - Print final decision
        print(f"🎯 Final Model Prediction: {'High Risk' if prediction == 1 else 'Low Risk'}")

        # 🔹 Step 12: Redirect to result page with prediction
        return redirect(url_for("result", score=prediction))

    return render_template("test.html", questions=questions)

   
@app.route("/result/<int:score>")
@login_required
def result(score):
    # Determine risk level and redirect to appropriate games page
    if score == 1:
        risk_level = "High Risk"
        alert_class = "alert-danger"  # Red alert for high risk
        message = "You show signs of dyslexia. Try our specialized games for improvement."
        image_filename = "high_risk.png"
        game_url = url_for("high_risk_games")
    else:
        risk_level = "Low Risk"
        alert_class = "alert-success"  # Green alert for low risk
        message = "No signs of dyslexia detected. Keep practicing with fun learning games!"
        image_filename = "low_risk.png"
        game_url = url_for("low_risk_games")

    return render_template(
        "result.html", 
        score=score, 
        message=message, 
        risk_level=risk_level, 
        alert_class=alert_class, 
        image_filename=image_filename, 
        game_url=game_url
    )

#games pages
@app.route("/high_risk_games")
@login_required
def high_risk_games():
    return render_template("high_risk_games.html")  # Special therapeutic games

@app.route("/low_risk_games")
@login_required
def low_risk_games():
    return render_template("low_risk_games.html")  # General learning games
     

@app.route("/games/word-scramble")
def word_scramble():
    return render_template("word_scramble.html")

@app.route("/games/letter-match")
def letter_match():
    return render_template("letter_match.html")

@app.route("/games/memory-game")
def memory_game():
    return render_template("memory_game.html")

@app.route("/games/rhyming-words")
def rhyming_words():
    return render_template("rhyming_words.html")

@app.route("/games/missing-letters")
def missing_letters():
    return render_template("missing_letters.html")

@app.route("/games/letter-sound-match")
def letter_sound_match():
    return render_template("letter_sound_match.html")

@app.route("/games/word-search")
def word_search():
    return render_template("word_search.html")

@app.route("/games/sentence-forming")
def sentence_forming():
    return render_template("sentence_forming.html")

@app.route("/games/story")
def story():
    return render_template("story.html")

@app.route("/games/word-detective")
def word_detective():
    return render_template("word_detective.html")

@app.route("/games/speedy-sums")
def speedy_sums():
    return render_template("speedy_sums.html")

@app.route("/games/pizza-fractions")
def pizza_fractions():
    return render_template("pizza_fractions.html")


# Logout route
@app.route("/logout")
@login_required
def logout():
    logout_user()
    return redirect(url_for("index"))

# Initialize database
if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
