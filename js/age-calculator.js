const dobInput = document.getElementById('inputDob');
const currentInput = document.getElementById('cdate');
const result = document.getElementById('currentAge');

// Fill the current date with today
const now = new Date();
currentInput.value = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

function showResult(text) {
  result.textContent = text;
  result.classList.remove('show');
  void result.offsetWidth; // restart the animation
  result.classList.add('show');
}

document.getElementById('calculate').addEventListener('click', () => {
  if (!dobInput.value || !currentInput.value) {
    showResult('Please enter both dates.');
    return;
  }
  const dob = new Date(dobInput.value + 'T00:00');
  const current = new Date(currentInput.value + 'T00:00');
  if (dob > current) {
    showResult('Date of birth cannot be after the current date.');
    return;
  }
  let years = current.getFullYear() - dob.getFullYear();
  let months = current.getMonth() - dob.getMonth();
  let days = current.getDate() - dob.getDate();
  if (days < 0) {
    months--;
    const previousLength = new Date(current.getFullYear(), current.getMonth(), 0).getDate();
    days = current.getDate() + Math.max(previousLength - dob.getDate(), 0);
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  showResult(`Your age is ${years} years, ${months} months and ${days} days.`);
});
