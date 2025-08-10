const donHang = {
  maDonHang: 101,
  tienTe: "VNĐ",
  tongTien: 500000,
};

const donHang2 = {
  maDonHang: 102,
  tienTe: "VNĐ",
  tongTien: 400000,
};

// 1. không sử dụng destructuring
function xuLiDonHang(donHang) {
  const maDonHang = donHang.maDonHang;
  const tienTe = donHang.tienTe;
  const tongTien = donHang.tongTien;

  console.log(maDonHang);
  console.log(tienTe);
  console.log(tongTien);
}

// gọi hàm
xuLiDonHang(donHang);
xuLiDonHang(donHang2);

// 2. sử dụng destructuring
function xuLiDonHang2({ maDonHang, tienTe, tongTien }) {
  console.log(maDonHang);
  console.log(tienTe);
  console.log(tongTien);
}
xuLiDonHang2(donHang2);

// sử dụng với giá trị mặc định
function xuLiDonHang2({ maDonHang = 0, tienTe = "VNĐ", tongTien = 0 }) {
  console.log(maDonHang);
  console.log(tienTe);
  console.log(tongTien);
}
// gọi hàm với dữ liệu thiếu
xuLiDonHang2({ maDonHang: 102 });

// sử dụng rest parameter
function xuLiDonHang({ maDonHang, ...rest }) {
  console.log(maDonHang);
  console.log(rest);
}

// gọi hàm
xuLiDonHang({
  maDonHang: 103,
  tienTe: "VNĐ",
  tongTien: 100000,
  khachHang: "Nguyen Van A",
});

function xuLiDonHang3({ maDonHang, ma, ...rest }) {
  console.log(ma);
  console.log(rest);
}
