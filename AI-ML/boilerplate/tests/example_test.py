from ai_ml_boilerplate.data import generate_synthetic_classification

def test_generate_synthetic_classification():
    X, y = generate_synthetic_classification(n_samples=10, n_features=3)
    assert X.shape == (10, 3)
    assert set(y) <= {0, 1}
