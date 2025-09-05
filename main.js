// ======================= MODEL =======================
class NhanVien {
  constructor(taiKhoan, hoTen, email, ngayLam, chucVu, luongCB, gioLam) {
    this.taiKhoan = taiKhoan;
    this.hoTen = hoTen;
    this.email = email;
    this.ngayLam = ngayLam;
    this.chucVu = chucVu;
    this.luongCB = +luongCB;
    this.gioLam = +gioLam;
  }

  tinhTongLuong() {
    if (this.chucVu === "Sếp") return this.luongCB * 3;
    if (this.chucVu === "Trưởng phòng") return this.luongCB * 2;
    return this.luongCB;
  }

  xepLoai() {
    if (this.gioLam >= 192) return "Xuất sắc";
    if (this.gioLam >= 176) return "Giỏi";
    if (this.gioLam >= 160) return "Khá";
    return "Trung bình";
  }
}

// ======================= CONTROLLER =======================
let dsnv = [];

function renderTable(data) {
  const tableDanhSach = document.getElementById("tableDanhSach");
  let content = "";
  data.forEach((nv, index) => {
    let nhanVien = new NhanVien(
      nv.taiKhoan,
      nv.hoTen,
      nv.email,
      nv.ngayLam,
      nv.chucVu,
      nv.luongCB,
      nv.gioLam
    );

    content += `
            <tr>
                <td>${nhanVien.taiKhoan}</td>
                <td>${nhanVien.hoTen}</td>
                <td>${nhanVien.email}</td>
                <td>${nhanVien.ngayLam}</td>
                <td>${nhanVien.chucVu}</td>
                <td>${nhanVien.tinhTongLuong().toLocaleString()}</td>
                <td>${nhanVien.xepLoai()}</td>
                <td>
                    <button class="btn btn-sm btn-warning" onclick="suaNV('${
                      nhanVien.taiKhoan
                    }')">Sửa</button>
                    <button class="btn btn-sm btn-danger" onclick="xoaNV('${
                      nhanVien.taiKhoan
                    }')">Xóa</button>
                </td>
            </tr>
        `;
  });
  tableDanhSach.innerHTML = content;
  localStorage.setItem("DSNV", JSON.stringify(dsnv));
}

function themNV() {
  const taiKhoan = document.getElementById("tknv").value.trim();
  const hoTen = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const ngayLam = document.getElementById("datepicker").value.trim();
  const chucVu = document.getElementById("chucvu").value.trim();
  const luongCB = document.getElementById("luongCB").value.trim();
  const gioLam = document.getElementById("gioLam").value.trim();

  if (!taiKhoan || !hoTen || !email || !ngayLam || !luongCB || !gioLam) {
    alert("Vui lòng nhập đầy đủ thông tin!");
    return;
  }

  const nv = new NhanVien(
    taiKhoan,
    hoTen,
    email,
    ngayLam,
    chucVu,
    luongCB,
    gioLam
  );
  dsnv.push(nv);
  renderTable(dsnv);

  document.querySelector("#myModal form").reset();
  $("#myModal").modal("hide");
}

function xoaNV(taiKhoan) {
  dsnv = dsnv.filter((nv) => nv.taiKhoan !== taiKhoan);
  renderTable(dsnv);
}

function suaNV(taiKhoan) {
  let nv = dsnv.find((nv) => nv.taiKhoan === taiKhoan);
  if (!nv) return;

  document.getElementById("tknv").value = nv.taiKhoan;
  document.getElementById("name").value = nv.hoTen;
  document.getElementById("email").value = nv.email;
  document.getElementById("datepicker").value = nv.ngayLam;
  document.getElementById("chucvu").value = nv.chucVu;
  document.getElementById("luongCB").value = nv.luongCB;
  document.getElementById("gioLam").value = nv.gioLam;

  document.getElementById("tknv").disabled = true; // khóa không cho sửa tài khoản
  $("#myModal").modal("show");
}

function capNhatNV() {
  let taiKhoan = document.getElementById("tknv").value;
  let nv = dsnv.find((nv) => nv.taiKhoan === taiKhoan);
  if (!nv) return;

  nv.hoTen = document.getElementById("name").value;
  nv.email = document.getElementById("email").value;
  nv.ngayLam = document.getElementById("datepicker").value;
  nv.chucVu = document.getElementById("chucvu").value;
  nv.luongCB = +document.getElementById("luongCB").value;
  nv.gioLam = +document.getElementById("gioLam").value;

  renderTable(dsnv);
  document.querySelector("#myModal form").reset();
  $("#myModal").modal("hide");
  document.getElementById("tknv").disabled = false;
}

// ======================= SEARCH =======================
document.getElementById("btnTimNV").addEventListener("click", function () {
  const keyword = document.getElementById("searchName").value.toLowerCase();
  const result = dsnv.filter(
    (nv) =>
      nv.chucVu.toLowerCase().includes(keyword) ||
      nv.hoTen.toLowerCase().includes(keyword)
  );
  renderTable(result);
});

// ======================= SORT =======================
document.getElementById("SapXepTang").addEventListener("click", function () {
  dsnv.sort((a, b) => a.taiKhoan.localeCompare(b.taiKhoan));
  renderTable(dsnv);
});

document.getElementById("SapXepGiam").addEventListener("click", function () {
  dsnv.sort((a, b) => b.taiKhoan.localeCompare(a.taiKhoan));
  renderTable(dsnv);
});

// ======================= INIT =======================
document.getElementById("btnThemNV").addEventListener("click", themNV);
document.getElementById("btnCapNhat").addEventListener("click", capNhatNV);

// Load dữ liệu cũ
window.onload = function () {
  const data = localStorage.getItem("DSNV");
  if (data) {
    dsnv = JSON.parse(data);
    renderTable(dsnv);
  }
};
