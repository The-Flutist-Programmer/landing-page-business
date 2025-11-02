// 1. Feature Tab System Logic
document.addEventListener('DOMContentLoaded', () => {
  const tabButtons = document.querySelectorAll('.tab-buttons button');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Deactivate all buttons and content panes
      tabButtons.forEach((btn) => btn.classList.remove('active'));
      tabPanes.forEach((pane) => pane.classList.remove('active'));

      // Activate the clicked button and its corresponding content pane
      button.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // Initialize: Show the first tab content on load
  if (tabButtons.length > 0) {
    tabButtons[0].click();
  }
});

// 2. Subtle Hero Visual Hover Effect
const heroVisual = document.querySelector('.hero-visual');
const card1 = document.getElementById('mockup-card-1');
const card2 = document.getElementById('mockup-card-2');

if (heroVisual) {
  heroVisual.addEventListener('mousemove', (e) => {
    // Get the position of the mouse relative to the hero visual container
    const rect = heroVisual.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate a gentle tilt/translate based on mouse position
    const center_x = rect.width / 2;
    const center_y = rect.height / 2;

    // Tilt power (lower is more subtle)
    const tiltPower = 10;

    const moveX = (x - center_x) / tiltPower;
    const moveY = (y - center_y) / tiltPower;

    // Apply the subtle movement to the cards
    card1.style.transform = `translate(${moveX * -0.5}px, ${
      moveY * -0.5
    }px) rotate(0deg)`;
    card2.style.transform = `translate(${moveX * 0.8}px, ${
      moveY * 0.8
    }px) rotate(5deg)`;
  });

  // Reset cards on mouse leave
  heroVisual.addEventListener('mouseleave', () => {
    card1.style.transform = `translate(0, 0) rotate(0deg)`;
    card2.style.transform = `translate(0, 0) rotate(5deg)`;
  });
}
