document.getElementById('add-row-btn').addEventListener('click', function () {
  const container = document.getElementById('weighted-rows');
  const newRow = document.createElement('div');
  newRow.className = 'row';
  newRow.innerHTML = `
    <input type="number" class="w-grade" placeholder="Grade (0-20)" min="0" max="20" step="0.1">
    <input type="number" class="w-coeff" placeholder="Coeff (e.g. 2)" min="0.5" step="0.5">
  `;
  container.appendChild(newRow);
});

document.getElementById('weighted-btn').addEventListener('click', function () {
  const grades = document.querySelectorAll('.w-grade');
  const coeffs = document.querySelectorAll('.w-coeff');
  const resultDiv = document.getElementById('weighted-result');

  let totalWeighted = 0;
  let totalCoeffs = 0;

  for (let i = 0; i < grades.length; i++) {
    const gVal = grades[i].value.trim();
    const cVal = coeffs[i].value.trim();

    // Skip completely empty rows
    if (gVal === '' && cVal === '') continue;

    const grade = Number(gVal);
    const coeff = Number(cVal);

    if (gVal === '' || cVal === '' ||
        !Number.isFinite(grade) || grade < 0 || grade > 20 ||
        !Number.isFinite(coeff) || coeff <= 0) {
      resultDiv.textContent = 'Please enter valid grades (0-20) and positive coefficients.';
      resultDiv.className = 'result error';
      return;
    }

    totalWeighted += grade * coeff;
    totalCoeffs += coeff;
  }

  if (totalCoeffs === 0) {
    resultDiv.textContent = 'Please enter at least one grade and coefficient.';
    resultDiv.className = 'result error';
    return;
  }

  const weightedAvg = (totalWeighted / totalCoeffs).toFixed(2);
  resultDiv.textContent = `Weighted Average: ${weightedAvg} / 20 (Total Coeffs: ${totalCoeffs})`;
  resultDiv.className = 'result info';
});
