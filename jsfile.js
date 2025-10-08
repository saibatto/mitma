const form = document.getElementById('signupForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();

  if (username === '' || email === '' || password === '') {
    message.style.color = 'red';
    message.textContent = 'Please fill in all fields.';
  } else if (password.length < 6) {
    message.style.color = 'red';
    message.textContent = 'Password must be at least 6 characters.';
  } else {
    message.style.color = 'green';
    message.textContent = 'Signup successful!';
    form.reset();
  }
});
