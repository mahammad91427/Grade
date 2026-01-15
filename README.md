# CGPA Calculator & Predictor 🎓

A comprehensive Student Academic Planner that helps you calculate your CGPA, plan your target grades, and predict your final outcome using Machine Learning.

## Features

### 1. CGPA Calculator 🧮
- Calculate your Cumulative Grade Point Average (CGPA) semester-wise.
- Input credits and SGPA for each semester.
- Dynamic interface to add multiple semesters.

### 2. ML Prediction 🤖
- Uses a **Random Forest Regressor** trained on a synthetic student dataset.
- Predicts your `Final CGPA` based on:
  - Past Semester SGPAs (Sem 1-6)
  - Attendance Percentage
  - History of Backlogs

### 3. Target Planner 🎯
- Set a goal (Target CGPA).
- Calculates the **Required SGPA** for future semesters to achieve that goal.

## Tech Stack
- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Machine Learning**: Scikit-Learn (Pandas, Numpy)

## Installation & Run

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Generate Data & Train Model** (First time only)
   ```bash
   python ml/generate_data.py
   python ml/train_model.py
   ```
   *This creates `ml/cgpa_model.pkl`.*

3. **Run the Application**
   ```bash
   python app.py
   ```
   Open `http://127.0.0.1:5000` in your browser.

## Project Structure
- `app.py`: Main web server.
- `ml/`: Machine learning scripts and data.
- `static/`: CSS and JS assets.
- `templates/`: HTML pages.

---
*Built for Student Success.*
