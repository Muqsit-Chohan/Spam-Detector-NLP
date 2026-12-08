"""Step 6 - Output generation: classify a new message as SPAM or HAM."""
import joblib
from config import MODELS_DIR
from preprocessing import clean_text


def load_model():
    model = joblib.load(MODELS_DIR / "spam_model.pkl")
    vectorizer = joblib.load(MODELS_DIR / "tfidf_vectorizer.pkl")
    return model, vectorizer


def predict_message(message, model, vectorizer):
    """Return the label and how confident the model is."""
    features = vectorizer.transform([clean_text(message)])
    spam_probability = model.predict_proba(features)[0][1]
    label = "SPAM" if spam_probability > 0.5 else "HAM"
    confidence = spam_probability if label == "SPAM" else 1 - spam_probability
    return label, confidence


if __name__ == "__main__":
    model, vectorizer = load_model()
    print("Spam detector ready. Type a message (or 'quit' to stop).")
    while True:
        message = input("\nMessage: ").strip()
        if message.lower() == "quit":
            break
        if message:
            label, confidence = predict_message(message, model, vectorizer)
            print(f"Result: {label} ({confidence:.1%} confident)")
