//Get the button:
mybutton = document.getElementById("scrollUp");

function scrollFunction() {
  if (
    document.body.scrollTop > sticky ||
    document.documentElement.scrollTop > sticky
  ) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0; // For Safari
  document.documentElement.scrollTop = 0; // For Chrome, Firefox, IE and Opera
}

// Functional Sticky Navbar
window.onscroll = function () {
  myFunction();
  scrollFunction();
};

var navbar = document.querySelector("nav");
var services = document.querySelector("#features");
var sticky = services.offsetTop;

function myFunction() {
  if (window.pageYOffset > sticky) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
}

// Preloader - Hide immediately when DOM is loaded
window.addEventListener('DOMContentLoaded', function() {
  const preloader = document.querySelector(".preloader");
  if (preloader) {
    preloader.classList.add("opacity-0");
    setTimeout(function () {
      preloader.style.display = "none";
    }, 500); // Reduced to 500ms for faster loading
  }
  
  // Initialize countdown timer
  initCountdownTimer();
});

// 60-Day Countdown Timer
function initCountdownTimer() {
  // Set the countdown date - 60 days from now
  const now = new Date().getTime();
  const countdownDate = now + (60 * 24 * 60 * 60 * 1000); // 60 days in milliseconds
  
  // Store the countdown date in localStorage to persist across page reloads
  if (!localStorage.getItem('popupCountdownDate')) {
    localStorage.setItem('popupCountdownDate', countdownDate.toString());
  }
  
  const storedDate = parseInt(localStorage.getItem('popupCountdownDate'));
  
  // Update the countdown every second
  const countdownTimer = setInterval(function() {
    const now = new Date().getTime();
    const distance = storedDate - now;
    
    // Calculate time units
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Update the countdown display
    updateCountdownDisplay(days, hours, minutes, seconds);
    
    // If countdown reaches zero, show launch message
    if (distance < 0) {
      clearInterval(countdownTimer);
      showLaunchMessage();
    }
  }, 1000);
  
  // Initial display update
  const now2 = new Date().getTime();
  const distance2 = storedDate - now2;
  const days2 = Math.floor(distance2 / (1000 * 60 * 60 * 24));
  const hours2 = Math.floor((distance2 % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes2 = Math.floor((distance2 % (1000 * 60 * 60)) / (1000 * 60));
  const seconds2 = Math.floor((distance2 % (1000 * 60)) / 1000);
  updateCountdownDisplay(days2, hours2, minutes2, seconds2);
}

function updateCountdownDisplay(days, hours, minutes, seconds) {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");
  
  if (daysEl) daysEl.textContent = padZero(Math.max(0, days));
  if (hoursEl) hoursEl.textContent = padZero(Math.max(0, hours));
  if (minutesEl) minutesEl.textContent = padZero(Math.max(0, minutes));
  if (secondsEl) secondsEl.textContent = padZero(Math.max(0, seconds));
}

function padZero(num) {
  return num < 10 ? '0' + num : num;
}

function showLaunchMessage() {
  const countdownContainer = document.querySelector('.countdown-container');
  if (countdownContainer) {
    countdownContainer.innerHTML = `
      <div class="countdown-title" style="color: #00ff88; font-size: 2rem;">
        🚀 PopUp is LIVE! 🚀
      </div>
      <div class="countdown-subtitle" style="font-size: 1.2rem; margin-top: 1rem;">
        Don't Miss Out. Plug In Now!
      </div>
      <a href="#download" class="btn" style="margin-top: 2rem; display: inline-block;">
        <span class="download-btn">Download PopUp</span>
      </a>
    `;
  }
}

$(document).ready(function () {
  //   Nice Select Initialization
  $("select").niceSelect();
});

// Navbar Open Function on Mobile Menu
function openNav() {
  $("#myNav").css("width", "100%");
}

// Navbar Close Function on Mobile Menu
function closeNav() {
  $("#myNav").css("width", "0");
}
