import pandas as pd
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from imblearn.over_sampling import SMOTE  # Import SMOTE

# Load dataset
file_path = "dyslexia_simplified_dataset.csv"  # Adjust path if needed
df = pd.read_csv(file_path)

# Define the correct target column
target_column = "Has Dyslexia"

# Check if the column exists
if target_column not in df.columns:
    raise KeyError(f"Column '{target_column}' not found in dataset!")

# Define features (X) and target (y)
X = df.drop(columns=[target_column])  # Features
y = df[target_column].map({'Yes': 1, 'No': 0})  # Convert Yes/No to 1/0

# Convert categorical values ("Easy"/"Difficult") into numerical values
X = X.replace({'Easy': 0, 'Difficult': 1})  # ✅ Convert categorical to numerical

# Split dataset into training and testing sets
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Apply SMOTE only on the training set
smote = SMOTE(random_state=42)
X_train_smote, y_train_smote = smote.fit_resample(X_train, y_train)

# Check class distribution after SMOTE
print("Class Distribution After SMOTE:")
print(y_train_smote.value_counts())

# Train a Logistic Regression model instead of Random Forest
model = LogisticRegression()
model.fit(X_train_smote, y_train_smote)

# Make predictions
y_pred = model.predict(X_test)

# Evaluate the model
accuracy = accuracy_score(y_test, y_pred)
print(f"Model Accuracy: {accuracy:.4f}")
print("Classification Report:\n", classification_report(y_test, y_pred))

# Save the trained model
joblib.dump(model, "dyslexia_lr_model_balanced.pkl")

print("✅ Logistic Regression model saved successfully after SMOTE!")
