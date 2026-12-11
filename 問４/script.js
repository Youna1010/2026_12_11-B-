const box3 = document.getElementById("box3");

box3.addEventListener("click", function() {
  box3.textContent = "こんにちは";
});

const boxes = document.querySelectorAll(".boxA div");

boxes.forEach(function(box) {
  box.style.backgroundColor = "red";
});