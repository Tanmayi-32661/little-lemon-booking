document.getElementById('booking-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  const guests = document.getElementById('guests').value;

  document.getElementById('confirmation').textContent =
    `Thank you ${name}! Your table for ${guests} on ${date} at ${time} is booked. Confirmation sent to ${email}.`;

  document.getElementById('booking-form').reset();
});