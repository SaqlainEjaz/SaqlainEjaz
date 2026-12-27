const area = document.getElementById('area');
const word = document.getElementById('word');
const char = document.getElementById('char');

function count() {
  const text = area.value.trim();
  word.textContent = text ? text.split(/\s+/).length : 0;
  char.textContent = area.value.length;
}

area.addEventListener('input', count);
document.getElementById('clear').addEventListener('click', () => {
  area.value = '';
  count();
  area.focus();
});
count();
