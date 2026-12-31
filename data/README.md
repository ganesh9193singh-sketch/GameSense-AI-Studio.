# Dataset inventory

The project workspace contains five source CSV datasets and one generated combined CSV.

| File | Rows | Intended use |
|---|---:|---|
| `train.csv` | 7,980 | Model training |
| `validation.csv` | 1,710 | Model selection / validation |
| `test.csv` | 1,710 | Final held-out evaluation |
| `anonymous_reviews.csv` | 15,000 | Separate review corpus; excluded from the labelled training script |
| `all_games_PC.csv` | 68,796 | PC game catalogue and metadata |
| `GameSense_AI_Combined.csv` | 95,196 | Combined inventory with a `source_dataset` column |

## Local layout

Keep the original CSVs in a local data folder and do not commit them until their source, licence and redistribution permissions have been checked. The model-training script currently expects the labelled review files under the source dataset folder named in `backend/train_sentiment.py`; update that path if you choose a different local layout.

The combined CSV is useful for unified inspection, but the labelled train, validation and test splits should remain distinct for valid model evaluation. The anonymous corpus should not be silently merged into labelled training data.

## Recreate the combined file

Use the provided `combine_csv.py` script in the same folder as the five source CSVs. It adds a `source_dataset` identifier and concatenates the rows without modifying the original source files.

No raw CSV contents are included in this repository.
