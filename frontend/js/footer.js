// footer.js
document.addEventListener("DOMContentLoaded", () => {
  // Kiểm tra nếu chưa có footer thì mới chèn
  if (!document.getElementById("main-footer")) {
    const footerHTML = `
    <footer class="site-footer" id="main-footer">
      <div class="footer-top">
        <div class="footerContainer">
          
          <!-- Cột 1 -->
          <div class="footer-column about-column">
            <h2 class="footer-title">GIỚI THIỆU</h2>
            <p class="footer-description">
              Đây là trang tin tức trực tuyến cung cấp tin mới nhất,
              chính xác, đa dạng chủ đề và nhanh chóng cho độc giả.
              Chúng tôi cam kết mang đến trải nghiệm đọc tin tức chất lượng, tin cậy.
            </p>
            <div class="social-icons">
              <a href="#" title="Facebook" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="#" title="Twitter" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
              <a href="mailto:contact@phong213mta.vn" title="Email" aria-label="Email"><i class="fas fa-envelope"></i></a>
              <a href="#" title="YouTube" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
            </div>
          </div>

          <!-- Cột 2 -->
          <div class="footer-column contact-column">
            <h2 class="footer-title">LIÊN HỆ TÒA SOẠN</h2>
            <address>
              <p><i class="fas fa-map-marker-alt"></i> <strong>Địa chỉ:</strong> Phòng 216, Học viện Kỹ thuật Quân sự (MTA)</p>
              <p><i class="fas fa-phone"></i> <strong>Điện thoại:</strong> <a href="tel:0123456789">0123 456 789</a></p>
              <p><i class="fas fa-envelope"></i> <strong>Email:</strong> <a href="mailto:contact@phong213mta.vn">contact@phong213mta.vn</a></p>
            </address>
          </div>

          <!-- Cột 3 -->
          <div class="footer-column links-column">
            <h2 class="footer-title">CHUYÊN MỤC</h2>
            <ul class="footer-links">
              <li><a href="/">Trang chủ</a></li>
              <li><a href="/news">Tin mới</a></li>
              <li><a href="/categories/kinh-te">Kinh tế</a></li>
              <li><a href="/categories/the-thao">Thể thao</a></li>
              <li><a href="/categories/giai-tri">Giải trí</a></li>
            </ul>
          </div>

        </div>
      </div>

      <div class="footer-bottom">
        <p class="copyright">
          &copy; ${new Date().getFullYear()} Phòng 216 MTA News. Bản quyền đã được bảo hộ.
        </p>
      </div>
    </footer>
    `;
    document.body.insertAdjacentHTML("beforeend", footerHTML);
  }
});
