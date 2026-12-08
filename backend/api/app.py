"""Small Flask API that connects the React frontend to the trained model."""
import re
import sys
from pathlib import Path

import joblib
from flask import Flask, jsonify, request
from flask_cors import CORS

ROOT = Path(__file__).resolve().parent.parent
sys.path.append(str(ROOT / "src"))
from preprocessing import clean_text  # your own preprocessing function (returns a cleaned string)

app = Flask(__name__)
CORS(app)  # allow the React dev server (localhost:5173) to call this API

model = joblib.load(ROOT / "models" / "spam_model.pkl")
vectorizer = joblib.load(ROOT / "models" / "tfidf_vectorizer.pkl")


def spam_weight(word):
    """How strongly a single word points to spam (works with MultinomialNB)."""
    cleaned = clean_text(word)
    columns = vectorizer.transform([cleaned]).nonzero()[1]
    if len(columns) == 0:
        return 0.0
    c = columns[0]
    return model.feature_log_prob_[1][c] - model.feature_log_prob_[0][c]


@app.post("/predict")
def predict():
    message = (request.get_json() or {}).get("message", "").strip()
    if not message:
        return jsonify(error="Message is empty"), 400

    cleaned = clean_text(message)
    features = vectorizer.transform([cleaned])
    spam_prob = float(model.predict_proba(features)[0][1])

    # Original words that lean towards spam, used for highlighting in the UI
    words = {re.sub(r"[^a-z]", "", w.lower()) for w in message.split()}
    flagged = [w for w in words if w and spam_weight(w) > 1.0]

    return jsonify(
        label="spam" if spam_prob > 0.5 else "ham",
        spam_prob=spam_prob,
        flagged=flagged,
        tokens=cleaned.split(),
    )


if __name__ == "__main__":
    app.run(port=5000, debug=True)
