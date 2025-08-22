document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const msgElement = document.getElementById("formMsg");

  // Email regex pattern
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    msgElement.textContent = "All fields are required!";
    msgElement.style.color = "red";
    return;
  }

  if (!emailPattern.test(email)) {
    msgElement.textContent = "Please enter a valid email address.";
    msgElement.style.color = "red";
    return;
  }

  msgElement.textContent = "Form submitted successfully!";
  msgElement.style.color = "green";

  // Clear form fields
  this.reset();
});
