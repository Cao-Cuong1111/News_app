document.addEventListener("DOMContentLoaded", () => {
  const containerDiv = document.getElementById("container");

  const title = document.createElement("h1");
  title.textContent = "Đăng nhập";
  containerDiv.appendChild(title);

  const form = document.createElement("form");
  form.id = "loginForm";
  const inputGroup1 = document.createElement("div");
  inputGroup1.className = "input-group";

  const icon1 = document.createElement("i");
  icon1.className = "bx bx-user";
  const input1 = document.createElement("input");
  input1.type = "text";
  input1.id = "username";
  input1.placeholder = "username";
  input1.required = true;
  inputGroup1.appendChild(icon1);
  inputGroup1.appendChild(input1);
  form.appendChild(inputGroup1);

  const inputGroup2 = document.createElement("div");
  inputGroup2.className = "input-group";
  const icon2 = document.createElement("i");
  icon2.className = "bx bx-lock-alt";
  const input2 = document.createElement("input");
  input2.type = "password";
  input2.id = "password";
  input2.placeholder = "password";
  input2.required = true;
  inputGroup2.appendChild(icon2);
  inputGroup2.appendChild(input2);
  form.appendChild(inputGroup2);

  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Đăng nhập";
  button.className = "btn";
  form.appendChild(button);

  containerDiv.appendChild(form);

  const link = document.createElement("div");
  link.className = "link";
  link.innerHTML = `<a href="#">Quên mật khẩu?</a>`;
  link.innerHTML += `<a href="#">Đăng ký</a>`;
  containerDiv.appendChild(link);

  //chuyển hướng đến trang đăng ký
  const registerLink = link.querySelectorAll("a")[1];
  registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "register.html";
  });
  // xử lý sự kiện gửi form

  const loginForm = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const userData = {
      username: usernameInput.value,
      password: passwordInput.value,
    };
    try {
      const response = await fetch("http://127.0.0.1:5000/api/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        //Lưu token vào localStorage
        localStorage.setItem("userRole", data.role);
        localStorage.setItem("username", data.username);
        localStorage.setItem("userId", data.user_id);

        //chuyển hướng

        if (data.role === "Admin") {
          window.location.href = "/frontend/admin/layout_admin.html";
        } else if (data.role === "user") {
          window.location.href = "index.html";
        }
      } else {
        alert(data.message || "Đăng nhập thất bại");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Đã xảy ra lỗi trong quá trình đăng nhập");
    }
  });
});
