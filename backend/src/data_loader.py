"""Step 1 - Input handling: load the SMS dataset and tidy it up."""
import pandas as pd
from config import RAW_DATA_PATH


def load_dataset():
    """Read spam.csv and return a DataFrame with columns: label, message, label_num."""
    # The Kaggle file is latin-1 encoded and has 3 empty extra columns, so we keep only v1 and v2
    df = pd.read_csv(RAW_DATA_PATH, encoding="latin-1", usecols=["v1", "v2"])
    df = df.rename(columns={"v1": "label", "v2": "message"})

    rows_before = len(df)
    df = df.dropna().drop_duplicates().reset_index(drop=True)
    print(f"Loaded {rows_before} messages, {len(df)} remain after removing duplicates and empty rows")

    # Models need numbers: ham = 0, spam = 1
    df["label_num"] = df["label"].map({"ham": 0, "spam": 1})
    return df
