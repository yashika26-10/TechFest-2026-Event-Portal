// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// 2. Dynamic Event Data & Rendering
const events = [
  { title: 'Hackathon 24H', category: 'tech', date: 'Day 1 - 10:00 AM', venue: 'CS Lab 1' },
  { title: 'RoboWars', category: 'tech', date: 'Day 2 - 02:00 PM', venue: 'Main Arena' },
  { title: 'Battle of Bands', category: 'cultural', date: 'Day 2 - 06:00 PM', venue: 'Open Audi' },
  { title: 'Dance Mania', category: 'cultural', date: 'Day 3 - 05:00 PM', venue: 'Main Stage' }
];

const eventGrid = document.getElementById('eventGrid');

function renderEvents(filter = 'all') {
  eventGrid.innerHTML = '';
  const filtered = filter === 'all' ? events : events.filter(e => e.category === filter);

  filtered.forEach(ev => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <h3>${ev.title}</h3>
      <p><strong>Schedule:</strong> ${ev.date}</p>
      <p><strong>Venue:</strong> ${ev.venue}</p>
    `;
    eventGrid.appendChild(card);
  });
}

// Initial Render
renderEvents();

// 3. Category Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    renderEvents(btn.dataset.category);
  });
});

// 4. Registration Form Handling
const regForm = document.getElementById('registrationForm');
const formMessage = document.getElementById('formMessage');

regForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('studentName').value;
  const selectedEvent = document.getElementById('eventSelect').value;

  formMessage.textContent = `✅ Thank you, ${name}! You are registered for ${selectedEvent}.`;
  regForm.reset();
});
