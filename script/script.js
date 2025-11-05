// Demo: lưu user trong localStorage (KHÔNG dùng cho production)
const authForm = document.getElementById("authForm");
const toggleBtn = document.getElementById("toggleBtn");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const passwordConfirm = document.getElementById("passwordConfirm");
const message = document.getElementById("message");
let mode = "login"; // or 'register'

toggleBtn.addEventListener("click", (e) => {
  e.preventDefault();
  if (mode === "login") {
    mode = "register";
    formTitle.textContent = "Tạo tài khoản";
    submitBtn.textContent = "Đăng ký";
    passwordConfirm.style.display = "block";
    toggleBtn.textContent = "Đã có tài khoản?";
    message.textContent = "";
  } else {
    mode = "login";
    formTitle.textContent = "Đăng nhập";
    submitBtn.textContent = "Đăng nhập";
    passwordConfirm.style.display = "none";
    toggleBtn.textContent = "Tạo tài khoản";
    message.textContent = "";
  }
});

function loadUsers() {
  const raw = localStorage.getItem("users_demo");
  return raw ? JSON.parse(raw) : {};
}
function saveUsers(users) {
  localStorage.setItem("users_demo", JSON.stringify(users));
}

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("passwordConfirm").value;

  if (!username || !password) {
    message.style.color = "yellow";
    message.textContent = "Nhập đầy đủ thông tin.";
    return;
  }

  const users = loadUsers();

  if (mode === "register") {
    if (password !== confirm) {
      message.style.color = "red";
      message.textContent = "Mật khẩu xác nhận không khớp.";
      return;
    }
    if (users[username]) {
      message.style.color = "red";
      message.textContent = "Tài khoản đã tồn tại.";
      return;
    }
    // LƯU: demo, mật khẩu lưu thẳng — KHÔNG an toàn
    users[username] = { password };
    saveUsers(users);
    message.style.color = "lightgreen";
    message.textContent = "Đăng ký thành công! Bạn có thể đăng nhập.";
    // tự chuyển sang login
    setTimeout(() => toggleBtn.click(), 1000);
  } else {
    const u = users[username];
    if (!u || u.password !== password) {
      message.style.color = "red";
      message.textContent = "Sai tên đăng nhập hoặc mật khẩu.";
      return;
    }
    message.style.color = "lightgreen";
    message.textContent = "Đăng nhập thành công — chúc mừng!";
    // ở đây bạn có thể redirect hoặc hiển thị UI đã đăng nhập
  }
});
