const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const errorSummary = document.getElementById("error-summary");

const country = document.getElementById("country");
const state = document.getElementById("state");
const city = document.getElementById("city");

const disposableDomains = ["tempmail.com", "mailinator.com"];

// Country → State → City data
const locationData = {
    India: {
        Punjab: ["Patiala", "Amritsar", "Ludhiana", "Jalandhar"],
        Maharashtra: ["Pune", "Mumbai", "Nagpur", "Nashik"],
        Karnataka: ["Bengaluru", "Mysuru", "Mangaluru"],
        Delhi: ["New Delhi", "Dwarka", "Rohini"],
        Haryana: ["Gurugram", "Faridabad", "Panipat"],
        Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
        UttarPradesh: ["Noida", "Ghaziabad", "Lucknow"]
    }
};

/* -------------------- Helper Functions -------------------- */

function showError(input, message) {
    input.classList.add("error-border");
    input.nextElementSibling.innerText = message;
}

function clearError(input) {
    input.classList.remove("error-border");
    input.nextElementSibling.innerText = "";
}

/* -------------------- Dropdown Logic -------------------- */

country.addEventListener("change", () => {
    state.innerHTML = `<option value="">Select State</option>`;
    city.innerHTML = `<option value="">Select City</option>`;

    if (country.value && locationData[country.value]) {
        Object.keys(locationData[country.value]).forEach(st => {
            state.innerHTML += `<option value="${st}">${st}</option>`;
        });
    }
});

state.addEventListener("change", () => {
    city.innerHTML = `<option value="">Select City</option>`;

    if (state.value && locationData[country.value][state.value]) {
        locationData[country.value][state.value].forEach(ct => {
            city.innerHTML += `<option value="${ct}">${ct}</option>`;
        });
    }
});

/* -------------------- Password Strength -------------------- */

document.getElementById("password").addEventListener("input", function () {
    const val = this.value;
    const strength = document.getElementById("strength");

    if (val.length < 6) {
        strength.innerText = "Weak Password";
        strength.style.color = "red";
    } else if (/[a-zA-Z]/.test(val) && /[0-9]/.test(val)) {
        strength.innerText = "Medium Password";
        strength.style.color = "orange";
    }
    if (/[!@#$%^&*]/.test(val) && val.length >= 8) {
        strength.innerText = "Strong Password";
        strength.style.color = "green";
    }
});

/* -------------------- Form Validation -------------------- */

form.addEventListener("input", validateForm);

function validateForm() {
    let valid = true;
    errorSummary.innerText = "";

    const firstName = document.getElementById("firstName");
    const lastName = document.getElementById("lastName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const terms = document.getElementById("terms");

    // Clear old errors
    [firstName, lastName, email, phone, password, confirmPassword].forEach(clearError);

    /* First Name */
    if (!firstName.value.trim()) {
        showError(firstName, "First Name is required");
        valid = false;
    }

    /* Last Name */
    if (!lastName.value.trim()) {
        showError(lastName, "Last Name is required");
        valid = false;
    }

    /* Email */
    if (!email.value.trim()) {
        showError(email, "Email is required");
        valid = false;
    } else if (disposableDomains.some(d => email.value.includes(d))) {
        showError(email, "Disposable email domains are not allowed");
        valid = false;
    }

    /* Phone Number */
    const phoneValue = phone.value.replace(/\s+/g, "");

if (country.value === "India" && !phoneValue.match(/^(\+91)?[0-9]{10}$/)) {
    showError(phone, "Enter valid phone number (10 digits or +91)");
    valid = false;
}


    /* Gender */
    const genderSelected = document.querySelector('input[name="gender"]:checked');
    const genderError = document.querySelector(".gender").nextElementSibling;
    genderError.innerText = "";
    if (!genderSelected) {
        genderError.innerText = "Please select a gender";
        valid = false;
    }

    /* Password */
    if (!password.value) {
        showError(password, "Password is required");
        valid = false;
    }

    /* Confirm Password */
    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, "Passwords do not match");
        valid = false;
    }

    /* Terms & Conditions */
    const termsError = terms.parentElement.nextElementSibling;
    termsError.innerText = "";
    if (!terms.checked) {
        termsError.innerText = "You must accept Terms & Conditions";
        valid = false;
    }

    submitBtn.disabled = !valid;

    if (!valid) {
        errorSummary.innerText =
            "Please correct the highlighted errors before submitting the form.";
    }
}

/* -------------------- Form Submit -------------------- */

form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Registration Successful!");
    form.reset();
    submitBtn.disabled = true;
    document.getElementById("strength").innerText = "";
    errorSummary.innerText = "";
});
