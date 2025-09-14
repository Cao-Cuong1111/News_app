// quanly_nguoidung.js
const API_BASE_URL = "http://127.0.0.1:5000/api/users";

// biến điều khiển trang
let allUsers = [];
let currentPage = 1;
const pageSize = 5;

export function renderUserInfo(targetElement) {
  targetElement.innerHTML = "";

  const container = document.createElement("div");
  container.className = "container";

  const title = document.createElement("h2");
  title.textContent = "Quản lý người dùng";
  container.appendChild(title);

  const userActions = document.createElement("div");
  userActions.className = "user-actions";

  const addUserBtn = document.createElement("button");
  addUserBtn.id = "addUserBtn";
  addUserBtn.className = "btn";
  addUserBtn.innerHTML = '<i class="fas fa-plus"></i> Thêm người dùng';
  userActions.appendChild(addUserBtn);

  const refreshBtn = document.createElement("button");
  refreshBtn.id = "refreshUsersBtn";
  refreshBtn.className = "btn";
  refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Làm mới';
  userActions.appendChild(refreshBtn);

  const searchBar = document.createElement("div");
  searchBar.className = "search-bar";

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.id = "userSearchInput";
  searchInput.placeholder = "Tìm kiếm...";
  searchBar.appendChild(searchInput);
  userActions.appendChild(searchBar);
  container.appendChild(userActions);

  const searchBtn = document.createElement("button");
  searchBtn.id = "searchUsersBtn";
  searchBtn.className = "btn";
  searchBtn.innerHTML = '<i class="fas fa-search"></i> Tìm kiếm';
  searchBar.appendChild(searchBtn);

  const userList = document.createElement("div");
  userList.className = "user-list";
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  tbody.id = "userTableBody";

  const headerRow = document.createElement("tr");
  ["ID", "Tên đăng nhập", "Email", "Vai trò", "Hành động"].forEach((text) => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);
  table.appendChild(tbody);
  userList.appendChild(table);

  const page = document.createElement("div");
  page.className = "pagination";

  const prevBtn = document.createElement("button");
  prevBtn.id = "prevBtn";
  prevBtn.textContent = "Trang trước";
  page.appendChild(prevBtn);

  const pageInfo = document.createElement("span");
  pageInfo.id = "pageInfo";
  page.appendChild(pageInfo);

  const nextBtn = document.createElement("button");
  nextBtn.id = "nextBtn";
  nextBtn.textContent = "Trang sau";
  page.appendChild(nextBtn);

  container.appendChild(userList);
  container.appendChild(page);
  targetElement.appendChild(container);

  // Gán sự kiện cho các nút sau khi các phần tử được tạo ra
  refreshBtn.addEventListener("click", fetchAndRenderUsers);

  // Gán sự kiện cho nút tìm kiếm
  searchBtn.addEventListener("click", searchUsers);

  // Gán sự kiện cho nút thêm người dùng
  addUserBtn.addEventListener("click", handleAddUser);

  // gán sự kiện cho nút chuyển trang
  document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderUserTable(allUsers, currentPage, pageSize);
    }
  });
  document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentPage * pageSize < allUsers.length) {
      currentPage++;
      renderUserTable(allUsers, currentPage, pageSize);
    }
  });

  // Tải dữ liệu ban đầu
  fetchAndRenderUsers();
}

// Hàm lấy dữ liệu người dùng
async function fetchAndRenderUsers() {
  try {
    const response = await fetch(`${API_BASE_URL}/`); // Sửa API endpoint
    if (!response.ok) {
      throw new Error("Lỗi khi lấy danh sách người dùng!");
    }
    allUsers = await response.json();
    currentPage = 1;
    renderUserTable(allUsers, currentPage, pageSize);
  } catch (error) {
    alert("Lỗi khi lấy thông tin người dùng: " + error.message);
  }
}

