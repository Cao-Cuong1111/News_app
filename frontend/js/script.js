let headerContainer, mainContent;

document.addEventListener("DOMContentLoaded", () => {
  headerContainer = document.getElementById("header-container");
  mainContent = document.getElementById("main-content");

  //tạo header
  const header = document.createElement("header");
  header.className = "header";

  const container = document.createElement("div");
  container.className = "container";

  //hàng trên
  const topbar = document.createElement("div");
  topbar.className = "top-bar";

  const logo = document.createElement("div");
  logo.className = "logo";

  const logoImg = document.createElement("img");
  logoImg.src = "./images/logo.png";
  logoImg.alt = "App Tin tức";
  logoImg.style.width = "50px";
  logoImg.style.height = "50px";

  const logoText = document.createElement("span");
  logoText.textContent = "App Tin Tức";

  logo.appendChild(logoImg);
  logo.appendChild(logoText);

  const phone = document.createElement("div");
  phone.className = "contact-phone";
  phone.textContent = "Hotline: 0123456789";

  //ghép top bar
  topbar.appendChild(logo);
  topbar.appendChild(phone);

  //Thanh điều hướng
  const nav = document.createElement("nav");
  nav.className = "main-nav";

  const ul = document.createElement("ul");
  const items = ["Trang chủ", "Tin tức", "Liên hệ", "Đăng nhập"];
  items.forEach((text) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = "#";
    a.textContent = text;
    li.appendChild(a);

    // Gán ID cho các liên kết cần xử lý logic đặc biệt
    if (text === "Trang chủ") {
      a.id = "home-link";
    }
    if (text === "Tin tức") {
      a.id = "news-link";
    }
    if (text === "Đăng xuất") {
      a.id = "login-link";
    }
    ul.appendChild(li);
  });
  nav.appendChild(ul);

  container.appendChild(topbar);
  container.appendChild(nav);

  header.appendChild(container);

  headerContainer.appendChild(header);
});
