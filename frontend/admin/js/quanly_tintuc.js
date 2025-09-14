// quanly_tintuc.js
const API_BASE_URL = "http://127.0.0.1:5000/api/news";
const API_BASE_IMG = "http://127.0.0.1:5000";

let currentImageFile = null;

// biến điều khiển trang
let allNews = [];
let currentPage = 1;
const pageSize = 5; // số tin mỗi trang

export function renderNews(targetElement) {
  targetElement.innerHTML = "";

  const container = document.createElement("div");
  container.className = "container";

  const title = document.createElement("h2");
  title.textContent = "Quản lý tin tức";
  container.appendChild(title);

  // vùng các chức năng thêm làm mới, tìm kiếm

  const newActions = document.createElement("div");
  newActions.className = "news-actions";

  const addNewsBtn = document.createElement("button");
  addNewsBtn.id = "addNewsBtn";
  addNewsBtn.className = "btn";
  addNewsBtn.innerHTML = '<i class="fas fa-plus"></i> Thêm tin tức';
  newActions.appendChild(addNewsBtn);

  const refreshBtn = document.createElement("button");
  refreshBtn.id = "refreshNewsBtn";
  refreshBtn.className = "btn";
  refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Làm mới';
  newActions.appendChild(refreshBtn);

  const searchBar = document.createElement("div");
  searchBar.className = "search-bar";

  const searchInput = document.createElement("input");
  searchInput.type = "text";
  searchInput.id = "newsSearchInput";
  searchInput.placeholder = "Tìm kiếm...";
  searchBar.appendChild(searchInput);
  const searchBtn = document.createElement("button");
  searchBtn.id = "searchNewsBtn";
  searchBtn.className = "btn";
  searchBtn.innerHTML = '<i class="fas fa-search"></i> Tìm kiếm';
  searchBar.appendChild(searchBtn);

  newActions.appendChild(searchBar);
  container.appendChild(newActions);

  // Bảng hiển thị danh sách tin tức
  const newsList = document.createElement("div");
  newsList.className = "news-list";
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const tbody = document.createElement("tbody");
  tbody.id = "newsTableBody";

  const headerRow = document.createElement("tr");
  [
    "ID",
    "Tiêu đề",
    "Nội dung",
    "Hình ảnh",
    "Ngày đăng",
    "Lượt xem",
    "Hành động",
  ].forEach((text) => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);
  table.appendChild(tbody);
  newsList.appendChild(table);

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

  container.appendChild(newsList);
  container.appendChild(page);
  targetElement.appendChild(container);

  // Gán sự kiện
  refreshBtn.addEventListener("click", fetchAndRenderNews);
  searchBtn.addEventListener("click", searchNews);
  addNewsBtn.addEventListener("click", handleAddNews);

  // gán sự kiện cho nút chuyển trang
  document.getElementById("prevBtn").addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderNewsTable(allNews, currentPage, pageSize);
    }
  });
  document.getElementById("nextBtn").addEventListener("click", () => {
    if (currentPage * pageSize < allNews.length) {
      currentPage++;
      renderNewsTable(allNews, currentPage, pageSize);
    }
  });

  // Tải dữ liệu ban đầu
  fetchAndRenderNews();
}

async function fetchAndRenderNews() {
  try {
    const response = await fetch(`${API_BASE_URL}/`);
    if (!response.ok) {
      throw new Error("Lỗi khi lấy danh sách tin tức!");
    }

    allNews = await response.json();
    currentPage = 1; // reset về trang đầu

    renderNewsTable(allNews, currentPage, pageSize);
  } catch (error) {
    alert("Lỗi khi lấy thông tin tin tức: " + error.message);
  }
}

//hàm hiển thị bảng tin tức

