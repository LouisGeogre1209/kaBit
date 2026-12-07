$(function () {
  var KHOA_GH = "kabit_giohang";
  var KHOA_GY = "kabit_gopy";

  function docKho(khoa) {
    try {
      return JSON.parse(localStorage.getItem(khoa)) || [];
    } catch (e) {
      return [];
    }
  }
  function ghiKho(khoa, ds) {
    try {
      localStorage.setItem(khoa, JSON.stringify(ds));
      return true;
    } catch (e) {
      return false;
    }
  }
  function laySo(chu) {
    return parseInt(String(chu).replace(/\D/g, ""), 10) || 0;
  }
  function tien(n) {
    return n.toLocaleString("vi-VN") + "đ";
  }
  function boDau(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  var $thongBao = $('<div class="gh-toast" role="status"></div>').appendTo("body");
  function bao(noiDung) {
    $thongBao.stop(true, true).text(noiDung).fadeIn(150).delay(1600).fadeOut(250);
  }

  var html =
    '<div class="tk-nen" id="ghNen">' +
    '<div class="tk-hop gh-hop" role="dialog" aria-modal="true" aria-label="Giỏ hàng">' +
    '<button class="tk-dong" type="button" aria-label="Đóng">&times;</button>' +
    '<div class="gh-noidung">' +
    "<h3>Giỏ hàng</h3>" +
    '<div id="ghDanhSach"></div>' +
    '<p class="gh-tong" id="ghTong"></p>' +
    '<button class="nut rong" type="button" id="ghXoaHet">Xóa tất cả</button>' +
    "</div></div></div>";
  $("body").append(html);

  function veGio() {
    var ds = docKho(KHOA_GH),
      tong = 0,
      dem = 0,
      $ds = $("#ghDanhSach").empty();
    $.each(ds, function (i, m) {
      tong += m.gia * m.sl;
      dem += m.sl;
      var $ten = $('<div class="gh-ten"></div>')
        .append($("<span></span>").text(m.ten))
        .append($("<small></small>").text("Kích cỡ: " + m.size + " - " + tien(m.gia)));
      var $sl = $('<div class="gh-sl"></div>')
        .append('<button type="button" class="gh-giam" aria-label="Giảm">&minus;</button>')
        .append($("<span></span>").text(m.sl))
        .append('<button type="button" class="gh-tang" aria-label="Tăng">+</button>');
      var $gia = $('<div class="gh-gia"></div>').text(tien(m.gia * m.sl));
      var $xoa = $('<button type="button" class="gh-xoa" aria-label="Xóa sản phẩm">&times;</button>');
      $('<div class="gh-hang"></div>')
        .attr("data-i", i)
        .append($ten, $sl, $gia, $xoa)
        .appendTo($ds);
    });
    if (!ds.length) {
      $ds.append('<p class="tk-nhom">Giỏ hàng đang trống.</p>');
    }
    $("#ghTong").text(ds.length ? "Tổng cộng: " + tien(tong) : "");
    $("#ghXoaHet").toggle(ds.length > 0);
    $("#demGio").text(dem);
  }

  function moGio() {
    veGio();
    $("#ghNen").css("display", "flex").hide().fadeIn(180);
    $("body").css("overflow", "hidden");
  }
  function dongGio() {
    $("#ghNen").fadeOut(150);
    $("body").css("overflow", "");
  }

  $(document).on("click", "#nutGioHang", function (e) {
    e.preventDefault();
    moGio();
  });
  $(document).on("click", "#ghNen .tk-dong", dongGio);
  $(document).on("mousedown", "#ghNen", function (e) {
    if (e.target === this) {
      dongGio();
    }
  });
  $(document).on("keydown", function (e) {
    if (e.key === "Escape" && $("#ghNen").is(":visible")) {
      dongGio();
    }
  });

  function doiSoLuong(i, d) {
    var ds = docKho(KHOA_GH);
    if (!ds[i]) {
      return;
    }
    ds[i].sl = Math.max(1, ds[i].sl + d);
    ghiKho(KHOA_GH, ds);
    veGio();
  }
  $(document).on("click", ".gh-tang", function () {
    doiSoLuong($(this).closest(".gh-hang").data("i"), 1);
  });
  $(document).on("click", ".gh-giam", function () {
    doiSoLuong($(this).closest(".gh-hang").data("i"), -1);
  });
  $(document).on("click", ".gh-xoa", function () {
    var ds = docKho(KHOA_GH);
    ds.splice($(this).closest(".gh-hang").data("i"), 1);
    ghiKho(KHOA_GH, ds);
    veGio();
  });
  $(document).on("click", "#ghXoaHet", function () {
    ghiKho(KHOA_GH, []);
    veGio();
  });

  $(document).on("click", "#chitiet .nut", function () {
    var ten = $.trim($("#chitiet h3").text()),
      size = $("#chitiet select").val(),
      gia = laySo($("#chitiet .gia").text()),
      ds = docKho(KHOA_GH),
      tim = $.grep(ds, function (m) {
        return m.ten === ten && m.size === size;
      })[0];
    if (tim) {
      tim.sl += 1;
    } else {
      ds.push({ ten: ten, size: size, gia: gia, sl: 1 });
    }
    if (!ghiKho(KHOA_GH, ds)) {
      bao("Không lưu được giỏ hàng. Hãy kiểm tra cài đặt trình duyệt.");
      return;
    }
    veGio();
    bao("Đã thêm vào giỏ hàng (size " + size + ")");
  });

  var $kq = $('<p class="tim-kq" role="status"></p>');
  $("#sanpham .luoi4").after($kq);
  var $oTim = $('.hang1 input[type="search"]');

  function loc() {
    var tu = boDau($.trim($oTim.val())),
      co = 0;
    $("#sanpham .sp").each(function () {
      var khop = boDau($(this).find("h3").text()).indexOf(tu) !== -1;
      $(this).toggle(khop);
      if (khop) {
        co++;
      }
    });
    $kq.text(tu && !co ? "Không tìm thấy sản phẩm phù hợp." : "");
  }
  $oTim.on("input", loc);
  $oTim.on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("sanpham").scrollIntoView();
    }
  });

  var $lh = $("#formLienHe");
  var $tbLh = $('<p class="tk-thongbao" role="alert"></p>').insertBefore($lh.find("button"));
  function thongBaoLH(noiDung, loai) {
    $tbLh
      .removeClass("tk-do tk-xanh")
      .addClass(loai === "ok" ? "tk-xanh" : "tk-do")
      .text(noiDung);
  }
  $lh.on("submit", function (e) {
    e.preventDefault();
    var ten = $.trim($lh.find('[name="hoten"]').val()),
      email = $.trim($lh.find('[name="email"]').val()),
      nd = $.trim($lh.find('[name="noidung"]').val());
    if (!ten || !email || !nd) {
      thongBaoLH("Vui lòng nhập đầy đủ họ tên, email và nội dung.", "loi");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      thongBaoLH("Email không đúng định dạng.", "loi");
      return;
    }
    var ds = docKho(KHOA_GY);
    ds.push({ ten: ten, email: email, noidung: nd, luc: new Date().toISOString() });
    if (!ghiKho(KHOA_GY, ds)) {
      thongBaoLH("Không gửi được. Hãy kiểm tra cài đặt trình duyệt.", "loi");
      return;
    }
    $lh[0].reset();
    thongBaoLH("Cảm ơn bạn! Góp ý của bạn đã được gửi.", "ok");
  });
  $lh.on("input", function () {
    $tbLh.removeClass("tk-do tk-xanh").text("");
  });

  $(document).on("submit", "#formBanTin", function (e) {
    e.preventDefault();
    var em = $.trim($(this).find("input").val()),
      $t = $("#btThongBao");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      $t.removeClass("tk-xanh").addClass("tk-do").text("Email không đúng định dạng.");
      return;
    }
    var ds = docKho("kabit_bantin");
    if ($.inArray(em, ds) === -1) {
      ds.push(em);
    }
    ghiKho("kabit_bantin", ds);
    this.reset();
    $t.removeClass("tk-do").addClass("tk-xanh").text("Đã đăng ký nhận ưu đãi. Cảm ơn bạn!");
  });

  veGio();
});
