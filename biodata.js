function validateForm() {
  const requiredFields = [
    "fullname","gender","dob","religion","height","weight","blood","nationality",
    "marital","qualification","institute","occupation","income","father","mother",
    "mobile","email","address"
  ];

  for (let id of requiredFields) {
    let val = document.getElementById(id).value.trim();
    if (val === "") {
      alert("⚠️ Please fill all required fields before submitting!");
      return false;
    }
  }

  let mobile = document.getElementById("mobile").value.trim();
  if (!/^[0-9]{11}$/.test(mobile)) {
    alert("📞 Enter a valid 11-digit Bangladeshi mobile number!");
    return false;
  }

  let email = document.getElementById("email").value.trim();
  if (!/^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)) {
    alert("✉️ Enter a valid email address!");
    return false;
  }

  alert("✅ Biodata submitted successfully!");
  return true;
}

// Real-time validation setup
document.querySelectorAll("input, textarea, select").forEach(input => {
  input.addEventListener("input", () => {
    const error = input.nextElementSibling;
    let valid = true;

    if (input.id === "fullname" || input.id === "religion" || input.id === "father" || input.id === "mother" || input.id === "nationality") {
      valid = /^[A-Za-z\s]+$/.test(input.value);
    } else if (input.id === "mobile") {
      valid = /^[0-9]{0,11}$/.test(input.value);
    } else if (input.id === "email") {
      valid = /^[^ ]+@[^ ]*\.[a-z]{0,3}$/.test(input.value) || input.value === "";
    }

    if (!valid) {
      input.classList.add("invalid");
      if (error && error.classList.contains("error")) error.style.display = "block";
    } else {
      input.classList.remove("invalid");
      if (error && error.classList.contains("error")) error.style.display = "none";
    }
  });
});
