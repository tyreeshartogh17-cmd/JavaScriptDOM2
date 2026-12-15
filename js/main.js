// Login details
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "password123";

// Keeps track of whether the sidebar is open or closed
let toggleNavStatus = false;

// Grab elements from the login page
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("uname");
const passwordInput = document.getElementById("pwd");
const errorModal = document.querySelector(".modal");

// Set up initial page state
function initApp() {
  // Hide the error modal when the page first loads
  if (errorModal) {
    errorModal.style.display = "none";
  }

  // Stop the form from refreshing the page on submit
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      validateLogin(event);
    });
  }

  // Start sidebar links invisible so they fade in smoothly when opened
  const sidebarTitle = document.querySelector(".nav-sidebar span");
  const sidebarLinks = document.querySelectorAll(".nav-sidebar a");

  if (sidebarTitle) {
    sidebarTitle.style.opacity = "0";
  }
  sidebarLinks.forEach(function (link) {
    link.style.opacity = "0";
  });
}

// Run setup right away if the HTML is ready, otherwise wait for it to finish loading
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}

// Show the error popup
function showModal() {
  if (errorModal) {
    errorModal.style.display = "block";
  }
}

// Close the error popup when "TRY AGAIN" is clicked
function dismissModal() {
  if (errorModal) {
    errorModal.style.display = "none";
  }
}

// Check username and password when logging in
function validateLogin(event) {
  const activeEvent = event || window.event;
  if (activeEvent) {
    activeEvent.preventDefault();
  }

  const enteredUsername = usernameInput ? usernameInput.value.trim() : "";
  const enteredPassword = passwordInput ? passwordInput.value.trim() : "";

  if (enteredUsername === VALID_USERNAME && enteredPassword === VALID_PASSWORD) {
    dismissModal();
    window.location.href = "index.html";
  } else {
    showModal();
  }
}

// Open and close the sidebar menu on the home page
function toggleNav() {
  const getSidebar = document.querySelector(".nav-sidebar");
  const getSidebarUl = document.querySelector(".nav-sidebar ul");
  const getSidebarTitle = document.querySelector(".nav-sidebar span");
  const getSidebarLinks = document.querySelectorAll(".nav-sidebar a");
  const getToggleBtn = document.querySelector(".btn-toggle-nav");

  if (!getSidebar || !getSidebarUl || !getToggleBtn) {
    return;
  }

  if (toggleNavStatus === false) {
    // Open sidebar and fade links in
    getSidebarUl.style.visibility = "visible";
    getSidebar.style.width = "272px";
    getToggleBtn.style.transform = "rotate(90deg)";

    if (getSidebarTitle) {
      getSidebarTitle.style.opacity = "1";
    }

    for (let i = 0; i < getSidebarLinks.length; i++) {
      getSidebarLinks[i].style.opacity = "1";
    }

    toggleNavStatus = true;
  } else {
    // Close sidebar and fade links out
    getSidebar.style.width = "50px";
    getToggleBtn.style.transform = "rotate(0deg)";

    if (getSidebarTitle) {
      getSidebarTitle.style.opacity = "0";
    }

    for (let i = 0; i < getSidebarLinks.length; i++) {
      getSidebarLinks[i].style.opacity = "0";
    }

    // Wait for the fade-out animation to finish before hiding the list
    setTimeout(function () {
      if (!toggleNavStatus) {
        getSidebarUl.style.visibility = "hidden";
      }
    }, 500);

    toggleNavStatus = false;
  }
}
