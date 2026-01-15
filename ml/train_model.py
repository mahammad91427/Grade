import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_squared_error, r2_score

def train_model():
    print("Loading dataset...")
    try:
        df = pd.read_csv("ml/student_performance.csv")
    except FileNotFoundError:
        print("Error: Dataset not found. Please run generate_data.py first.")
        return

    # Features and Target
    # We want to predict Final CGPA based on first 6 semesters, attendance, and backlogs
    # This simulates a pre-final year student predicting their outcome
    X = df[['Sem1', 'Sem2', 'Sem3', 'Sem4', 'Sem5', 'Sem6', 'Attendance', 'Backlogs']]
    y = df['Final_CGPA']

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    # Initialize Model (Linear Regression is usually good for this linear relationship)
    # Switched to Random Forest for potentially better accuracy with non-linear factors
    print("Training Random Forest Regressor...")
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

    # Evaluation
    predictions = model.predict(X_test)
    mse = mean_squared_error(y_test, predictions)
    r2 = r2_score(y_test, predictions)

    print(f"Model Training Completed.")
    print(f"Mean Squared Error: {mse:.4f}")
    print(f"R2 Score: {r2:.4f}")

    # Save Model
    model_path = "ml/cgpa_model.pkl"
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train_model()
