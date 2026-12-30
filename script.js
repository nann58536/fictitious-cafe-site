// ドロワーメニュー（Menuをクリック）
jQuery("#js-toggle").on("click", function (e) {
  e.preventDefault();
  jQuery(this).next().slideToggle();
});

jQuery(".js-toggle-item").on("click", function () {
  $("#js-toggle").next().slideUp();
});

// トップへ戻る
const pagetop = jQuery("#js-page-top");

pagetop.hide();
jQuery(window).scroll(function () {
  if (jQuery(this).scrollTop() > 80) {
    pagetop.fadeIn(300);
  } else {
    pagetop.fadeOut(300);
  }
});

jQuery("#js-page-top").on("click", function () {
  jQuery("html,body").animate({ scrollTop: 0 }, 500);
  return false;
});

// モーダル
const thumbs = jQuery(".js-clickable-img");
const Overlay = jQuery(".js-modal-overlay");
const Photo = jQuery(".js-modal-photo");

// サムネイルをクリックしたとき
thumbs.on("click", function () {
  Photo.attr("src", jQuery(this).attr("src"));

  Overlay.addClass("open").fadeIn(200);
});

// モーダルをクリックしたとき
Overlay.on("click", function () {
  jQuery(this).fadeOut(200);
});
