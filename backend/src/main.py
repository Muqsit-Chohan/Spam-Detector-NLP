"""Runs the whole pipeline: load -> explore -> preprocess -> features -> train -> evaluate -> save."""
import joblib
from sklearn.model_selection import train_test_split

from config import MODELS_DIR, PROCESSED_DATA_PATH, RANDOM_STATE, TEST_SIZE
from data_loader import load_dataset
from eda import explore_data
from evaluate import evaluate_models
from features import build_vectorizer
from predict import predict_message
from preprocessing import clean_text, show_steps
from train import train_models


def main():
    # 1. Input handling
    df = load_dataset()

    # 2. Preprocessing (with a before/after example for the slides)
    print("\n--- Preprocessing example ---")
    show_steps(df[df["label"] == "spam"]["message"].iloc[0])
    df["cleaned"] = df["message"].apply(clean_text)
    PROCESSED_DATA_PATH.parent.mkdir(parents=True, exist_ok=True)
    df.to_csv(PROCESSED_DATA_PATH, index=False)

    explore_data(df)

    # 3. Features + 80/20 split (stratify keeps the spam ratio equal in both parts)
    X_train_text, X_test_text, y_train, y_test = train_test_split(
        df["cleaned"], df["label_num"], test_size=TEST_SIZE, random_state=RANDOM_STATE, stratify=df["label_num"])
    vectorizer = build_vectorizer()
    X_train = vectorizer.fit_transform(X_train_text)   # learn vocabulary from training data only
    X_test = vectorizer.transform(X_test_text)

    # 4. Training
    print("\n--- Training ---")
    models = train_models(X_train, y_train)

    # 5. Evaluation
    print("\n--- Results ---")
    results = evaluate_models(models, X_test, y_test)
    print(results)

    # 6. Save. The web API needs probabilities, so the deployed model is Naive Bayes.
    MODELS_DIR.mkdir(exist_ok=True)
    joblib.dump(models["Naive Bayes"], MODELS_DIR / "spam_model.pkl")
    joblib.dump(vectorizer, MODELS_DIR / "tfidf_vectorizer.pkl")
    print("\nModel saved in models/")

    # 7. Quick demo predictions
    print("\n--- Demo predictions ---")
    for message in ["Congratulations! You won a free prize, click the link to claim now",
                    "Are we still meeting at 6 for the project discussion?"]:
        label, confidence = predict_message(message, models["Naive Bayes"], vectorizer)
        print(f"{label} ({confidence:.1%}): {message}")


if __name__ == "__main__":
    main()
