$(function () {
  var KHOA_DS = "kabit_taikhoan"; // danh sách tài khoản đã đăng ký
  var KHOA_DN = "kabit_dangnhap"; // tài khoản đang đăng nhập
  var LOI = "Vui lòng nhập đúng định dạng yêu cầu.";

  /*Điều kiện đăng ký*/
  var LUAT = {
    // Tên đăng nhập: ký tự a-z (không dấu, không cách), BẮT BUỘC có chữ hoa,
    // chữ thường và ký tự đặc biệt. Số được phép nhưng không bắt buộc. Tối thiểu 6 ký tự.
    ten: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9])[\x21-\x7E]{6,}$/,
    // Email: phải kết thúc bằng @gmail.com
    email: /^[A-Za-z0-9._%+\-]+@gmail\.com$/i,
    // Số điện thoại: chỉ số 0-9, đúng 11 số (muốn 10 số thì đổi {11} thành {10})
    sdt: /^[0-9]{11}$/,
    // Mật khẩu: tối thiểu 6 ký tự
    matkhau: /^.{6,}$/,
    // Dùng cho form đăng nhập: không được để trống
    khongrong: /\S/,
  };

  /*Lưu User*/
  function docDS() {
    try {
      return JSON.parse(localStorage.getItem(KHOA_DS)) || [];
    } catch (e) {
      return [];
    }
  }
  function ghiDS(ds) {
    try {
      localStorage.setItem(KHOA_DS, JSON.stringify(ds));
      return true;
    } catch (e) {
      return false;
    }
  }
  function docDN() {
    try {
      return JSON.parse(localStorage.getItem(KHOA_DN));
    } catch (e) {
      return null;
    }
  }

  /*Giao diện đăng nhập, đăng ký, quên mật khẩu*/
  var html =
    '<div class="tk-nen" id="tkNen">' +
    '<div class="tk-hop" role="dialog" aria-modal="true" aria-label="Tài khoản">' +
    '<button class="tk-dong" type="button" aria-label="Đóng">&times;</button>' +
    /* Đăng nhập */
    '<form class="tk-man" data-man="dangnhap" novalidate>' +
    "<h3>Đăng nhập</h3>" +
    '<div class="tk-o"><label for="dn-ten">Tên đăng nhập</label>' +
    '<input id="dn-ten" name="ten" data-luat="khongrong" autocomplete="username">' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<div class="tk-o"><label for="dn-mk">Mật khẩu</label>' +
    '<input id="dn-mk" type="password" name="matkhau" data-luat="khongrong" autocomplete="current-password">' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<p class="tk-thongbao" role="alert"></p>' +
    '<button class="nut" type="submit">Đăng nhập</button>' +
    '<p class="tk-chan"><a href="#" data-chuyen="dangky">Đăng ký tài khoản</a>' +
    '<a href="#" data-chuyen="quenmk">Quên mật khẩu?</a></p>' +
    "</form>" +
    /* Đăng ký */
    '<form class="tk-man" data-man="dangky" novalidate>' +
    "<h3>Đăng ký tài khoản</h3>" +
    '<div class="tk-o"><label for="dk-ten">Tên đăng nhập</label>' +
    '<input id="dk-ten" name="ten" data-luat="ten" autocomplete="username" placeholder="Ví dụ: Kabit@shop">' +
    '<small class="tk-goiy">Ký tự a-z, gồm chữ hoa, chữ thường và ký tự đặc biệt (có thể thêm số).</small>' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<div class="tk-o"><label for="dk-email">Email</label>' +
    '<input id="dk-email" type="email" name="email" data-luat="email" autocomplete="email" placeholder="tenban@gmail.com">' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<div class="tk-o"><label for="dk-sdt">Số điện thoại</label>' +
    '<input id="dk-sdt" name="sdt" data-luat="sdt" inputmode="numeric" maxlength="11" autocomplete="tel" placeholder="Vui lòng nhập số điện thoại">' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<div class="tk-o"><label for="dk-mk">Mật khẩu</label>' +
    '<input id="dk-mk" type="password" name="matkhau" data-luat="matkhau" autocomplete="new-password">' +
    '<small class="tk-goiy">Tối thiểu 6 ký tự.</small>' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<div class="tk-o"><label for="dk-nl">Nhập lại mật khẩu</label>' +
    '<input id="dk-nl" type="password" name="nhaplai" data-luat="nhaplai" autocomplete="new-password">' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<p class="tk-thongbao" role="alert"></p>' +
    '<button class="nut" type="submit">Tạo tài khoản</button>' +
    '<p class="tk-nhom">Đã có tài khoản? <a href="#" data-chuyen="dangnhap"><b>Đăng nhập</b></a></p>' +
    "</form>" +
    /* Quên mật khẩu */
    '<form class="tk-man" data-man="quenmk" novalidate>' +
    "<h3>Quên mật khẩu</h3>" +
    '<p class="tk-nhom">Nhập email đã đăng ký để nhận hướng dẫn đặt lại mật khẩu.</p>' +
    '<div class="tk-o"><label for="qm-email">Email</label>' +
    '<input id="qm-email" type="email" name="email" data-luat="email" autocomplete="email" placeholder="tenban@gmail.com">' +
    '<span class="tk-loi" role="alert"></span></div>' +
    '<p class="tk-thongbao" role="alert"></p>' +
    '<button class="nut" type="submit">Gửi yêu cầu</button>' +
    '<p class="tk-nhom"><a href="#" data-chuyen="dangnhap"><b>&larr; Quay lại đăng nhập</b></a></p>' +
    "</form>" +
    /* Đã đăng nhập */
    '<div class="tk-man" data-man="dadn">' +
    "<h3>Tài khoản</h3>" +
    '<p class="tk-nhom">Xin chào, <b id="tkTen"></b></p>' +
    '<p class="tk-nhom" id="tkEmail"></p>' +
    '<button class="nut rong" type="button" id="tkDangXuat">Đăng xuất</button>' +
    "</div>" +
    "</div></div>";

  $("body").append(html);

  // Mật khẩu giữ nguyên, các ô khác cắt khoảng trắng đầu/cuối
  function giaTri($o) {
    var v = $o.val();
    var ten = $o.attr("name");
    return ten === "matkhau" || ten === "nhaplai" ? v : $.trim(v);
  }

  // Kiểm tra một ô, hiện hoặc xóa thông báo đỏ bên dưới
  function kiemTra($o) {
    var r = $o.data("luat"),
      v = giaTri($o),
      ok,
      loi = LOI;
    if (r === "nhaplai") {
      var mk = $o.closest("form").find('[data-luat="matkhau"]').val();
      if (v === "") {
        ok = false;
      } else {
        ok = v === mk;
        loi = "Mật khẩu không trùng khớp.";
      }
    } else {
      ok = LUAT[r].test(v);
    }
    $o.toggleClass("tk-sai", !ok)
      .siblings(".tk-loi")
      .text(ok ? "" : loi);
    return ok;
  }

  function thongBao($man, noiDung, loai) {
    $man
      .find(".tk-thongbao")
      .removeClass("tk-do tk-xanh")
      .addClass(loai === "ok" ? "tk-xanh" : "tk-do")
      .text(noiDung);
  }

  function datLai() {
    $(".tk-man").each(function () {
      if (this.reset) {
        this.reset();
      }
    });
    $(".tk-loi").text("");
    $(".tk-sai").removeClass("tk-sai");
    $(".tk-thongbao").removeClass("tk-do tk-xanh").text("");
  }

  function hienMan(ten) {
    $(".tk-man").hide();
    var $m = $('.tk-man[data-man="' + ten + '"]').fadeIn(150);
    $m.find("input:visible").first().trigger("focus");
    return $m;
  }

  function capNhatNut() {
    var dn = docDN();
    $("#nutTaiKhoan").text(dn ? "Chào, " + dn.ten : "TÀI KHOẢN");
  }

  function mo() {
    var dn = docDN();
    datLai();
    $("#tkNen").css("display", "flex").hide().fadeIn(180);
    $("body").css("overflow", "hidden");
    if (dn) {
      $("#tkTen").text(dn.ten);
      $("#tkEmail").text(dn.email);
      hienMan("dadn");
    } else {
      hienMan("dangnhap");
    }
  }

  function dong() {
    $("#tkNen").fadeOut(150);
    $("body").css("overflow", "");
  }

  // Tài khoản
  $(document).on("click", "#nutTaiKhoan", function (e) {
    e.preventDefault();
    mo();
  });

  // Đóng cửa sổ: nút ×, bấm ra ngoài, phím Esc
  $(document).on("click", ".tk-dong", dong);
  $(document).on("mousedown", "#tkNen", function (e) {
    if (e.target === this) {
      dong();
    }
  });
  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $("#tkNen").is(":visible")) {
      dong();
    }
  });

  // Chuyển giữa đăng nhập / đăng ký / quên mật khẩu
  $(document).on("click", "[data-chuyen]", function (e) {
    e.preventDefault();
    datLai();
    hienMan($(this).data("chuyen"));
  });

  // Kiểm tra khi rời khỏi ô
  $(document).on("focusout", ".tk-man [data-luat]", function () {
    kiemTra($(this));
  });

  // Khi đang gõ: ô số điện thoại chỉ nhận số; ô đang báo lỗi thì kiểm tra lại ngay
  $(document).on("input", ".tk-man [data-luat]", function () {
    var $o = $(this);
    if ($o.attr("name") === "sdt") {
      this.value = this.value.replace(/\D/g, "");
    }
    if ($o.hasClass("tk-sai")) {
      kiemTra($o);
    }
    if ($o.data("luat") === "matkhau") {
      var $nl = $o.closest("form").find('[data-luat="nhaplai"]');
      if ($nl.val() !== "") {
        kiemTra($nl);
      }
    }
    $o.closest(".tk-man")
      .find(".tk-thongbao")
      .removeClass("tk-do tk-xanh")
      .text("");
  });

  // Gửi form
  $(document).on("submit", "form.tk-man", function (e) {
    e.preventDefault();
    var $f = $(this),
      man = $f.data("man"),
      dung = true,
      d = {};

    $f.find("[data-luat]").each(function () {
      if (!kiemTra($(this))) {
        dung = false;
      }
    });
    if (!dung) {
      $f.find(".tk-sai").first().trigger("focus");
      return;
    }

    $f.find("[name]").each(function () {
      d[this.name] = giaTri($(this));
    });
    var ds = docDS();

    if (man === "dangky") {
      if (
        $.grep(ds, function (t) {
          return t.ten === d.ten;
        }).length
      ) {
        thongBao($f, "Tên đăng nhập đã tồn tại.", "loi");
        return;
      }
      if (
        $.grep(ds, function (t) {
          return t.email.toLowerCase() === d.email.toLowerCase();
        }).length
      ) {
        thongBao($f, "Email này đã được đăng ký.", "loi");
        return;
      }
      ds.push({ ten: d.ten, email: d.email, sdt: d.sdt, matkhau: d.matkhau });
      if (!ghiDS(ds)) {
        thongBao(
          $f,
          "Không lưu được tài khoản. Hãy kiểm tra cài đặt trình duyệt.",
          "loi",
        );
        return;
      }
      datLai();
      var $dn = hienMan("dangnhap");
      thongBao($dn, "Đăng ký thành công! Mời bạn đăng nhập.", "ok");
      $dn.find('[name="ten"]').val(d.ten);
      $dn.find('[name="matkhau"]').trigger("focus");
    } else if (man === "dangnhap") {
      var tk = $.grep(ds, function (t) {
        return t.ten === d.ten && t.matkhau === d.matkhau;
      })[0];
      if (!tk) {
        thongBao($f, "Tên đăng nhập hoặc mật khẩu không đúng.", "loi");
        return;
      }
      try {
        localStorage.setItem(
          KHOA_DN,
          JSON.stringify({ ten: tk.ten, email: tk.email, sdt: tk.sdt }),
        );
      } catch (err) {}
      capNhatNut();
      dong();
    } else if (man === "quenmk") {
      var co = $.grep(ds, function (t) {
        return t.email.toLowerCase() === d.email.toLowerCase();
      }).length;
      if (!co) {
        thongBao($f, "Email này chưa được đăng ký.", "loi");
        return;
      }
      // thông báo gửi mail cho người dùng(chỉ là thông báo giả thôi)
      thongBao(
        $f,
        "Đã gửi hướng dẫn đặt lại mật khẩu đến " + d.email + ".",
        "ok",
      );
    }
  });

  // Đăng xuất
  $(document).on("click", "#tkDangXuat", function () {
    try {
      localStorage.removeItem(KHOA_DN);
    } catch (err) {}
    capNhatNut();
    dong();
  });

  capNhatNut(); // Hiện tên ngay nếu đã có tìa khoản
});
