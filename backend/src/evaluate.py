"""Step 5 - Evaluation: accuracy, precision, recall, F1, confusion matrices."""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import pandas as pd
import seaborn as sns
from sklearn.metrics import (accuracy_score, classification_report, confusion_matrix,
                             f1_score, precision_score, recall_score)
from config import OUTPUTS_DIR


def evaluate_models(models, X_test, y_test):
    """Score every model on the test set, save plots and a text report, return a results table."""
    OUTPUTS_DIR.mkdir(exist_ok=True)
    rows, report_text = [], ""
    fig, axes = plt.subplots(1, len(models), figsize=(5 * len(models), 4))

    for ax, (name, model) in zip(axes, models.items()):
        predictions = model.predict(X_test)
        rows.append({
            "Model": name,
            "Accuracy": accuracy_score(y_test, predictions),
            "Precision": precision_score(y_test, predictions),
            "Recall": recall_score(y_test, predictions),
            "F1": f1_score(y_test, predictions),
        })
        report_text += f"===== {name} =====\n"
        report_text += classification_report(y_test, predictions, target_names=["ham", "spam"]) + "\n"

        sns.heatmap(confusion_matrix(y_test, predictions), annot=True, fmt="d", cmap="Blues", ax=ax,
                    xticklabels=["ham", "spam"], yticklabels=["ham", "spam"])
        ax.set_title(name)
        ax.set_xlabel("Predicted")
        ax.set_ylabel("Actual")

    fig.tight_layout()
    fig.savefig(OUTPUTS_DIR / "confusion_matrix.png", dpi=150)
    plt.close(fig)

    results = pd.DataFrame(rows).set_index("Model").round(4)
    results.plot(kind="bar", rot=0, figsize=(9, 5), ylim=(0.7, 1.0), title="Model comparison")
    plt.savefig(OUTPUTS_DIR / "model_comparison.png", dpi=150, bbox_inches="tight")
    plt.close()

    (OUTPUTS_DIR / "results.txt").write_text(report_text + results.to_string())
    return results
