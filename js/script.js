function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('show');
}

function FormSubmit() {
  const form = document.getElementById('contactForm');
  if (form.checkValidity()) {
    alert('Form submitted successfully!');
    form.reset();
  } else {
    alert('Please fill out all required fields.');
  }
}