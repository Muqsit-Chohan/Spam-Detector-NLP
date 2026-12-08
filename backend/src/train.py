"""Step 4 - Model training: three simple classifiers so we can compare them."""
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.svm import LinearSVC


def train_models(X_train, y_train):
    """Train all models on the training data and return them in a dictionary."""
    models = {
        "Naive Bayes": MultinomialNB(alpha=0.1),
        "Logistic Regression": LogisticRegression(max_iter=1000, class_weight="balanced"),
        "Linear SVM": LinearSVC(class_weight="balanced"),
    }
    for name, model in models.items():
        model.fit(X_train, y_train)
        print(f"Trained: {name}")
    return models
