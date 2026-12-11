document.getElementById('status-btn').addEventListener('click', function () {
  const raw = document.getElementById('status-input').value.trim();
  const grade = raw === '' ? NaN : Number(raw);
  const resultDiv = document.getElementById('status-result');

  if (!Number.isFinite(grade) || grade < 0 || grade > 20) {
    resultDiv.textContent = 'Please enter a valid average between 0 and 20.';
    resultDiv.className = 'result error';
    return;
  }

  let message = '';
  let type = '';

  if (grade < 10) {
    message = `Result: FAIL (${grade}/20) — Retake required (Rattrapage).`;
    type = 'error';
  } else if (grade < 12) {
    message = `Result: PASS (${grade}/20) — Mention Passable.`;
    type = 'success';
  } else if (grade < 14) {
    message = `Result: PASS (${grade}/20) — Mention Assez Bien.`;
    type = 'success';
  } else if (grade < 16) {
    message = `Result: PASS (${grade}/20) — Mention Bien.`;
    type = 'success';
  } else {
    message = `Result: PASS (${grade}/20) — Mention Très Bien!`;
    type = 'excellent';
  }

  resultDiv.textContent = message;
  resultDiv.className = 'result ' + type;
});
