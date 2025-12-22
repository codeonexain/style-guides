# AI / ML Style Guide & Boilerplate

This folder provides conventions and a minimal boilerplate for AI/ML projects in Python. The goal is to keep experiments reproducible, data and code well‑organized, and models easy to understand and deploy.

## High-Level Principles

- **Reproducibility**: Pin dependencies, fix random seeds, and separate configuration from code.
- **Separation of concerns**: Keep data loading, feature engineering, modeling, and evaluation in separate modules.
- **Experiment tracking**: Make runs identifiable via config (not ad‑hoc code edits) and store outputs in dedicated folders.
- **Production readiness**: Structure code under `src/` so it can later be packaged or served as an API.

## Recommended Project Layout

Under the `boilerplate/` directory:

- `pyproject.toml` or `requirements.txt`: Python dependencies.
- `src/ai_ml_boilerplate/`
  - `data.py`: Data loading and preprocessing utilities.
  - `model.py`: Model definition and related helpers.
  - `train.py`: Training entry point (uses config and utilities).
- `notebooks/`
  - Jupyter notebooks for exploration; should import from `src` (avoid copy‑pasted code).
- `data/`
  - `raw/`: Raw, immutable input data.
  - `processed/`: Cleaned or feature‑engineered data.
- `models/`
  - Saved model artifacts (e.g., `.pkl`, `.joblib`).
- `tests/`
  - Basic tests for data utilities and model training.

## Coding Guidelines

- Use **type hints** and docstrings for all public functions.
- Prefer **pure functions** for preprocessing and feature engineering.
- Avoid hard‑coded paths; use a single config module or environment variables.
- Keep notebooks light; move reusable logic into `src/` and import it.
- Log key metrics and configuration for every run.

## Boilerplate Overview

The `boilerplate/` project includes:

- A simple binary classification example using scikit‑learn.
- A `train.py` script that:
  - Generates or loads a dataset.
  - Trains a model.
  - Saves the model artifact under `models/`.
- A small test that exercises the training pipeline.

### Quickstart

From `AI-ML/boilerplate`:

```bash
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -e .
python -m ai_ml_boilerplate.train
```

This will run a simple training job and write an example model to the `models/` directory.
