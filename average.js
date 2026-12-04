document.getElementById('avg-btn').addEventListener('click', function () {
  const rawInput = document.getElementById('avg-input').value;
  const resultDiv = document.getElementById('avg-result');

  if (!rawInput.trim()) {
    resultDiv.textContent = 'Please enter at least one grade.';
    resultDiv.style.color = 'red';
    return;
  }

  const parts = rawInput.split(',');
  let sum = 0;
  let count = 0;

  for (let i = 0; i < parts.length; i++) {
    const num = parseFloat(parts[i].trim());
    if (isNaN(num) || num < 0 || num > 20) {
      resultDiv.textContent = 'Invalid input: all grades must be numbers between 0 and 20.';
      resultDiv.style.color = 'red';
      return;
    }
    sum += num;
    count++;
  }

  const average = (sum / count).toFixed(2);
  resultDiv.textContent = `Simple Average: ${average} / 20`;
  resultDiv.style.color = '#1a365d';
});
