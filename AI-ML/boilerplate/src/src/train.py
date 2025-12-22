"""Entry point for running a minimal training pipeline."""

from __future__ import annotations

from datetime import datetime

from .data import generate_synthetic_classification, models_dir
from .model import save_model, train_logistic_regression


def main() -> None:
    X, y = generate_synthetic_classification()
    model, acc = train_logistic_regression(X, y)

    timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
    output_path = models_dir() / f"logreg_{timestamp}.joblib"
    save_model(model, output_path)

    print(f"Saved model to {output_path} (val accuracy={acc:.3f})")


if __name__ == "__main__":  # pragma: no cover
    main()