function renderNewsTable(newsList, page = 1, pageSize = 5) {
  const tbody = document.getElementById("newsTableBody");
  if (!tbody) {
    console.error("Không tìm thấy phần tử 'newsTableBody'!");
    return;
  }
  tbody.innerHTML = "";

  // cắt mảng theo trang
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const pageData = newsList.slice(start, end);

  pageData.forEach((news) => {
    const row = document.createElement("tr");

    const cellId = document.createElement("td");
    cellId.textContent = news.id;
    row.appendChild(cellId);

    const cellTitle = document.createElement("td");
    cellTitle.textContent = news.TieuDe;
    row.appendChild(cellTitle);

    const cellContent = document.createElement("td");
    cellContent.className = "table-content-cell";
    cellContent.textContent = news.NoiDung;
    row.appendChild(cellContent);

    // Thêm cột hình ảnh
    const cellImage = document.createElement("td");
    if (news.HinhAnh) {
      const imageUrl = `${API_BASE_IMG}${news.HinhAnh}`;
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = "Ảnh tin tức";
      image.style.maxWidth = "100px";
      image.style.cursor = "pointer";
      image.addEventListener("click", () => showImageModal(imageUrl));
      cellImage.appendChild(image);
    } else {
      cellImage.textContent = "Không có ảnh";
    }
    row.appendChild(cellImage);

    const cellDate = document.createElement("td");
    cellDate.textContent = new Date(news.NgayDang).toLocaleDateString();
    row.appendChild(cellDate);

    const cellViews = document.createElement("td");
    cellViews.textContent = news.LuotXem;
    row.appendChild(cellViews);

    const cellActions = document.createElement("td");
    cellActions.className = "action-buttons";

    const editBtn = document.createElement("button");
    editBtn.className = "btn edit-btn";
    editBtn.innerHTML = '<i class="fas fa-edit"></i> Sửa';
    editBtn.addEventListener("click", () => handleEditNews(news.id));

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn delete-btn";
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i> Xóa';
    deleteBtn.addEventListener("click", () => handleDeleteNews(news.id));

    cellActions.appendChild(editBtn);
    cellActions.appendChild(deleteBtn);
    row.appendChild(cellActions);

    tbody.appendChild(row);
  });

  // hiển thị thông tin trang
  document.getElementById("pageInfo").textContent = `Trang ${page}/${Math.ceil(
    newsList.length / pageSize
  )}`;
}

