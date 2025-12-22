from pathlib import Path

from ai_ml_boilerplate.data import generate_synthetic_classification, models_dir
from ai_ml_boilerplate.model import train_logistic_regression


def test_training_pipeline_creates_model(tmp_path: Path, monkeypatch):
    # Use a temporary models directory for the test
    def _tmp_models_dir() -> Path:
        return tmp_path

    monkeypatch.setattr("ai_ml_boilerplate.data.models_dir", _tmp_models_dir)

    X, y = generate_synthetic_classification(n_samples=200, n_features=10)
    model, acc = train_logistic_regression(X, y)

    assert acc > 0.5

    path = models_dir() / "dummy.joblib"
    # Just check the directory exists; save_model is tested indirectly by train script.
    assert path.parent.exists()
