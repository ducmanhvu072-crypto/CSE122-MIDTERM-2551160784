
var tenGoi = ["Gói Gym Cơ bản", "Gói Yoga Thư giãn", "Gói PT Cá nhân"];
var giaGoi = [699000, 799000, 1990000];
var gioHang = [];

function dinhDangTien(soTien) {
    return soTien.toLocaleString("vi-VN") + " đ";
}

function themVaoGio(ma) {
    var coRoi = false;

    for (var i = 0; i < gioHang.length; i++) {
        if (gioHang[i].ma == ma) {
            gioHang[i].soLuong = gioHang[i].soLuong + 1;
            coRoi = true;
        }
    }

    if (coRoi == false) {
        gioHang.push({ma: ma, soLuong: 1});
    }

    hienThiGioHang();
}

function hienThiGioHang() {
    var noiDung = "";
    var tongTien = 0;
    var tongSoLuong = 0;

    if (gioHang.length == 0) {
        noiDung = '<tr><td colspan="5" class="text-center">Giỏ hàng đang trống</td></tr>';
    }

    for (var i = 0; i < gioHang.length; i++) {
        var ma = gioHang[i].ma;
        var soLuong = gioHang[i].soLuong;
        var thanhTien = giaGoi[ma] * soLuong;

        tongTien = tongTien + thanhTien;
        tongSoLuong = tongSoLuong + soLuong;

        noiDung = noiDung + "<tr>";
        noiDung = noiDung + "<td>" + tenGoi[ma] + "</td>";
        noiDung = noiDung + "<td>" + dinhDangTien(giaGoi[ma]) + "</td>";
        noiDung = noiDung + '<td><button class="btn btn-sm btn-light" onclick="doiSoLuong(' + ma + ',-1)">-</button> ';
        noiDung = noiDung + soLuong;
        noiDung = noiDung + ' <button class="btn btn-sm btn-light" onclick="doiSoLuong(' + ma + ',1)">+</button></td>';
        noiDung = noiDung + "<td>" + dinhDangTien(thanhTien) + "</td>";
        noiDung = noiDung + '<td><button class="btn btn-sm btn-link text-danger" onclick="xoaGoi(' + ma + ')">Xóa</button></td>';
        noiDung = noiDung + "</tr>";
    }

    document.getElementById("cart-items").innerHTML = noiDung;
    document.getElementById("cart-count").innerHTML = tongSoLuong;
    document.getElementById("total").innerHTML = dinhDangTien(tongTien);
}

function doiSoLuong(ma, so) {
    for (var i = 0; i < gioHang.length; i++) {
        if (gioHang[i].ma == ma) {
            gioHang[i].soLuong = gioHang[i].soLuong + so;

            if (gioHang[i].soLuong < 1) {
                gioHang[i].soLuong = 1;
            }
        }
    }

    hienThiGioHang();
}

function xoaGoi(ma) {
    var gioHangMoi = [];

    for (var i = 0; i < gioHang.length; i++) {
        if (gioHang[i].ma != ma) {
            gioHangMoi.push(gioHang[i]);
        }
    }

    gioHang = gioHangMoi;
    hienThiGioHang();
}

function xoaTatCa() {
    gioHang = [];
    hienThiGioHang();
}

 document.getElementById("register-form").onsubmit = function(event) {
    event.preventDefault();

    var hoTen = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var dienThoai = document.getElementById("phone").value.trim();
    var thongBao = document.getElementById("message");

    if (hoTen == "" || email == "" || dienThoai == "") {
        thongBao.style.color = "red";
        thongBao.innerHTML = "Vui lòng nhập đầy đủ thông tin.";
    } else if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        thongBao.style.color = "red";
        thongBao.innerHTML = "Email không hợp lệ.";
    } else if (!/^\d{10}$/.test(dienThoai)) {
        thongBao.style.color = "red";
        thongBao.innerHTML = "Số điện thoại phải có 10 chữ số.";
    } else if (gioHang.length == 0) {
        thongBao.style.color = "red";
        thongBao.innerHTML = "Vui lòng chọn gói tập.";
    } else {
        thongBao.style.color = "green";
        thongBao.innerHTML = "Đăng ký thành công! Cảm ơn " + hoTen + ".";
    }
};

hienThiGioHang();
