// Tìm kiếm và lọc tài liệu
const timKiem = document.getElementById("timKiem");
const locMon = document.getElementById("locMon");
const cacTaiLieu = document.querySelectorAll(".card");
const khongCo = document.getElementById("khongCo");

function locTaiLieu() {
  let tuKhoa = timKiem.value.toLowerCase().trim();
  let monHoc = locMon.value;
  let soKetQua = 0;

  cacTaiLieu.forEach(function(taiLieu) {
    let ten = taiLieu.dataset.ten;
    let mon = taiLieu.dataset.mon;
    let dungTen = ten.includes(tuKhoa);
    let dungMon = monHoc === "tat-ca" || mon === monHoc;

    if (dungTen && dungMon) {
      taiLieu.style.display = "block";
      soKetQua++;
    } else {
      taiLieu.style.display = "none";
    }
  });

  khongCo.hidden = soKetQua > 0;
}

timKiem.addEventListener("input", locTaiLieu);
locMon.addEventListener("change", locTaiLieu);

// Biểu mẫu minh họa: chưa kết nối máy chủ nên không gửi email thật
const form = document.getElementById("formLienHe");
form.addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("thongBao").textContent =
    "Đã kiểm tra thông tin! Đây là biểu mẫu minh họa, chưa gửi dữ liệu lên máy chủ.";
  form.reset();
});
