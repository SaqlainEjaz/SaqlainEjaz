// Clock and date
function updateClock() {
  const now = new Date();
  const clock = document.getElementById('digital-clock');
  const date = document.getElementById('date-display');
  if (clock) clock.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (date) date.textContent = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}
updateClock();
setInterval(updateClock, 1000);

// Tool search
const search = document.getElementById('search');
search?.addEventListener('input', () => {
  const term = search.value.trim().toLowerCase();
  let found = 0;
  document.querySelectorAll('.tool-card').forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(term);
    if (!card.hidden) found++;
  });
  document.getElementById('no-results').hidden = found > 0;
});

// Close the mobile menu after choosing a link
document.querySelectorAll('.menu ul a').forEach(link =>
  link.addEventListener('click', () => { document.getElementById('check').checked = false; })
);

// Fade sections in on scroll
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('wait');
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('wait');
    observer.observe(el);
  });
}

// Back to top button
const toTop = document.getElementById('to-top');
if (toTop) {
  window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 250));
  toTop.addEventListener('click', () => window.scrollTo({ top: 0 }));
}
