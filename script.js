document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const email = e.target.email.value;
  const status = document.getElementById("formStatus");

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    status.textContent = "Email không hợp lệ!";
    status.className = "error";
  } else {
    status.textContent = "Gửi thành công!";
    status.className = "success";
  }
});
