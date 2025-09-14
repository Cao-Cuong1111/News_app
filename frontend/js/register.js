document.addEventListener("DOMContentLoaded", () => {
  const containerDiv = document.getElementById("container");

  const title = document.createElement("h1");
  title.textContent = "Đăng ký";
  containerDiv.appendChild(title);

  const form = document.createElement("form");
  form.id = "registerForm";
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
  icon2.className = "bx bx-mail-send";
  const input2 = document.createElement("input");
  input2.type = "email";
  input2.id = "email";
  input2.placeholder = "email";
  input2.required = true;
  inputGroup2.appendChild(icon2);
  inputGroup2.appendChild(input2);
  form.appendChild(inputGroup2);

  const inputGroup3 = document.createElement("div");
  inputGroup3.className = "input-group";
  const icon3 = document.createElement("i");
  icon3.className = "bx bx-lock-alt";
  const input3 = document.createElement("input");
  input3.type = "password";
  input3.id = "password";
  input3.placeholder = "password";
  input3.required = true;
  inputGroup3.appendChild(icon3);
  inputGroup3.appendChild(input3);
  form.appendChild(inputGroup3);
  const inputGroup4 = document.createElement("div");
  inputGroup4.className = "input-group";
  const icon4 = document.createElement("i");
  icon4.className = "bx bx-lock-alt";
  const input4 = document.createElement("input");
  input4.type = "password";
  input4.id = "confirmPassword";
  input4.placeholder = "confirm password";
  input4.required = true;
  inputGroup4.appendChild(icon4);
  inputGroup4.appendChild(input4);
  form.appendChild(inputGroup4);
  const button = document.createElement("button");
  button.type = "submit";
  button.textContent = "Đăng ký";
  button.className = "btn";
  form.appendChild(button);
  containerDiv.appendChild(form);

  const link = document.createElement("div");
  link.className = "link";
  link.innerHTML = `<a href="#">Quên mật khẩu?</a>`;
  link.innerHTML += `<a href="#">Đăng nhập</a>`;
  containerDiv.appendChild(link);

  //chuyển hướng đến trang đăng nhập
  const loginLink = link.querySelectorAll("a")[1];
  loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.location.href = "login.html";
  });
  // xử lý sự kiện gửi form

  const registerForm = document.getElementById("registerForm");
  const usernameInput = document.getElementById("username");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");

  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const userData = {
      username: usernameInput.value,
      email: emailInput.value,
      password: passwordInput.value,
      confirmPassword: confirmPasswordInput.value,
    };

    try {
      const response = await fetch("http://127.0.0.1:5000/api/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Đăng ký thành công!");
        window.location.href = "login.html"; // Chuyển hướng đến trang đăng nhập
      } else {
        alert(data.message || "Đăng ký thất bại!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Đã xảy ra lỗi trong quá trình đăng ký.");
    }
  });
});
