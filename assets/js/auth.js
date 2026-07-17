/* ============================================
   RT FOODLAND — AUTH
   ============================================ */

const Auth = {
  getUsers() { return RT.get("rt_users", []); },
  saveUsers(u) { RT.set("rt_users", u); },
  currentUser() { return RT.get("rt_session", null); },
  isLoggedIn() { return !!this.currentUser(); },

  register(data) {
    const users = this.getUsers();
    if (users.find(u => u.email === data.email)) {
      return { ok: false, msg: "An account with this email already exists." };
    }
    const newUser = {
      id: Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
      addresses: [],
      joined: new Date().toISOString()
    };
    users.push(newUser);
    this.saveUsers(users);
    RT.set("rt_session", { id: newUser.id, name: newUser.name, email: newUser.email, phone: newUser.phone });
    return { ok: true };
  },

  login(email, password) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, msg: "Invalid email or password." };
    RT.set("rt_session", { id: user.id, name: user.name, email: user.email, phone: user.phone });
    return { ok: true };
  },

  logout() {
    localStorage.removeItem("rt_session");
    window.location.href = "login.html";
  },

  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = "login.html";
    }
  }
};

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function validatePhone(phone) {
  return /^[6-9]\d{9}$/.test(phone);
}
function showFieldError(groupEl, msg) {
  groupEl.classList.add("error");
  const err = groupEl.querySelector(".form-error");
  if (err) err.textContent = msg;
}
function clearFieldError(groupEl) {
  groupEl.classList.remove("error");
}
