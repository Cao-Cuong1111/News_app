import { renderUserInfo } from "./quanly_nguoidung.js";
import { renderNews } from "./quanly_tintuc.js";
document.addEventListener("DOMContentLoaded", () => {
  const dashboardContainer = document.querySelector(".dasboard-container");

  const sidebar = document.createElement("aside");
  sidebar.className = "sidebar";

  const logo = document.createElement("div");
  logo.className = "logo";

  const logoImg = document.createElement("img");
  logoImg.src = "/frontend/images/logo.png";
  logoImg.alt = "Logo";
  logoImg.style.width = "80px";
  logo.appendChild(logoImg);

  const logoText = document.createElement("h3");
  logoText.textContent = "Trang Quản Trị";
  logo.appendChild(logoText);

  const menu = document.createElement("ul");
  menu.className = "menu";

  const menuItems = [
    {
      name: "Trang chủ Admin",
      icon: "bx bx-home",
      dataPage: "Trangchu",
      link: "layout_admin.html",
    },
    {
      name: "Quản lý người dùng",
      icon: "bx bx-user",
      dataPage: "quanly_nguoidung",
      link: "#",
    },
    {
      name: "Quản lý tin tức",
      icon: "bx bx-news",
      dataPage: "quanly_tintuc",
      link: "#",
    },
    { name: "Đăng xuất", icon: "bx bx-log-out", link: "/frontend/login.html" },
  ];

  menuItems.forEach((item) => {
    const menuItem = document.createElement("li");
    const menuLink = document.createElement("a");
    menuLink.href = item.link;
    const icon = document.createElement("i");
    icon.className = item.icon;
    menuItem.dataset.page = item.dataPage;
    menuLink.appendChild(icon);

    const linkText = document.createElement("span");
    linkText.textContent = item.name;
    menuLink.appendChild(linkText);
    menuItem.appendChild(menuLink);
    menu.appendChild(menuItem);
  });

  logo.appendChild(menu);
  sidebar.appendChild(logo);

  const mainContent = document.createElement("main");
  mainContent.className = "main-content";

  const header = document.createElement("header");
  header.className = "header";

  const userInfo = document.createElement("div");
  userInfo.className = "user-info";

  const adminName = document.createElement("span");
  adminName.id = "adminName";
  adminName.textContent = "Xin chào, Admin";
  userInfo.appendChild(adminName);
  header.appendChild(userInfo);
  mainContent.appendChild(header);

  const contentArea = document.createElement("section");
  contentArea.className = "content-area";
  contentArea.id = "content-area";
  mainContent.appendChild(contentArea);

  dashboardContainer.appendChild(sidebar);
  dashboardContainer.appendChild(mainContent);

  const pages = {
    quanly_nguoidung: renderUserInfo,
    quanly_tintuc: renderNews,
  };

  // Lắng nghe sự kiện click trên menu
  function navigateTo(page) {
    const contentArea = document.getElementById("content-area");
    contentArea.innerHTML = ""; // Xóa nội dung hiện tại
    if (pages[page]) {
      pages[page](contentArea); // Gọi hàm tương ứng để hiển thị nội dung
    }
  }

  document.querySelectorAll(".menu li a").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const page = link.parentElement.dataset.page;
      if (page) {
        navigateTo(page);
      }
    });
  });
  // xử lý đăng xuất
  const logoutLink = document.querySelector(
    '.menu li a[href="/frontend/login.html"]'
  );
  logoutLink.addEventListener("click", (e) => {
    e.preventDefault();
    // Xóa thông tin đăng nhập khỏi localStorage hoặc sessionStorage
    localStorage.removeItem("userRole");
    localStorage.removeItem("username");
    localStorage.removeItem("userId");
    // Chuyển hướng về trang đăng nhập
    window.location.href = "/frontend/login.html";
  });
});