// Hàm hiển thị bảng người dùng
function renderUserTable(usersList, page = 1, pageSize = 5) {
  const tbody = document.getElementById("userTableBody");
  if (!tbody) {
    console.error("Không tìm thấy phần tử 'userTableBody'!");
    return;
  }
  tbody.innerHTML = "";

  // cắt mảng theo trang
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageData = usersList.slice(start, end);

  pageData.forEach((user) => {
    const row = document.createElement("tr");

    const cellId = document.createElement("td");
    cellId.textContent = user.id;
    row.appendChild(cellId);

    const cellName = document.createElement("td");
    cellName.textContent = user.username;
    row.appendChild(cellName);

    const cellEmail = document.createElement("td");
    cellEmail.textContent = user.email;
    row.appendChild(cellEmail);

    const cellRole = document.createElement("td");
    cellRole.textContent = user.VaiTro;
    row.appendChild(cellRole);

    const cellActions = document.createElement("td");
    cellActions.className = "action-buttons";

    const editBtn = document.createElement("button");
    editBtn.className = "btn edit-btn";
    editBtn.setAttribute("data-id", user.id);
    editBtn.innerHTML = '<i class="fas fa-edit"></i> Sửa';
    editBtn.addEventListener("click", () => handleEditUser(user.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn delete-btn";
    deleteBtn.setAttribute("data-id", user.id);
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Xóa';
    deleteBtn.addEventListener("click", () => handleDeleteUser(user.id));

    cellActions.appendChild(editBtn);
    cellActions.appendChild(deleteBtn);
    row.appendChild(cellActions);

    tbody.appendChild(row);
  });

  // hiển thị thông tin trang
  document.getElementById("pageInfo").textContent = `Trang ${page}/${Math.ceil(
    usersList.length / pageSize
  )}`;
}

//Hàm xử lý tìm kiếm người dùng
async function searchUsers() {
  const keyword = document.getElementById("userSearchInput").value;
  try {
    const response = await fetch(`${API_BASE_URL}/search?q=${keyword}`);
    if (!response.ok) {
      throw new Error("Lỗi khi tìm kiếm người dùng!");
    }
    const users = await response.json();
    allUsers = users;
    currentPage = 1;
    renderUserTable(allUsers, currentPage, pageSize);
  } catch (error) {
    alert("Lỗi khi tìm kiếm: " + error.message);
  }
}

// Hàm xử lý khi nhấn nút Sửa (để bạn tự điền logic)
async function handleEditUser(userId) {
  //Lấy thông tin người dùng từ API
  try {
    const response = await fetch(`${API_BASE_URL}/${userId}`);
    if (!response.ok) {
      throw new Error("Không thể lấy thông tin người dùng!");
    }
    const user = await response.json();

    //Tạo modal để hiển thị thông tin người dùng

    const modal = createModal(
      "Sửa thông tin người dùng",
      `
        <form id="editUserForm" class="edit-user-form">
                <label>Tên đăng nhập:</label>
                <input type="text" id="editUsername" value="${user.username}" required>
                <label>Email:</label>
                <input type="email" id="editEmail" value="${user.email}" required>
                <label>Vai trò:</label>
                <input type="text" id="editRole" value="${user.VaiTro}" required>
                <label>Mật khẩu mới (để trống nếu không đổi):</label>
                <input type="password" id="editPassword">
                <div class="form-actions">
                    <button type="submit" class="btn primary-btn">Lưu</button>
                    <button type="button" class="btn secondary-btn" id="cancelEditUser">Hủy</button>
                </div>
            </form>
      `
    );
    document.body.appendChild(modal);

    // xử lý submit form
    const form = document.getElementById("editUserForm");
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const updateUserData = {
        username: document.getElementById("editUsername").value,
        email: document.getElementById("editEmail").value,
        VaiTro: document.getElementById("editRole").value,
      };

      //khi người dùng đăng nhập thì mới hiển thị password

      const newPassword = document.getElementById("editPassword").value;
      if (newPassword) {
        updateUserData.password = newPassword;
      }

      try {
        const res = await fetch(`${API_BASE_URL}/{userId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updateUserData),
        });

        const data = await res.json();
        if (res.ok) {
          alert("Cập nhật người dùng thành công!");
          modal.remove();
          fetchAndRenderUsers();
        } else {
          alert("Lỗi: " + (data.message || "Không thể cập nhạt người dùng!"));
        }
      } catch (error) {
        alert("Lỗi kết nối: " + error.message);
      }
    });

    //xử lý nút hủy

    const cancelButton = document.getElementById("cancelEditUser");
    cancelButton.onclick = () => modal.remove();
  } catch (error) {
    alert("Lỗi: " + error.message);
  }
}

//Hàm thêm người dùng

function handleAddUser() {
  // 1. Tạo và hiển thị modal
  const modal = createModal(
    "Thêm người dùng mới",
    `
        <form id="addUserForm" class="add-user-form">
            <label>Tên đăng nhập:</label>
            <input type="text" id="newUsername" required>
            <label>Email:</label>
            <input type="email" id="newEmail" required>
            <label>Vai trò:</label>
            <input type="text" id="newRole" required>
            <label>Mật khẩu:</label>
            <input type="password" id="newPassword" required>
            <div class="form-actions">
                <button type="submit" class="btn primary-btn">Thêm</button>
                <button type="button" class="btn secondary-btn" id="cancelAddUser">Hủy</button>
            </div>
        </form>
        `
  );

  document.body.appendChild(modal);

  // Xử lý submit form
  const form = document.getElementById("addUserForm");
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const userData = {
      username: document.getElementById("newUsername").value,
      email: document.getElementById("newEmail").value,
      VaiTro: document.getElementById("newRole").value,
      password: document.getElementById("newPassword").value,
    };
    try {
      const response = await fetch(`${API_BASE_URL}/adduser`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });
      const data = await response.json();

      if (response.ok) {
        alert("Thêm người dùng thành công!");
        modal.remove();
        fetchAndRenderUsers();
      } else {
        alert("Lỗi: " + (data.message || "Không thể thêm người dùng."));
      }
    } catch (error) {
      alert("Lỗi kết nối: " + error.message);
    }
  });

  // 3. Xử lý nút hủy
  const cancelButton = document.getElementById("cancelAddUser");
  cancelButton.onclick = () => modal.remove();
}

// Hàm hỗ trợ tạo modal
function createModal(titleText, contentHtml) {
  const modalOverlay = document.createElement("div");
  modalOverlay.className = "modal-overlay";

  const modalContent = document.createElement("div");
  modalContent.className = "modal-content";

  const modalTitle = document.createElement("h3");
  modalTitle.textContent = titleText;

  modalContent.appendChild(modalTitle);
  modalContent.innerHTML += contentHtml;

  modalOverlay.appendChild(modalContent);

  // Ngăn đóng modal khi click vào nội dung
  modalContent.addEventListener("click", (e) => e.stopPropagation());
  // Đóng modal khi click ra ngoài
  modalOverlay.addEventListener("click", () => modalOverlay.remove());

  return modalOverlay;
}
// Hàm xử lý khi nhấn nút Xóa
function handleDeleteUser(userId) {
  if (confirm(`Bạn có chắc chắn muốn xóa người dùng có ID: ${userId}?`)) {
    //Thực hiện API call để xóa người dùng
    fetch(`${API_BASE_URL}/${userId}`, { method: "DELETE" })
      .then((response) => {
        if (response.ok) {
          alert("Xóa thành công!");
          fetchAndRenderUsers();
        } else {
          alert("Lỗi khi xóa người dùng.");
        }
      })
      .catch((error) => alert("Lỗi: " + error.message));
  }
}
