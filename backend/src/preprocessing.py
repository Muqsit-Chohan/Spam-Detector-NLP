"""Step 2 - Text preprocessing: lowercase, clean, tokenize, remove stopwords, lemmatize, stem."""
import re

import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer, WordNetLemmatizer
from nltk.tokenize import word_tokenize

# Download the NLTK data we need (does nothing if it is already installed)
for package in ["punkt", "punkt_tab", "stopwords", "wordnet"]:
    nltk.download(package, quiet=True)

STOP_WORDS = set(stopwords.words("english"))
stemmer = PorterStemmer()
lemmatizer = WordNetLemmatizer()


def basic_clean(text):
    """Lowercase the text and clean it up.

    Links, numbers and currency symbols are replaced by placeholder words instead of being
    deleted, because they are strong spam signals (e.g. "win 1000 pounds, click this link").
    """
    text = text.lower()
    text = re.sub(r"(https?://\S+|www\.\S+)", " urltoken ", text)
    text = re.sub(r"[£$€]", " currencytoken ", text)
    text = re.sub(r"\d+", " numtoken ", text)
    text = re.sub(r"[^a-z\s]", " ", text)  # remove punctuation and anything left that is not a letter
    return text


def get_tokens(text):
    """Run the full pipeline and return the final list of tokens."""
    tokens = word_tokenize(basic_clean(text))                              # tokenization
    tokens = [t for t in tokens if t not in STOP_WORDS and len(t) > 1]     # stopword removal
    tokens = [lemmatizer.lemmatize(t) for t in tokens]                     # lemmatization
    tokens = [stemmer.stem(t) for t in tokens]                             # stemming
    return tokens


def clean_text(text):
    """Return the cleaned text as one string (this is what the vectorizer receives)."""
    return " ".join(get_tokens(text))


def show_steps(text):
    """Print every preprocessing step for one message (useful for slides and screenshots)."""
    lowered = basic_clean(text)
    tokens = word_tokenize(lowered)
    no_stop = [t for t in tokens if t not in STOP_WORDS and len(t) > 1]
    lemmas = [lemmatizer.lemmatize(t) for t in no_stop]
    stems = [stemmer.stem(t) for t in lemmas]
    print("Original      :", text)
    print("Cleaned       :", " ".join(tokens))
    print("Stopwords out :", no_stop)
    print("Lemmatized    :", lemmas)
    print("Stemmed       :", stems)
