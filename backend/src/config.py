"""Central place for file paths and settings, so nothing is hard-coded elsewhere."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

RAW_DATA_PATH = ROOT / "data" / "raw" / "spam.csv"
PROCESSED_DATA_PATH = ROOT / "data" / "processed" / "cleaned_spam.csv"
MODELS_DIR = ROOT / "models"
OUTPUTS_DIR = ROOT / "outputs"

TEST_SIZE = 0.2        # 80% training, 20% testing
RANDOM_STATE = 42      # same split every run, so results are repeatable
MAX_FEATURES = 3000    # vocabulary size for TF-IDF
