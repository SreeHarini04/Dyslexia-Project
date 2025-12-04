import joblib
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix

# Load dataset
df = pd.read_csv("dyslexia_simplified_dataset.csv")
print(df["Has Dyslexia"].value_counts())  # Check class distribution

# Prepare features (X) and target (y)
X = df.drop(columns=["Has Dyslexia"])
y = df["Has Dyslexia"].map({"Yes": 1, "No": 0})  # Convert labels to 1/0

# Convert categorical values ("Easy"/"Difficult") into numerical values
X = X.replace({'Easy': 0, 'Difficult': 1})

# Split data into train and test sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Train the model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Save the trained model
joblib.dump(model, "dyslexia_rf_model.pkl")
print("✅ Model saved successfully!")

# Model Evaluation
y_pred = model.predict(X_test)

# Accuracy Score
accuracy = accuracy_score(y_test, y_pred)
print(f"📊 Model Accuracy: {accuracy:.4f}")

# Save the trained model
joblib.dump(model, "dyslexia_rf_model_balanced.pkl")

# Classification Report
print("📑 Classification Report:")
print(classification_report(y_test, y_pred))

# Confusion Matrix
cm = confusion_matrix(y_test, y_pred)
print("🌀 Confusion Matrix:")
print(cm)

# Feature Importance
feature_importances = model.feature_importances_
feature_names = model.feature_names_in_

# Display sorted feature importance
sorted_indices = np.argsort(feature_importances)[::-1]
print("🔹 Feature Importance Ranking:")
for i in sorted_indices:
    print(f"{feature_names[i]}: {feature_importances[i]:.4f}")
