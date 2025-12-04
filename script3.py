import joblib
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import roc_curve, auc, precision_recall_fscore_support
from xgboost import XGBClassifier
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.metrics import accuracy_score, classification_report
from imblearn.over_sampling import SMOTE


# Load dataset
df = pd.read_csv("dyslexia_simplified_dataset.csv")

# Convert labels to 1 (Yes) and 0 (No)
df["Has Dyslexia"] = df["Has Dyslexia"].map({"Yes": 1, "No": 0})

# Convert categorical features ('Easy' → 0, 'Difficult' → 1)
df = df.replace({'Easy': 0, 'Difficult': 1}).infer_objects(copy=False)
X = df.drop(columns=["Has Dyslexia"])
y = df["Has Dyslexia"]

# Split the data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Apply SMOTE only on training data
smote = SMOTE(sampling_strategy=1.0, random_state=42)
X_train_smote, y_train_smote = smote.fit_resample(X_train, y_train)

# XGBoost Model with Hyperparameter Tuning
xgb = XGBClassifier(eval_metric="logloss")
param_grid = {
    'n_estimators': [100, 200],
    'learning_rate': [0.01, 0.1],
    'max_depth': [3, 5]
}

grid_search = GridSearchCV(xgb, param_grid, cv=5, scoring='accuracy')
grid_search.fit(X_train_smote, y_train_smote)

# Get best model
best_xgb = grid_search.best_estimator_

# Evaluate Model
y_pred = best_xgb.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"✅ XGBoost Model Accuracy: {accuracy:.4f}")
print(classification_report(y_test, y_pred))

# Save Model
joblib.dump(best_xgb, "dyslexia_xgboost_model.pkl")
print("✅ Best XGBoost Model Saved!")

# Get precision, recall, f1-score
precision, recall, f1, _ = precision_recall_fscore_support(y_test, y_pred, average='binary')

# Plot as bar chart
metrics = {'Precision': precision, 'Recall': recall, 'F1 Score': f1}
plt.figure(figsize=(6, 4))
sns.barplot(x=list(metrics.keys()), y=list(metrics.values()), palette="coolwarm")
plt.title("Precision, Recall & F1 Score")
plt.ylim(0, 1)
plt.ylabel("Score")
plt.grid(True, linestyle="--", alpha=0.7)
plt.tight_layout()
plt.show()

# Get prediction probabilities
y_probs = best_xgb.predict_proba(X_test)[:, 1]

# Compute ROC curve and AUC
fpr, tpr, thresholds = roc_curve(y_test, y_probs)
roc_auc = auc(fpr, tpr)

# Plot ROC Curve
plt.figure(figsize=(6, 4))
plt.plot(fpr, tpr, label=f"AUC = {roc_auc:.2f}", color="darkorange", lw=2)
plt.plot([0, 1], [0, 1], linestyle='--', color='gray')
plt.title("ROC Curve")
plt.xlabel("False Positive Rate")
plt.ylabel("True Positive Rate")
plt.legend(loc="lower right")
plt.grid(True, linestyle="--", alpha=0.7)
plt.tight_layout()
plt.show()

# Plot probability scores
plt.figure(figsize=(6, 4))
sns.histplot(y_probs, bins=20, kde=True, color="skyblue")
plt.title("Prediction Confidence (Probability Distribution)")
plt.xlabel("Probability of Positive Class (Dyslexia)")
plt.ylabel("Frequency")
plt.grid(True, linestyle="--", alpha=0.7)
plt.tight_layout()
plt.show()

