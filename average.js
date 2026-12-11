function showResult(el, text, type) {
  el.textContent = text;
  el.className = 'result ' + type;
}

document.getElementById('avg-btn').addEventListener('click', function () {
  const rawInput = document.getElementById('avg-input').value;
  const resultDiv = document.getElementById('avg-result');

  if (!rawInput.trim()) {
    showResult(resultDiv, 'Please enter at least one grade.', 'error');
    return;
  }

  // Accept commas, semicolons or spaces as separators; ignore empty pieces (e.g. trailing comma)
  const parts = rawInput.split(/[,;\s]+/).filter(Boolean);
  let sum = 0;

  for (let i = 0; i < parts.length; i++) {
    const num = Number(parts[i]); // stricter than parseFloat: "12abc" -> NaN
    if (!Number.isFinite(num) || num < 0 || num > 20) {
      showResult(resultDiv, 'Invalid input: all grades must be numbers between 0 and 20.', 'error');
      return;
    }
    sum += num;
  }

  const average = (sum / parts.length).toFixed(2);
  showResult(resultDiv, `Simple Average: ${average} / 20`, 'info');
});