// Hàm xử lý tìm kiếm tin tức
async function searchNews() {
  const keyword = document.getElementById("newsSearchInput").value;
  try {
    const response = await fetch(`${API_BASE_URL}/search?q=${keyword}`);
    if (!response.ok) {
      throw new Error("Lỗi khi tìm kiếm tin tức!");
    }
    const news = await response.json();
    allNews = news;
    currentPage = 1;
    renderNewsTable(allNews, currentPage, pageSize);
  } catch (error) {
    alert("Lỗi khi tìm kiếm: " + error.message);
  }
}
// biết thêm trình soạn thảo tin tức
let editor;
//hàm createModal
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
//hàm thêm tin tức
async function handleAddNews() {
  const modal = createModal(
    "Thêm tin tức mới",
    `
        <form id="addNewsForm" enctype="multipart/form-data">
            <label>Tiêu đề:</label>
            <input type="text" id="newsTitle" required>
            <br>
            <label>Nội dung:</label>
            <div id="editor" name="NoiDung"  required></div>
            <label>Hình ảnh:</label>
            <input type="file" id="newsImage" accept="image/*">
            <div class="form-actions">
                <button type="submit" class="btn primary-btn">Thêm</button>
                <button type="button" id="close" class="btn secondary-btn" onclick="this.closest('.modal-overlay').remove()">Hủy</button>
            </div>
        </form>
        `
  );
  document.body.appendChild(modal);

  const form = document.getElementById("addNewsForm");
  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const formData = new FormData();
    formData.append("TieuDe", document.getElementById("newsTitle").value);
    formData.append("NoiDung", editor.getData());

    const imageFile = document.getElementById("newsImage").files[0];
    if (imageFile) {
      formData.append("HinhAnh", imageFile);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();
      if (response.ok) {
        alert("Thêm tin tức thành công!");
        modal.remove();
        fetchAndRenderNews();
      } else {
        alert("Lỗi: " + result.message);
      }
    } catch (error) {
      alert("Lỗi kết nối: " + error.message);
    }
  });

  // Khởi tạo trình soạn thảo khi modal được tạo
  ClassicEditor.create(document.querySelector("#editor"))
    .then((newEditor) => {
      editor = newEditor;
    })
    .catch((error) => {
      console.error(error);
    });

  const cancelButton = document.getElementById("close");
  cancelButton.onclick = () => modal.remove();
}
//hàm sửa tin tức
async function handleEditNews(newsId) {
  try {
    // Lấy thông tin tin tức hiện tại từ API
    const response = await fetch(`${API_BASE_URL}/${newsId}`);
    if (!response.ok) throw new Error("Không tìm thấy tin tức!");
    const news = await response.json();

    // Tạo modal với form đã được điền sẵn dữ liệu
    const modal = createModal(
      "Sửa tin tức",
      `
            <form id="editNewsForm" enctype="multipart/form-data">
                <label>Tiêu đề:</label>
                <input type="text" id="editNewsTitle" value="${
                  news.TieuDe
                }" required>
                <br>
                <label>Nội dung:</label>
                <div id="editor" name="NoiDung" required>${news.NoiDung}</div>
                <label>Hình ảnh hiện tại:</label>
                ${
                  news.HinhAnh
                    ? `<img src="${API_BASE_IMG}${news.HinhAnh}" alt="Ảnh tin tức" style="max-width:100%; height:auto; margin-bottom:1rem;">`
                    : "<p>Chưa có ảnh</p>"
                }
                <label>Chọn ảnh mới: </label>
                <input type="file" id="editNewsImage" accept="image/*">
                <div class="form-actions">
                    <button type="submit" class="btn primary-btn">Lưu</button>
                    <button type="button" id="close" class="btn secondary-btn" onclick="this.closest('.modal-overlay').remove()">Hủy</button>
                </div>
            </form>
            `
    );
    document.body.appendChild(modal);

    // Khởi tạo trình soạn thảo khi modal được tạo
    ClassicEditor.create(document.querySelector("#editor"))
      .then((newEditor) => {
        editor = newEditor;
      })
      .catch((error) => {
        console.error(error);
      });

    const cancelButton = document.getElementById("close");
    cancelButton.onclick = () => modal.remove();

    // Xử lý sự kiện submit của form
    const form = document.getElementById("editNewsForm");
    form.addEventListener("submit", async function (e) {
      e.preventDefault();

      const formData = new FormData();
      formData.append("TieuDe", document.getElementById("editNewsTitle").value);
      formData.append("NoiDung", document.getElementById("editor").value);

      const imageFile = document.getElementById("editNewsImage").files[0];
      if (imageFile) {
        formData.append("HinhAnh", imageFile);
      }

      try {
        const res = await fetch(`${API_BASE_URL}/${newsId}`, {
          method: "PUT",
          body: formData,
        });

        const result = await res.json();
        if (res.ok) {
          alert("Cập nhật tin tức thành công!");
          modal.remove();
          fetchAndRenderNews();
        } else {
          alert("Lỗi: " + result.message);
        }
      } catch (error) {
        alert("Lỗi kết nối: " + error.message);
      }
    });
  } catch (error) {
    alert("Lỗi: " + error.message);
  }
}

//hàm xóa tin tức
async function handleDeleteNews(newsId) {
  if (confirm("Bạn có chắc chắn muốn xóa tin tức này không?")) {
    try {
      const response = await fetch(`${API_BASE_URL}/${newsId}`, {
        method: "DELETE",
      });

      const result = await response.json();
      if (response.ok) {
        alert("Xóa tin tức thành công!");
        fetchAndRenderNews();
      } else {
        alert("Lỗi: " + result.message);
      }
    } catch (error) {
      alert("Lỗi kết nối: " + error.message);
    }
  }
}
