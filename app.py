from flask import Flask, render_template, request, jsonify
import joblib
import pandas as pd
import numpy as np
import os

app = Flask(__name__)

# Load Model
MODEL_PATH = os.path.join('ml', 'cgpa_model.pkl')
try:
    model = joblib.load(MODEL_PATH)
    print("ML Model Loaded Successfully")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/predict_ui')
def predict_ui():
    return render_template('predict.html')

@app.route('/planner_ui')
def planner_ui():
    return render_template('planner.html')

@app.route('/api/predict', methods=['POST'])
def predict_cgpa():
    if not model:
        return jsonify({'error': 'Model not loaded. Please train the model first.'}), 500
    
    data = request.json
    try:
        # Expected features: Sem1, Sem2, Sem3, Sem4, Sem5, Sem6, Attendance, Backlogs
        features = [
            float(data.get('Sem1', 0)),
            float(data.get('Sem2', 0)),
            float(data.get('Sem3', 0)),
            float(data.get('Sem4', 0)),
            float(data.get('Sem5', 0)),
            float(data.get('Sem6', 0)),
            float(data.get('Attendance', 0)),
            int(data.get('Backlogs', 0))
        ]
        
        # Reshape for prediction
        input_data = np.array(features).reshape(1, -1)
        prediction = model.predict(input_data)[0]
        
        return jsonify({
            'success': True,
            'predicted_cgpa': round(prediction, 2)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 400

@app.route('/api/calculate_target', methods=['POST'])
def calculate_target():
    data = request.json
    try:
        current_cgpa = float(data.get('current_cgpa'))
        completed_semesters = int(data.get('completed_semesters'))
        total_semesters = int(data.get('total_semesters'))
        target_cgpa = float(data.get('target_cgpa'))
        
        remaining_semesters = total_semesters - completed_semesters
        
        if remaining_semesters <= 0:
            return jsonify({'error': 'No remaining semesters to improve CGPA.'}), 400
        
        # Formula:
        # Target * Total = (Current * Completed) + (Required_Avg * Remaining)
        # Required_Avg = ( (Target * Total) - (Current * Completed) ) / Remaining
        
        total_score_needed = target_cgpa * total_semesters
        current_score = current_cgpa * completed_semesters
        score_needed_remaining = total_score_needed - current_score
        
        required_sgpa = score_needed_remaining / remaining_semesters
        
        possible = True
        if required_sgpa > 10.0:
            possible = False
        
        return jsonify({
            'success': True,
            'required_sgpa': round(required_sgpa, 2),
            'possible': possible
        })
        
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
