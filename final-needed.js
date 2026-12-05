document.getElementById('final-btn').addEventListener('click', function () {
  const current = parseFloat(document.getElementById('current-grade').value);
  const weight = parseFloat(document.getElementById('final-weight').value);
  const target = parseFloat(document.getElementById('target-grade').value);
  const resultDiv = document.getElementById('final-result');

  if (isNaN(current)) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (current < 0) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (current > 20) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (isNaN(target)) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (target < 0) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (target > 20) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (isNaN(weight)) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (weight <= 0) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }
  if (weight >= 100) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }

  const wDecimal = weight / 100;
  const needed = (target - current * (1 - wDecimal)) / wDecimal;
  const neededRounded = needed.toFixed(2);

  if (needed > 20) {
    resultDiv.textContent = 'You need ' + neededRounded + '/20. Unfortunately, this is mathematically impossible (> 20).';
    resultDiv.style.color = '#c53030';
  } else if (needed <= 0) {
    resultDiv.textContent = 'You already reached your target! Even with 0/20 on the final, you pass.';
    resultDiv.style.color = '#2f855a';
  } else {
    resultDiv.textContent = 'You need at least ' + neededRounded + ' / 20 on the final exam.';
    resultDiv.style.color = '#1a365d';
  }
});
