// =======================
// LOGIN FUNCTION
// =======================
function login() {
  let user = document.getElementById("username").value.trim();
  let pass = document.getElementById("password").value.trim();

  if (user === "" || pass === "") {
    alert("Please fill all fields");
    return false;
  }

  // redirect ke home page
  window.location.href = "home.html";
  return false;
}


// =======================
// UPDATE RANGE SLIDER (DAYS)
// =======================
function updateDays() {
  let days = document.getElementById("days").value;
  document.getElementById("daysValue").innerText = days;
}


// =======================
// BOOKING FORM VALIDATION
// =======================
function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let days = document.getElementById("days").value;

  // check kosong
  if (name === "" || email === "") {
    alert("Please complete all fields");
    return false;
  }

  // check email format simple
  if (!email.includes("@")) {
    alert("Invalid email format");
    return false;
  }

  // check gender
  let gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    alert("Please select gender");
    return false;
  }

  // success message
  alert(
    "Booking Successful!\n\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Gender: " + gender.value + "\n" +
    "Days: " + days
  );

  return false;
}


// =======================
// TOOLTIP (BOOTSTRAP)
// =======================
document.addEventListener("DOMContentLoaded", function () {
  let tooltips = document.querySelectorAll('[data-bs-toggle="tooltip"]');

  tooltips.forEach(function (el) {
    new bootstrap.Tooltip(el);
  });
});