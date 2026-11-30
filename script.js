// form validation using javascript

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('reservationForm');
  if (!form) return;

  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var phoneInput = document.getElementById('phone');
  var dateInput = document.getElementById('date');
  var guestsInput = document.getElementById('guests');
  var successMsg = document.getElementById('formSuccess');

  // Prevent past dates 
  var today = new Date().toISOString().split('T')[0];
  dateInput.min = today;

  function setError(input, message, errorId) {
    document.getElementById(errorId).textContent = message;
    input.classList.toggle('invalid', Boolean(message));
  }

  function validateName() {
    var value = nameInput.value.trim();
    if (value.length < 3) {
      setError(nameInput, 'Please enter your full name (at least 3 characters).', 'nameError');
      return false;
    }
    setError(nameInput, '', 'nameError');
    return true;
  }

  function validateEmail() {
    var value = emailInput.value.trim();
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!pattern.test(value)) {
      setError(emailInput, 'Please enter a valid email address.', 'emailError');
      return false;
    }
    setError(emailInput, '', 'emailError');
    return true;
  }

  function validatePhone() {
    var value = phoneInput.value.replace(/\s+/g, '');
    var pattern = /^(?:\+254|0)[17]\d{8}$/; 
    if (!pattern.test(value)) {
      setError(phoneInput, 'Enter a valid Kenyan number, e.g. 0712345678.', 'phoneError');
      return false;
    }
    setError(phoneInput, '', 'phoneError');
    return true;
  }

  function validateDate() {
    if (!dateInput.value) {
      setError(dateInput, 'Please choose a reservation date.', 'dateError');
      return false;
    }
    if (dateInput.value < today) {
      setError(dateInput, 'The date cannot be in the past.', 'dateError');
      return false;
    }
    setError(dateInput, '', 'dateError');
    return true;
  }

  function validateGuests() {
    var value = Number(guestsInput.value);
    if (!Number.isInteger(value) || value < 1 || value > 30) {
      setError(guestsInput, 'Guests must be between 1 and 30.', 'guestsError');
      return false;
    }
    setError(guestsInput, '', 'guestsError');
    return true;
  }

  // Live validation
  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  phoneInput.addEventListener('blur', validatePhone);
  dateInput.addEventListener('change', validateDate);
  guestsInput.addEventListener('blur', validateGuests);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    successMsg.textContent = '';

    var valid = validateName() & validateEmail() & validatePhone() & validateDate() & validateGuests();

    if (!valid) {
      var firstInvalid = form.querySelector('.invalid');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Show confirmation message.
    successMsg.textContent =
      'Thank you, ' + nameInput.value.trim() +
      '! Your reservation request for ' + guestsInput.value +
      ' guest(s) on ' + dateInput.value + ' has been received (demo only).';
    form.reset();
    dateInput.min = today;
  });
});