$(function () {
  var SP = [
    { id: 1, ten: "Áo đôi thu đông", gia: 299000, cu: 399000, loai: "quanao", bst: 3, anh: "sanpham1.jpg", mt: ["Nỉ", "Dài tay, form rộng", "Cặp đôi"] },
    { id: 2, ten: "Quần jean ống rộng wash bạc", gia: 450000, loai: "quanao", bst: 3, anh: "sanpham2.jpg", mt: ["Jean", "Ống rộng", "Đường phố"] },
    { id: 3, ten: "Giày vải canvas cổ thấp", gia: 179000, loai: "giaydep", bst: 3, anh: "sanpham3.jpg", mt: ["Vải canvas", "Cổ thấp", "Basic"] },
    { id: 4, ten: "Túi đeo chéo mini size nữ", gia: 199000, loai: "phukien", moi: 1, bst: 1, anh: "sanpham4.jpg", mt: ["Lông nhân tạo", "Đeo chéo, dây xích", "Nữ tính"] },
    { id: 5, ten: "Áo Len Nam Lông Cừu Phong Cách Hàn Quốc", gia: 299000, loai: "quanao", moi: 1, bst: 2, anh: "sanpham_chitiet.webp", mt: ["Len", "Áo dài tay", "Hàn Quốc"] },
    { id: 6, ten: "Áo phao nam có mũ", gia: 550000, loai: "quanao", moi: 1, bst: 1, anh: "aodongbe.jpg", mt: ["Vải dù, lót nhung", "Áo phao có mũ", "Giữ ấm"] },
    { id: 7, ten: "Áo khoác gió lót lông", gia: 520000, loai: "quanao", bst: 1, anh: "aodongden.jpg", mt: ["Vải dù chống nước", "Áo khoác có mũ", "Thể thao"] },
    { id: 8, ten: "Áo parka nữ mũ lông", gia: 590000, loai: "quanao", moi: 1, bst: 1, anh: "aodongmu.jpg", mt: ["Vải dù, lông nhân tạo", "Parka dáng dài", "Ấm áp"] },
    { id: 9, ten: "Quần dài thể thao xám", gia: 279000, loai: "quanao", bst: 3, anh: "quandaitrang.jpg", mt: ["Thun", "Ống đứng", "Thể thao"] },
    { id: 10, ten: "Quần kaki ống suông", gia: 299000, loai: "quanao", bst: 3, anh: "quankaki.jpg", mt: ["Kaki", "Ống suông", "Basic"] },
    { id: 11, ten: "Quần túi hộp đen", gia: 329000, loai: "quanao", moi: 1, bst: 3, anh: "quanteen.jpg", mt: ["Kaki", "Túi hộp", "Đường phố"] },
    { id: 12, ten: "Boot lông cổ cao", gia: 359000, loai: "giaydep", moi: 1, bst: 1, anh: "bootdong.jpg", mt: ["Da lộn, lót lông", "Cổ cao, buộc dây", "Ấm áp"] },
    { id: 13, ten: "Giày len đế cao", gia: 329000, loai: "giaydep", moi: 1, bst: 2, anh: "giaylen.jpg", mt: ["Len, đế cao su", "Cổ lửng", "Ấm áp"] },
    { id: 14, ten: "Giày thể thao đế dày", gia: 599000, loai: "giaydep", bst: 3, anh: "giaypata.jpg", mt: ["Vải lưới, đế cao su", "Sneaker", "Năng động"] },
    { id: 15, ten: "Khăn len hai màu", gia: 129000, loai: "phukien", bst: 2, anh: "khanlen.jpg", mt: ["Len", "Khăn quàng", "Ấm áp"] },
    { id: 16, ten: "Khăn len họa tiết", gia: 159000, loai: "phukien", bst: 2, anh: "lenxanh.jpg", mt: ["Len", "Khăn quàng, tua rua", "Cổ điển"] },
    { id: 17, ten: "Mũ len gân", gia: 99000, loai: "phukien", moi: 1, bst: 2, anh: "mulen.jpg", mt: ["Len", "Mũ beanie", "Basic"] },
    { id: 18, ten: "Balo laptop chống nước", gia: 450000, loai: "phukien", bst: 3, anh: "balo.jpg", mt: ["Vải chống nước", "Balo ngăn laptop", "Công sở"] }
  ];
  var BST = [
    { k: "bst1", ten: "Thu Đông ấm áp", mt: "Áo khoác, boot và phụ kiện giữ ấm", anh: "aodongmu.jpg" },
    { k: "bst2", ten: "Len mềm mại", mt: "Áo len, giày len, khăn và mũ", anh: "lenxanh.jpg" },
    { k: "bst3", ten: "Đường phố năng động", mt: "Quần, sneaker và balo", anh: "quanteen.jpg" }
  ];
  var TAB = [["tat", "Tất cả"], ["moi", "Mới về"], ["quanao", "Quần áo"], ["giaydep", "Giày dép"], ["phukien", "Phụ kiện"], ["giam", "Giảm giá"]];
  var NHAN = { moi: "Mới về", quanao: "Quần áo", giaydep: "Giày dép", phukien: "Phụ kiện", giam: "Giảm giá", tat: "Sản phẩm nổi bật" };

  function tien(n) {
    return n.toLocaleString("vi-VN") + "đ";
  }
  function lay(k) {
    return $.grep(SP, function (p) {
      return k === "tat" || (k === "moi" && p.moi) || (k === "giam" && p.cu) || p.loai === k || "bst" + p.bst === k;
    });
  }
  function nhan(p) {
    return p.cu ? "-" + Math.round((1 - p.gia / p.cu) * 100) + "%" : p.moi ? "MỚI" : "";
  }
  function ve(k) {
    var $g = $("#luoiSP").empty(),
      tieuDe = NHAN[k] || "Bộ sưu tập: " + $.grep(BST, function (b) { return b.k === k; })[0].ten;
    $("#spTieuDe").text(tieuDe);
    $("#tabsSP a").removeClass("on").filter('[data-loc="' + k + '"]').addClass("on");
    $.each(lay(k), function (i, p) {
      var $c = $('<article class="sp" data-id="' + p.id + '"></article>');
      if (nhan(p)) {
        $c.append($('<span class="nhan"></span>').text(nhan(p)));
      }
      $c.append($('<div class="anh"></div>').append($("<img>").attr({ src: p.anh, alt: p.ten, loading: "lazy" })));
      var $gia = $('<p class="gia"></p>').text(tien(p.gia));
      if (p.cu) {
        $gia.append($("<s></s>").text(tien(p.cu)));
      }
      $c.append($('<div class="noidung"></div>').append($("<h3></h3>").text(p.ten), $gia)).appendTo($g);
    });
    $(".hang1 input[type=search]").val("");
    $(".tim-kq").text("");
  }
  function size(p) {
    return p.loai === "giaydep" ? ["38", "39", "40", "41", "42", "43"] : p.loai === "phukien" ? ["Free size"] : ["S", "M", "L", "XL"];
  }
  function xem(id) {
    var p = $.grep(SP, function (x) { return x.id === id; })[0];
    $("#ctAnh").attr({ src: p.anh, alt: p.ten });
    $("#ctTen").text(p.ten);
    $("#ctGia").text(tien(p.gia));
    $("#ctCu").text(p.cu ? "Giá gốc: " + tien(p.cu) : "");
    $("#ctMoTa").empty().append(
      $("<p></p>").text("Chất liệu: " + p.mt[0]),
      $("<p></p>").text("Kiểu dáng: " + p.mt[1]),
      $("<p></p>").text("Phong cách: " + p.mt[2])
    );
    $("#ctSize").html($.map(size(p), function (s) { return "<option>" + s + "</option>"; }).join(""));
  }

  $("#tabsSP").append($.map(TAB, function (t) { return '<a href="#sanpham" data-loc="' + t[0] + '">' + t[1] + "</a>"; }).join(""));
  $("#luoiBST").append($.map(BST, function (b) {
    return '<a href="#sanpham" data-loc="' + b.k + '"><div class="anh"><img src="' + b.anh + '" alt="' + b.ten + '"></div><p>' + b.ten + "<small>" + b.mt + "</small></p></a>";
  }).join(""));

  $(document).on("click", "[data-loc]", function (e) {
    e.preventDefault();
    ve($(this).data("loc"));
    document.getElementById("sanpham").scrollIntoView();
  });
  $(document).on("click", "#luoiSP .sp", function () {
    xem($(this).data("id"));
    document.getElementById("chitiet").scrollIntoView();
  });
  ve("tat");
  xem(5);
});
