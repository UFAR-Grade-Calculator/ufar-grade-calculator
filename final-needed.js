
document.getElementById('final-btn').addEventListener('click', function () {
  const current = parseFloat(document.getElementById('current-grade').value);
  const weight = parseFloat(document.getElementById('final-weight').value);
  const target = parseFloat(document.getElementById('target-grade').value);
  const resultDiv = document.getElementById('final-result');

  if (
    isNaN(current) || current < 0 || current > 20 ||
    isNaN(target) || target < 0 || target > 20 ||
    isNaN(weight) || weight < 1 || weight > 99
  ) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.style.color = 'red';
    return;
  }

  const wDecimal = weight / 100;
  const needed = (target - current * (1 - wDecimal)) / wDecimal;
  const neededRounded = (Math.ceil(needed * 100 - 1e-9) / 100).toFixed(2);

  if (needed > 20 + 1e-9) {
    resultDiv.textContent = 'You need ' + neededRounded + '/20. Unfortunately, this is mathematically impossible (> 20).';
    resultDiv.style.color = '#c53030';
  } else if (needed <= 1e-9) {
    resultDiv.textContent = 'Even with 0/20 on the final, you will reach your target.';
    resultDiv.style.color = '#2f855a';
  } else {
    resultDiv.textContent = 'You need at least ' + neededRounded + ' / 20 on the final exam.';
    resultDiv.style.color = '#1a365d';
  }
});
