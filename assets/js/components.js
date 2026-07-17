/* ============================================
   RT FOODLAND — SHARED NAVBAR / FOOTER
   ============================================ */

function renderNavbar(activePage) {
  const mount = document.getElementById("navbar-mount");
  if (!mount) return;
  const user = Auth.currentUser();
  const links = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "restaurant.html", label: "Restaurants", key: "restaurants" },
    { href: "about.html", label: "About", key: "about" },
    { href: "contact.html", label: "Contact", key: "contact" },
    { href: "faq.html", label: "FAQ", key: "faq" }
  ];
  const linksHtml = links.map(l => `<a href="${l.href}" class="${activePage === l.key ? 'active' : ''}">${l.label}</a>`).join("");

  const authHtml = user ? `
    <div class="profile-menu">
      <button class="icon-btn" id="profileBtn"><i class="fa-solid fa-user"></i></button>
      <div class="profile-dropdown" id="profileDropdown">
        <a href="profile.html"><i class="fa-regular fa-user"></i> My Profile</a>
        <a href="orders.html"><i class="fa-solid fa-receipt"></i> My Orders</a>
        <a href="wishlist.html"><i class="fa-regular fa-heart"></i> Wishlist</a>
        <a href="admin/dashboard.html"><i class="fa-solid fa-gauge"></i> Admin Panel</a>
        <button onclick="Auth.logout()"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
      </div>
    </div>` : `<a href="login.html" class="btn btn-outline btn-sm">Login</a>`;

  mount.innerHTML = `
  <nav class="navbar">
    <div class="nav-inner">
      <a href="index.html" class="logo"><span class="bag"><i class="fa-solid fa-utensils"></i></span>RT <span>Foodland</span></a>
      <div class="nav-links" id="navLinks">${linksHtml}</div>
      <div class="nav-actions">
        <button class="icon-btn dark-toggle" onclick="toggleTheme()" title="Toggle dark mode">
          <i class="fa-solid fa-moon"></i><i class="fa-solid fa-sun"></i>
        </button>
        <a href="wishlist.html" class="icon-btn"><i class="fa-regular fa-heart"></i><span class="badge wishlist-badge" style="display:none">0</span></a>
        <a href="cart.html" class="icon-btn"><i class="fa-solid fa-cart-shopping"></i><span class="badge cart-badge" style="display:none">0</span></a>
        ${authHtml}
        <div class="hamburger" id="hamburger"><span></span><span></span><span></span></div>
      </div>
    </div>
  </nav>`;

  document.getElementById("hamburger")?.addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("open");
  });
  document.getElementById("profileBtn")?.addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("profileDropdown").classList.toggle("open");
  });
  document.addEventListener("click", () => {
    document.getElementById("profileDropdown")?.classList.remove("open");
  });

  Cart.updateBadge();
  Wishlist.updateBadge();
}

function renderFooter() {
  const mount = document.getElementById("footer-mount");
  if (!mount) return;
  mount.innerHTML = `
  <footer>
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="flogo"><span class="bag" style="width:36px;height:36px;border-radius:10px;"><i class="fa-solid fa-utensils"></i></span>RT Foodland</div>
          <p>Fresh food delivered faster. Order from your favourite local restaurants and track your delivery live, every single time.</p>
          <div class="footer-social">
            <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="#"><i class="fa-brands fa-instagram"></i></a>
            <a href="#"><i class="fa-brands fa-twitter"></i></a>
            <a href="#"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact Us</a></li>
            <li><a href="faq.html">FAQs</a></li>
            <li><a href="admin/dashboard.html">Partner with us</a></li>
          </ul>
        </div>
        <div>
          <h5>For You</h5>
          <ul>
            <li><a href="orders.html">Order History</a></li>
            <li><a href="wishlist.html">Wishlist</a></li>
            <li><a href="profile.html">My Account</a></li>
            <li><a href="cart.html">My Cart</a></li>
          </ul>
        </div>
        <div>
          <h5>Stay Updated</h5>
          <p>Subscribe for exclusive offers & the tastiest updates.</p>
          <form class="newsletter-box" onsubmit="event.preventDefault(); RT.toast('Subscribed successfully!','success'); this.reset();">
            <input type="email" placeholder="Your email address" required>
            <button class="btn btn-primary btn-sm" type="submit"><i class="fa-solid fa-paper-plane"></i></button>
          </form>
        </div>
      </div>
      <div class="footer-bottom">© 2026 RT Foodland. All rights reserved. Made with <i class="fa-solid fa-heart" style="color:var(--primary)"></i> for food lovers.</div>
    </div>
  </footer>`;
}

document.addEventListener("DOMContentLoaded", () => {
  renderFooter();
});
