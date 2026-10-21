// Target deadline: 21 days, 16 hours, and 3 minutes from the current time
const targetDate = new Date().getTime() + 
  (3 * 24 * 60 * 60 * 1000) + 
  (5 * 60 * 60 * 1000) + 
  (3 * 60 * 1000)+
  (0 * 1000); // Adding 0 seconds for clarity

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  // Handles expired timer
  if (distance < 0) {
    document.querySelector('.countdown-wrapper').innerHTML = 
      "<div class='sub-title'>Registration Closed</div>";
    return;
  }

  // Time calculations
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Update DOM values
  document.getElementById("days").innerText = days;
  document.getElementById("hours").innerText = hours;
  document.getElementById("minutes").innerText = minutes;
  document.getElementById("seconds").innerText = seconds;
}

// Run initial calculation immediately, then trigger every second
updateCountdown();
setInterval(updateCountdown, 1000);