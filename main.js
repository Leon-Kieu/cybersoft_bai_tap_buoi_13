// Helpers
const $ = (id) => document.getElementById(id);

function showResult(el, message, type = "info") {
  el.classList.remove("d-none", "alert-info", "alert-success", "alert-danger", "alert-warning");
  el.classList.add(`alert-${type}`);
  el.textContent = message;
}

function resetSection(section) {
  if (section === "tuyen-sinh") {
    $("diemChuan").value = "";
    $("mon1").value = "";
    $("mon2").value = "";
    $("mon3").value = "";
    $("khuVuc").value = "X";
    $("doiTuong").value = "0";
    $("ketQuaTS").classList.add("d-none");
  }

  if (section === "tien-dien") {
    $("ten").value = "";
    $("kw").value = "";
    $("ketQuaDien").classList.add("d-none");
  }

  if (section === "thue") {
    $("hoTen").value = "";
    $("thuNhap").value = "";
    $("phuThuoc").value = "";
    $("ketQuaThue").classList.add("d-none");
  }

  if (section === "cap") {
    $("loaiKH").value = "nhaDan";
    $("ketNoi").value = "";
    $("kenh").value = "";
    toggleKetNoi();
    $("ketQuaCap").classList.add("d-none");
  }
}

// ===== BÀI 1: QUẢN LÝ TUYỂN SINH =====
function xetTuyen() {
  const dc = +$("diemChuan").value;
  const m1 = +$("mon1").value;
  const m2 = +$("mon2").value;
  const m3 = +$("mon3").value;

  if (!dc && dc !== 0) {
    showResult($("ketQuaTS"), "Vui lòng nhập điểm chuẩn.", "warning");
    return;
  }

  if ([m1, m2, m3].some((x) => Number.isNaN(x))) {
    showResult($("ketQuaTS"), "Vui lòng nhập đủ điểm 3 môn.", "warning");
    return;
  }

  if (m1 === 0 || m2 === 0 || m3 === 0) {
    showResult($("ketQuaTS"), "❌ Rớt do có môn 0 điểm.", "danger");
    return;
  }

  const kv = $("khuVuc").value.toUpperCase();
  const dt = $("doiTuong").value;

  const diemKV = kv === "A" ? 2 : kv === "B" ? 1 : kv === "C" ? 0.5 : 0;
  const diemDT = dt == 1 ? 2.5 : dt == 2 ? 1.5 : dt == 3 ? 1 : 0;

  const tong = m1 + m2 + m3 + diemKV + diemDT;

  if (tong >= dc) {
    showResult($("ketQuaTS"), `✅ Đậu - Tổng điểm: ${tong}`, "success");
  } else {
    showResult($("ketQuaTS"), `❌ Rớt - Tổng điểm: ${tong}`, "danger");
  }
}

// ===== BÀI 2: TÍNH TIỀN ĐIỆN =====
function tinhDien() {
  const ten = $("ten").value.trim();
  const soKW = +$("kw").value;

  if (!ten) {
    showResult($("ketQuaDien"), "Vui lòng nhập tên khách hàng.", "warning");
    return;
  }
  if (Number.isNaN(soKW) || soKW < 0) {
    showResult($("ketQuaDien"), "Vui lòng nhập số kW hợp lệ.", "warning");
    return;
  }

  let tien = 0;
  if (soKW <= 50) tien = soKW * 500;
  else if (soKW <= 100) tien = 50 * 500 + (soKW - 50) * 650;
  else if (soKW <= 200) tien = 50 * 500 + 50 * 650 + (soKW - 100) * 850;
  else if (soKW <= 350) tien = 50 * 500 + 50 * 650 + 100 * 850 + (soKW - 200) * 1100;
  else tien = 50 * 500 + 50 * 650 + 100 * 850 + 150 * 1100 + (soKW - 350) * 1300;

  showResult($("ketQuaDien"), `💡 ${ten} - Tiền điện: ${tien.toLocaleString("vi-VN")}đ`, "info");
}

// ===== BÀI 3: THUẾ TNCN =====
function tinhThue() {
  const hoTen = $("hoTen").value.trim();
  const tn = +$("thuNhap").value;     // triệu
  const pt = +$("phuThuoc").value;

  if (!hoTen) {
    showResult($("ketQuaThue"), "Vui lòng nhập họ tên.", "warning");
    return;
  }
  if (Number.isNaN(tn) || tn < 0 || Number.isNaN(pt) || pt < 0) {
    showResult($("ketQuaThue"), "Vui lòng nhập thu nhập & phụ thuộc hợp lệ.", "warning");
    return;
  }

  const chiuThue = tn - 4 - pt * 1.6; // triệu
  if (chiuThue <= 0) {
    showResult($("ketQuaThue"), `✅ ${hoTen} - Thu nhập chịu thuế: 0 → Thuế: 0 triệu`, "success");
    return;
  }

  let thue = 0;
  if (chiuThue <= 60) thue = chiuThue * 0.05;
  else if (chiuThue <= 120) thue = chiuThue * 0.1;
  else if (chiuThue <= 210) thue = chiuThue * 0.15;
  else if (chiuThue <= 384) thue = chiuThue * 0.2;
  else if (chiuThue <= 624) thue = chiuThue * 0.25;
  else if (chiuThue <= 960) thue = chiuThue * 0.3;
  else thue = chiuThue * 0.35;

  showResult($("ketQuaThue"), `💰 ${hoTen} - Thuế phải trả: ${thue.toFixed(2)} triệu`, "info");
}

// ===== BÀI 4: TÍNH TIỀN CÁP =====
function toggleKetNoi() {
  const isDN = $("loaiKH").value === "doanhNghiep";
  $("ketNoi").disabled = !isDN;
  $("ketNoi").closest(".col-12").classList.toggle("opacity-50", !isDN);

  // Ẩn/hiện theo yêu cầu bài (DN hiện, nhà dân ẩn/disabled)
  $("ketNoi").style.display = isDN ? "block" : "none";
  // nếu muốn vẫn giữ label + form-text, comment dòng trên và chỉ dùng disabled
}

function tinhCap() {
  const loai = $("loaiKH").value;
  const kenhCC = +$("kenh").value;

  if (Number.isNaN(kenhCC) || kenhCC < 0) {
    showResult($("ketQuaCap"), "Vui lòng nhập số kênh cao cấp hợp lệ.", "warning");
    return;
  }

  let tong = 0;
  if (loai === "nhaDan") {
    tong = 4.5 + 20.5 + kenhCC * 7.5;
  } else {
    const kn = +$("ketNoi").value;
    if (Number.isNaN(kn) || kn <= 0) {
      showResult($("ketQuaCap"), "Vui lòng nhập số kết nối hợp lệ (doanh nghiệp).", "warning");
      return;
    }
    tong = 15 + 75 + Math.max(0, kn - 10) * 5 + kenhCC * 50;
  }

  showResult($("ketQuaCap"), `📡 Tiền cáp: $${tong.toFixed(2)}`, "info");
}

// Wire events
document.addEventListener("DOMContentLoaded", () => {
  $("btnXetTuyen").addEventListener("click", xetTuyen);
  $("btnTinhDien").addEventListener("click", tinhDien);
  $("btnTinhThue").addEventListener("click", tinhThue);
  $("btnTinhCap").addEventListener("click", tinhCap);

  $("loaiKH").addEventListener("change", toggleKetNoi);
  toggleKetNoi();

  // Reset buttons
  document.querySelectorAll("[data-reset]").forEach((btn) => {
    btn.addEventListener("click", () => resetSection(btn.getAttribute("data-reset")));
  });
});
