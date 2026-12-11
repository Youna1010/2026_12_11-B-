const box = document.createElement("div");
box.style.width = "100px";
box.style.height = "100px";
box.style.backgroundColor = "skyblue";
box.style.border = "2px solid black";
box.addEventListener("click", function() {
  box.remove();
});

document.body.appendChild(box);