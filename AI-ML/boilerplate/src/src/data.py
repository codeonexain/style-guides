"""Data loading and preprocessing utilities for the demo pipeline."""

from __future__ import annotations

from pathlib import Path
from typing import Tuple

import numpy as np
from sklearn.datasets import make_classification


def generate_synthetic_classification(
    n_samples: int = 1_000,
    n_features: int = 20,
    n_informative: int = 5,
    random_state: int = 42,
) -> Tuple[np.ndarray, np.ndarray]:
    """Generate a simple binary classification dataset.

    Returns
    -------
    X : ndarray of shape (n_samples, n_features)
        Feature matrix.
    y : ndarray of shape (n_samples,)
        Binary labels (0 or 1).
    """

    X, y = make_classification(
        n_samples=n_samples,
        n_features=n_features,
        n_informative=n_informative,
        n_redundant=0,
        n_clusters_per_class=1,
        random_state=random_state,
    )
    return X, y


def get_project_root() -> Path:
    return Path(__file__).resolve().parents[2]


def models_dir() -> Path:
    root = get_project_root()
    path = root / "models"
    path.mkdir(parents=True, exist_ok=True)
    return path
