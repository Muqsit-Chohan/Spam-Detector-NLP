"""Step 3 - Feature extraction: turn cleaned text into TF-IDF numbers."""
from sklearn.feature_extraction.text import TfidfVectorizer
from config import MAX_FEATURES


def build_vectorizer():
    """TF-IDF gives a high score to words that are frequent in a message but rare overall."""
    return TfidfVectorizer(max_features=MAX_FEATURES, ngram_range=(1, 2))
