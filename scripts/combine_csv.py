"""Combine the five GameSense CSV files into GameSense_AI_Combined.csv.
Keep this script in the same folder as the five files, then run: python combine_csv.py
"""
from pathlib import Path
import pandas as pd

FOLDER = Path(__file__).parent
FILES = {
    "train": "train.csv",
    "validation": "validation.csv",
    "test": "test.csv",
    "anonymous": "anonymous_reviews.csv",
    "games": "all_games_PC.csv",
}

parts = []
for name, file in FILES.items():
    # dtype=str keeps every value exactly as it is in the source file
    df = pd.read_csv(FOLDER / file, dtype=str, keep_default_na=False)
    df.insert(0, "source_dataset", name)
    parts.append(df)

combined = pd.concat(parts, ignore_index=True)
combined.to_csv(FOLDER / "GameSense_AI_Combined.csv", index=False, encoding="utf-8-sig")
print(combined.source_dataset.value_counts(sort=False))
print("Total rows:", len(combined))
