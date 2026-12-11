const thumbs = document.querySelectorAll(".thumb");
const mainImg = document.getElementById("main-img");

thumbs.forEach(function(thumb) {
  thumb.addEventListener("click", function() {
    mainImg.src = thumb.src;
  });
});