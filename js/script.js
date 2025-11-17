document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.querySelector(".navbar_mobile-menu-toggle");
  const mobileMenu = document.querySelector(".navbar_mobile-menu-items");

  toggleButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("active");
  });
  const modal = document.getElementById("videoModal");
  const videoButton = document.querySelector(".preview_video-button");
  const closeButton = document.querySelector(".modal_close-button");
  const videoPlayer = document.getElementById("videoplayer");

  videoButton.addEventListener("click", function () {
    modal.style.display = "block";
    videoPlayer.src =
      "https://www.bilibili.com/video/BV1P9kkBvE88/?spm_id_from=333.1007.tianma.3-2-8.click";
    closeButton.addEventListener("click", function (event) {
      if (event.target == modal) {
        modal.style.display = "none";
        videoPlayer.src = "";
      }
    });
  });
});
window.addEventListener("scroll", function () {
  const navbar = this.document.querySelector(".navbar");
  if (window.scrollY > 0) {
    navbar.classList.add("navbar--scroll");
  } else {
    navbar.classList.remove("navabr--scroll");
  }
});
