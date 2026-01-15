import pandas as pd
import numpy as np
import random

def generate_student_data(num_students=1000):
    data = []
    
    for _ in range(num_students):
        # Simulate semester SGPAs (usually correlated)
        # Base ability of the student
        base_ability = np.random.normal(7.5, 1.0)
        base_ability = np.clip(base_ability, 5.0, 9.8)
        
        sgpas = []
        for sem in range(1, 9):
            # Semester SGPA based on ability + random noise
            sgpa = np.random.normal(base_ability, 0.5)
            # Add a slight trend (improvement or drop)
            trend = np.random.choice([-0.1, 0, 0.1])
            sgpa += trend * sem
            sgpa = np.clip(sgpa, 4.0, 10.0)
            sgpas.append(round(sgpa, 2))
            
        # Attendance has some correlation with grades
        attendance = np.random.normal(base_ability * 8 + 20, 10)
        attendance = np.clip(attendance, 60, 100)
        
        # Backlogs (inverse correlation with ability)
        if base_ability > 8.5:
            backlogs = 0
        elif base_ability > 7.0:
            backlogs = np.random.choice([0, 1], p=[0.8, 0.2])
        else:
            backlogs = np.random.choice([0, 1, 2, 3], p=[0.4, 0.3, 0.2, 0.1])
            
        # Calculate Final CGPA (Average of SGPAs for simplicity in this synthetic data)
        # In reality, credit weighting matters, but for prediction, average is a good proxy or we can simulate strict credits
        final_cgpa = np.mean(sgpas)
        final_cgpa = np.clip(final_cgpa, 4.0, 10.0)
        
        student = {
            'Sem1': sgpas[0],
            'Sem2': sgpas[1],
            'Sem3': sgpas[2],
            'Sem4': sgpas[3],
            'Sem5': sgpas[4],
            'Sem6': sgpas[5], # We will predict based on up to Sem 6 for placement scenarios usually
            'Attendance': round(attendance, 1),
            'Backlogs': backlogs,
            'Final_CGPA': round(final_cgpa, 2)
        }
        data.append(student)
        
    df = pd.DataFrame(data)
    return df

if __name__ == "__main__":
    print("Generating synthetic dataset...")
    df = generate_student_data(2000)
    output_path = "ml/student_performance.csv"
    df.to_csv(output_path, index=False)
    print(f"Dataset saved to {output_path}")
    print(df.head())
