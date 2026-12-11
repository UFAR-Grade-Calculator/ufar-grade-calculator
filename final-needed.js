document.getElementById('final-btn').addEventListener('click', function () {
  const resultDiv = document.getElementById('final-result');
  const currentRaw = document.getElementById('current-grade').value.trim();
  const targetRaw = document.getElementById('target-grade').value.trim();
  const weightRaw = document.getElementById('final-weight').value.trim();

  // Number('') is 0, so empty fields must be rejected explicitly
  const current = currentRaw === '' ? NaN : Number(currentRaw);
  const target = targetRaw === '' ? NaN : Number(targetRaw);
  const weight = weightRaw === '' ? NaN : Number(weightRaw);

  if (
    !Number.isFinite(current) || current < 0 || current > 20 ||
    !Number.isFinite(target) || target < 0 || target > 20 ||
    !Number.isFinite(weight) || weight < 1 || weight > 99
  ) {
    resultDiv.textContent = 'Enter valid grades (0-20) and exam weight (1-99%).';
    resultDiv.className = 'result error';
    return;
  }

  const wDecimal = weight / 100;
  const needed = (target - current * (1 - wDecimal)) / wDecimal;
  const neededRounded = (Math.ceil(needed * 100 - 1e-9) / 100).toFixed(2);

  if (needed > 20 + 1e-9) {
    resultDiv.textContent = 'You need ' + neededRounded + ' / 20. Unfortunately, this is mathematically impossible (> 20).';
    resultDiv.className = 'result error';
  } else if (needed <= 1e-9) {
    resultDiv.textContent = 'Even with 0/20 on the final, you will reach your target.';
    resultDiv.className = 'result success';
  } else {
    resultDiv.textContent = 'You need at least ' + neededRounded + ' / 20 on the final exam.';
    resultDiv.className = 'result info';
  }
});
