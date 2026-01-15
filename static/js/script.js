document.addEventListener('DOMContentLoaded', () => {

    // --- UI Toggles ---
    // --- UI Toggles ---
    const showSgpaBtn = document.getElementById('show-sgpa-btn');
    const showCgpaBtn = document.getElementById('show-cgpa-btn');
    const showPercBtn = document.getElementById('show-perc-btn');

    const sgpaSection = document.getElementById('sgpa-section');
    const cgpaSection = document.getElementById('cgpa-section');
    const percSection = document.getElementById('percentage-section');

    function switchTab(activeBtn, activeSection) {
        // Reset all
        [showSgpaBtn, showCgpaBtn, showPercBtn].forEach(btn => btn && btn.classList.remove('active'));
        [sgpaSection, cgpaSection, percSection].forEach(sec => sec && sec.classList.add('hidden'));

        // Activate current
        if (activeBtn) activeBtn.classList.add('active');
        if (activeSection) activeSection.classList.remove('hidden');
    }

    if (showSgpaBtn) {
        showSgpaBtn.addEventListener('click', () => switchTab(showSgpaBtn, sgpaSection));
    }
    if (showCgpaBtn) {
        showCgpaBtn.addEventListener('click', () => switchTab(showCgpaBtn, cgpaSection));
    }
    if (showPercBtn) {
        showPercBtn.addEventListener('click', () => switchTab(showPercBtn, percSection));
    }

    // --- SGPA Logic (New) ---
    const subjectContainer = document.getElementById('subject-container');
    const addSubjectBtn = document.getElementById('add-subject-btn');
    const calculateSgpaBtn = document.getElementById('calculate-sgpa-btn');
    const resetSgpaBtn = document.getElementById('reset-sgpa-btn');
    const sgpaResultDisplay = document.getElementById('sgpa-result-display');
    const sgpaResultValue = document.getElementById('sgpa-value');

    if (subjectContainer) {
        addSubjectBtn.addEventListener('click', () => {
            const row = document.createElement('div');
            row.className = 'subject-row';
            row.innerHTML = `
                <input type="number" placeholder="Grade Point" class="grade-input" min="0" max="10" step="0.1">
                <input type="number" placeholder="Credits" class="sub-credit-input" min="1">
            `;
            subjectContainer.appendChild(row);
        });

        calculateSgpaBtn.addEventListener('click', () => {
            let totalCredits = 0;
            let totalPoints = 0;
            let hasData = false;

            const rows = document.querySelectorAll('.subject-row');
            rows.forEach(row => {
                const credits = parseFloat(row.querySelector('.sub-credit-input').value);
                const gradePoint = parseFloat(row.querySelector('.grade-input').value);

                if (!isNaN(credits) && !isNaN(gradePoint)) {
                    totalCredits += credits;
                    totalPoints += (credits * gradePoint);
                    hasData = true;
                }
            });

            if (!hasData || totalCredits === 0) {
                alert("Please enter Credits and Grades for at least one subject.");
                return;
            }

            const sgpa = totalPoints / totalCredits;
            sgpaResultValue.textContent = sgpa.toFixed(2);
            sgpaResultDisplay.classList.remove('hidden');
        });

        resetSgpaBtn.addEventListener('click', () => {
            document.querySelectorAll('#sgpa-section input, #sgpa-section select').forEach(i => i.value = '');
            sgpaResultDisplay.classList.add('hidden');
        });
    }

    // --- Percentage Calculator Logic ---
    const convertBtn = document.getElementById('convert-btn');
    const percInput = document.getElementById('perc-cgpa-input');
    const percResult = document.getElementById('perc-result');

    if (convertBtn) {
        convertBtn.addEventListener('click', () => {
            const cgpa = parseFloat(percInput.value);
            if (isNaN(cgpa)) {
                alert("Please enter a valid CGPA");
                return;
            }
            // Standard Formula: CGPA * 9.5 (As per most Indian Universities)
            const percentage = cgpa * 9.5;
            percResult.textContent = percentage.toFixed(2) + '%';
        });
    }

    // --- Calculator Logic (Existing CGPA) ---
    const semContainer = document.getElementById('semester-container');
    const addSemBtn = document.getElementById('add-sem-btn');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultDisplay = document.getElementById('result-display');
    const cgpaValue = document.getElementById('cgpa-value');

    if (semContainer) {
        let semCount = 2;

        addSemBtn.addEventListener('click', () => {
            semCount++;
            const row = document.createElement('div');
            row.className = 'semester-row';
            row.setAttribute('data-id', semCount);
            row.innerHTML = `
                <span class="sem-label">Sem ${semCount}</span>
                <input type="number" placeholder="Credits" class="credits-input" min="1">
                <input type="number" placeholder="SGPA" class="sgpa-input" min="0" max="10" step="0.01">
            `;
            semContainer.appendChild(row);
            // Animate
            row.style.opacity = '0';
            setTimeout(() => row.style.opacity = '1', 10);
        });

        calculateBtn.addEventListener('click', () => {
            let totalCredits = 0;
            let totalWeightedScore = 0;
            let hasError = false;

            const rows = document.querySelectorAll('.semester-row');
            rows.forEach(row => {
                const credits = parseFloat(row.querySelector('.credits-input').value);
                const sgpa = parseFloat(row.querySelector('.sgpa-input').value);

                if (isNaN(credits) || isNaN(sgpa)) {
                    // Skip empty rows usually, or alert? 
                    // Let's ignore empty rows but if partially filled, it's an error
                    if (!isNaN(credits) || !isNaN(sgpa)) {
                        hasError = true;
                        row.style.border = '1px solid red';
                    }
                    return;
                }

                row.style.border = 'none';
                totalCredits += credits;
                totalWeightedScore += credits * sgpa;
            });

            if (hasError) {
                alert("Please fill both Credits and SGPA for a semester.");
                return;
            }

            if (totalCredits === 0) {
                alert("Please enter data for at least one semester.");
                return;
            }

            const cgpa = totalWeightedScore / totalCredits;
            cgpaValue.textContent = cgpa.toFixed(2);
            resultDisplay.classList.remove('hidden');
        });

        resetBtn.addEventListener('click', () => {
            document.querySelectorAll('#cgpa-section input').forEach(i => i.value = '');
            resultDisplay.classList.add('hidden');
        });
    }

    // --- Prediction Logic ---
    const predictForm = document.getElementById('predict-form');
    const mlResult = document.getElementById('ml-result');
    const predictedCgpa = document.getElementById('predicted-cgpa');

    if (predictForm) {
        predictForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(predictForm);
            const data = Object.fromEntries(formData.entries());

            try {
                const response = await fetch('/api/predict', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                const result = await response.json();

                if (result.success) {
                    predictedCgpa.textContent = result.predicted_cgpa.toFixed(2);
                    mlResult.classList.remove('hidden');
                } else {
                    alert('Error: ' + result.error);
                }
            } catch (err) {
                alert('Connection error');
            }
        });
    }

    // --- Planner Logic ---
    const plannerForm = document.getElementById('planner-form');
    const plannerResult = document.getElementById('planner-result');
    const requiredSgpa = document.getElementById('required-sgpa');
    const possibilityMsg = document.getElementById('possibility-msg');

    if (plannerForm) {
        plannerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const current = parseFloat(document.getElementById('current-cgpa').value);
            const completed = parseInt(document.getElementById('completed-sem').value);
            const total = parseInt(document.getElementById('total-sem').value);
            const target = parseFloat(document.getElementById('target-cgpa').value);

            try {
                const response = await fetch('/api/calculate_target', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        current_cgpa: current,
                        completed_semesters: completed,
                        total_semesters: total,
                        target_cgpa: target
                    })
                });
                const result = await response.json();

                if (result.success) {
                    requiredSgpa.textContent = result.required_sgpa;
                    plannerResult.classList.remove('hidden');

                    if (!result.possible) {
                        possibilityMsg.textContent = "Impossible to achieve (Require > 10 SGPA). Try lowering your target.";
                        possibilityMsg.style.color = "red";
                    } else {
                        possibilityMsg.textContent = "SGPA needed in remaining semesters";
                        possibilityMsg.style.color = "#166534";
                    }
                } else {
                    alert('Error: ' + result.error);
                }
            } catch (err) {
                alert('Connection error');
            }
        });
    }
});
