document.getElementById('status-btn').addEventListener('click', function () {
  const grade = parseFloat(document.getElementById('status-input').value);
  const resultDiv = document.getElementById('status-result');

  if (isNaN(grade) || grade < 0 || grade > 20) {
    resultDiv.textContent = 'Please enter a valid average between 0 and 20.';
    resultDiv.style.color = 'red';
    return;
  }

  let message = '';
  let color = '';

  if (grade < 10) {
    message = `Result: FAIL (${grade}/20) — Retake required (Rattrapage).`;
    color = '#c53030';
  } else if (grade < 12) {
    message = `Result: PASS (${grade}/20) — Mention Passable.`;
    color = '#2f855a';
  } else if (grade < 14) {
    message = `Result: PASS (${grade}/20) — Mention Assez Bien.`;
    color = '#2f855a';
  } else if (grade < 16) {
    message = `Result: PASS (${grade}/20) — Mention Bien.`;
    color = '#2f855a';
  } else {
    message = `Result: PASS (${grade}/20) — Mention Très Bien!`;
    color = '#2b6cb0';
  }

  resultDiv.textContent = message;
  resultDiv.style.color = color;
});
